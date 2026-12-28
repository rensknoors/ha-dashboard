import { Html } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import {
  CatmullRomCurve3,
  Color,
  MathUtils,
  MeshStandardMaterial,
  Vector3,
} from 'three';

import { FlapHinge } from '../utils/createFlapHinge';

interface ChargePortProps {
  hinge: FlapHinge;
  socket: MeshStandardMaterial | undefined;
  /** Center of the port in the world, in meters. */
  position: Vector3;
  isOpen: boolean;
  isCharging: boolean;
}

/** Swings the flap, lights the logo and plugs in the cable while charging. */
export const ChargePort = ({
  hinge,
  socket,
  position,
  isOpen,
  isCharging,
}: ChargePortProps) => {
  const invalidate = useThree((state) => state.invalidate);
  const target = isOpen || isCharging ? 1 : 0;
  const amount = useRef(target);

  useEffect(() => {
    if (socket) {
      socket.emissive = new Color(isCharging ? CHARGING_GREEN : IDLE_WHITE);
      socket.emissiveIntensity = isCharging ? 5 : 1.5;
    }
    invalidate();
  }, [invalidate, isCharging, socket, target]);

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

  return isCharging ? (
    <>
      <ChargeCable from={position} />
      <ChargeGlow position={position} />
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
const ChargeGlow = ({ position }: { position: Vector3 }) => {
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
        <div className="size-28 animate-pulse rounded-full bg-[radial-gradient(circle,rgb(74_222_128/85%),rgb(74_222_128/28%)_40%,transparent_70%)] mix-blend-screen [animation-duration:2.4s] motion-reduce:animate-none" />
      </div>
    </Html>
  );
};

const CHARGING_GREEN = '#22ff66';
const IDLE_WHITE = '#dfe8ff';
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
