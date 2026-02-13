import * as THREE from 'three';

export const PHYSICS = {
  // global
  BASE_DRAG: 1,
  
  // chaotic movement
  NOISE: 0.0004,

  // vortex
  VORTEX: {
    RADIUS: 1.6,
    FORCE: 0.03,
    SPEED_SCALE: 35,
    SWIRL_MULT: 12
  },

  // pulse
  PULSE: {
    FORCE: 0.025,
    RADIUS: 2.2,
    DECAY: 0.94
  },

  // inertial movement
  TRAIL: {
    FORCE: 0.018,
    DECAY: 0.93,
  }
}

// reusable vectors
export const tmpPos = new THREE.Vector3();
export const tmpDir = new THREE.Vector3();
export const tmpSwirl = new THREE.Vector3();
export const mouseDir3D = new THREE.Vector3();