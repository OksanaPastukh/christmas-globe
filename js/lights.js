import * as THREE from 'three';
import { scene } from './scene.js';

//ambient light
scene.add(new THREE.AmbientLight(0xffffff, 0.1));

//main light 
const keyLight = new THREE.DirectionalLight(0xffffff, 1.4);
keyLight.position.set(6, 8, 4);
keyLight.castShadow = false;
scene.add(keyLight);

// back light
const rimLight = new THREE.DirectionalLight(0xffffff, 1.2); 
rimLight.position.set(-6, 6, -6);
scene.add(rimLight);
