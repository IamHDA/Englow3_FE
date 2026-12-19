import { createQueryClient, type ExamSectionDraft } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import { fireEvent, render, screen } from "@testing-library/react-native";
import type { ReactElement } from "react";

import { OptionPicker } from "@/ui/OptionPicker";

import { blankPart, blankQuestion, newSection, normalizeExam } from "../exam";
import { ExamTree } from "../ExamTree";

jest.mock("expo-document-picker", () => ({
  getDocumentAsync: jest.fn(),
}));
// The media uploads inside the tree send nothing here.
jest.mock("@/lib/api/client", () => ({ api: {} }));

const client = createQueryClient();
const renderTree = (tree: ReactElement) =>
  render(<QueryClientProvider client={client}>{tree}</QueryClientProvider>);
afterEach(() => client.clear());

function oneQuestionExam(): ExamSectionDraft[] {
  return normalizeExam([
    {
      ...newSection([]),
      parts: [
        {
          ...blankPart(),
          title: "Passage 1",
          questionSets: [
            {
              ...blankPart().questionSets[0]!,
              questions: [blankQuestion("READING")],
            },
          ],
        },
      ],
    },
  ]);
}

describe("ExamTree", () => {
  it("adds a Reading section with one part to an empty exam", async () => {
    const change = jest.fn();
    await renderTree(<ExamTree sections={[]} change={change} errors={{}} />);

    await fireEvent.press(screen.getByText("Thêm kỹ năng"));

    const [sections] = change.mock.calls[0] as [ExamSectionDraft[]];
    expect(sections).toHaveLength(1);
    expect(sections[0]?.sectionType).toBe("READING");
    expect(sections[0]?.parts).toHaveLength(1);
  });

  it("asks for media only once the exam is saved", async () => {
    await renderTree(
      <ExamTree sections={oneQuestionExam()} change={jest.fn()} errors={{}} />,
    );
    expect(
      screen.getAllByText("Lưu nháp đề trước khi thêm media.").length,
    ).toBeGreaterThan(0);
  });

  it("switches a question to a gap and shows where its spellings go", async () => {
    const change = jest.fn();
    await renderTree(
      <ExamTree sections={oneQuestionExam()} change={change} errors={{}} />,
    );

    await fireEvent.press(screen.getByText("Điền từ"));

    const [sections] = change.mock.calls[0] as [ExamSectionDraft[]];
    const question = sections[0]?.parts[0]?.questionSets[0]?.questions[0];
    expect(question?.questionType).toBe("TEXT_ENTRY");
    expect(question?.options).toEqual([]);
    expect(question?.acceptedAnswers).toHaveLength(1);
  });

  it("only offers a Writing section the written response, and asks for its task type", async () => {
    const writing: ExamSectionDraft[] = normalizeExam([
      {
        ...newSection([newSection([]), newSection([newSection([])])]),
        parts: [
          {
            ...blankPart(),
            title: "Task",
            questionSets: [
              {
                ...blankPart().questionSets[0]!,
                questions: [blankQuestion("WRITING")],
              },
            ],
          },
        ],
      },
    ]);
    await renderTree(
      <ExamTree
        sections={writing}
        change={jest.fn()}
        errors={{
          "content.sections[0].parts[0].questionSets[0].questions[0].taskType":
            "Chọn Task 1 hoặc Task 2 cho bài viết.",
          "content.sections[0].timeLimitSeconds":
            "Phần Writing/Speaking cần thời gian riêng (giây).",
        }}
      />,
    );
    expect(screen.getByText("Bài viết tự luận")).toBeTruthy();
    expect(screen.queryByText("Điền từ")).toBeNull();
    expect(screen.queryByText("Trả lời bằng ghi âm")).toBeNull();
    expect(screen.getByText("Task 1 (mô tả biểu đồ, thư)")).toBeTruthy();
    expect(screen.getByText("Task 2 (bài luận)")).toBeTruthy();
    expect(screen.getByText("Số từ tối thiểu (tùy chọn, 1–1000)")).toBeTruthy();
    expect(
      screen.getByText("Chọn Task 1 hoặc Task 2 cho bài viết."),
    ).toBeTruthy();
    expect(
      screen.getByText(/Phần Writing\/Speaking cần thời gian riêng/),
    ).toBeTruthy();
  });

  it("picks the task type of a spoken response without a word minimum", async () => {
    const change = jest.fn();
    const speaking: ExamSectionDraft[] = normalizeExam([
      {
        ...newSection([newSection([]), newSection([newSection([])])]),
        sectionType: "SPEAKING",
        parts: [
          {
            ...blankPart(),
            title: "Interview",
            questionSets: [
              {
                ...blankPart().questionSets[0]!,
                questions: [blankQuestion("SPEAKING")],
              },
            ],
          },
        ],
      },
    ]);
    await renderTree(
      <ExamTree sections={speaking} change={change} errors={{}} />,
    );
    expect(screen.queryByText(/Số từ tối thiểu/)).toBeNull();

    await fireEvent.press(screen.getByText("Part 2 (bài nói dài)"));

    const [sections] = change.mock.calls[0] as [ExamSectionDraft[]];
    expect(sections[0]?.parts[0]?.questionSets[0]?.questions[0]?.taskType).toBe(
      "PART_2",
    );
  });

  it("shows a field's error from validation", async () => {
    await renderTree(
      <ExamTree
        sections={oneQuestionExam()}
        change={jest.fn()}
        errors={{
          "content.sections[0].parts[0].questionSets[0].questions[0].content":
            "Vui lòng nhập trường này.",
        }}
      />,
    );
    expect(screen.getByText("Vui lòng nhập trường này.")).toBeTruthy();
  });
});

describe("OptionPicker", () => {
  it("shows the pick and changes it from the list", async () => {
    const onChange = jest.fn();
    await renderTree(
      <OptionPicker
        label="Đề Listening + Reading"
        value="a"
        options={[
          { value: "a", label: "Paper A" },
          { value: "b", label: "Paper B" },
        ]}
        onChange={onChange}
      />,
    );
    expect(screen.getByText("Paper A")).toBeTruthy();

    await fireEvent.press(screen.getByLabelText("Đề Listening + Reading"));
    await fireEvent.press(screen.getByText("Paper B"));

    expect(onChange).toHaveBeenCalledWith("b");
  });
});
