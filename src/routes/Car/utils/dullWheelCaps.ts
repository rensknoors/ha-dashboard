import { MeshPhysicalMaterial } from 'three';

/**
 * The model has a bright logo on a shiny wheel cap. On our car both are matte
 * black, so this leaves the logo just light enough to make out up close.
 */
export const dullWheelCaps = (material: MeshPhysicalMaterial) => {
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        bool isWheelCap = distance(vMapUv, vec2(${CAP_CENTER})) < ${CAP_RADIUS};
        if (isWheelCap) {
          diffuseColor.rgb = min(diffuseColor.rgb, 0.06 + diffuseColor.rgb * 0.012);
        }`
      )
      .replace(
        '#include <metalnessmap_fragment>',
        `#include <metalnessmap_fragment>
        if (isWheelCap) {
          roughnessFactor = 0.85;
          metalnessFactor = 0.0;
        }`
      );
  };
};

// Where the cap sits in the wheel texture.
const CAP_CENTER = '0.792, 0.6165';
const CAP_RADIUS = '0.0305';
