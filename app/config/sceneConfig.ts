/**
 * Centralized configuration for the 3D WebGL stage, camera storytelling keyframes,
 * theme-aware lighting, and performance budgets.
 */

export interface CameraKeyframe {
  position: [number, number, number];
  target: [number, number, number];
  corePosition: [number, number, number];
  coreScale: number;
}

export const SCENE_CONFIG = {
  // Cap DPR to avoid excessive fill-rate cost on 3x mobile displays
  dprRange: [1, 1.75] as [number, number],
  particleCount: 220, // Instanced in 1 draw call
  cameraFov: 42,

  // Normalized scroll keyframes (0.0 = Hero, 1.0 = Contact)
  keyframes: {
    hero: {
      position: [0, 0, 7.5],
      target: [0, 0, 0],
      corePosition: [2.1, 0.15, 0],
      coreScale: 1.0,
    },
    about: {
      position: [-1.4, 0.6, 8.2],
      target: [0, 0, 0],
      corePosition: [-2.2, -0.1, -0.5],
      coreScale: 0.85,
    },
    projects: {
      position: [1.2, -0.5, 9.0],
      target: [0, 0, 0],
      corePosition: [2.4, -0.2, -1.2],
      coreScale: 0.78,
    },
    skills: {
      position: [0, 1.1, 8.4],
      target: [0, 0, 0],
      corePosition: [0, 0.2, -1.6],
      coreScale: 0.92,
    },
    contact: {
      position: [0, -0.3, 7.2],
      target: [0, 0, 0],
      corePosition: [0, 0, -0.8],
      coreScale: 0.72,
    },
  } satisfies Record<string, CameraKeyframe>,

  palette: {
    dark: {
      corePrimary: '#22d3ee',
      coreSecondary: '#8b5cf6',
      coreAccent: '#10b981',
      ambientIntensity: 0.45,
      keyLight: '#c4b5fd',
      rimLight: '#22d3ee',
    },
    light: {
      corePrimary: '#0891b2',
      coreSecondary: '#7c3aed',
      coreAccent: '#059669',
      ambientIntensity: 0.85,
      keyLight: '#e0e7ff',
      rimLight: '#06b6d4',
    },
  },
};
