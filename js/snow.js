import * as THREE from 'three';
import { globeRadius } from './globe.js';
import { PHYSICS, tmpPos, tmpDir, tmpSwirl, mouseDir3D } from './physics.js';

const SNOW_COUNT = 5200;
let snow, snowGeometry;
const snowVelocities = [];

// snow physics
let pulseStrength = 0;
const pulseCenter = new THREE.Vector3();
let trailEnergy = 0;
const trailDir = new THREE.Vector3();
const tmpTrail = new THREE.Vector3();

// create one vector for shake
const shakeVec = new THREE.Vector3();

export function createSnow(parent) {
    const positions = new Float32Array(SNOW_COUNT * 3);

    for (let i = 0; i < SNOW_COUNT; i++) {
        const r = globeRadius * Math.cbrt(Math.random());
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);

        positions[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = r * Math.cos(phi);
        positions[i * 3 + 2] = r * Math.sin(phi) * Math.sin(theta);

        snowVelocities.push(new THREE.Vector3(
            (Math.random() - 0.5) * 0.01,
            (Math.random() - 0.5) * 0.01,
            (Math.random() - 0.5) * 0.01
        ));
    }

    snowGeometry = new THREE.BufferGeometry();
    snowGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const material = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.05,
        transparent: true,
        opacity: 0.9
    });

    snow = new THREE.Points(snowGeometry, material);
    parent.add(snow);
    return snow;
}

export function shakeSnow(strength = 0.15) {
    snowVelocities.forEach(v => {
        shakeVec.set(
            (Math.random() - 0.5) * strength,
            (Math.random() - 0.5) * strength,
            (Math.random() - 0.5) * strength
        );
        v.add(shakeVec);
    });
}

// update function where we pass all the data from main.js
export function updateSnow(mouseOverGlobe, cursorWorldPos, mouseVelocity) {
    if (!snowGeometry) return;

    const positions = snowGeometry.attributes.position.array;

    // calculation of mouse pulses
    if (mouseOverGlobe) {
        const speed = mouseVelocity.length();
        if (speed > 0.01) {
            pulseStrength = Math.min(speed * 1.2, 2.0);
            pulseCenter.copy(cursorWorldPos);
            trailEnergy += speed * 0.8;
            trailDir.set(mouseVelocity.x, mouseVelocity.y, 0).normalize();
        }
    }

    if (mouseOverGlobe) {
        mouseDir3D.set(mouseVelocity.x, mouseVelocity.y, 0).normalize();
    }

    for (let i = 0; i < SNOW_COUNT; i++) {
        const idx = i * 3;
        tmpPos.set(positions[idx], positions[idx + 1], positions[idx + 2]);
        const vel = snowVelocities[i];

        // noise
        vel.x += (Math.random() - 0.5) * PHYSICS.NOISE;
        vel.y += (Math.random() - 0.5) * PHYSICS.NOISE;
        vel.z += (Math.random() - 0.5) * PHYSICS.NOISE;

        // vortex
        if (mouseOverGlobe && mouseVelocity.length() > 0.0001) {
            tmpDir.copy(tmpPos).sub(cursorWorldPos);
            const distance = tmpDir.length();
            if (distance < PHYSICS.VORTEX.RADIUS) {
                tmpDir.normalize();

                tmpSwirl.crossVectors(mouseDir3D, tmpDir).normalize();
                const strength = (1 - distance / PHYSICS.VORTEX.RADIUS) * PHYSICS.VORTEX.FORCE * Math.min(mouseVelocity.length() * PHYSICS.VORTEX.SPEED_SCALE, 4.0);

                // add mouse direction force
                vel.x += mouseDir3D.x * strength;
                vel.y += mouseDir3D.y * strength;
                vel.z += mouseDir3D.z * strength;
                
                // add vortex force
                vel.add(tmpSwirl.multiplyScalar(strength * PHYSICS.VORTEX.SWIRL_MULT));
            }
        }

        // pulse
        if (pulseStrength > 0.001) {
            tmpDir.copy(tmpPos).sub(pulseCenter);
            const dist = tmpDir.length();
            if (dist < PHYSICS.PULSE.RADIUS) {
                vel.add(tmpDir.normalize().multiplyScalar(PHYSICS.PULSE.FORCE * pulseStrength * (1 - dist / PHYSICS.PULSE.RADIUS)));
            }
        }

        // trail
        if (trailEnergy > 0.001) {
            tmpDir.copy(tmpPos).sub(cursorWorldPos);
            const dist = tmpDir.length();
            if (dist < PHYSICS.VORTEX.RADIUS * 1.4) {
                tmpTrail
                    .copy(trailDir)
                    .multiplyScalar(
                    PHYSICS.TRAIL.FORCE * 
                    trailEnergy *
                    (1 - dist / (PHYSICS.VORTEX.RADIUS * 1.4))
                    );

            vel.add(tmpTrail);
            }
        }

        vel.multiplyScalar(PHYSICS.BASE_DRAG);
        tmpPos.add(vel);
        
        if (tmpPos.length() > globeRadius) {
            tmpPos.normalize().multiplyScalar(globeRadius * 0.99);
            vel.reflect(tmpPos.clone().normalize()).multiplyScalar(0.4);
        }

        positions[idx] = tmpPos.x;
        positions[idx + 1] = tmpPos.y;
        positions[idx + 2] = tmpPos.z;
    }

    snowGeometry.attributes.position.needsUpdate = true;
    pulseStrength *= PHYSICS.PULSE.DECAY;
    trailEnergy *= PHYSICS.TRAIL.DECAY;
}