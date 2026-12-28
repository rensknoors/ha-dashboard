import { Group, Object3D, Quaternion, Vector3 } from 'three';

import { getLocalBox } from './modelBounds';

export interface FlapHinge {
  /** Center of the closed flap, in the space of the scene. */
  center: Vector3;
  /** 0 is closed, 1 is open. */
  setOpen: (amount: number) => void;
}

/**
 * The model has no animation for the charge port flap, so this hangs it on a
 * hinge along its top edge. Reuses the hinge when the scene already has one.
 */
export const createFlapHinge = (
  scene: Object3D,
  flap: Object3D,
  orientation: Quaternion
): FlapHinge => {
  scene.userData.flapHinge ??= buildHinge(scene, flap, orientation);
  return scene.userData.flapHinge;
};

const buildHinge = (
  scene: Object3D,
  flap: Object3D,
  orientation: Quaternion
): FlapHinge => {
  const toScene = orientation.clone().invert();
  const box = getLocalBox(scene, flap);
  const center = box.getCenter(new Vector3());
  const halfHeight = (box.max.y - box.min.y) / 2;

  // Aligned with the car, so turning around Z swings the flap outwards.
  const hinge = new Group();
  hinge.position
    .copy(UP)
    .applyQuaternion(toScene)
    .multiplyScalar(halfHeight)
    .add(center);
  hinge.quaternion.copy(toScene);
  scene.add(hinge);
  hinge.updateWorldMatrix(true, false);
  hinge.attach(flap);

  const swing = new Quaternion();
  return {
    center,
    setOpen: (amount) => {
      swing.setFromAxisAngle(FORWARD, OPEN_ANGLE * amount);
      hinge.quaternion.copy(toScene).multiply(swing);
    },
  };
};

const UP = new Vector3(0, 1, 0);
const FORWARD = new Vector3(0, 0, 1);
const OPEN_ANGLE = Math.PI * 0.62;
