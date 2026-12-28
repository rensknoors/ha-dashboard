import { CanvasTexture, SRGBColorSpace } from 'three';

/**
 * Draws a worn garage floor: cloudy patches, faint wipes and scuffs in one main
 * direction, and small dark specks. Kept subtle, it should only show up close.
 */
export const createFloorTexture = () => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIZE;
  const context = canvas.getContext('2d');
  if (context) {
    const random = createRandom(7);
    context.fillStyle = '#c4c4c4';
    context.fillRect(0, 0, SIZE, SIZE);
    CLOUDS.forEach((cloud) => drawClouds(context, random, cloud));
    drawScuffs(context, random);
    drawSpecks(context, random);
  }
  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
};

type Random = () => number;

interface Clouds {
  /** Patches along each axis; fewer across than along stretches them out. */
  columns: number;
  rows: number;
  opacity: number;
}

// Enlarging a few random pixels gives soft patches almost for free.
const drawClouds = (
  context: CanvasRenderingContext2D,
  random: Random,
  { columns, rows, opacity }: Clouds
) => {
  const patches = document.createElement('canvas');
  patches.width = columns;
  patches.height = rows;
  const patchContext = patches.getContext('2d');
  if (!patchContext) {
    return;
  }
  const image = patchContext.createImageData(columns, rows);
  for (let i = 0; i < image.data.length; i += 4) {
    image.data.fill(random() * 255, i, i + 3);
    image.data[i + 3] = 255;
  }
  patchContext.putImageData(image, 0, 0);
  context.save();
  context.globalAlpha = opacity;
  context.globalCompositeOperation = 'overlay';
  context.imageSmoothingQuality = 'high';
  context.drawImage(patches, 0, 0, SIZE, SIZE);
  context.restore();
};

const drawScuffs = (context: CanvasRenderingContext2D, random: Random) => {
  context.lineCap = 'round';
  for (let i = 0; i < SCUFF_COUNT; i += 1) {
    const x = random() * SIZE;
    const y = random() * SIZE;
    const angle = (random() - 0.5) * 0.7;
    const length = 5 + random() ** 3 * 55;
    const shade = random() < 0.75 ? 255 : 0;
    context.strokeStyle = `rgb(${shade} ${shade} ${shade} / ${0.05 + random() * 0.13})`;
    context.lineWidth = 0.8 + random() * 1.8;
    context.beginPath();
    context.moveTo(x, y);
    context.quadraticCurveTo(
      x + Math.cos(angle) * length * 0.5,
      y + Math.sin(angle) * length * 0.5 + (random() - 0.5) * 8,
      x + Math.cos(angle) * length,
      y + Math.sin(angle) * length
    );
    context.stroke();
  }
};

const drawSpecks = (context: CanvasRenderingContext2D, random: Random) => {
  for (let i = 0; i < SPECK_COUNT; i += 1) {
    const radius = 0.8 + random() ** 4 * 1.8;
    context.fillStyle = `rgb(0 0 0 / ${0.08 + random() * 0.22})`;
    context.beginPath();
    context.ellipse(
      random() * SIZE,
      random() * SIZE,
      radius * (1 + random()),
      radius,
      0,
      0,
      Math.PI * 2
    );
    context.fill();
  }
};

// Seeded (mulberry32), so the floor looks the same on every visit.
const createRandom = (seed: number): Random => {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value ^= value + Math.imul(value ^ (value >>> 7), 61 | value);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
};

const SIZE = 2048;
const CLOUDS: Clouds[] = [
  { columns: 9, rows: 12, opacity: 0.32 },
  { columns: 28, rows: 40, opacity: 0.28 },
  { columns: 110, rows: 170, opacity: 0.28 },
  { columns: 520, rows: 800, opacity: 0.28 },
];
const SCUFF_COUNT = 2600;
const SPECK_COUNT = 1800;
