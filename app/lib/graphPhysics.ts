// app/lib/graphPhysics.ts

export type GraphPhysicsConfig = {
  chargeStrength: number; // negative = repulsion
  velocityDecay: number; // 0..1 higher = faster cooling
  cooldownTicks: number; // how many ticks to keep sim running
  linkDistanceDefault: number;
  linkDistanceHeadwaters: number;
  linkStrength?: number; // optional, 0..1
  collisionPadding?: number; // extra padding added to visual radius
};

export const graphPhysics: GraphPhysicsConfig = {
  chargeStrength: -70,
  velocityDecay: 0.55,
  cooldownTicks: 600,
  linkDistanceDefault: 260,
  linkDistanceHeadwaters: 320,
  linkStrength: undefined,
  collisionPadding: 32,
};


