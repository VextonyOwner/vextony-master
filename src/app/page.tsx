import React from "react";
import type { Metadata } from "next";
import DynamicButtonGrid from "../content-hub/catalog/dynamic-button-grid";

// ============================================================================
// VEXTONY SOVEREIGN ROOT VIEW (HOMEPAGE ENTRY)
// Path: src/app/page.tsx
// ============================================================================

export const metadata: Metadata = {
  title: "Vextony | Global Intelligence OS, Shariah Fintech & Sovereign Vaults",
  description:
    "Explore peer-reviewed engineering briefs, Islamic fintech research, and autonomous AI tools with Zero-Loss Rollover Credit protection across 264 global locales."
};

export default function SovereignRootHomePage() {
  return <DynamicButtonGrid />;
}
