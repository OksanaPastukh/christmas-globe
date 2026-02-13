import * as THREE from 'three';

export function createBase() {

const baseGroup = new THREE.Group();
baseGroup.position.y = -3.5;



// Materials
const tireMat = new THREE.MeshStandardMaterial({
    color: 0x0f0f0f, // tire black
    roughness: 0.95
});
const pirelliRingMat = new THREE.MeshStandardMaterial({
    color: 0xff4500, // orange red
    emissive: 0xff0000,
    emissiveIntensity: 1
});
const metalMat = new THREE.MeshStandardMaterial({
    color: 0x999999, // metal 
    metalness: 0.8,
    roughness: 0.3
});
const goldMat = new THREE.MeshStandardMaterial({
        color: 0xffaa00, //gold
        metalness: 0.9,
        roughness: 0.2,
        emissive: 0x442200,
        emissiveIntensity: 0.2
});


// base tire
const tireWidth = 1.5; 
const tireRadius = 3.8;

const tireMainGeo = new THREE.CylinderGeometry(
    tireRadius,
    tireRadius,
    tireWidth,
    64,
    1,
    false 
);

const tireMain = new THREE.Mesh(tireMainGeo, tireMat);

baseGroup.add(tireMain);

// red ring
const pirelliRingGeo = new THREE.TorusGeometry(3.3, 0.05, 16, 100);
const pirelliRing = new THREE.Mesh(pirelliRingGeo, pirelliRingMat);
pirelliRing.rotation.x = Math.PI / 2;
pirelliRing.position.y = 0.75;
baseGroup.add(pirelliRing);

// inner part
const wheelCore = new THREE.Group();
wheelCore.position.y = 0.8; 
baseGroup.add(wheelCore);


// rim
const rimShape = new THREE.RingGeometry(2.2, 2.5, 64);
const rimMesh = new THREE.Mesh(rimShape, metalMat);
rimMesh.rotation.x = -Math.PI / 2;
wheelCore.add(rimMesh);


// inner rim
const innerRimGeo = new THREE.TorusGeometry(0.8, 0.05, 16, 100);
const innerRim = new THREE.Mesh(innerRimGeo, metalMat);
innerRim.rotation.x = Math.PI / 2;
wheelCore.add(innerRim);



// Wheel Spokes
const spokeCount = 10;
const spokeWidth = 0.35;
const spokeLength = 1.5;

const spokeGeo = new THREE.BoxGeometry(
    spokeWidth,
    0.04,
    spokeLength * 0.85
);

for (let i = 0; i < spokeCount; i++) {
    const spokeAngle = (i * Math.PI * 2) / spokeCount;
    const spoke = new THREE.Mesh(spokeGeo, metalMat);
    const midPoint = 0.8 + (spokeLength / 2) - 0.1;
    spoke.position.set(
        Math.sin(spokeAngle) * midPoint,
        0,
        Math.cos(spokeAngle) * midPoint
    );

    spoke.rotation.y = spokeAngle;

    wheelCore.add(spoke);
}


// Hub
const goldHub = new THREE.Mesh(
    new THREE.CylinderGeometry(0.7, 0.8, 0.4, 8), goldMat
);

goldHub.position.y = 0.02; 
wheelCore.add(goldHub);

  return baseGroup;
}