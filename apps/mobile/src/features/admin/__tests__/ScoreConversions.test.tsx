import { createQueryClient } from "@englow3/api";
import { QueryClientProvider } from "@tanstack/react-query";
import {
  fireEvent,
  render,
  screen,
  waitFor,
} from "@testing-library/react-native";

import ScoreConversionsScreen from "@/app/(app)/admin/score-conversions";

const mockGet = jest.fn();
const mockPost = jest.fn();
const mockRedirect = jest.fn();
let mockRole = "ADMIN";

jest.mock("@/lib/api/client", () => ({
  api: {
    GET: (...args: unknown[]) => mockGet(...args),
    POST: (...args: unknown[]) => mockPost(...args),
  },
}));
jest.mock("@/features/auth/AuthProvider", () => ({
  useAuth: () => ({ me: { id: "u-1", role: mockRole } }),
}));
jest.mock("expo-router", () => ({
  Stack: { Screen: () => null },
  Redirect: (props: unknown) => {
    mockRedirect(props);
    return null;
  },
}));

/** The pair the client settles to, as the package's `unwrap` reads it. */
const answer = (status: number, body?: unknown) => ({
  [status < 400 ? "data" : "error"]: body,
  response: new Response(null, { status }),
});

const row = (id: number, over: Record<string, unknown> = {}) => ({
  id,
  sectionType: "LISTENING",
  rawScoreFrom: 0,
  rawScoreTo: 5,
  convertedScore: 5,
  effectiveFrom: "2026-01-01",
  sourceReference: "ETS 2026",
  ...over,
});

const RANGES = JSON.stringify([
  { sectionType: "LISTENING", rawScoreFrom: 0, rawScoreTo: 100 },
  { sectionType: "READING", rawScoreFrom: 0, rawScoreTo: 100 },
]);

let client = createQueryClient();

async function renderScreen() {
  await render(
    <QueryClientProvider client={client}>
      <ScoreConversionsScreen />
    </QueryClientProvider>,
  );
}

/** Fills the form the way an administrator would, and presses publish. */
async function publish(ranges = RANGES) {
  // The source comes before the ranges, and both start empty.
  await fireEvent.changeText(screen.getAllByDisplayValue("")[0]!, "ETS");
  await fireEvent.changeText(
    screen.getByPlaceholderText(/sectionType/),
    ranges,
  );
  await fireEvent.press(screen.getByText("Xuất bản bảng quy đổi"));
}

beforeEach(() => {
  mockRole = "ADMIN";
  client = createQueryClient();
  mockRedirect.mockReset();
  mockGet.mockReset().mockImplementation(async () => answer(200, [row(1)]));
  mockPost.mockReset();
});
afterEach(() => client.clear());

describe("ScoreConversionsScreen", () => {
  it("reads every version of the table, once", async () => {
    await renderScreen();

    expect(await screen.findByText("ETS 2026")).toBeTruthy();
    expect(mockGet).toHaveBeenCalledTimes(1);
    expect(mockGet).toHaveBeenCalledWith(
      "/api/admin/exam-score-conversions/toeic",
      { signal: expect.any(AbortSignal) },
    );
  });

  it("leaves staff on the hub: the screen is for administrators", async () => {
    mockRole = "STAFF";
    await renderScreen();

    expect(mockRedirect).toHaveBeenCalledWith({ href: "/admin" });
    expect(mockGet).not.toHaveBeenCalled();
  });

  it("says there is none when there is none", async () => {
    mockGet.mockImplementation(async () => answer(200, []));
    await renderScreen();

    expect(await screen.findByText("Chưa có bảng TOEIC")).toBeTruthy();
  });

  it("offers a retry when it cannot be read", async () => {
    mockGet.mockImplementationOnce(async () => answer(503));
    await renderScreen();

    await fireEvent.press(await screen.findByText("Thử lại"));

    expect(await screen.findByText("Hiệu lực từ 2026-01-01")).toBeTruthy();
    expect(mockGet).toHaveBeenCalledTimes(2);
  });

  it("publishes the ranges as typed and shows the answer without a second read", async () => {
    mockPost.mockResolvedValue(
      answer(200, [
        row(1),
        row(2, { effectiveFrom: "2026-06-01", sourceReference: "ETS 2027" }),
      ]),
    );
    await renderScreen();
    await screen.findByText("ETS 2026");

    await publish();

    expect(await screen.findByText("ETS 2027")).toBeTruthy();
    expect(screen.getByText("Đã xuất bản bảng quy đổi.")).toBeTruthy();
    expect(mockPost).toHaveBeenCalledWith(
      "/api/admin/exam-score-conversions/toeic",
      {
        body: {
          effectiveFrom: new Date().toISOString().slice(0, 10),
          sourceReference: "ETS",
          rows: JSON.parse(RANGES),
        },
      },
    );
    expect(mockGet).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["SCORE_TABLE_EXISTS", "Ngày này đã có bảng. Chọn ngày hiệu lực mới hơn."],
    [
      "TOEIC_CONVERSION_INVALID",
      "Hai kỹ năng phải phủ đủ 0–100 câu đúng, không trùng dải; điểm tăng dần từ 5–495 theo bước 5.",
    ],
    ["DATA_CONFLICT", "Thao tác trùng với dữ liệu đã có. Tải lại rồi thử lại."],
    [
      "SOMETHING_ELSE",
      "Thao tác không thực hiện được ở trạng thái hiện tại. Tải lại để xem trạng thái mới nhất.",
    ],
  ])("explains %s", async (code, message) => {
    mockPost.mockResolvedValue(answer(409, { code }));
    await renderScreen();
    await screen.findByText("ETS 2026");

    await publish();

    expect(await screen.findByText(message)).toBeTruthy();
  });

  it("keeps the connection sentence for a failure that got no answer", async () => {
    mockPost.mockRejectedValue(new TypeError("Network request failed"));
    await renderScreen();
    await screen.findByText("ETS 2026");

    await publish();

    expect(
      await screen.findByText(
        "Không lưu được cấu hình. Kiểm tra nguồn, ngày hiệu lực và kết nối.",
      ),
    ).toBeTruthy();
  });

  it("says so, and sends nothing, for ranges that are not JSON or not enough", async () => {
    await renderScreen();
    await screen.findByText("ETS 2026");

    await publish("not json");
    expect(await screen.findByText("Mảng JSON chưa hợp lệ.")).toBeTruthy();

    await fireEvent.changeText(
      screen.getByPlaceholderText(/sectionType/),
      "[]",
    );
    await fireEvent.press(screen.getByText("Xuất bản bảng quy đổi"));
    await waitFor(() =>
      expect(
        screen.getByText("Cần 2–202 dải điểm cho hai kỹ năng."),
      ).toBeTruthy(),
    );
    expect(mockPost).not.toHaveBeenCalled();
  });
});
