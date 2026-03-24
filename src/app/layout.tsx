import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "s.smartact.kr",
  description: "스마택트 짧은주소 리다이렉트 서비스",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
