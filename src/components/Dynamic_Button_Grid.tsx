"use client";

import React from "react";
import MasterGridOrchestrator, {
  MasterGridOrchestratorProps
} from "./dynamic-grid/Master_Grid_Orchestrator";

// ============================================================================
// VEXTONY DYNAMIC BUTTON GRID (CLEAN ENTRY BRIDGE)
// Path: src/components/Dynamic_Button_Grid.tsx
// ============================================================================

export type DynamicButtonGridProps = MasterGridOrchestratorProps;

export default function DynamicButtonGrid(props: DynamicButtonGridProps) {
  return <MasterGridOrchestrator {...props} />;
}
