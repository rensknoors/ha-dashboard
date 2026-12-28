import { Color, MeshPhysicalMaterial } from 'three';

/**
 * The tyres and rims share one near black texture. This lifts the rims, keeps
 * the tyres darker than the rims, and makes the cap and its logo matte black:
 * the logo stays just light enough to make out up close.
 */
export const styleWheels = (material: MeshPhysicalMaterial) => {
  material.color = new Color(3.9, 3.95, 3.8);
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <map_fragment>',
        `#include <map_fragment>
        bool isRim = vMapUv.x > ${RIM_MIN_U} && vMapUv.y < ${RIM_MAX_V};
        bool isWheelCap = distance(vMapUv, vec2(${CAP_CENTER})) < ${CAP_RADIUS};
        // The texture has a purple tint that only shows once it is lifted.
        diffuseColor.rgb = vec3(dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)));
        if (!isRim) {
          diffuseColor.rgb = min(diffuseColor.rgb * ${TYRE_BRIGHTNESS}, 0.05);
        } else if (isWheelCap) {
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

// Where the parts sit in the wheel texture.
const RIM_MIN_U = '0.57';
const RIM_MAX_V = '0.825';
const CAP_CENTER = '0.792, 0.6165';
const CAP_RADIUS = '0.0305';
const TYRE_BRIGHTNESS = '0.45';
