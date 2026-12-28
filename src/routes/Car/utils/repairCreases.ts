import { BufferAttribute, BufferGeometry, Vector3 } from 'three';

/**
 * Compressing the model removed points along some body lines. The shading then
 * blends across the line, which looks like a dent. This finds the corners whose
 * normal is far off from their own triangle, and recomputes them from the
 * triangles around it that lie on the same side of the line.
 */
export const repairCreases = (source: BufferGeometry): BufferGeometry => {
  const geometry = source.index ? source.toNonIndexed() : source.clone();
  const { position, normal } = geometry.attributes;
  const normals = new Float32Array(position.count * 3);
  const faces = getFaces(geometry);
  const facesByPoint = new Map<string, Vector3[]>();

  for (let corner = 0; corner < position.count; corner++) {
    const point = getPointKey(geometry, corner);
    const around = facesByPoint.get(point) ?? [];
    around.push(faces[Math.floor(corner / 3)]);
    facesByPoint.set(point, around);
  }

  const current = new Vector3();
  for (let corner = 0; corner < position.count; corner++) {
    const face = faces[Math.floor(corner / 3)];
    current.fromBufferAttribute(normal, corner);

    if (face.lengthSq() > 0 && current.angleTo(face) > MAX_DEVIATION) {
      const around = facesByPoint.get(getPointKey(geometry, corner)) ?? [];
      current.set(0, 0, 0);
      around
        .filter((other) => other.angleTo(face) < CREASE_ANGLE)
        .forEach((other) => current.add(other));
    }
    current.normalize().toArray(normals, corner * 3);
  }

  geometry.setAttribute('normal', new BufferAttribute(normals, 3));
  return geometry;
};

/** The direction of every triangle, as long as twice its surface. */
const getFaces = ({ attributes: { position } }: BufferGeometry) =>
  Array.from({ length: position.count / 3 }, (_, face) => {
    const [a, b, c] = [0, 1, 2].map((corner) =>
      new Vector3().fromBufferAttribute(position, face * 3 + corner)
    );
    return b.sub(a).cross(c.sub(a));
  });

const getPointKey = (
  { attributes: { position } }: BufferGeometry,
  corner: number
) =>
  `${position.getX(corner)},${position.getY(corner)},${position.getZ(corner)}`;

const MAX_DEVIATION = (15 * Math.PI) / 180;
const CREASE_ANGLE = (30 * Math.PI) / 180;
