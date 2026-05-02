import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SignalBrief",
  description: "AI competitive intelligence briefings for business insights teams."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
