// app/lib/graphPhysics.ts

export type GraphPhysicsConfig = {
  // Force strengths
  chargeStrength: number; // negative = repulsion
  linkStrength: number; // link elasticity 0..1
  centerForceStrength: number; // centering force 0..1
  
  // Simulation parameters
  velocityDecay: number; // 0..1 higher = faster cooling
  cooldownTicks: number; // how many ticks to keep sim running after warmup
  warmupTicks: number; // pre-reveal simulation ticks
  
  // Distance parameters
  linkDistanceDefault: number;
  linkDistanceHeadwaters: number;
  collisionPadding: number; // extra padding added to visual radius
  minNodeDistance: number; // minimum acceptable spacing for validation
  
  // Layout parameters
  clusterSeparation: number; // distance between cluster centers
  gridSpacing: number; // initial grid spacing
  gridJitter: number; // random position variance
};

export const graphPhysics: GraphPhysicsConfig = {
  // Force strengths - MUCH stronger repulsion needed
  chargeStrength: -400,  // Increased from -120 for stronger repulsion
  linkStrength: 0.1,     // Reduced from 0.3 for weaker links
  centerForceStrength: 0.01,  // Reduced centering
  
  // Simulation parameters
  velocityDecay: 0.4,    // Slower cooling for more settling time
  cooldownTicks: 800,    // More ticks for full expansion
  warmupTicks: 150,
  
  // Distance parameters
  linkDistanceDefault: 280,
  linkDistanceHeadwaters: 400,  // Increased from 320
  collisionPadding: 50,  // Increased from 32
  minNodeDistance: 120,  // Increased validation threshold
  
  // Layout parameters
  clusterSeparation: 500,  // Increased from 300
  gridSpacing: 200,
  gridJitter: 60,
};


