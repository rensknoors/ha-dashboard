import { MeshPhysicalMaterial } from 'three';

/**
 * Adds the cool light that a floor throws back onto the lower half of a car.
 * Not a light in the scene: that would also tint the wheel arches and lamps.
 */
export const addFloorBounce = (material: MeshPhysicalMaterial) => {
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <emissivemap_fragment>',
      `#include <emissivemap_fragment>
      float facesFloor = 0.5 - 0.5 * inverseTransformDirection(normal, viewMatrix).y;
      totalEmissiveRadiance += diffuseColor.rgb * vec3(${BOUNCE_COLOR}) * facesFloor;`
    );
  };
};

const BOUNCE_COLOR = '0.05, 0.06, 0.1';
