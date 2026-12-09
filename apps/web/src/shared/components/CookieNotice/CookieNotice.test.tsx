import { MantineProvider } from "@mantine/core";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, expect, it } from "vitest";
import { renderToString } from "react-dom/server";

import { LanguageProvider } from "@/shared/context/LanguageContext";

import { CookieNotice } from "./index";

beforeEach(() => {
  localStorage.clear();
  document.cookie = "englow3_cookie_notice=; Path=/; Max-Age=0";
  localStorage.setItem("englow3_lang", "vi");
});

function renderNotice() {
  return render(
    <MantineProvider env="test">
      <LanguageProvider>
        <CookieNotice />
      </LanguageProvider>
    </MantineProvider>,
  );
}

it("includes the first-visit notice in server HTML and omits it after acknowledgement", () => {
  const html = (initiallyAcknowledged: boolean) =>
    renderToString(
      <MantineProvider env="test">
        <LanguageProvider>
          <CookieNotice initiallyAcknowledged={initiallyAcknowledged} />
        </LanguageProvider>
      </MantineProvider>,
    );
  expect(html(false)).toContain('aria-label="Thông báo về cookie"');
  expect(html(true)).not.toContain('aria-label="Thông báo về cookie"');
});

it("tells a first-time visitor what is stored and links the policy", async () => {
  renderNotice();

  const notice = await screen.findByRole("region", {
    name: "Thông báo về cookie",
  });
  expect(notice).toHaveTextContent("chỉ dùng cookie cần thiết");
  expect(
    screen.getByRole("link", { name: "Chính sách bảo mật" }),
  ).toHaveAttribute("href", "/privacy");
});

it("goes away once acknowledged and stays away on the next visit", async () => {
  const first = renderNotice();
  await userEvent
    .setup()
    .click(await screen.findByRole("button", { name: "Đã hiểu" }));

  expect(screen.queryByRole("region")).not.toBeInTheDocument();
  expect(document.cookie).toContain("englow3_cookie_notice=1");
  first.unmount();

  renderNotice();
  expect(screen.queryByRole("region")).not.toBeInTheDocument();
});
