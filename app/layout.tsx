import type { ReactNode } from "react";
import "./globals.css";

export const metadata = {
  title: "Secure Cargo Control",
  description: "AnyMount swivel strap winches - order online.",
};

// Hero photo: "Flatbed trailer truck on winding road" by Jay Heike on Unsplash (Unsplash License, free to use)
const HERO_IMG = "https://unsplash.com/photos/1HgkwxaPkE8/download?force=true&w=2000";

export default function RootLayout({ children }: { children: ReactNode }) {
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
            backgroundImage: `linear-gradient(180deg, rgba(5,8,15,.35) 0%, rgba(5,8,15,.95) 100%), url(${HERO_IMG})`,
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
          </div>
        </header>
        {children}
      </body>
    </html>
  );
}
