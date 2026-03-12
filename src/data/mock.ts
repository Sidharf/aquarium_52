/**
 * Mock data for aquarium features (localhost benchmark - no backend)
 */

export const tankConfig = {
  filterOn: true,
  waterLevel: 1.0,
  scumAccumulationSeconds: 10,
} as const;

export const fishData = [
  { id: "bluefish", color: "#1a4d7a", finColor: "#f5d142", speed: 0.5, region: "center" },
  { id: "orangefish", color: "#ff8c42", stripeColor: "#fff", speed: 0.7, region: "bottom-right" },
] as const;

export const plantData = {
  swaySpeed: 0.02,
  elasticity: 0.8,
  leafCount: 12,
} as const;

export const pebbleData = [
  { x: -1.2, z: -0.8, scale: 0.15 },
  { x: -0.8, z: -0.9, scale: 0.2 },
  { x: -0.4, z: -0.85, scale: 0.12 },
  { x: 0, z: -0.9, scale: 0.18 },
  { x: 0.4, z: -0.85, scale: 0.14 },
  { x: 0.8, z: -0.88, scale: 0.16 },
  { x: 1.2, z: -0.82, scale: 0.13 },
] as const;

export const waterData = {
  shimmerSpeed: 2,
  bubbleCount: 50,
  waveAmplitude: 0.05,
} as const;
