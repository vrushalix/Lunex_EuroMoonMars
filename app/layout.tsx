import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Lunex Journal",
  description: "Swiss minimalist space publication and newsletter.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
