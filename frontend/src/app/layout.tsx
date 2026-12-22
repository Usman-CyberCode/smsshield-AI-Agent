
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SMS Shield | AI Spam Detection",
  description:
    "Protect yourself from suspicious messages with SMS Shield, an AI-powered spam detection system.",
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
