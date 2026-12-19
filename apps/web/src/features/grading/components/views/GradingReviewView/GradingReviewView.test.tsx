import {
  act,
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { createQueryClient, type Grading } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { QueryClientProvider } from "@tanstack/react-query";
import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { gradingCriteria } from "@englow3/contracts";
import { AuthContext } from "@/features/auth/context";
import { theme } from "@/lib/mantine/theme";
import {
  LanguageProvider,
  preloadEnglish,
} from "@/shared/context/LanguageContext";
import { GradingReviewView } from "./index";

const mocks = vi.hoisted(() => ({ get: vi.fn(), post: vi.fn() }));
vi.mock("@/lib/api/client", () => ({
  api: { GET: mocks.get, POST: mocks.post },
}));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});
const client = createQueryClient();
const actor = "actor-1";
function grading(skill: "WRITING" | "SPEAKING" = "WRITING"): Grading {
  return {
    id: "grade-1",
    answerId: "answer-1",
    submittedBy: "learner-1",
    skill,
    status: "NEEDS_REVIEW",
    revision: 1,
    promptSnapshot: JSON.stringify({
      prompt: "Describe a memorable journey.",
      rubricNotes: "Use the four criteria.",
      sampleAnswer: "A sample answer.",
    }),
    answerText: skill === "WRITING" ? "A journey with my family." : null,
    audioUrl: skill === "SPEAKING" ? "/sample.wav" : null,
    report: JSON.stringify({
      criteria: gradingCriteria[skill].map((key) => ({
        key,
        score: 6.5,
        feedback: `Evidence for ${key}`,
      })),
      summary: "Overall feedback.",
    }),
    transcript: skill === "SPEAKING" ? "Original transcript." : null,
    overall: null,
    assignedTo: actor,
    reviewerId: null,
    note: null,
    createdAt: "2026-12-03T10:00:00Z",
    gradedAt: null,
  };
}
async function openReview(item = grading(), admin = true) {
  const onChanged = vi.fn(),
    onClose = vi.fn();
  const result = render(
    <QueryClientProvider client={client}>
      <MantineProvider theme={theme} env="test">
        <LanguageProvider>
          <AuthContext.Provider
            value={{
              session: {
                userId: actor,
                email: null,
                role: admin ? "ADMIN" : "STAFF",
              },
              isSigningOut: false,
              signOut: async () => {},
            }}
          >
            <GradingReviewView
              grading={item}
              actor={actor}
              admin={admin}
              onChanged={onChanged}
              onClose={onClose}
            />
          </AuthContext.Provider>
        </LanguageProvider>
      </MantineProvider>
    </QueryClientProvider>,
  );
  await act(async () => {});
  return { ...result, onChanged, onClose };
}
beforeEach(() => {
  localStorage.clear();
  localStorage.setItem("englow3_lang", "vi");
  mocks.get.mockReset();
  mocks.post.mockReset();
});
afterEach(() => {
  vi.restoreAllMocks();
  client.clear();
});

describe("grading review form", () => {
  it("asks the AI for a draft and fills the form as soon as it arrives", async () => {
    const base = { ...grading(), report: null };
    const draft = {
      report: grading().report as string,
      overall: 6.5,
      transcript: null,
      draftedAt: "2026-12-18T10:05:00Z",
    };
    mocks.post.mockResolvedValueOnce(answer(200, base));
    mocks.get.mockResolvedValue(answer(200, { ...base, aiDraft: draft }));
    await openReview(base);

    await userEvent.click(
      screen.getByRole("button", { name: "Nhờ AI chấm nháp" }),
    );

    expect(mocks.post).toHaveBeenCalledWith(
      "/api/admin/gradings/{id}/ai-draft",
      { params: { path: { id: "grade-1" } }, body: { revision: 1 } },
    );
    await screen.findByRole("button", { name: "Dùng bản nháp AI" });
    await waitFor(() =>
      expect(
        (screen.getByLabelText(/Nhận xét tổng quát/) as HTMLTextAreaElement)
          .value,
      ).toBe("Overall feedback."),
    );
    expect((screen.getByLabelText(/Lý do/) as HTMLTextAreaElement).value).toBe(
      "",
    );
  });

  it("does not overwrite what the teacher typed while the AI was drafting", async () => {
    const base = { ...grading(), report: null };
    const draft = {
      report: grading().report as string,
      overall: 6.5,
      transcript: null,
      draftedAt: "2026-12-18T10:05:00Z",
    };
    let release: () => void = () => {};
    mocks.post.mockResolvedValueOnce(answer(200, base));
    mocks.get.mockReturnValue(
      new Promise((resolve) => {
        release = () => resolve(answer(200, { ...base, aiDraft: draft }));
      }),
    );
    await openReview(base);

    await userEvent.click(
      screen.getByRole("button", { name: "Nhờ AI chấm nháp" }),
    );
    await userEvent.type(screen.getByLabelText(/Nhận xét tổng quát/), "mine");
    await act(async () => release());
    const use = await screen.findByRole("button", { name: "Dùng bản nháp AI" });

    expect(
      (screen.getByLabelText(/Nhận xét tổng quát/) as HTMLTextAreaElement)
        .value,
    ).toBe("mine");
    await userEvent.click(use);
    expect(
      (screen.getByLabelText(/Nhận xét tổng quát/) as HTMLTextAreaElement)
        .value,
    ).toBe("Overall feedback.");
  });

  it("says so when the AI is switched off and keeps the button for later", async () => {
    const base = { ...grading(), report: null };
    mocks.post.mockResolvedValueOnce(
      answer(409, { code: "AI_UNAVAILABLE", message: "off" }),
    );
    await openReview(base);

    await userEvent.click(
      screen.getByRole("button", { name: "Nhờ AI chấm nháp" }),
    );

    expect(await screen.findByText(/AI đang tắt/)).toBeTruthy();
    expect(
      screen.getByRole("button", { name: "Nhờ AI chấm nháp" }),
    ).toBeTruthy();
  });

  it("starts from the AI draft, says so, and leaves the reason to the teacher", async () => {
    const base = grading();
    await openReview({
      ...base,
      report: null,
      aiDraft: {
        report: base.report as string,
        overall: 6.5,
        transcript: null,
        draftedAt: "2026-12-03T10:05:00Z",
      },
    });

    expect(screen.getByText(/AI đã chấm nháp 6\.5\/9/)).toBeTruthy();
    expect(
      (screen.getByLabelText(/Nhận xét tổng quát/) as HTMLTextAreaElement)
        .value,
    ).toBe("Overall feedback.");
    expect((screen.getByLabelText(/Lý do/) as HTMLTextAreaElement).value).toBe(
      "",
    );
  });

  it("shows the task prompt from the snapshot the backend stores", async () => {
    await openReview({
      ...grading("SPEAKING"),
      promptSnapshot: JSON.stringify({
        prompt: "Describe a creative activity you enjoy.",
        taskType: "SPEAKING_PART_2",
        rubricNotes: "Use the four criteria.",
      }),
    });
    expect(
      screen.getByText("Describe a creative activity you enjoy."),
    ).toBeVisible();
  });
  it("keeps an empty score distinct from zero and blocks an incomplete review", async () => {
    const user = userEvent.setup();
    await openReview();
    const score = screen.getByLabelText("Điểm tiêu chí: Đáp ứng đề bài");
    await user.clear(score);
    await user.type(
      screen.getByLabelText(/Lý do \/ ghi chú đánh giá/),
      "Checked the evidence.",
    );
    await user.click(screen.getByRole("button", { name: "Hoàn tất đánh giá" }));
    expect(score).toHaveValue("");
    expect(
      await screen.findByText("Điểm từ 0–9, theo bước 0,5."),
    ).toBeVisible();
    expect(mocks.post).not.toHaveBeenCalled();
  });
  it("saves a real zero with the current revision and prevents duplicate submissions", async () => {
    let finish!: (value: ReturnType<typeof answer>) => void;
    mocks.post.mockReturnValue(
      new Promise<ReturnType<typeof answer>>((resolve) => {
        finish = resolve;
      }),
    );
    const user = userEvent.setup();
    const item = grading();
    const { onChanged } = await openReview(item);
    const score = screen.getByLabelText("Điểm tiêu chí: Đáp ứng đề bài");
    await user.clear(score);
    await user.type(score, "0");
    await user.type(
      screen.getByLabelText(/Lý do \/ ghi chú đánh giá/),
      " Reviewed with evidence. ",
    );
    const submit = screen.getByRole("button", { name: "Hoàn tất đánh giá" });
    fireEvent.click(submit);
    fireEvent.click(submit);
    await waitFor(() => expect(mocks.post).toHaveBeenCalledTimes(1));
    const [path, options] = mocks.post.mock.calls[0]!;
    expect(path).toBe("/api/admin/gradings/{id}/review");
    expect(options.params).toEqual({ path: { id: "grade-1" } });
    expect(options.body).toMatchObject({
      revision: 1,
      note: "Reviewed with evidence.",
    });
    expect(JSON.parse(options.body.report).criteria[0].score).toBe(0);
    expect(screen.getByRole("button", { name: "Đóng" })).toBeDisabled();
    const completed = { ...item, revision: 2, status: "COMPLETED" as const };
    await act(async () => finish(answer(200, completed)));
    await waitFor(() => expect(onChanged).toHaveBeenCalledWith(completed));
    expect(mocks.post).toHaveBeenCalledTimes(1);
    expect(
      localStorage.getItem("englow3-form:actor-1:exam-grading:grade-1:1"),
    ).toBeNull();
  });
  it("keeps feedback after a concurrent update and uses the correction endpoint", async () => {
    mocks.post.mockResolvedValue(answer(409, { code: "CONTENT_CHANGED" }));
    const user = userEvent.setup();
    await openReview({
      ...grading(),
      status: "COMPLETED",
      revision: 4,
      overall: 6.5,
    });
    await user.type(
      screen.getByLabelText(/Lý do \/ ghi chú đánh giá/),
      "Correction with evidence.",
    );
    await user.click(
      screen.getByRole("button", { name: "Lưu phiên bản sửa điểm" }),
    );
    expect(await screen.findByText(/Bài hoặc điểm đã thay đổi/)).toBeVisible();
    expect(screen.getByLabelText(/Lý do \/ ghi chú đánh giá/)).toHaveValue(
      "Correction with evidence.",
    );
    expect(mocks.post).toHaveBeenCalledWith(
      "/api/admin/gradings/{id}/correct",
      expect.objectContaining({
        params: { path: { id: "grade-1" } },
        body: expect.objectContaining({ revision: 4 }),
      }),
    );
  });
  it("restores an unfinished draft including an empty score and guards closing", async () => {
    const user = userEvent.setup();
    const first = await openReview();
    await user.clear(screen.getByLabelText("Điểm tiêu chí: Đáp ứng đề bài"));
    await user.type(
      screen.getByLabelText(/Lý do \/ ghi chú đánh giá/),
      "Unfinished note.",
    );
    await waitFor(() =>
      expect(
        localStorage.getItem("englow3-form:actor-1:exam-grading:grade-1:1"),
      ).toContain('"score":""'),
    );
    first.unmount();
    const { onClose } = await openReview();
    expect(await screen.findByText(/Đã khôi phục phần nhận xét/)).toBeVisible();
    expect(screen.getByLabelText("Điểm tiêu chí: Đáp ứng đề bài")).toHaveValue(
      "",
    );
    expect(screen.getByLabelText(/Lý do \/ ghi chú đánh giá/)).toHaveValue(
      "Unfinished note.",
    );
    const confirmation = vi.spyOn(window, "confirm").mockReturnValue(false);
    await user.click(screen.getByRole("button", { name: "Đóng" }));
    expect(confirmation).toHaveBeenCalled();
    expect(onClose).not.toHaveBeenCalled();
    confirmation.mockReturnValue(true);
    await user.click(screen.getByRole("button", { name: "Đóng" }));
    expect(onClose).toHaveBeenCalledOnce();
  });
  it("saves the checked Speaking transcript", async () => {
    const item = grading("SPEAKING");
    mocks.post.mockResolvedValue(
      answer(200, { ...item, status: "COMPLETED", revision: 2 }),
    );
    const user = userEvent.setup();
    await openReview(item);
    await user.clear(screen.getByLabelText("Bản chép lời đã kiểm tra"));
    await user.type(
      screen.getByLabelText("Bản chép lời đã kiểm tra"),
      "Checked spoken answer.",
    );
    await user.type(
      screen.getByLabelText(/Lý do \/ ghi chú đánh giá/),
      "Listened to the recording.",
    );
    await user.click(screen.getByRole("button", { name: "Hoàn tất đánh giá" }));
    await waitFor(() =>
      expect(mocks.post).toHaveBeenCalledWith(
        "/api/admin/gradings/{id}/review",
        expect.objectContaining({
          body: expect.objectContaining({
            transcript: "Checked spoken answer.",
          }),
        }),
      ),
    );
  });
  it("keeps a completed submission read-only for staff", async () => {
    await openReview({ ...grading(), status: "COMPLETED" }, false);
    expect(
      screen.getByLabelText("Điểm tiêu chí: Đáp ứng đề bài"),
    ).toBeDisabled();
    expect(screen.getByLabelText(/Lý do \/ ghi chú đánh giá/)).toBeDisabled();
    expect(
      screen.queryByRole("button", { name: "Hoàn tất đánh giá" }),
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Lưu phiên bản sửa điểm" }),
    ).not.toBeInTheDocument();
  });
  it("loads reviewers only on demand and submits assignment concurrency fields", async () => {
    const item = grading();
    mocks.get.mockResolvedValue(
      answer(200, [{ id: actor, displayName: "Current teacher" }]),
    );
    mocks.post.mockResolvedValue(answer(200, { ...item, revision: 2 }));
    const user = userEvent.setup();
    const { onChanged } = await openReview(item);
    expect(mocks.get).not.toHaveBeenCalled();
    expect(mocks.post).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "Phân công" }));
    await screen.findByRole("combobox", { name: "Giáo viên" });
    await user.click(screen.getByRole("button", { name: "Áp dụng phân công" }));
    await waitFor(() => expect(onChanged).toHaveBeenCalled());
    expect(mocks.get).toHaveBeenCalledWith(
      "/api/admin/gradings/reviewers",
      expect.anything(),
    );
    expect(mocks.post).toHaveBeenCalledWith(
      "/api/admin/gradings/{id}/assign",
      expect.objectContaining({
        params: { path: { id: "grade-1" } },
        body: expect.objectContaining({
          revision: 1,
          expectedAssignee: actor,
          reviewer: actor,
        }),
      }),
    );
  });
  it("renders English criteria and validates an unscored submission in English", async () => {
    await preloadEnglish();
    localStorage.setItem("englow3_lang", "en");
    const user = userEvent.setup();
    await openReview({ ...grading(), report: null });
    expect(screen.getByLabelText("Criterion score: Task response")).toHaveValue(
      "",
    );
    await user.click(screen.getByRole("button", { name: "Complete review" }));
    expect(
      await screen.findByText(/Enter feedback, a reason and all four scores/),
    ).toBeVisible();
    expect(mocks.post).not.toHaveBeenCalled();
  });
  it("retries a failed reviewer list and retains the form after an assignment conflict", async () => {
    mocks.get
      .mockRejectedValueOnce(new TypeError("Failed to fetch"))
      .mockResolvedValueOnce(
        answer(200, [{ id: actor, displayName: "Current teacher" }]),
      );
    mocks.post.mockResolvedValueOnce(answer(409, { code: "CONTENT_CHANGED" }));
    const user = userEvent.setup();
    const { onChanged } = await openReview();
    await user.click(screen.getByRole("button", { name: "Phân công" }));
    expect(
      await screen.findByText("Không tải được danh sách giáo viên."),
    ).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Thử lại" }));
    await screen.findByRole("combobox", { name: "Giáo viên" });
    await user.click(screen.getByRole("button", { name: "Áp dụng phân công" }));
    expect(
      await screen.findByText(/Bài đã thay đổi. Đóng và mở lại bài/),
    ).toBeVisible();
    expect(onChanged).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "Huỷ" }));
    expect(screen.getByLabelText("Nhận xét tổng quát")).toHaveValue(
      "Overall feedback.",
    );
  });
});
