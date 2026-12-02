import {
  GraphQLError,
  Kind,
  type ASTVisitor,
  type FragmentDefinitionNode,
  type SelectionSetNode,
  type ValidationContext,
} from "graphql";

export const QUERY_LIMITS = {
  maxDepth: 12,
  maxRootFields: 10,
  maxAliases: 20,
  maxExpandedFields: 5000,
};
type Shape = { depth: number; roots: number; aliases: number; fields: number };

/** Memoized, saturating counts avoid exponential fragment expansion during validation. */
export function queryLimitRule(
  limits: Omit<typeof QUERY_LIMITS, "maxExpandedFields"> & {
    maxExpandedFields?: number;
  } = QUERY_LIMITS,
) {
  return (context: ValidationContext): ASTVisitor => {
    const fragments = new Map<string, FragmentDefinitionNode>();
    for (const definition of context.getDocument().definitions) {
      if (definition.kind === Kind.FRAGMENT_DEFINITION)
        fragments.set(definition.name.value, definition);
    }
    const memo = new Map<string, Shape>();
    const maxFields =
      limits.maxExpandedFields ?? QUERY_LIMITS.maxExpandedFields;
    const cap =
      Math.max(
        limits.maxDepth,
        limits.maxRootFields,
        limits.maxAliases,
        maxFields,
      ) + 1;
    let work = 0;
    let exhausted = false;
    function measure(
      set: SelectionSetNode | undefined,
      visiting: Set<string>,
      nesting = 0,
    ): Shape {
      const result: Shape = { depth: 0, roots: 0, aliases: 0, fields: 0 };
      if (!set) return result;
      if (++work > 20_000 || nesting > 128) {
        exhausted = true;
        return { depth: cap, roots: cap, aliases: cap, fields: cap };
      }
      for (const selection of set.selections) {
        let part: Shape;
        if (selection.kind === Kind.FIELD) {
          const below = measure(selection.selectionSet, visiting, nesting + 1);
          part = {
            depth: below.depth + 1,
            roots: 1,
            aliases: below.aliases + (selection.alias ? 1 : 0),
            fields: below.fields + 1,
          };
        } else if (selection.kind === Kind.INLINE_FRAGMENT) {
          part = measure(selection.selectionSet, visiting, nesting + 1);
        } else {
          const name = selection.name.value;
          if (visiting.has(name)) continue; // Standard rules reject fragment cycles.
          const fragment = fragments.get(name);
          if (!fragment) continue;
          const cached = memo.get(name);
          if (cached) part = cached;
          else {
            visiting.add(name);
            part = measure(fragment.selectionSet, visiting, nesting + 1);
            visiting.delete(name);
            memo.set(name, part);
          }
        }
        result.depth = Math.min(cap, Math.max(result.depth, part.depth));
        result.roots = Math.min(cap, result.roots + part.roots);
        result.aliases = Math.min(cap, result.aliases + part.aliases);
        result.fields = Math.min(cap, result.fields + part.fields);
      }
      return result;
    }
    return {
      OperationDefinition(node) {
        const shape = measure(node.selectionSet, new Set());
        const introspection = node.selectionSet.selections.every(
          (s) =>
            s.kind === Kind.FIELD &&
            ["__schema", "__type", "__typename"].includes(s.name.value),
        );
        if (shape.roots > limits.maxRootFields)
          context.reportError(
            new GraphQLError(
              `Query asks for more than ${limits.maxRootFields} root fields.`,
            ),
          );
        if (!introspection && shape.depth > limits.maxDepth)
          context.reportError(
            new GraphQLError(
              `Query is nested deeper than ${limits.maxDepth} levels.`,
            ),
          );
        if (shape.aliases > limits.maxAliases)
          context.reportError(
            new GraphQLError(
              `Query uses more than ${limits.maxAliases} aliases.`,
            ),
          );
        if (exhausted || shape.fields > maxFields)
          context.reportError(
            new GraphQLError(
              `Query expands to more than ${maxFields} fields or exceeds the validation budget.`,
            ),
          );
      },
    };
  };
}
