import * as THREE from 'three';

export function createCar() {
  // F1 CAR
  const carGroup = new THREE.Group();
    carGroup.position.set(0, -2.64, 0);
    carGroup.rotation.y = -0.6;

// Materials
const carMat = new THREE.MeshStandardMaterial({ 
    color: 0xe10600, // Red
    roughness: 0.12, 
    metalness: 0.5 
});

const carbonMat = new THREE.MeshStandardMaterial({ 
    color: 0x1a1a1a, // Matte Carbon
    roughness: 0.45, 
    metalness: 0.25 
});

const wheelMat = new THREE.MeshStandardMaterial({ 
    color: 0x0a0a0a, // Rubber
    roughness: 0.9 
});

const rimMat = new THREE.MeshStandardMaterial({ 
    color: 0x808080, // Metal
    metalness: 0.8, 
    roughness: 0.3 
});

const camMat = new THREE.MeshStandardMaterial({ 
    color: 0x333333, //  T-Cam base
    metalness: 0.7 
});
const goldMat = new THREE.MeshStandardMaterial(
    { color: 0xffd700 });




// Main body
const body = new THREE.Mesh(new THREE.BoxGeometry(2.9, 0.35, 0.75), carMat);
body.position.set(-0.5, 0.38, 0);
carGroup.add(body);

// Sidepods
const createSidepod = (side) => {
    const pod = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.38, 0.55), carMat);
    pod.position.set(-0.2, 0.36, side * 0.5);
    pod.rotation.y = side * 0.1;
    return pod;
};
carGroup.add(createSidepod(1), createSidepod(-1));

// Nose cone
const nose = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.15, 0.35), carMat);
nose.rotation.z = -0.1;
nose.position.set(1.5, 0.4, 0);
carGroup.add(nose);


// cockpit
const cockpitBase = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.2, 0.5), carbonMat);
cockpitBase.position.set(0.2, 0.45, 0);
carGroup.add(cockpitBase);

// halo
const haloRing = new THREE.Mesh(
    new THREE.TorusGeometry(0.4, 0.035, 12, 24, Math.PI ),
    carbonMat
);
haloRing.rotation.x = Math.PI / 2;
haloRing.rotation.z = -Math.PI / 2;
haloRing.rotation.y = 0.2;
haloRing.scale.set(0.72, 1.6, 1);
haloRing.position.set(0, 0.6, 0);
carGroup.add(haloRing);

const haloPillar = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.035, 0.25), carbonMat);
haloPillar.position.set(0.62, 0.6, 0);
carGroup.add(haloPillar);

// Airbox 
const airbox = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.4, 0.35), carMat);
airbox.position.set(-0.33, 0.7, 0);
carGroup.add(airbox);

// // T-CAMERA
const tCamGroup = new THREE.Group();
const tCamBase = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.15, 0.06), camMat);
const tCamTop = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.38), goldMat); 
tCamTop.position.y = 0.1;
tCamGroup.add(tCamBase, tCamTop);
tCamGroup.position.set(-0.2, 0.98, 0);
carGroup.add(tCamGroup);

// Shark Fin
const finShape = new THREE.Shape();

// front part
finShape.moveTo(0, 0);
finShape.lineTo(0, 0.5);

// rear
finShape.lineTo(1.3, 0);

finShape.lineTo(0, 0);
const finGeometry = new THREE.ExtrudeGeometry(finShape, {
    depth: 0.03,        
    bevelEnabled: false
});

const sharkFin = new THREE.Mesh(finGeometry, carMat);


sharkFin.position.set(-0.65, 0.4, -0.015);

sharkFin.rotation.y = Math.PI;

carGroup.add(sharkFin);


const wheelGeom = new THREE.CylinderGeometry(0.45, 0.45, 0.4, 24);
const wheelPositions = [
    { x: 1.5, z: 0.95, front: true },  // front left
    { x: 1.5, z: -0.95, front: true }, // front right
    { x: -1.44, z: 0.95, front: false },// rear left
    { x: -1.44, z: -0.95, front: false }// rear right
];
//Front Suspension
function createFrontSuspension(x, z) {
    const group = new THREE.Group();

    const armGeo = new THREE.BoxGeometry(0.08, 0.03, 1.0);

    // Upper wishbone
    const armUp = new THREE.Mesh(armGeo, carbonMat);
    armUp.position.set(x, 0.42, z * 0.5);
    armUp.rotation.y = 0.25;
    armUp.scale.z = Math.abs(z) * 0.8;
    group.add(armUp);

    // Lower wishbone
    const armDown = new THREE.Mesh(armGeo, carbonMat);
    armDown.position.set(x, 0.34, z * 0.5);
    armDown.rotation.y = -0.25;
    armDown.scale.z = Math.abs(z) * 0.8;
    group.add(armDown);

    return group;
}

//Rear Suspension
function createRearSuspension(x, z) {
    const group = new THREE.Group();

    const armGeo = new THREE.BoxGeometry(0.1, 0.035, 0.7);

    // Upper arm
    const armUp = new THREE.Mesh(armGeo, carbonMat);
    armUp.position.set(x, 0.5, z * 0.5);
    armUp.rotation.y = -0.2;
    armUp.scale.z = Math.abs(z) * 0.9;
    group.add(armUp);

    // Lower arm
    const armDown = new THREE.Mesh(armGeo, carbonMat);
    armDown.position.set(x, 0.3, z * 0.5);
    armDown.rotation.y = 0.2;
    armDown.scale.z = Math.abs(z) * 0.9;
    group.add(armDown);

    return group;
}
wheelPositions.forEach(pos => {
    // wheel
    const wheel = new THREE.Mesh(wheelGeom, wheelMat);
    wheel.rotation.x = Math.PI / 2;
    wheel.position.set(pos.x, 0.45, pos.z);
    carGroup.add(wheel);

    // hub
    const hub = new THREE.Mesh(
        new THREE.CylinderGeometry(0.22, 0.22, 0.42, 12),
        rimMat
    );
    hub.rotation.x = Math.PI / 2;
    hub.position.copy(wheel.position);
    carGroup.add(hub);

    // Suspension
    if (pos.front) {
        carGroup.add(createFrontSuspension(pos.x, pos.z));
    } else {
        carGroup.add(createRearSuspension(pos.x, pos.z));
    }
});


// front wing
const frontWingGroup = new THREE.Group();
carGroup.add(frontWingGroup);

// main plane

const mainPlane = new THREE.Mesh(
    new THREE.BoxGeometry(0.25, 0.025, 2.2),
    carbonMat
);
mainPlane.position.set(2.4, 0.18, 0);
frontWingGroup.add(mainPlane);

// flaps
const flapCount = 3;

for (let i = 0; i < flapCount; i++) {
    const flap = new THREE.Mesh(
        new THREE.BoxGeometry(0.22, 0.015, 2.2),
        carbonMat
    );

    flap.position.set(
        2.3 - i * 0.07,   
        0.21 + i * 0.025,  
        0
    );

    flap.rotation.x = 0;

    frontWingGroup.add(flap);
}
const createEndplate = (side) => {
    const plate = new THREE.Mesh(
        new THREE.BoxGeometry(0.47, 0.3, 0.02),
        carbonMat
    );

    plate.position.set(2.29, 0.32, side * 1.1);
    plate.rotation.y = 0; 

    return plate;
};

frontWingGroup.add(createEndplate(1), createEndplate(-1));


// rear wing
const rearWingGroup = new THREE.Group();
const rwMain = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.05, 1.4), carbonMat);
rwMain.position.set(-1.8, 0.95, 0);
const rwPlateL = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.8, 0.05), carMat);
rwPlateL.position.set(-1.8, 0.6, 0.55);
rwPlateL.rotation.x = 0.48;
const rwPlateR = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.8, 0.05), carMat);
rwPlateR.position.set(-1.8, 0.6, -0.55);
rwPlateR.rotation.x = -0.48;
rearWingGroup.add(rwMain, rwPlateL, rwPlateR);
carGroup.add(rearWingGroup);

return carGroup;

}