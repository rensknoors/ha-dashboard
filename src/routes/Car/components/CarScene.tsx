import { CameraControls, CameraControlsImpl } from '@react-three/drei';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { MathUtils, NeutralToneMapping, PerspectiveCamera } from 'three';

import { usePageVisible } from '../usePageVisible';
import { SceneLighting } from './SceneLighting';

interface CarSceneProps {
  /** Whether to draw at all. */
  isActive: boolean;
  /** Where the camera rests when nobody is turning the car. */
  view: CarView;
  children: ReactNode;
}

export const CarScene = ({ isActive, view, children }: CarSceneProps) => {
  const isPageVisible = usePageVisible();
  const [generation, setGeneration] = useState(0);
  const rebuild = useCallback(() => setGeneration((count) => count + 1), []);

  return (
    <Canvas
      key={generation}
      dpr={[1, 1.5]}
      frameloop={isPageVisible && isActive ? 'demand' : 'never'}
      shadows="percentage"
      gl={{ antialias: true, toneMapping: NeutralToneMapping }}
      camera={{ fov: VIEW_FOVS.overview, position: INTRO_POSITION }}
    >
      <ContextLossGuard onLost={rebuild} />
      <SceneLighting />
      <WhenConnected>{children}</WhenConnected>
      <CarCameraControls view={view} />
    </Canvas>
  );
};

/**
 * A tablet may take back the memory of a scene that stays around. The studio
 * reflections are drawn only once, so then the scene has to start over.
 */
const ContextLossGuard = ({ onLost }: { onLost: () => void }) => {
  const canvas = useThree((state) => state.gl.domElement);

  useEffect(() => {
    canvas.addEventListener('webglcontextlost', onLost);
    return () => canvas.removeEventListener('webglcontextlost', onLost);
  }, [canvas, onLost]);

  return null;
};

/**
 * The labels attach to the element that the scene listens on, which is only
 * known just after the first render. Attaching earlier makes them move, and
 * then one can get lost.
 */
const WhenConnected = ({ children }: { children: ReactNode }) =>
  useThree((state) => Boolean(state.events.connected)) ? children : null;

const CarCameraControls = ({ view }: { view: CarView }) => {
  const controlsRef = useRef<CameraControlsImpl>(null);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const invalidate = useThree((state) => state.invalidate);

  const moveHome = useCallback(() => {
    controlsRef.current?.setLookAt(...VIEW_POSITIONS[view], ...TARGET, true);
    invalidate();
  }, [invalidate, view]);

  const clearResetTimer = useCallback(() => {
    if (resetTimer.current) {
      clearTimeout(resetTimer.current);
      resetTimer.current = null;
    }
  }, []);

  const scheduleReset = useCallback(() => {
    clearResetTimer();
    resetTimer.current = setTimeout(moveHome, IDLE_RESET_MS);
  }, [clearResetTimer, moveHome]);

  useEffect(() => {
    const controls = controlsRef.current;
    if (!controls) {
      return;
    }
    controls.setFocalOffset(...FOCAL_OFFSET, false);
    controls.setLookAt(...INTRO_POSITION, ...TARGET, false);
  }, []);

  useEffect(() => {
    moveHome();
    return clearResetTimer;
  }, [clearResetTimer, moveHome]);

  useFrame(({ camera }, delta) => {
    const fov = VIEW_FOVS[view];
    if (!(camera instanceof PerspectiveCamera) || camera.fov === fov) {
      return;
    }
    const next = MathUtils.damp(camera.fov, fov, FOV_SPEED, delta);
    camera.fov = Math.abs(next - fov) < 0.01 ? fov : next;
    camera.updateProjectionMatrix();
    invalidate();
  });

  return (
    <CameraControls
      ref={controlsRef}
      // The road only looks right from the front.
      enabled={view !== 'driving'}
      makeDefault
      smoothTime={0.6}
      minPolarAngle={MIN_POLAR_ANGLE}
      maxPolarAngle={MAX_POLAR_ANGLE}
      mouseButtons={{
        left: CameraControlsImpl.ACTION.ROTATE,
        middle: CameraControlsImpl.ACTION.NONE,
        right: CameraControlsImpl.ACTION.NONE,
        wheel: CameraControlsImpl.ACTION.NONE,
      }}
      touches={{
        one: CameraControlsImpl.ACTION.TOUCH_ROTATE,
        two: CameraControlsImpl.ACTION.NONE,
        three: CameraControlsImpl.ACTION.NONE,
      }}
      onStart={clearResetTimer}
      onEnd={scheduleReset}
    />
  );
};

export type CarView = 'overview' | 'chargePort' | 'driving';
type Vec3 = [number, number, number];

const TARGET: Vec3 = [0, 0.25, 0];
const VIEW_POSITIONS: Record<CarView, Vec3> = {
  overview: [6.2, 3.3, 5.8],
  chargePort: [6.6, 2.5, -5.3],
  driving: [18.1, 11, 13.3],
};
/** From afar through a long lens, so the car and the road look parallel. */
const VIEW_FOVS: Record<CarView, number> = {
  overview: 30,
  chargePort: 30,
  driving: 14,
};
const INTRO_POSITION: Vec3 = [10, 5, 10];
const FOCAL_OFFSET: Vec3 = [-1.1, -0.15, 0];
const MIN_POLAR_ANGLE = Math.PI * 0.32;
const MAX_POLAR_ANGLE = Math.PI * 0.46;
const FOV_SPEED = 4;
const IDLE_RESET_MS = 20_000;
