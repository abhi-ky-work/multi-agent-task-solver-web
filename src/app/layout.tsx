import type { Metadata } from "next";
import { Outfit, Fira_Code } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const firaCode = Fira_Code({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Multi-Agent Task Solver | AI Orchestration Platform",
  description:
    "Transform complex business requests into actionable insights using AI-powered multi-agent orchestration. Real-time progress tracking, intelligent planning, and structured results.",
  keywords: [
    "AI agents",
    "multi-agent system",
    "task orchestration",
    "business intelligence",
    "AI automation",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${outfit.variable} ${firaCode.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
