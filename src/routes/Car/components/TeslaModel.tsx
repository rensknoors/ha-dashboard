import { useGLTF } from '@react-three/drei';
import { useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef } from 'react';
import {
  AnimationAction,
  AnimationClip,
  AnimationMixer,
  LoopOnce,
  Object3D,
  Quaternion,
} from 'three';

import {
  CAR_ANIMATION_CLIP,
  CAR_MODEL_URL,
  CHARGE_PORT_NODE,
  PART_NODES,
  REMOVED_NODES,
  WHEEL_NODES,
} from '../constants';
import {
  AnimatedPart,
  CarHotspot as CarHotspotState,
  ChargeState,
  HotspotPart,
  PartState,
} from '../types';
import { usePartAnimation } from '../usePartAnimation';
import { FlapHinge, createFlapHinge } from '../utils/createFlapHinge';
import { createPartClips } from '../utils/createPartClips';
import {
  getCenterAnchor,
  getModelOrientation,
  getModelTransform,
  getTopAnchor,
} from '../utils/modelBounds';
import { styleCarModel } from '../utils/styleCarModel';
import { CarFloor, ContactShadow } from './CarFloor';
import { CarHotspot } from './CarHotspot';
import { ChargePort } from './ChargePort';
import { Road } from './Road';

interface TeslaModelProps {
  parts: Record<AnimatedPart, PartState>;
  hotspots: Record<HotspotPart, CarHotspotState>;
  chargeState: ChargeState;
  /** In km/h; null while the car is parked. */
  drivingSpeed: number | null;
  /** Called once the car is on the screen. */
  onReady: () => void;
}

export const TeslaModel = ({
  parts,
  hotspots,
  chargeState,
  drivingSpeed,
  onReady,
}: TeslaModelProps) => {
  const { scene, animations } = useGLTF(CAR_MODEL_URL);
  const invalidate = useThree((state) => state.invalidate);

  const isDriving = drivingSpeed !== null;

  const { materials, chargePort, wheels, ...transform } = useMemo(() => {
    REMOVED_NODES.forEach((name) =>
      scene.getObjectByName(name)?.removeFromParent()
    );
    const materials = styleCarModel(scene, {
      licensePlate: import.meta.env.VITE_LICENSE_PLATE ?? '',
      onUpdate: invalidate,
    });
    const hood = scene.getObjectByName(PART_NODES.frunk);
    const trunk = scene.getObjectByName(PART_NODES.trunk);
    const wheels = WHEEL_NODES.flatMap(
      (name) => scene.getObjectByName(name) ?? []
    );
    const orientation =
      hood && trunk
        ? getModelOrientation(scene, { front: hood, rear: trunk, wheels })
        : new Quaternion();
    const modelTransform = getModelTransform(scene, CAR_LENGTH, orientation);
    const flap = scene.getObjectByName(CHARGE_PORT_NODE);
    const hinge = flap && createFlapHinge(scene, flap, orientation);
    return {
      orientation,
      ...modelTransform,
      materials,
      // These hang straight in the axles; the nodes above them are tilted.
      wheels: wheels.flatMap((wheel) => wheel.children),
      chargePort: hinge && {
        hinge,
        position: hinge.center
          .clone()
          .applyQuaternion(orientation)
          .multiplyScalar(modelTransform.scale)
          .add(modelTransform.position),
      },
    };
  }, [invalidate, scene]);
  const anchors = useMemo(
    () => getHotspotAnchors(scene, chargePort?.hinge),
    [chargePort, scene]
  );
  const { mixer, partActions } = useMemo(
    () => createActions(scene, animations),
    [scene, animations]
  );

  useEffect(() => {
    invalidate();
    return () => {
      mixer.stopAllAction();
    };
  }, [invalidate, mixer]);

  const lamps = materials?.lamps;
  useEffect(() => {
    if (lamps) {
      lamps.emissiveIntensity = isDriving ? LAMP_INTENSITY : 0;
      invalidate();
    }
  }, [invalidate, isDriving, lamps]);

  const isDrawn = useRef(false);
  useFrame(() => {
    if (!isDrawn.current) {
      isDrawn.current = true;
      // This runs just before the first frame, which takes long to draw.
      requestAnimationFrame(onReady);
    }
  });

  useFrame((_, delta) => {
    mixer.update(Math.min(delta, MAX_FRAME_DELTA));
    const isAnimating = Object.values(partActions).some((action) =>
      action?.isRunning()
    );
    if (isAnimating) {
      invalidate();
    }
  });

  return (
    <>
      <group scale={transform.scale} position={transform.position}>
        <group quaternion={transform.orientation}>
          <primitive object={scene}>
            {HOTSPOT_PARTS.map((part) =>
              anchors[part] && !isDriving ? (
                <CarHotspot
                  key={part}
                  part={part}
                  position={anchors[part]}
                  {...hotspots[part]}
                />
              ) : null
            )}
          </primitive>
        </group>
        {ANIMATED_PARTS.map((part) => (
          <PartAnimation
            key={part}
            action={partActions[part]}
            isOpen={parts[part].isOpen}
          />
        ))}
      </group>
      {chargePort ? (
        <ChargePort
          hinge={chargePort.hinge}
          position={chargePort.position}
          socket={materials?.chargeSocket}
          isOpen={hotspots.chargePort.isOpen}
          chargeState={chargeState}
        />
      ) : null}
      <ContactShadow length={transform.length} width={transform.width} />
      {isDriving ? (
        <Road speed={drivingSpeed} wheels={wheels} />
      ) : (
        <CarFloor length={transform.length} />
      )}
    </>
  );
};

useGLTF.preload(CAR_MODEL_URL);

const PartAnimation = ({
  action,
  isOpen,
}: {
  action: AnimationAction | undefined;
  isOpen: boolean;
}) => {
  usePartAnimation(action, isOpen);
  return null;
};

const createActions = (scene: Object3D, animations: AnimationClip[]) => {
  const mixer = new AnimationMixer(scene);
  const source = animations.find((clip) => clip.name === CAR_ANIMATION_CLIP);

  if (!source) {
    return {
      mixer,
      partActions: {} as Partial<Record<AnimatedPart, AnimationAction>>,
    };
  }

  const clips = createPartClips(source, PART_NODES);

  const toAction = (part: keyof typeof clips) => {
    const action = mixer.clipAction(clips[part]);
    action.setLoop(LoopOnce, 1);
    action.clampWhenFinished = true;
    return action;
  };

  const partActions: Partial<Record<AnimatedPart, AnimationAction>> =
    Object.fromEntries(ANIMATED_PARTS.map((part) => [part, toAction(part)]));

  return { mixer, partActions };
};

const getHotspotAnchors = (
  scene: Object3D,
  chargePortHinge: FlapHinge | undefined
): Partial<Record<HotspotPart, [number, number, number]>> => {
  const hood = scene.getObjectByName(PART_NODES.frunk);
  const trunk = scene.getObjectByName(PART_NODES.trunk);

  return {
    frunk: hood && getCenterAnchor(scene, hood).toArray(),
    trunk: trunk && getTopAnchor(scene, trunk).toArray(),
    chargePort: chargePortHinge?.center.toArray(),
  };
};

const CAR_LENGTH = 4.72;
const LAMP_INTENSITY = 1.6;
const MAX_FRAME_DELTA = 1 / 30;
const ANIMATED_PARTS = Object.keys(PART_NODES) as AnimatedPart[];
const HOTSPOT_PARTS: HotspotPart[] = ['frunk', 'trunk', 'chargePort'];
