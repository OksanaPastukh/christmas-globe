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

document.getElementById("shakeBtn")?.addEventListener("click", shakeSnow);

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