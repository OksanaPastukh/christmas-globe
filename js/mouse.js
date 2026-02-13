import * as THREE from 'three';
import { camera } from './scene.js';

export const raycaster = new THREE.Raycaster();
export const mouse = new THREE.Vector2();

export let lastMouse = new THREE.Vector2();
export const mouseVelocity = new THREE.Vector2();

export const cursorWorldPos = new THREE.Vector3();
export let mouseOverGlobe = false;

window.addEventListener("mousemove", (e) => {
  mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
  mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;

  mouseVelocity.set(
    mouse.x - lastMouse.x,
    mouse.y - lastMouse.y
  );

  lastMouse.copy(mouse);
});