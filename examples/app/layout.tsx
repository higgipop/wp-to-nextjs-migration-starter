// Reference implementation from "Migrating WordPress to Next.js on Vercel":
// https://www.ultraredesign.com/blog/wordpress-to-nextjs-guide

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { default: "Your Site", template: "%s | Your Site" },
  description: "Migrated from WordPress to Next.js.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
