import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FitPilot AI",
  description: "AI-powered fitness planning SaaS.",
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
