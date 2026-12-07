import type { ExamOptionDraft } from "@englow3/api";
import { Switch, View } from "react-native";

import { AppText, Row, TextField } from "@/ui/components";
import { colors, spacing } from "@/ui/theme";

import type { Field } from "./fields";

/** Text inputs for a list of fields; list fields take one item per line. As the web's Fields. */
export function Fields<Entry extends object>({
  fields,
  value,
  change,
  errors,
  prefix,
  disabled,
}: {
  fields: Field<Entry>[];
  value: Entry;
  change: (value: Entry) => void;
  errors: Record<string, string>;
  prefix: string;
  disabled?: boolean;
}) {
  return (
    <>
      {fields.map((field) => {
        const raw = value[field.key];
        const text = Array.isArray(raw)
          ? raw.join("\n")
          : typeof raw === "string"
            ? raw
            : "";
        return (
          <TextField
            key={field.key}
            label={`${field.vi}${field.required ? " *" : ""}`}
            hint={field.list ? "Mỗi mục trên một dòng." : undefined}
            value={text}
            multiline={field.multiline || field.list}
            editable={!disabled}
            error={errors[`${prefix}.${field.key}`]}
            autoCapitalize={field.list ? "none" : "sentences"}
            onChangeText={(next) =>
              change({
                ...value,
                [field.key]: field.list ? next.split("\n") : next,
              })
            }
          />
        );
      })}
    </>
  );
}

/** Answer options with a "correct" switch each; `single` keeps one switched on. */
export function OptionsEditor({
  options,
  change,
  error,
  disabled,
  single,
}: {
  options: ExamOptionDraft[];
  change: (value: ExamOptionDraft[]) => void;
  error?: string;
  disabled?: boolean;
  single?: boolean;
}) {
  return (
    <View>
      {options.map((option, index) => (
        <Row key={index} gap={spacing.sm} style={{ alignItems: "center" }}>
          <View style={{ flex: 1 }}>
            <TextField
              label={`Đáp án ${String.fromCharCode(65 + index)} *`}
              value={option.content}
              editable={!disabled}
              error={index === 0 ? error : undefined}
              onChangeText={(content) =>
                change(
                  options.map((item, j) =>
                    j === index ? { ...item, content } : item,
                  ),
                )
              }
            />
          </View>
          <View style={{ alignItems: "center" }}>
            <AppText variant="caption">Đúng</AppText>
            <Switch
              value={option.correct ?? false}
              disabled={disabled}
              trackColor={{ true: colors.success }}
              accessibilityLabel={`Đáp án ${String.fromCharCode(65 + index)} đúng`}
              onValueChange={(correct) =>
                change(
                  options.map((item, j) =>
                    j === index
                      ? { ...item, correct }
                      : single && correct
                        ? { ...item, correct: false }
                        : item,
                  ),
                )
              }
            />
          </View>
        </Row>
      ))}
    </View>
  );
}
