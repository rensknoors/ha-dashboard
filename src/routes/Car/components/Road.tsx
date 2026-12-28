import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import { MathUtils, Object3D, ShaderMaterial } from 'three';

import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

interface RoadProps {
  /** In km/h. */
  speed: number;
  /** Turn around their own x-axis, which points to the left of the car. */
  wheels: Object3D[];
}

/** A dark road that passes under the car, lit by its own lamps. */
export const Road = ({ speed, wheels }: RoadProps) => {
  const invalidate = useThree((state) => state.invalidate);
  const isStill = usePrefersReducedMotion();
  const materialRef = useRef<ShaderMaterial>(null);
  const pace = useRef(0);
  const uniforms = useMemo(
    () => ({ uTravelled: { value: 0 }, uOpacity: { value: 0 } }),
    []
  );
  const targetPace = isStill ? 0 : getPace(speed);

  useEffect(() => invalidate(), [invalidate, targetPace]);

  useFrame((_, frameDelta) => {
    const material = materialRef.current;
    if (!material) {
      return;
    }
    const delta = Math.min(frameDelta, MAX_FRAME_DELTA);
    const { uTravelled, uOpacity } = material.uniforms;

    pace.current = MathUtils.damp(pace.current, targetPace, 2, delta);
    if (Math.abs(pace.current - targetPace) < 0.005) {
      pace.current = targetPace;
    }
    uOpacity.value = Math.min(uOpacity.value + delta / FADE_SECONDS, 1);
    uTravelled.value =
      (uTravelled.value + pace.current * MAX_ROAD_SPEED * delta) % DASH_PERIOD;
    wheels.forEach((wheel) =>
      wheel.rotateX(pace.current * MAX_WHEEL_SPEED * delta)
    );

    if (pace.current > 0 || uOpacity.value < 1) {
      invalidate();
    }
  });

  return (
    <mesh rotation-x={-Math.PI / 2}>
      <planeGeometry args={[ROAD_SIZE, ROAD_SIZE]} />
      <shaderMaterial
        ref={materialRef}
        transparent
        depthWrite={false}
        uniforms={uniforms}
        vertexShader={VERTEX_SHADER}
        fragmentShader={FRAGMENT_SHADER}
      />
    </mesh>
  );
};

/**
 * From 0 (still) to 1. Rises fast at first and then levels off: at true speed
 * the spokes and dashes would flicker, or seem to go backwards.
 */
const getPace = (speed: number) => 1 - Math.exp(-speed / 25);

const MAX_FRAME_DELTA = 1 / 20;
const FADE_SECONDS = 0.8;
const ROAD_SIZE = 44;
/** In meters per second. */
const MAX_ROAD_SPEED = 9;
/** In radians per second. The seven spokes blur into each other above this. */
const MAX_WHEEL_SPEED = 10;
const DASH_PERIOD = 9;

const VERTEX_SHADER = `
  varying vec2 vRoad;
  void main() {
    vec4 world = modelMatrix * vec4(position, 1.0);
    vRoad = world.xz;
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

// In meters from the center of the car: x to its left, y to its front.
const FRAGMENT_SHADER = `
  uniform float uTravelled;
  uniform float uOpacity;
  varying vec2 vRoad;

  float line(float center) {
    float edge = max(fwidth(vRoad.x), 0.03);
    return 1.0 - smoothstep(0.065 - edge, 0.065 + edge, abs(vRoad.x - center));
  }

  float dashes(float start) {
    float along = mod(vRoad.y + uTravelled + start, ${DASH_PERIOD.toFixed(1)});
    return smoothstep(0.0, 0.7, along) * (1.0 - smoothstep(3.8, 4.5, along));
  }

  float beam(float center) {
    float across = (vRoad.x - center) / 0.55;
    float ahead = vRoad.y - 2.6;
    return exp(-across * across)
      * smoothstep(0.0, 1.8, ahead) * (1.0 - smoothstep(1.6, 5.4, ahead));
  }

  void main() {
    float lines = max(line(-5.7), max(
      line(-2.3) * dashes(0.0),
      line(2.3) * dashes(4.0)
    ));
    float far = 1.0 - smoothstep(9.0, 20.0, length(vRoad));
    vec2 behind = (vRoad - vec2(0.0, -3.0)) / vec2(0.9, 0.6);

    vec3 light = vec3(0.17) * lines * far
      + vec3(0.13) * (beam(0.85) + beam(-0.85))
      + vec3(0.008, 0.0005, 0.0005) * exp(-dot(behind, behind));
    float alpha = max(light.r, 0.0001);
    // Bright enough for the brightest line, and mixed in linear light.
    gl_FragColor = vec4(light / alpha, 1.0);
    #include <colorspace_fragment>
    gl_FragColor.a = pow(alpha, 1.0 / 2.2) * uOpacity;
  }
`;
