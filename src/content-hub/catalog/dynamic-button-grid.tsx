"use client";

import React from "react";
import MasterGridOrchestrator, {
  MasterGridOrchestratorProps
} from "../../components/app-shell";

// ============================================================================
// VEXTONY DYNAMIC BUTTON GRID (CLEAN ENTRY BRIDGE)
// Path: src/components/Dynamic_Button_Grid.tsx
// ============================================================================

export type DynamicButtonGridProps = MasterGridOrchestratorProps;

export default function DynamicButtonGrid(props: DynamicButtonGridProps) {
  return <MasterGridOrchestrator {...props} />;
}
