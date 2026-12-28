import { BufferGeometry, Material, Mesh } from 'three';

export interface UvRegion {
  minU: number;
  maxU: number;
  minV: number;
  maxV: number;
}

export interface RegionMaterial {
  region: UvRegion;
  material: Material;
  /** Receives the exact UV bounds of the triangles that got the material. */
  onAssign?: (bounds: UvRegion) => void;
}

/**
 * The model paints many parts from one texture atlas. This gives the triangles
 * that sample a given part of that atlas their own material. A triangle goes to
 * the first region that fully contains it.
 */
export const assignUvRegionMaterials = (
  mesh: Mesh,
  regions: RegionMaterial[]
) => {
  if (Array.isArray(mesh.material)) {
    return;
  }

  const { rest, matches } = splitTriangles(
    mesh.geometry,
    regions.map(({ region }) => region)
  );
  if (matches.every((match) => match.length === 0)) {
    return;
  }

  const materials: Material[] = [mesh.material];
  const index = [...rest];
  mesh.geometry.clearGroups();
  mesh.geometry.addGroup(0, rest.length, 0);

  matches.forEach((match, at) => {
    if (match.length === 0) {
      return;
    }
    const { material, onAssign } = regions[at];
    mesh.geometry.addGroup(index.length, match.length, materials.length);
    materials.push(material);
    index.push(...match);
    onAssign?.(getUvBounds(mesh.geometry, match));
  });

  mesh.geometry.setIndex(index);
  mesh.material = materials;
};

const splitTriangles = (geometry: BufferGeometry, regions: UvRegion[]) => {
  const { uv, position } = geometry.attributes;
  const index = geometry.index;
  const count = index?.count ?? position.count;
  const rest: number[] = [];
  const matches: number[][] = regions.map(() => []);

  for (let i = 0; i < count; i += 3) {
    const triangle = [i, i + 1, i + 2].map((at) => index?.getX(at) ?? at);
    const match = regions.findIndex((region) =>
      triangle.every((vertex) =>
        contains(region, uv.getX(vertex), uv.getY(vertex))
      )
    );
    (matches[match] ?? rest).push(...triangle);
  }

  return { rest, matches };
};

const getUvBounds = (geometry: BufferGeometry, vertices: number[]) => {
  const { uv } = geometry.attributes;
  const us = vertices.map((vertex) => uv.getX(vertex));
  const vs = vertices.map((vertex) => uv.getY(vertex));
  return {
    minU: Math.min(...us),
    maxU: Math.max(...us),
    minV: Math.min(...vs),
    maxV: Math.max(...vs),
  };
};

const contains = (region: UvRegion, u: number, v: number) =>
  u >= region.minU && u <= region.maxU && v >= region.minV && v <= region.maxV;
