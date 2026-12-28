import { Html } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { clsx } from 'clsx';
import { useEffect, useMemo, useRef } from 'react';
import {
  CatmullRomCurve3,
  Color,
  MathUtils,
  MeshStandardMaterial,
  Vector3,
} from 'three';

import { ChargeState } from '../types';
import { FlapHinge } from '../utils/createFlapHinge';

interface ChargePortProps {
  hinge: FlapHinge;
  socket: MeshStandardMaterial | undefined;
  /** Center of the port in the world, in meters. */
  position: Vector3;
  isOpen: boolean;
  chargeState: ChargeState;
}

/**
 * Swings the flap and shows the cable while it is plugged in. The light tells
 * whether the car charges: pulsing green, or steady blue when it does not.
 */
export const ChargePort = ({
  hinge,
  socket,
  position,
  isOpen,
  chargeState,
}: ChargePortProps) => {
  const invalidate = useThree((state) => state.invalidate);
  const isPluggedIn = chargeState !== 'unplugged';
  const target = isOpen || isPluggedIn ? 1 : 0;
  const amount = useRef(target);

  useEffect(() => {
    if (socket) {
      socket.emissive = new Color(LOGO_COLORS[chargeState]);
      socket.emissiveIntensity = isPluggedIn ? 5 : 1.5;
    }
    invalidate();
  }, [chargeState, invalidate, isPluggedIn, socket, target]);

  // The model outlives this screen, so leave it the way it was found.
  useEffect(() => {
    hinge.setOpen(amount.current);
    return () => hinge.setOpen(0);
  }, [hinge]);

  useFrame((_, delta) => {
    if (amount.current === target) {
      return;
    }
    const next = MathUtils.damp(
      amount.current,
      target,
      SWING_SPEED,
      Math.min(delta, MAX_FRAME_DELTA)
    );
    amount.current = Math.abs(next - target) < 0.002 ? target : next;
    hinge.setOpen(amount.current);
    invalidate();
  });

  return isPluggedIn ? (
    <>
      <ChargeCable from={position} />
      <ChargeGlow position={position} isCharging={chargeState === 'charging'} />
    </>
  ) : null;
};

const ChargeCable = ({ from }: { from: Vector3 }) => {
  const curve = useMemo(
    () =>
      new CatmullRomCurve3(
        CABLE_POINTS.map(
          ([x, height, z]) =>
            new Vector3(
              from.x + x,
              height ?? from.y + PLUG_OFFSET_Y,
              from.z + z
            )
        )
      ),
    [from]
  );

  return (
    <group>
      <mesh castShadow>
        <tubeGeometry args={[curve, 80, 0.014, 10]} />
        <meshStandardMaterial color="#0c0c0e" roughness={0.45} />
      </mesh>
      <mesh
        castShadow
        position={[from.x + 0.06, from.y + PLUG_OFFSET_Y, from.z]}
        rotation-z={Math.PI / 2}
      >
        <capsuleGeometry args={[0.032, 0.13, 6, 16]} />
        <meshStandardMaterial color="#17181b" roughness={0.35} />
      </mesh>
    </group>
  );
};

/**
 * Pulses in CSS on purpose: animating it in the scene would keep the GPU of the
 * tablet busy for as long as the car charges.
 */
const ChargeGlow = ({
  position,
  isCharging,
}: {
  position: Vector3;
  isCharging: boolean;
}) => {
  const glowRef = useRef<HTMLDivElement>(null);

  // HTML draws over the car, so hide it when the port faces away from us.
  useFrame(({ camera }) => {
    if (glowRef.current) {
      const isFacingUs = camera.position.x > position.x;
      glowRef.current.style.opacity = isFacingUs ? '1' : '0';
    }
  });

  return (
    <Html position={position} center zIndexRange={[5, 0]} pointerEvents="none">
      <div ref={glowRef} className="transition-opacity duration-300">
        <div
          className={clsx(
            'size-28 rounded-full mix-blend-screen',
            isCharging
              ? 'animate-pulse bg-[radial-gradient(circle,rgb(74_222_128/85%),rgb(74_222_128/28%)_40%,transparent_70%)] [animation-duration:2.4s] motion-reduce:animate-none'
              : 'bg-[radial-gradient(circle,rgb(59_130_246/85%),rgb(59_130_246/28%)_40%,transparent_70%)]'
          )}
        />
      </div>
    </Html>
  );
};

const LOGO_COLORS: Record<ChargeState, string> = {
  unplugged: '#dfe8ff',
  pluggedIn: '#2f7dff',
  charging: '#22ff66',
};
const SWING_SPEED = 5;
const MAX_FRAME_DELTA = 1 / 30;
const PLUG_OFFSET_Y = -0.02;

// Offsets from the port; a null height means level with the plug.
const CABLE_POINTS: [x: number, height: number | null, z: number][] = [
  [0.1, null, 0],
  [0.24, null, 0],
  [0.4, 0.4, -0.05],
  [0.5, 0.05, -0.2],
  [0.72, 0.016, -0.6],
  [0.6, 0.016, -1.4],
  [1.3, 0.016, -2.4],
  [2.6, 0.016, -3],
];
