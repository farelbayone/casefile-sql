import type { Metadata, Viewport } from "next";
import "./globals.css";
import "./polish.css";

export const metadata: Metadata = {
  title: "CaseFile SQL: Query Detective — Ultimate Edition",
  description: "A browser-based SQL learning academy and detective investigation game. Built by Farel Bayone Meijabar.",
  authors: [{ name: "Farel Bayone Meijabar" }],
  creator: "Farel Bayone Meijabar"
};
export const viewport: Viewport = { themeColor: "#080e16", colorScheme: "dark", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
      </head>
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        {children}
        <div className="wm-plate" role="contentinfo">
          <span>DESIGNED &amp; BUILT BY</span>
          <strong>Farel Bayone Meijabar</strong>
        </div>
        <div className="wm-tile" aria-hidden="true" />
        <div className="wm-corner" aria-hidden="true">© 2026 <b>Farel Bayone Meijabar</b></div>
      </body>
    </html>
  );
}
