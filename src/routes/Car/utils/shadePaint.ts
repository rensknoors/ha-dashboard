import { MeshPhysicalMaterial } from 'three';

/**
 * Studio lighting that the scene lights cannot give without side effects:
 * - cool light from the floor on the lower half, without tinting the wheels;
 * - a dark front, as nothing lights the car from there;
 * - two bright streaks along each side that only show in the floor. On the car
 *   itself, lights that bright reveal how few faces the model has.
 */
export const shadePaint = (material: MeshPhysicalMaterial) => {
  material.onBeforeCompile = (shader) => {
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        float streak(vec3 point, float height, float thickness, float rear, float front) {
          float across = (point.y - height) / thickness;
          float along = smoothstep(rear, rear + 0.35, point.z)
            * (1.0 - smoothstep(front - 0.9, front, point.z));
          return exp(-across * across) * along;
        }`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        vec3 worldNormal = inverseTransformDirection(normal, viewMatrix);
        float facesFloor = 0.5 - 0.5 * worldNormal.y;
        totalEmissiveRadiance += diffuseColor.rgb * vec3(${BOUNCE_COLOR}) * facesFloor;

        // Only the camera that draws the reflection sits below the floor.
        if (cameraPosition.y < 0.0) {
          vec3 point = cameraPosition + (vec4(-vViewPosition, 0.0) * viewMatrix).xyz;
          float facesSide = smoothstep(0.5, 0.8, abs(worldNormal.x));
          totalEmissiveRadiance += facesSide * (
            1.35 * streak(point, 0.5, 0.025, -1.1, 1.0) +
            1.15 * streak(point, 0.79, 0.035, -1.9, 1.5)
          );
        }`
      )
      .replace(
        '#include <opaque_fragment>',
        `outgoingLight *= 1.0 - ${FRONT_SHADE} * smoothstep(0.45, 0.95, worldNormal.z);
        #include <opaque_fragment>`
      );
  };
};

const BOUNCE_COLOR = '0.05, 0.06, 0.1';
const FRONT_SHADE = '0.6';
