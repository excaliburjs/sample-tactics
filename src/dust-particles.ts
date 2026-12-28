import * as ex from 'excalibur';
import { Smoke } from './resources';

export const DustParticles = new ex.ParticleEmitter({
    emitterType: ex.EmitterType.Circle,
    radius: 16,
    isEmitting: false,
    emitRate: 8,
    particle: {
        minSpeed: 0,
        maxSpeed: 20,
        minAngle: 0,
        maxAngle: 6.2,
        opacity: 0.75,
        fade: true,
        life: 1500,
        maxSize: 20,
        minSize: 1,
        startSize: 10,
        endSize: .01,
        acc: ex.vec(0, -32),
        graphic: Smoke,
        randomRotation: true,
        angularVelocity: Math.PI,
    },
});