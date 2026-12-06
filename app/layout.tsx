import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Secure Cargo Control",
  description: "Secure Cargo Control - order online.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
