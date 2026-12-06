import type { ReactNode } from "react";
import "./globals.css";
import { HERO_IMG, HERO_CREDIT } from "@/lib/hero";

export const metadata = {
  title: "Secure Cargo Control",
  description: "AnyMount swivel strap winches - order online.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const overlay = "linear-gradient(180deg, rgba(5,8,15,.35) 0%, rgba(5,8,15,.95) 100%)";
  return (
    <html lang="en">
      <body>
        <header
          style={{
            position: "relative",
            minHeight: 340,
            display: "flex",
            alignItems: "flex-end",
            backgroundColor: "#0a1120",
            backgroundImage: HERO_IMG ? `${overlay}, url(${HERO_IMG})` : overlay,
            backgroundSize: "cover",
            backgroundPosition: "center",
            borderBottom: "1px solid var(--accent)",
          }}
        >
          <div style={{ maxWidth: 1100, margin: "0 auto", padding: "40px 20px", width: "100%" }}>
            <div className="tag">SECURE TOOL COMPANY // SECURE CARGO CONTROL</div>
            <div style={{ fontSize: "clamp(1.6rem,4vw,2.6rem)", fontWeight: 700, letterSpacing: "-.01em" }}>
              Tie down anywhere. Haul with confidence.
            </div>
            {HERO_CREDIT && <div className="tag" style={{ marginTop: 8, opacity: .7 }}>{HERO_CREDIT}</div>}
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
