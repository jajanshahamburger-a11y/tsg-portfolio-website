// app/components/rooms/musings/registry.ts
import type React from "react";

import ChronotopophobiasEssay from "./components/ChronotopophobiasEssay";
import ChangeIsAPlace from "./components/ChangeIsAPlace";

export const musingComponentRegistry: Record<string, React.ComponentType | undefined> = {
  "chronotopophobias": ChronotopophobiasEssay,
  "change-is-a-place": ChangeIsAPlace,
};


