import { MeshReflectorMaterial } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import { CanvasTexture, DataTexture, LinearFilter, Material } from 'three';

import { createFloorTexture } from '../utils/createFloorTexture';

interface CarFloorProps {
  length: number;
}

interface ContactShadowProps {
  length: number;
  width: number;
}

/** A pool of light on a worn, polished garage floor that mirrors the car. */
export const CarFloor = ({ length }: CarFloorProps) => {
  const floorTexture = useMemo(createFloorTexture, []);
  const fadeTexture = useMemo(createFadeTexture, []);
  const grainTexture = useMemo(createGrainTexture, []);

  useEffect(
    () => () => {
      floorTexture.dispose();
      fadeTexture.dispose();
      grainTexture.dispose();
    },
    [fadeTexture, floorTexture, grainTexture]
  );

  return (
    <group rotation-x={-Math.PI / 2}>
      <mesh receiveShadow>
        <circleGeometry args={[length * FLOOR_RADIUS, 64]} />
        <MeshReflectorMaterial
          ref={favorHighlights}
          transparent
          dithering
          depthWrite={false}
          map={floorTexture}
          alphaMap={fadeTexture}
          color="#5b5e65"
          roughness={0.8}
          resolution={1024}
          mirror={0.6}
          mixStrength={2.6}
          distortion={0.014}
          distortionMap={grainTexture}
        />
      </mesh>
    </group>
  );
};

/** The key light cannot darken the gap under the car, so this does. */
export const ContactShadow = ({ length, width }: ContactShadowProps) => {
  const texture = useMemo(createContactTexture, []);
  useEffect(() => () => texture.dispose(), [texture]);

  return (
    <mesh rotation-x={-Math.PI / 2} position-y={0.004} renderOrder={1}>
      <planeGeometry
        args={[width * CONTACT_PADDING, length * CONTACT_PADDING]}
      />
      <meshBasicMaterial
        transparent
        depthWrite={false}
        alphaMap={texture}
        color="#000000"
      />
    </mesh>
  );
};

// A worn floor mirrors bright highlights, but hardly the rest of the car.
const favorHighlights = (material: Material | null) => {
  if (!material) {
    return;
  }
  const compile = material.onBeforeCompile.bind(material);
  material.onBeforeCompile = (shader, renderer) => {
    compile(shader, renderer);
    shader.fragmentShader = shader.fragmentShader.replace(
      'newMerge.rgb * mixStrength',
      'pow(max(newMerge.rgb, 0.0), vec3(2.0)) * mixStrength'
    );
  };
};

// Alpha maps read the green channel, so these are drawn in white on black.
const createAlphaTexture = (
  draw: (context: CanvasRenderingContext2D) => void
) => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = TEXTURE_SIZE;
  const context = canvas.getContext('2d');
  if (context) {
    context.fillStyle = '#000000';
    context.fillRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
    draw(context);
  }
  return new CanvasTexture(canvas);
};

const createFadeTexture = () =>
  createAlphaTexture((context) => {
    const center = TEXTURE_SIZE / 2;
    const gradient = context.createRadialGradient(
      center,
      center,
      0,
      center,
      center,
      center
    );
    POOL_FALLOFF.forEach(([distance, strength]) =>
      gradient.addColorStop(
        distance,
        `rgb(${strength} ${strength} ${strength})`
      )
    );
    context.fillStyle = gradient;
    context.fillRect(0, 0, TEXTURE_SIZE, TEXTURE_SIZE);
  });

const createContactTexture = () =>
  createAlphaTexture((context) => {
    const inset = TEXTURE_SIZE * CONTACT_INSET;
    const size = TEXTURE_SIZE - inset * 2;
    context.filter = `blur(${inset / 3}px)`;
    context.fillStyle = '#d8d8d8';
    context.beginPath();
    context.roundRect(inset, inset, size, size, size * 0.12);
    context.fill();
  });

// Fine noise that breaks up the mirror image, like polished concrete does.
const createGrainTexture = () => {
  const size = GRAIN_SIZE * GRAIN_SIZE;
  const pixels = new Uint8Array(size * 4);
  for (let i = 0; i < size; i += 1) {
    pixels.fill(Math.random() * 255, i * 4, i * 4 + 4);
  }
  const texture = new DataTexture(pixels, GRAIN_SIZE, GRAIN_SIZE);
  texture.magFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
};

const GRAIN_SIZE = 512;
// In car lengths, so the light only just reaches past the car.
const FLOOR_RADIUS = 1.22;
// Distance from the center against strength, measured from the Tesla app.
const POOL_FALLOFF = [
  [0, 255],
  [0.34, 250],
  [0.41, 230],
  [0.54, 155],
  [0.67, 74],
  [0.8, 22],
  [0.9, 5],
  [1, 0],
] as const;
const TEXTURE_SIZE = 512;
const CONTACT_INSET = 0.08;
// Keeps the blurred edge under the bodywork.
const CONTACT_PADDING = 0.94 / (1 - CONTACT_INSET * 2);
