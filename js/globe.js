import * as THREE from 'three';
import { scene } from './scene.js';

export const globeGroup = new THREE.Group();
scene.add(globeGroup);


// glass Material 
const glassMaterial = new THREE.MeshPhysicalMaterial({
    color: 0xffffff,
    transmission: 1.0,      
    opacity: 0.15,          
    transparent: true,
    roughness: 0.05,       
    ior: 1.5,              
    thickness: 0.5,         
    specularIntensity: 1,   
    clearcoat: 1,           
    clearcoatRoughness: 0,

    depthWrite: false
});

export const globeRadius = 3.8;

export const glassSphere = new THREE.Mesh(
  new THREE.SphereGeometry(
    4,        
    64,
    64,
    0,
    Math.PI * 2,
    0,
    Math.PI * 0.78 
  ),
  glassMaterial,
  
);

glassSphere.position.y = 0.3;

globeGroup.add(glassSphere);