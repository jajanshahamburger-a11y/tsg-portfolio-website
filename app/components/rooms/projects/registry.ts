// app/components/rooms/projects/registry.ts
import type React from "react";
import UnVessel from "./components/UnVessel";
import SayItBackToMe from "./components/SayItBackToMe";
import BlackPowerStation from "./components/BlackPowerStation";
import NeitherOneOrSomewhereInbetween from "./components/NeitherOneOrSomewhereInBetween";
import SaltWaterSweetWater from "./components/SaltWaterSweetWater";
import Chronotopophobias from "./components/Chronotopophobias";
import DarkAndPerfectMemory from "./components/DarkAndPerfectMemory";
import MagicMountainsMagicCities from "./components/MagicMountainsMagicCities";

export const projectComponentRegistry: Record<string, React.ComponentType | undefined> = {
  unvessel: UnVessel,
  "say-it-back-to-me": SayItBackToMe,
  "black-power-station": BlackPowerStation,
  "neither-one-or-somewhere-inbetween": NeitherOneOrSomewhereInbetween,
  "salt-water-sweet-water": SaltWaterSweetWater,
  chronotopophobias: Chronotopophobias,
  "dark-and-perfect-memory": DarkAndPerfectMemory,
  "magic-mountains-magic-cities": MagicMountainsMagicCities,
  
};


