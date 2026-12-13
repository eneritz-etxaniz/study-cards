import type { Metadata } from "next";
import type { ReactNode } from "react";
import messages from "@/messages/en.json";
import "./globals.css";

export const metadata: Metadata = {
  title: messages.home.title,
  description: messages.home.subtitle,
};

type RootLayoutProps = {
  children: ReactNode;
};

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html lang="en">
      <body className="bg-white text-slate-900 antialiased">{children}</body>
    </html>
  );
}
