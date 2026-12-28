import {
  Color,
  CustomBlending,
  Material,
  Mesh,
  MeshPhysicalMaterial,
  MeshStandardMaterial,
  Object3D,
  OneFactor,
  OneMinusSrcAlphaFactor,
} from 'three';

import {
  RegionMaterial,
  UvRegion,
  assignUvRegionMaterials,
} from './assignUvRegionMaterials';
import { blackenInterior } from './blackenInterior';
import { createLicensePlateTexture } from './createLicensePlateTexture';
import { createLogoMask } from './createLogoMask';
import { repairCreases } from './repairCreases';
import { shadePaint } from './shadePaint';
import { styleWheels } from './styleWheels';

interface StyleCarModelOptions {
  licensePlate: string;
  onUpdate: () => void;
}

/** Materials that change with the state of the car. */
export interface CarMaterials {
  /** The charge socket, with a logo that lights up. */
  chargeSocket: MeshPhysicalMaterial;
  /** The head and tail lamps, which can light up. */
  lamps: MeshPhysicalMaterial;
}

/**
 * The model ships with broken material maps: everything is fully metallic and
 * the paint has no clearcoat. This swaps in believable paint, glass and wheels,
 * and makes it our car: license plate, black interior and blacked-out badges.
 * The model is cached between visits, so it is only styled once.
 */
export const styleCarModel = (
  scene: Object3D,
  options: StyleCarModelOptions
): CarMaterials | null => {
  scene.userData.materials ??= applyStyle(scene, options);
  return scene.userData.materials;
};

const applyStyle = (
  scene: Object3D,
  { licensePlate, onUpdate }: StyleCarModelOptions
): CarMaterials | null => {
  const materials = new Map<string, MeshPhysicalMaterial>();
  const meshes: Mesh<Mesh['geometry'], MeshPhysicalMaterial>[] = [];

  scene.traverse((object) => {
    if (isPhysicalMesh(object)) {
      object.castShadow = object.material.name !== MATERIALS.glass;
      object.receiveShadow = true;
      materials.set(object.material.name, object.material);
      meshes.push(object);
    }
  });

  materials.forEach((material, name) => {
    MATERIAL_STYLES[name]?.(material);
    material.needsUpdate = true;
  });

  const lights = materials.get(MATERIALS.lights);
  const glass = materials.get(MATERIALS.glass);
  if (!lights || !glass) {
    return null;
  }

  const chargeSocket = createChargeSocketMaterial(lights);
  const lamps = createLampHousing(lights);
  const badge = new MeshStandardMaterial({ color: '#050506', roughness: 0.4 });
  const doorRegions: RegionMaterial[] = [
    { region: UV_REGIONS.ledStrip, material: createLedStrip() },
  ];
  const lightRegions: RegionMaterial[] = [
    ...doorRegions,
    createLicensePlate(licensePlate, onUpdate),
    { region: UV_REGIONS.hoodBadge, material: badge },
    { region: UV_REGIONS.lampHousing, material: lamps },
    { region: UV_REGIONS.chargeSocket, material: chargeSocket },
  ];
  const trunkRegions: RegionMaterial[] = [
    { region: UV_REGIONS.trunkLettering, material: badge },
    ...lightRegions,
  ];
  const glassRegions: RegionMaterial[] = [
    { region: UV_REGIONS.lampCovers, material: createLampCover(glass) },
  ];
  const bodyGlassRegions: RegionMaterial[] = [
    { region: UV_REGIONS.roof, material: createRoofGlass(glass) },
    ...glassRegions,
  ];

  meshes.forEach((mesh) => {
    if (mesh.material === glass) {
      assignUvRegionMaterials(
        mesh,
        mesh.name.startsWith(BODY_MESH) ? bodyGlassRegions : glassRegions
      );
    } else if (
      mesh.material.name === MATERIALS.body &&
      (mesh.name.startsWith(BODY_MESH) || mesh.name.startsWith(TRUNK_MESH))
    ) {
      // Not the doors: their shading is fine, and this leaves a mark on them.
      mesh.geometry = repairCreases(mesh.geometry);
    } else if (mesh.material === lights) {
      assignUvRegionMaterials(
        mesh,
        mesh.name.includes(DOOR_MESH)
          ? doorRegions
          : mesh.name.startsWith(TRUNK_MESH)
            ? trunkRegions
            : lightRegions
      );
    }
  });

  return { chargeSocket, lamps };
};

const isPhysicalMesh = (
  object: Object3D
): object is Mesh<Mesh['geometry'], MeshPhysicalMaterial> =>
  object instanceof Mesh && object.material instanceof MeshPhysicalMaterial;

const createLicensePlate = (
  licensePlate: string,
  onUpdate: () => void
): RegionMaterial => {
  const texture = createLicensePlateTexture(licensePlate, onUpdate);

  return {
    region: UV_REGIONS.licensePlate,
    material: new MeshStandardMaterial({
      map: texture,
      roughness: 0.45,
    }),
    onAssign: ({ minU, maxU, minV, maxV }) => {
      const scaleU = 1 / (maxU - minU);
      const scaleV = 1 / (maxV - minV);
      texture.repeat.set(scaleU, scaleV);
      texture.offset.set(-minU * scaleU, -minV * scaleV);
    },
  };
};

const createChargeSocketMaterial = (lights: MeshPhysicalMaterial) => {
  const material = lights.clone();
  material.metalness = 0;
  material.metalnessMap = null;
  material.roughness = 0.6;
  material.roughnessMap = null;
  material.emissiveMap = lights.map && createLogoMask(lights.map);
  return material;
};

// The strip over the dash and doors, in the color it is set to in our car.
const createLedStrip = () =>
  new MeshStandardMaterial({
    color: '#000000',
    emissive: '#0044ff',
    emissiveIntensity: 0.9,
  });

// Smoked, so only the light signature stands out.
const createLampHousing = (lights: MeshPhysicalMaterial) => {
  const material = lights.clone();
  material.color = new Color('#6a6a6c');
  material.emissiveMap = lights.map;
  material.emissive = new Color('#ffffff');
  material.emissiveIntensity = 0;
  return material;
};

const createRoofGlass = (glass: MeshPhysicalMaterial) => {
  const material = glass.clone();
  material.opacity = 0.93;
  material.emissive = new Color('#2e3337');
  return material;
};

const createLampCover = (glass: MeshPhysicalMaterial) => {
  const material = glass.clone();
  material.opacity = 0.12;
  material.specularIntensity = 0.15;
  return material;
};

// Reflections stay at full strength, however transparent the glass is.
const keepReflections = (material: Material) => {
  material.blending = CustomBlending;
  material.blendSrc = OneFactor;
  material.blendDst = OneMinusSrcAlphaFactor;
};

const MATERIALS = {
  body: 'TM3H_Base',
  glass: 'TM3H_Glass',
  wheels: 'TM3H_Wheels',
  lights: 'TM3H_Lights',
  interior: 'TM3H_Interior',
};

const BODY_MESH = 'TM3H';
const TRUNK_MESH = 'TRUNK';
// Door handles share the part of the atlas that holds the lamps.
const DOOR_MESH = 'DOOR';

const MATERIAL_STYLES: Record<
  string,
  (material: MeshPhysicalMaterial) => void
> = {
  [MATERIALS.body]: (material) => {
    material.color = new Color('#dadbd5');
    material.metalness = 0;
    material.metalnessMap = null;
    material.clearcoat = 1;
    // Sharper reflections show how few faces the model has.
    material.clearcoatRoughness = 0.32;
    material.specularIntensity = 0.3;
    // White paint gets the clearcoat, the black trim in the same map does not.
    material.clearcoatMap = material.map;
    shadePaint(material);
  },
  [MATERIALS.glass]: (material) => {
    material.color = new Color('#050608');
    // A little haze, or a black interior turns the windows into black holes.
    material.emissive = new Color('#282929');
    material.map = null;
    material.opacity = 0.35;
    material.metalness = 0;
    material.metalnessMap = null;
    // Slightly rough and dimmed: hard softbox edges look like stains on glass.
    material.roughness = 0.16;
    material.roughnessMap = null;
    material.specularIntensity = 0.45;
    material.specularIntensityMap = null;
    material.specularColor = new Color('#ffffff');
    material.specularColorMap = null;
    keepReflections(material);
  },
  [MATERIALS.wheels]: styleWheels,
  [MATERIALS.lights]: (material) => {
    // Also the door handles, which are not that glossy.
    material.roughness = 0.6;
    material.roughnessMap = null;
  },
  [MATERIALS.interior]: (material) => {
    material.metalness = 0;
    material.metalnessMap = null;
    material.roughness = 0.9;
    material.roughnessMap = null;
    blackenInterior(material);
  },
};

const UV_REGIONS = {
  licensePlate: { minU: 0.57, maxU: 0.99, minV: 0.26, maxV: 0.375 },
  hoodBadge: { minU: 0.68, maxU: 0.86, minV: 0, maxV: 0.195 },
  trunkLettering: { minU: 0.955, maxU: 0.975, minV: 0, maxV: 0.1 },
  ledStrip: { minU: 0.92, maxU: 0.95, minV: 0, maxV: 0.11 },
  lampHousing: { minU: 0.325, maxU: 0.68, minV: 0, maxV: 0.205 },
  chargeSocket: { minU: 0.1, maxU: 1, minV: 0.4, maxV: 1 },
  roof: { minU: 0.31, maxU: 0.835, minV: 0.03, maxV: 0.46 },
  lampCovers: { minU: 0, maxU: 1, minV: 0.8, maxV: 1 },
} satisfies Record<string, UvRegion>;
