import { Canvas, useFrame } from '@react-three/fiber';
import { useEffect, useMemo } from 'react';
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  CanvasTexture,
  Color,
  DynamicDrawUsage,
} from 'three';

const ROCKETS = 13;
const SPARKS = 320;
const LAUNCH_S = 1.1;
const BURN_S = 2.4;
const CYCLE_S = LAUNCH_S + BURN_S;
const GRAVITY = 1.6;
const GROUND_Y = -9;
const PALETTE = [
  '#f5c451',
  '#ff5d8f',
  '#5aa9e6',
  '#7ee081',
  '#c792ff',
  '#fff3d6',
];

type Rocket = {
  age: number;
  x: number;
  y: number;
  z: number;
  color: Color;
};

const between = (min: number, max: number) => min + Math.random() * (max - min);

const aimRocket = (rocket: Rocket, age: number) => {
  rocket.age = age;
  rocket.x = between(-10, 10);
  rocket.y = between(0, 5.5);
  rocket.z = between(-7, 1);
  rocket.color.set(PALETTE[Math.floor(Math.random() * PALETTE.length)]);
};

const createRockets = () =>
  Array.from({ length: ROCKETS }, (_, index) => {
    const rocket = { age: 0, x: 0, y: 0, z: 0, color: new Color() };
    // Negative ages stagger the first launches.
    aimRocket(rocket, LAUNCH_S * 0.6 - (index * CYCLE_S) / ROCKETS);
    return rocket;
  });

/** Evenly spread directions on a sphere, with a slightly uneven speed. */
const createVelocities = () => {
  const velocities = new Float32Array(ROCKETS * SPARKS * 3);
  for (let i = 0; i < ROCKETS * SPARKS; i++) {
    const height = between(-1, 1);
    const angle = between(0, Math.PI * 2);
    const radius = Math.sqrt(1 - height * height);
    const speed = between(3.4, 4.6);
    velocities[i * 3] = Math.cos(angle) * radius * speed;
    velocities[i * 3 + 1] = height * speed;
    velocities[i * 3 + 2] = Math.sin(angle) * radius * speed;
  }
  return velocities;
};

const createGeometry = () => {
  const geometry = new BufferGeometry();
  for (const name of ['position', 'color']) {
    const attribute = new BufferAttribute(
      new Float32Array(ROCKETS * SPARKS * 3),
      3
    );
    attribute.setUsage(DynamicDrawUsage);
    geometry.setAttribute(name, attribute);
  }
  return geometry;
};

const createSparkTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 64;
  const context = canvas.getContext('2d');
  if (context) {
    const glow = context.createRadialGradient(32, 32, 0, 32, 32, 32);
    glow.addColorStop(0, 'rgb(255 255 255 / 1)');
    glow.addColorStop(0.25, 'rgb(255 255 255 / 0.8)');
    glow.addColorStop(1, 'rgb(255 255 255 / 0)');
    context.fillStyle = glow;
    context.fillRect(0, 0, 64, 64);
  }
  return new CanvasTexture(canvas);
};

const Sparks = () => {
  const { rockets, velocities, geometry, texture } = useMemo(
    () => ({
      rockets: createRockets(),
      velocities: createVelocities(),
      geometry: createGeometry(),
      texture: createSparkTexture(),
    }),
    []
  );

  useEffect(
    () => () => {
      geometry.dispose();
      texture.dispose();
    },
    [geometry, texture]
  );

  useFrame((_, delta) => {
    const position = geometry.getAttribute('position');
    const color = geometry.getAttribute('color');
    // After a hiccup, continue where we were instead of skipping ahead.
    const step = Math.min(delta, 0.05);

    rockets.forEach((rocket, rocketIndex) => {
      rocket.age += step;
      if (rocket.age > CYCLE_S) aimRocket(rocket, 0);

      const burn = rocket.age - LAUNCH_S;
      const isBurning = burn > 0;
      const climb = Math.min(Math.max(rocket.age / LAUNCH_S, 0), 1);
      const rocketY = GROUND_Y + (rocket.y - GROUND_Y) * (1 - (1 - climb) ** 2);
      // Drag: sparks shoot out fast and then hang in the air.
      const spread = isBurning ? (1 - Math.exp(-2.2 * burn)) / 1.6 : 0;
      const fall = isBurning ? 0.5 * GRAVITY * burn * burn : 0;
      const fade = isBurning ? (1 - burn / BURN_S) ** 1.5 : 0;

      for (let spark = 0; spark < SPARKS; spark++) {
        const i = rocketIndex * SPARKS + spark;
        // While climbing, a handful of sparks forms the trail.
        const isTrail = !isBurning && rocket.age > 0 && spark < 14;
        const brightness = isBurning
          ? fade * (spark % 3 === 0 ? between(0.4, 1.4) : 1)
          : isTrail
            ? 0.7 * (1 - spark / 14)
            : 0;

        position.setXYZ(
          i,
          rocket.x + velocities[i * 3] * spread,
          rocketY +
            velocities[i * 3 + 1] * spread -
            fall -
            (isTrail ? spark * 0.13 * (1.2 - climb) : 0),
          rocket.z + velocities[i * 3 + 2] * spread
        );
        color.setXYZ(
          i,
          rocket.color.r * brightness,
          rocket.color.g * brightness,
          rocket.color.b * brightness
        );
      }
    });

    position.needsUpdate = true;
    color.needsUpdate = true;
  });

  return (
    <points geometry={geometry} frustumCulled={false}>
      <pointsMaterial
        map={texture}
        size={0.5}
        vertexColors
        transparent
        depthWrite={false}
        blending={AdditiveBlending}
      />
    </points>
  );
};

const Fireworks = () => (
  <Canvas dpr={[1, 1.5]} camera={{ fov: 50, position: [0, 0, 17] }}>
    {/* Additive sparks need an opaque backdrop, or they darken as they fade. */}
    <color attach="background" args={['#0b0b0d']} />
    <Sparks />
  </Canvas>
);

export default Fireworks;
