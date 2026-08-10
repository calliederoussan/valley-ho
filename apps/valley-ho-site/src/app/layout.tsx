import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Valley Ho'",
  description: "Experience systems for independent businesses.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col" style={{ fontFamily: "var(--font-body)" }}>
        {children}
      </body>
    </html>
  );
}
