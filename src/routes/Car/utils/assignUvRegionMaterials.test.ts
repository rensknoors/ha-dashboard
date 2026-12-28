import { BufferGeometry, Float32BufferAttribute, Material, Mesh } from 'three';

import { assignUvRegionMaterials } from './assignUvRegionMaterials';

const RIGHT = { minU: 0.5, maxU: 1, minV: 0, maxV: 0.5 };
const LEFT = { minU: 0, maxU: 0.3, minV: 0, maxV: 0.5 };
const EMPTY = { minU: 0.95, maxU: 1, minV: 0.95, maxV: 1 };

const createMesh = () => {
  const geometry = new BufferGeometry();
  geometry.setAttribute(
    'position',
    new Float32BufferAttribute(new Array(27).fill(0), 3)
  );
  const inRight = [0.6, 0.1, 0.9, 0.1, 0.9, 0.4];
  const inLeft = [0.1, 0.1, 0.2, 0.1, 0.2, 0.2];
  const acrossTheEdge = [0.4, 0.1, 0.9, 0.1, 0.9, 0.4];
  geometry.setAttribute(
    'uv',
    new Float32BufferAttribute([...inRight, ...inLeft, ...acrossTheEdge], 2)
  );
  geometry.setIndex([0, 1, 2, 3, 4, 5, 6, 7, 8]);
  return new Mesh<BufferGeometry, Material | Material[]>(
    geometry,
    new Material()
  );
};

describe('assignUvRegionMaterials', () => {
  it('gives each region its own material and keeps the rest', () => {
    const mesh = createMesh();
    const original = mesh.material;
    const right = new Material();
    const left = new Material();

    assignUvRegionMaterials(mesh, [
      { region: RIGHT, material: right },
      { region: LEFT, material: left },
    ]);

    expect(mesh.material).toEqual([original, right, left]);
    expect(Array.from(mesh.geometry.index!.array)).toEqual([
      6, 7, 8, 0, 1, 2, 3, 4, 5,
    ]);
    expect(mesh.geometry.groups).toEqual([
      { start: 0, count: 3, materialIndex: 0 },
      { start: 3, count: 3, materialIndex: 1 },
      { start: 6, count: 3, materialIndex: 2 },
    ]);
  });

  it('reports the exact bounds of the matched triangles', () => {
    const onAssign = vi.fn();

    assignUvRegionMaterials(createMesh(), [
      { region: RIGHT, material: new Material(), onAssign },
    ]);

    const [bounds] = onAssign.mock.calls[0];
    expect(bounds.minU).toBeCloseTo(0.6);
    expect(bounds.maxU).toBeCloseTo(0.9);
    expect(bounds.minV).toBeCloseTo(0.1);
    expect(bounds.maxV).toBeCloseTo(0.4);
  });

  it('leaves the mesh alone when nothing matches', () => {
    const mesh = createMesh();
    const original = mesh.material;
    const onAssign = vi.fn();

    assignUvRegionMaterials(mesh, [
      { region: EMPTY, material: new Material(), onAssign },
    ]);

    expect(mesh.material).toBe(original);
    expect(mesh.geometry.groups).toEqual([]);
    expect(onAssign).not.toHaveBeenCalled();
  });
});
