import { scene, camera, renderer, onResize } from './scene.js';
import { controls } from './controls.js';
import './lights.js'; 
import { glassSphere, globeGroup } from './globe.js';
import { createBase } from './base.js';
import { createCar } from './car.js';
import { createSnow, updateSnow, shakeSnow } from './snow.js';
import { mouse, raycaster, mouseVelocity, cursorWorldPos } from './mouse.js';

// adding objects
const base = createBase();
const car = createCar();
globeGroup.add(base, car);
createSnow(globeGroup);

// listeners
window.addEventListener('resize', onResize);
onResize();

setupShakeControls();

function setupShakeControls() {
  const btn = document.getElementById("shakeBtn");
  if (!btn) return;

  btn.addEventListener("click", async () => {

    // звичайний shake
    shakeSnow();

    // якщо motion не підтримується — вихід
    if (typeof DeviceMotionEvent === "undefined") return;

    // iOS permission
    if (typeof DeviceMotionEvent.requestPermission === "function") {
      const state = await DeviceMotionEvent.requestPermission();
      if (state === "granted") {
        enableMotionListener();
      }
    } else {
      enableMotionListener();
    }
  });
}

function enableMotionListener() {

  let lastShake = 0;

  function handleMotion(event) {
    const acc = event.accelerationIncludingGravity;
    if (!acc) return;

    const force =
      Math.abs(acc.x) +
      Math.abs(acc.y) +
      Math.abs(acc.z);

    const now = Date.now();

    if (force > 25 && now - lastShake > 600) {
      const strength = Math.min(force * 0.01, 0.6);
      shakeSnow(strength);
      lastShake = now;
    }
  }

  window.addEventListener("devicemotion", handleMotion);
}

// animations
function animate() {
    requestAnimationFrame(animate);
    
    // mouse check
    raycaster.setFromCamera(mouse, camera);
    const hits = raycaster.intersectObject(glassSphere);
    const isOver = hits.length > 0;
    if (isOver) cursorWorldPos.copy(hits[0].point);

    // module updates
    controls.update();
    updateSnow(isOver, cursorWorldPos, mouseVelocity);
    
    renderer.render(scene, camera);
}

animate();