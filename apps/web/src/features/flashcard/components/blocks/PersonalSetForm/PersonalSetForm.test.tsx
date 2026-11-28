import { MantineProvider } from "@mantine/core";
import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { FlashcardSetVisibility } from "@/lib/graphql/generated";
import { theme } from "@/lib/mantine/theme";
import { LanguageProvider } from "@/shared/context/LanguageContext";
import {
  EMPTY_PERSONAL_CARD,
  toPersonalSetInput,
  type PersonalSetValues,
} from "../../../personalSetSchema";
import { PersonalSetForm } from "./index";

const NEW_SET: PersonalSetValues = {
  name: "",
  description: "",
  topic: "",
  targetLevel: "",
  visibility: FlashcardSetVisibility.PRIVATE,
  friendIds: [],
  cards: [{ ...EMPTY_PERSONAL_CARD }],
};

function renderForm(
  props: Partial<Parameters<typeof PersonalSetForm>[0]> = {},
) {
  const onSubmit = vi.fn().mockResolvedValue(undefined);
  render(
    <MantineProvider theme={theme} env="test">
      <LanguageProvider>
        <PersonalSetForm
          mode="create"
          defaultValues={NEW_SET}
          friends={[{ id: "u2", displayName: "Lan" }]}
          friendsLoading={false}
          topicSuggestions={["Travel"]}
          submitting={false}
          onSubmit={onSubmit}
          {...props}
        />
      </LanguageProvider>
    </MantineProvider>,
  );
  return { onSubmit };
}

const type = (name: RegExp, value: string) =>
  fireEvent.change(screen.getByLabelText(name, { selector: "input" }), {
    target: { value },
  });
const submit = () =>
  fireEvent.click(screen.getByRole("button", { name: "Tạo bộ thẻ" }));

describe("PersonalSetForm", () => {
  it("creates a private set with its first card, trimmed", async () => {
    const { onSubmit } = renderForm();
    type(/Tên bộ thẻ/, "  Airport words ");
    type(/Chủ đề/, "Travel");
    type(/Từ \/ cụm từ/, " boarding pass ");
    type(/Nghĩa tiếng Việt/, "thẻ lên máy bay");

    submit();

    await waitFor(() => expect(onSubmit).toHaveBeenCalledTimes(1));
    const values = onSubmit.mock.calls[0][0] as PersonalSetValues;
    expect(values.name).toBe("Airport words");
    expect(values.visibility).toBe(FlashcardSetVisibility.PRIVATE);
    expect(values.cards[0].lemma).toBe("boarding pass");
  });

  it("asks for a term and a meaning on every card", async () => {
    const { onSubmit } = renderForm();
    type(/Tên bộ thẻ/, "Airport words");
    type(/Chủ đề/, "Travel");

    submit();

    expect(await screen.findByText("Nhập từ hoặc cụm từ.")).toBeInTheDocument();
    expect(screen.getByText("Nhập nghĩa tiếng Việt.")).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("will not share with selected friends until one is chosen", async () => {
    const { onSubmit } = renderForm({
      defaultValues: {
        ...NEW_SET,
        name: "Airport words",
        topic: "Travel",
        visibility: FlashcardSetVisibility.SELECTED_FRIENDS,
        cards: [],
      },
    });

    submit();

    expect(
      await screen.findByText(
        "Chọn ít nhất một người bạn được xem bộ thẻ này.",
      ),
    ).toBeInTheDocument();
    expect(onSubmit).not.toHaveBeenCalled();
  });

  it("points to finding friends when there is nobody to share with", () => {
    renderForm({
      friends: [],
      defaultValues: {
        ...NEW_SET,
        visibility: FlashcardSetVisibility.SELECTED_FRIENDS,
      },
    });

    expect(screen.getByRole("link", { name: "Tìm bạn" })).toHaveAttribute(
      "href",
      "/friends",
    );
  });

  it("does not offer card fields once the set exists", () => {
    renderForm({ mode: "edit", defaultValues: { ...NEW_SET, cards: [] } });

    expect(
      screen.queryByRole("button", { name: "Thêm thẻ" }),
    ).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Lưu thay đổi" }),
    ).toBeInTheDocument();
  });
});

describe("toPersonalSetInput", () => {
  const values: PersonalSetValues = {
    ...NEW_SET,
    name: "Airport words",
    topic: "Travel",
    visibility: FlashcardSetVisibility.PUBLIC,
    friendIds: ["u2"],
    cards: [{ ...EMPTY_PERSONAL_CARD, lemma: "gate", definitionVi: "cổng" }],
  };

  it("drops friends picked before switching away from selected friends", () => {
    expect(toPersonalSetInput(values, null).friendIds).toEqual([]);
    expect(
      toPersonalSetInput(
        { ...values, visibility: FlashcardSetVisibility.SELECTED_FRIENDS },
        null,
      ).friendIds,
    ).toEqual(["u2"]);
  });

  it("sends cards on create only, and blank extras as null", () => {
    const created = toPersonalSetInput(values, null);
    expect(created.cards?.[0]).toMatchObject({
      lemma: "gate",
      definitionVi: "cổng",
      ipaUs: null,
      exampleSentence: null,
    });
    expect(created.targetLevel).toBeNull();

    const edited = toPersonalSetInput(values, 7);
    expect(edited.cards).toBeNull();
    expect(edited.version).toBe(7);
  });
});
