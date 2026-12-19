import "@mantine/core/styles.css";
import "@mantine/notifications/styles.css";
import "@mantine/dropzone/styles.css";
import "./globals.css";

import {
  ColorSchemeScript,
  MantineProvider,
  mantineHtmlProps,
} from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import type { Metadata } from "next";
import { headers, cookies } from "next/headers";
import { Lexend, Source_Sans_3 } from "next/font/google";
import { Suspense } from "react";

import { AccountProvider } from "@/features/account";
import { AuthProvider } from "@/features/auth";
import { getServerSession } from "@/features/auth/server/getServerSession";
import { OnboardingGate, OnboardingProvider } from "@/features/onboarding";
import { UserTourProvider } from "@/features/tour";
import { QueryProvider } from "@/lib/api/QueryProvider";
import { JitlessZod } from "@/lib/zod/JitlessZod";
import { NavigationProgress } from "@/shared/components/NavigationProgress";
import { SlowBackendNotice } from "@/shared/components/SlowBackendNotice";
import { CookieNotice } from "@/shared/components/CookieNotice";
import { ServiceRecovery } from "@/shared/components/ServiceRecovery";
import { PerformanceReporter } from "@/shared/components/PerformanceReporter";
import { theme } from "@/lib/mantine/theme";
import { siteUrl } from "@/config/siteUrl";
import { LanguageProvider } from "@/shared/context/LanguageContext";
import { SiteHeader } from "@/shared/components/SiteHeader";
import { SkipLink } from "@/shared/components/SkipLink";
import { HideInAdmin } from "@/shared/components/SiteHeader/HideInAdmin";
import { COOKIE_NOTICE_KEY } from "@/shared/constants/preferences";

// Lexend for headings - designed for reading ease; Source Sans 3 for body
// copy. Both carry the Vietnamese subset (diacritics render in the font, not a
// fallback). See apps/web/docs/design-system.md.
const heading = Lexend({
  variable: "--font-heading",
  subsets: ["latin", "vietnamese"],
  display: "swap",
});

const body = Source_Sans_3({
  variable: "--font-body",
  subsets: ["latin", "vietnamese"],
  style: ["normal", "italic"],
  display: "swap",
});

const title = "Englow3 — Chinh phục tiếng Anh cùng Trí tuệ AI";
const description =
  "Chấm Writing và Speaking bằng AI, lộ trình học hàng ngày thích ứng, thẻ ghi nhớ 3D, thử thách chính tả và các bài thi thử IELTS/TOEIC đầy đủ.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl()),
  title,
  description,
  // What other sites show when a link is shared. Without these a pasted link
  // is a bare URL, which is the first impression most visitors get.
  openGraph: {
    type: "website",
    siteName: "Englow3",
    locale: "vi_VN",
    title,
    description,
    images: [{ url: "/englow3_hero.png", alt: "Englow3" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/englow3_hero.png"],
  },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Hai nguồn độc lập, ghép lại ở đây chứ không feature nào biết về feature kia:
  // `auth` trả lời "có đăng nhập không", `account` trả lời "người này là ai".
  // Chỗ điều kiện dưới chính là ranh giới - `account` không tự đi đọc cookie.
  // The nonce proxy.ts made for this response: the one inline script this
  // layout writes (the colour-scheme bootstrap) must carry it or the browser's
  // policy refuses to run it.
  const [headerStore, cookieStore, session] = await Promise.all([
    headers(),
    cookies(),
    getServerSession(),
  ]);
  const nonce = headerStore.get("x-nonce") ?? undefined;
  // Profile data must never block the authenticated shell while the BE wakes.
  const initialProfile = { profile: null, hasError: false };

  return (
    <html
      lang="vi"
      {...mantineHtmlProps}
      className={`${heading.variable} ${body.variable}`}
    >
      <head>
        <ColorSchemeScript defaultColorScheme="light" nonce={nonce} />
      </head>
      <body suppressHydrationWarning>
        <MantineProvider theme={theme} defaultColorScheme="light">
          <JitlessZod />
          <PerformanceReporter />
          <Notifications position="top-right" zIndex={1000} />
          {/* useSearchParams inside needs a Suspense boundary of its own, or
              every page would render client-side only. */}
          <Suspense fallback={null}>
            <NavigationProgress />
          </Suspense>
          <AuthProvider initialSession={session}>
            {/* Keyed by the user: the cache is dropped when someone signs in
                or out, so no one is shown the previous person's data. */}
            <QueryProvider key={session?.userId ?? "guest"}>
              <ServiceRecovery />
              <AccountProvider initialProfile={initialProfile}>
                <LanguageProvider>
                  <OnboardingProvider>
                    <UserTourProvider>
                      <SkipLink />
                      <HideInAdmin>
                        <SiteHeader />
                      </HideInAdmin>
                      <SlowBackendNotice />
                      <main id="main-content" tabIndex={-1}>
                        {children}
                      </main>
                      <OnboardingGate />
                      <CookieNotice
                        initiallyAcknowledged={
                          cookieStore.get(COOKIE_NOTICE_KEY)?.value === "1"
                        }
                      />
                    </UserTourProvider>
                  </OnboardingProvider>
                </LanguageProvider>
              </AccountProvider>
            </QueryProvider>
          </AuthProvider>
        </MantineProvider>
      </body>
    </html>
  );
}
