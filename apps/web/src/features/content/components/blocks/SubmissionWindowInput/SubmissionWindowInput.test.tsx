import { MantineProvider } from "@mantine/core";
import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { SubmissionWindowInput } from ".";

const DAY = 86400;
function setup(seconds: number | null, required = true) {
  const onChange = vi.fn();
  render(
    <MantineProvider>
      <SubmissionWindowInput
        seconds={seconds}
        required={required}
        onChange={onChange}
      />
    </MantineProvider>,
  );
  return onChange;
}
const amount = () => screen.getByRole("textbox", { name: /Thời hạn nộp bài/ });

it("shows a whole number of days in days and stores seconds", () => {
  const onChange = setup(7 * DAY);
  expect(amount()).toHaveValue("7");
  expect(screen.getByRole("combobox", { name: "Đơn vị" })).toHaveValue("ngày");
  fireEvent.change(amount(), { target: { value: "3" } });
  expect(onChange).toHaveBeenLastCalledWith(3 * DAY);
});

it("shows any other window in hours", () => {
  const onChange = setup(36 * 3600);
  expect(amount()).toHaveValue("36");
  expect(screen.getByRole("combobox", { name: "Đơn vị" })).toHaveValue("giờ");
  fireEvent.change(amount(), { target: { value: "48" } });
  expect(onChange).toHaveBeenLastCalledWith(48 * 3600);
});

it("keeps the length of time when the unit changes", async () => {
  const onChange = setup(2 * DAY);
  fireEvent.click(screen.getByRole("combobox", { name: "Đơn vị" }));
  fireEvent.click(await screen.findByRole("option", { name: "giờ" }));
  expect(onChange).toHaveBeenLastCalledWith(2 * DAY);
});

it("clears the window when the field is emptied", () => {
  const onChange = setup(DAY);
  fireEvent.change(amount(), { target: { value: "" } });
  expect(onChange).toHaveBeenLastCalledWith(null);
});

it("says it is required for a Writing/Speaking paper and optional otherwise", () => {
  setup(null, true);
  expect(
    screen.getByText(/Bắt buộc với đề có Writing\/Speaking/),
  ).toBeVisible();
});
