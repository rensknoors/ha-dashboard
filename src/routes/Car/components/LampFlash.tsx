import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { AdditiveBlending, CanvasTexture, Group } from 'three';

import { CarMaterials } from '../utils/styleCarModel';

interface LampFlashProps {
  materials: CarMaterials;
  /** Every increase blinks the lamps twice, like the car does. */
  flashCount: number;
  /** Size of the car, to place the glow on the headlights. */
  length: number;
  width: number;
}

export const LampFlash = ({
  materials,
  flashCount,
  length,
  width,
}: LampFlashProps) => {
  const invalidate = useThree((state) => state.invalidate);
  const glowRef = useRef<Group>(null);
  const startedAt = useRef<number | null>(null);
  const glowTexture = useMemo(createGlowTexture, []);

  useEffect(() => () => glowTexture.dispose(), [glowTexture]);

  // The model outlives this screen, so never leave its lamps on.
  useEffect(
    () => () => {
      materials.headlights.emissiveIntensity = 0;
      materials.tailLights.emissiveIntensity = 0;
    },
    [materials]
  );

  useEffect(() => {
    if (flashCount > 0) {
      startedAt.current = performance.now();
      invalidate();
    }
  }, [flashCount, invalidate]);

  useFrame(() => {
    if (startedAt.current === null) {
      return;
    }
    const elapsed = performance.now() - startedAt.current;
    const isLit = BLINKS.some(([from, to]) => elapsed >= from && elapsed < to);
    materials.headlights.emissiveIntensity = isLit ? HEADLIGHT_INTENSITY : 0;
    materials.tailLights.emissiveIntensity = isLit ? TAIL_LIGHT_INTENSITY : 0;
    if (glowRef.current) {
      glowRef.current.visible = isLit;
    }

    if (elapsed < BLINKS[BLINKS.length - 1][1]) {
      invalidate();
    } else {
      startedAt.current = null;
    }
  });

  return (
    <group ref={glowRef} visible={false}>
      {[-1, 1].map((side) => (
        <sprite
          key={side}
          position={[side * width * 0.37, 0.61, length * 0.45]}
          scale={1.2}
        >
          <spriteMaterial
            map={glowTexture}
            blending={AdditiveBlending}
            depthWrite={false}
            transparent
          />
        </sprite>
      ))}
    </group>
  );
};

const createGlowTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = GLOW_SIZE;
  const context = canvas.getContext('2d');
  if (context) {
    const center = GLOW_SIZE / 2;
    const gradient = context.createRadialGradient(
      center,
      center,
      0,
      center,
      center,
      center
    );
    gradient.addColorStop(0, 'rgba(235, 242, 255, 0.9)');
    gradient.addColorStop(0.15, 'rgba(225, 236, 255, 0.4)');
    gradient.addColorStop(0.45, 'rgba(210, 226, 255, 0.1)');
    gradient.addColorStop(1, 'rgba(210, 226, 255, 0)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, GLOW_SIZE, GLOW_SIZE);
  }
  return new CanvasTexture(canvas);
};

const BLINKS = [
  [0, 350],
  [600, 950],
] as const;
const HEADLIGHT_INTENSITY = 6;
const TAIL_LIGHT_INTENSITY = 1;
const GLOW_SIZE = 128;
