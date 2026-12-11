import React from "react";
import type { Metadata, Viewport } from "next";
import { VEXTONY_CORE_CSS } from "../../vextony-styles";

// ============================================================================
// VEXTONY MASTER GLOBAL FRAMEWORK LAYOUT SYSTEM (POSTCSS-BYPASS & CSP-SAFE)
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
        <style dangerouslySetInnerHTML={{ __html: VEXTONY_CORE_CSS }} />
      </head>
      <body className="min-h-screen bg-[#050811] text-white antialiased">
        {children}
      </body>
    </html>
  );
}
