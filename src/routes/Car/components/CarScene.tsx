import { CameraControls, CameraControlsImpl } from '@react-three/drei';
import { Canvas, useThree } from '@react-three/fiber';
import { ReactNode, useCallback, useEffect, useRef } from 'react';
import { NeutralToneMapping } from 'three';

import { usePageVisible } from '../usePageVisible';
import { SceneLighting } from './SceneLighting';

interface CarSceneProps {
  /** Where the camera rests when nobody is turning the car. */
  view: CarView;
  children: ReactNode;
}

export const CarScene = ({ view, children }: CarSceneProps) => {
  const isPageVisible = usePageVisible();

  return (
    <Canvas
      dpr={[1, 1.5]}
      frameloop={isPageVisible ? 'demand' : 'never'}
      shadows="percentage"
      gl={{ antialias: true, toneMapping: NeutralToneMapping }}
      camera={{ fov: CAMERA_FOV, position: INTRO_POSITION }}
    >
      <SceneLighting />
      {children}
      <CarCameraControls view={view} />
    </Canvas>
  );
};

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

  return (
    <CameraControls
      ref={controlsRef}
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

type CarView = 'overview' | 'chargePort';
type Vec3 = [number, number, number];

const CAMERA_FOV = 30;
const TARGET: Vec3 = [0, 0.25, 0];
const VIEW_POSITIONS: Record<CarView, Vec3> = {
  overview: [6.2, 3.3, 5.8],
  chargePort: [6.6, 2.5, -5.3],
};
const INTRO_POSITION: Vec3 = [10, 5, 10];
const FOCAL_OFFSET: Vec3 = [-1.1, -0.15, 0];
const MIN_POLAR_ANGLE = Math.PI * 0.32;
const MAX_POLAR_ANGLE = Math.PI * 0.46;
const IDLE_RESET_MS = 20_000;
