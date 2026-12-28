import { BufferAttribute, BufferGeometry, Vector3 } from 'three';

import { repairCreases } from './repairCreases';

/** Two squares that share an edge: one flat on the floor, one at `angle`. */
const createFold = (angle: number) => {
  const geometry = new BufferGeometry();
  const x = -Math.cos(angle);
  const y = Math.sin(angle);
  geometry.setAttribute(
    'position',
    new BufferAttribute(
      new Float32Array([0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 0, 1, x, y, 0, x, y, 1]),
      3
    )
  );
  geometry.setIndex([0, 1, 2, 2, 1, 3, 4, 5, 0, 0, 5, 1]);
  geometry.computeVertexNormals();
  return geometry;
};

const getNormals = (geometry: BufferGeometry) =>
  Array.from({ length: geometry.attributes.normal.count }, (_, corner) =>
    new Vector3().fromBufferAttribute(geometry.attributes.normal, corner)
  );

describe('repairCreases', () => {
  it('should stop the shading from blending across a sharp line', () => {
    const normals = getNormals(repairCreases(createFold(Math.PI / 2)));

    normals.slice(0, 6).forEach(({ y }) => expect(Math.abs(y)).toBeCloseTo(1));
    normals.slice(6).forEach(({ x }) => expect(Math.abs(x)).toBeCloseTo(1));
  });

  it('should keep a gentle bend smooth', () => {
    const fold = createFold(Math.PI / 18);
    const before = getNormals(fold.toNonIndexed());

    getNormals(repairCreases(fold)).forEach((normal, corner) =>
      expect(normal.distanceTo(before[corner])).toBeLessThan(0.001)
    );
  });
});
