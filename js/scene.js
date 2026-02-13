import * as THREE from 'three';

// scene
export const scene = new THREE.Scene();

 // camera
export const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
  );
  camera.position.set(5, 6, 20);

// renderer
export const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
renderer.setClearAlpha(0);
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(window.devicePixelRatio);
document.body.appendChild(renderer.domElement);

renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.2;

// resize
export function onResize() {
    const width = window.innerWidth;
  const height = window.innerHeight;

  camera.aspect = width / height;

  const isPortrait = height > width;
  const targetZ = isPortrait ? 26 : 20;

  camera.position.z = targetZ;

  camera.updateProjectionMatrix();
  renderer.setSize(width, height);

  // camera.aspect = window.innerWidth / window.innerHeight;
  // camera.updateProjectionMatrix();
  // renderer.setSize(window.innerWidth, window.innerHeight);
}
