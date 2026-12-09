import { ApiError } from "@englow3/api";
import { MantineProvider } from "@mantine/core";
import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SittingAlerts, type SittingAlertsProps } from "./index";

vi.mock("@/shared/hooks/useLanguage", () => ({
  useLanguage: () => ({ isVi: true }),
}));

function renderAlerts(props: Partial<SittingAlertsProps>) {
  render(
    <MantineProvider>
      <SittingAlerts
        autosaveStatus="idle"
        autosaveFailure={null}
        onRetrySave={vi.fn()}
        onReloadDraft={vi.fn()}
        submissionFailed={false}
        submitFailure={null}
        submitting={false}
        onRetrySubmit={vi.fn()}
        expired={false}
        onGetResult={vi.fn()}
        {...props}
      />
    </MantineProvider>,
  );
}

describe("SittingAlerts", () => {
  it("asks to check the connection only when the submission got no answer", () => {
    renderAlerts({
      submissionFailed: true,
      submitFailure: new TypeError("Failed to fetch"),
    });

    expect(
      screen.getByText(/kiểm tra kết nối rồi nộp lại/),
    ).toBeInTheDocument();
  });

  it("says what the server answered, with its code, instead of blaming the connection", () => {
    renderAlerts({
      submissionFailed: true,
      submitFailure: new ApiError({
        status: 409,
        code: "ATTEMPT_NOT_IN_PROGRESS",
      }),
    });

    expect(screen.getByRole("alert")).toHaveTextContent(
      /Chưa nộp được bài\. Lượt thi này đã kết thúc.*ATTEMPT_NOT_IN_PROGRESS/,
    );
    expect(screen.queryByText(/kết nối/)).toBeNull();
  });

  it("does not offer to retry a save the server refuses for good", () => {
    renderAlerts({
      autosaveStatus: "error",
      autosaveFailure: new ApiError({ status: 409, code: "ATTEMPT_EXPIRED" }),
    });

    expect(screen.getByText(/Lượt thi đã hết giờ/)).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Thử lại/ })).toBeNull();
  });

  it("keeps the retry for a save that may work later", () => {
    renderAlerts({
      autosaveStatus: "error",
      autosaveFailure: new TypeError("Failed to fetch"),
    });

    expect(screen.getByRole("button", { name: /Thử lại/ })).toBeInTheDocument();
  });
});
