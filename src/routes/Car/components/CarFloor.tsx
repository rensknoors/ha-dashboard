import { MeshReflectorMaterial } from '@react-three/drei';
import { useEffect, useMemo } from 'react';
import { CanvasTexture, DataTexture, LinearFilter } from 'three';

interface CarFloorProps {
  length: number;
  width: number;
}

/** A polished studio floor that mirrors the car and fades into the background. */
export const CarFloor = ({ length, width }: CarFloorProps) => {
  const fadeTexture = useMemo(createFadeTexture, []);
  const contactTexture = useMemo(createContactTexture, []);
  const grainTexture = useMemo(createGrainTexture, []);

  useEffect(
    () => () => {
      fadeTexture.dispose();
      contactTexture.dispose();
      grainTexture.dispose();
    },
    [contactTexture, fadeTexture, grainTexture]
  );

  return (
    <group rotation-x={-Math.PI / 2}>
      <mesh receiveShadow>
        <circleGeometry args={[length * FLOOR_RADIUS, 64]} />
        <MeshReflectorMaterial
          transparent
          dithering
          depthWrite={false}
          alphaMap={fadeTexture}
          color="#34363d"
          roughness={0.8}
          resolution={1024}
          mirror={0.6}
          mixStrength={1.7}
          distortion={0.014}
          distortionMap={grainTexture}
        />
      </mesh>
      {/* The key light cannot darken the gap under the car, so this does. */}
      <mesh position-z={0.004} renderOrder={1}>
        <planeGeometry
          args={[width * CONTACT_PADDING, length * CONTACT_PADDING]}
        />
        <meshBasicMaterial
          transparent
          depthWrite={false}
          alphaMap={contactTexture}
          color="#000000"
        />
      </mesh>
    </group>
  );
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
    gradient.addColorStop(0, '#ffffff');
    gradient.addColorStop(0.4, '#d0d0d0');
    gradient.addColorStop(0.75, '#303030');
    gradient.addColorStop(1, '#000000');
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
const FLOOR_RADIUS = 1.7;
const TEXTURE_SIZE = 512;
const CONTACT_INSET = 0.12;
// Keeps the blurred edge under the bodywork.
const CONTACT_PADDING = 0.94 / (1 - CONTACT_INSET * 2);
