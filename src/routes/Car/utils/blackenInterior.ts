import { MeshPhysicalMaterial } from 'three';

/**
 * The model has the white interior. This compresses the seats, door inserts and
 * dash strip to near black and the pillars and headliner to dark grey. Only the
 * screens stay as they are.
 */
export const blackenInterior = (material: MeshPhysicalMaterial) => {
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader.replace(
      '#include <map_fragment>',
      `#include <map_fragment>
      if (${WHITE_REGIONS.map(toCondition).join(' || ')}) {
        diffuseColor.rgb = min(diffuseColor.rgb, 0.02 + diffuseColor.rgb * 0.04);
      } else if (!${toCondition(SCREENS)}) {
        diffuseColor.rgb = min(diffuseColor.rgb, 0.03 + diffuseColor.rgb * 0.12);
      }`
    );
  };
};

type Region = [minU: number, minV: number, maxU: number, maxV: number];

const toCondition = ([minU, minV, maxU, maxV]: Region) =>
  `(vMapUv.x > ${minU.toFixed(3)} && vMapUv.y > ${minV.toFixed(3)} && vMapUv.x < ${maxU.toFixed(3)} && vMapUv.y < ${maxV.toFixed(3)})`;

const SCREENS: Region = [0.123, 0.622, 0.466, 0.735];

const WHITE_REGIONS: Region[] = [
  // Dash strip.
  [0.57, 0.178, 0.915, 0.225],
  // Front seat backs.
  [0.528, 0.41, 0.688, 0.592],
  // Door inserts.
  [0.576, 0.7, 1, 0.776],
  // Back of the center screen.
  [0.465, 0.68, 0.535, 0.735],
  // Headrests.
  [0, 0.73, 0.108, 0.84],
  // Rear bench and seat cushions.
  [0, 0.83, 0.785, 1],
];
