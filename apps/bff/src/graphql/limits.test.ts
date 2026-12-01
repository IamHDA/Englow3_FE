import { buildSchema, parse, validate } from "graphql";
import { describe, expect, it } from "vitest";

import { queryLimitRule } from "./limits.js";

const schema = buildSchema(`
  type Node { id: ID!, child: Node }
  type Query { node: Node, health: String }
`);

const limits = { maxDepth: 3, maxRootFields: 2, maxAliases: 2 };
const errorsFor = (query: string) =>
  validate(schema, parse(query), [queryLimitRule(limits)]).map(
    (e) => e.message,
  );

describe("queryLimitRule", () => {
  it("counts root fields inside fragments", () => {
    expect(
      errorsFor(
        "{ ...A } fragment A on Query { health ... on Query { node { id } health } }",
      ),
    ).toContain("Query asks for more than 2 root fields.");
  });

  it("bounds exponentially expanded fragments", () => {
    const fragments = ["fragment F0 on Node { id }"];
    for (let i = 1; i <= 60; i++)
      fragments.push(`fragment F${i} on Node { ...F${i - 1} ...F${i - 1} }`);
    expect(errorsFor(`{ node { ...F60 } } ${fragments.join("\n")}`)).toContain(
      "Query expands to more than 5000 fields or exceeds the validation budget.",
    );
  });

  it("counts aliases each time a fragment is expanded", () => {
    expect(
      errorsFor("{ node { ...F ...F ...F } } fragment F on Node { a: id }"),
    ).toContain("Query uses more than 2 aliases.");
  });
  it("lets an ordinary query through", () => {
    expect(errorsFor("{ node { child { id } } health }")).toEqual([]);
  });

  it("refuses a query nested past the limit, also through fragments", () => {
    expect(errorsFor("{ node { child { child { id } } } }")).toEqual([
      "Query is nested deeper than 3 levels.",
    ]);
    expect(
      errorsFor(
        "fragment F on Node { child { child { id } } } { node { ...F } }",
      ),
    ).toHaveLength(1);
  });

  it("refuses one request fanned out into many root fields or aliases", () => {
    expect(errorsFor("{ a: health b: health c: health }")).toEqual([
      "Query asks for more than 2 root fields.",
      "Query uses more than 2 aliases.",
    ]);
  });

  // Code generation asks a running server for its schema with the standard
  // introspection query, which is nested far deeper than the limit.
  it("lets an introspection query through however deep it nests", () => {
    const nested =
      "{ __schema { types { fields { type { ofType { ofType { ofType { ofType { name } } } } } } } } }";

    expect(errorsFor(nested)).toEqual([]);
    expect(errorsFor('{ __type(name: "Node") { name } }')).toEqual([]);
  });

  it("does not loop on a fragment that spreads itself", () => {
    expect(() =>
      errorsFor("fragment F on Node { child { ...F } } { node { ...F } }"),
    ).not.toThrow();
  });
});
