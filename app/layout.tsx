import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Yash Vora",
  description: "Yash Vora builds self-evolving GTM systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
