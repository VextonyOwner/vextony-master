import React from "react";
import type { Metadata, Viewport } from "next";
import Script from "next/script";

// ============================================================================
// VEXTONY MASTER GLOBAL FRAMEWORK LAYOUT SYSTEM
// Path: src/app/layout.tsx
// ============================================================================

export const metadata: Metadata = {
  title: "Vextony | Global Intelligence OS, Shariah Fintech & Sovereign Vaults",
  description:
    "Explore peer-reviewed engineering briefs, Islamic fintech research, and autonomous AI tools with Zero-Loss Rollover Credit protection across 264 global locales."
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  themeColor: "#050811"
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <head>
        <style>{`
          .no-scrollbar::-webkit-scrollbar { display: none; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          body { background-color: #050811; color: #ffffff; margin: 0; padding: 0; }
        `}</style>
      </head>
      <body className="min-h-screen bg-[#050811] text-white antialiased selection:bg-cyan-500/30 selection:text-cyan-100">
        <Script
          src="https://tailwindcss.com"
          strategy="beforeInteractive"
        />
        {children}
      </body>
    </html>
  );
}
