import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "AI Token Guard",
  description: "Validate prompt token limits and estimate AI prompt cost.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-gradient-to-b from-slate-50 via-white to-indigo-50/40 text-slate-900">
        {children}
      </body>
    </html>
  );
}
