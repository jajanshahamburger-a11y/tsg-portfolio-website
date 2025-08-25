// app/components/rooms/projects/registry.ts
import type React from "react";
import UnVessel from "./UnVessel";

export const projectComponentRegistry: Record<string, React.ComponentType | undefined> = {
  unvessel: UnVessel,
};


