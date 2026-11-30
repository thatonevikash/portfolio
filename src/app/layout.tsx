import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";

import { themeScript } from "@/lib/theme";

import { Navigation } from "@/components/navigation";
import { ThemePicker } from "@/components/theme-picker";

export const metadata: Metadata = {
  robots: process.env.CONTENT_PREVIEW === "true" ? { index: false, follow: false } : undefined,
  title: { default: "Vikash Kumar · Engineer & builder", template: "%s · Vikash Kumar" },
  description:
    "I build the tools I wish already existed. Engineering notes, open-source work, and experiments by Vikash Kumar.",
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <div className="shell header-inner">
            <Link className="brand" href="/" aria-label="Vikash Kumar home">
              <span className="brand-mark" aria-hidden="true">
                vk
              </span>
              <span>
                thatonevikash<span className="muted"> / personal</span>
              </span>
            </Link>
            <ThemePicker />
          </div>
          <Navigation />
        </header>
        <main id="main" className="shell main-shell">
          {children}
        </main>
        <footer className="shell site-footer">
          <span>
            Vikash Kumar <span className="muted">· Jamshedpur, India</span>
          </span>
          <span>Built with care, Next.js & TypeScript</span>
        </footer>
      </body>
    </html>
  );
}
