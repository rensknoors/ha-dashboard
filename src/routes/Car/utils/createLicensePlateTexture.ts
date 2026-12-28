import { CanvasTexture, SRGBColorSpace } from 'three';

/** Draws a Dutch license plate: yellow, with the blue EU band on the left. */
export const createLicensePlateTexture = (
  plate: string,
  onUpdate: () => void
) => {
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = HEIGHT;

  const texture = new CanvasTexture(canvas);
  texture.colorSpace = SRGBColorSpace;
  texture.flipY = false;
  texture.anisotropy = 8;

  const draw = () => {
    const context = canvas.getContext('2d');
    if (!context) {
      return;
    }
    drawPlate(context, plate);
    texture.needsUpdate = true;
  };

  draw();
  // The web font may still be loading; redraw once the real glyphs are there.
  document.fonts
    ?.load(PLATE_FONT, plate)
    .then(() => {
      draw();
      onUpdate();
    })
    .catch(() => undefined);

  return texture;
};

const drawPlate = (context: CanvasRenderingContext2D, plate: string) => {
  context.fillStyle = PLATE_YELLOW;
  context.fillRect(0, 0, WIDTH, HEIGHT);

  context.fillStyle = EU_BLUE;
  context.fillRect(0, 0, BAND_WIDTH, HEIGHT);
  drawStars(context);

  context.textAlign = 'center';
  context.textBaseline = 'alphabetic';
  context.fillStyle = '#ffffff';
  context.font = COUNTRY_FONT;
  context.fillText('NL', BAND_WIDTH / 2, HEIGHT * 0.84);

  context.fillStyle = PLATE_BLACK;
  context.font = PLATE_FONT;
  const { width, actualBoundingBoxAscent: capHeight } =
    context.measureText(plate);
  const availableWidth = WIDTH - BAND_WIDTH;
  context.save();
  context.translate(
    BAND_WIDTH + availableWidth / 2,
    (HEIGHT + CHARACTER_HEIGHT) / 2
  );
  context.scale(
    Math.min(1, (availableWidth * 0.9) / width),
    CHARACTER_HEIGHT / (capHeight || CHARACTER_HEIGHT)
  );
  context.fillText(plate, 0, 0);
  context.restore();

  context.strokeStyle = PLATE_BLACK;
  context.lineWidth = BORDER_WIDTH;
  context.strokeRect(0, 0, WIDTH, HEIGHT);
};

const drawStars = (context: CanvasRenderingContext2D) => {
  context.fillStyle = EU_YELLOW;
  for (let i = 0; i < STAR_COUNT; i += 1) {
    const angle = (i / STAR_COUNT) * Math.PI * 2;
    context.beginPath();
    context.arc(
      BAND_WIDTH / 2 + Math.cos(angle) * STAR_RING_RADIUS,
      HEIGHT * 0.32 + Math.sin(angle) * STAR_RING_RADIUS,
      STAR_RADIUS,
      0,
      Math.PI * 2
    );
    context.fill();
  }
};

// 520 x 110 mm, the size of a real plate.
const WIDTH = 1040;
const HEIGHT = 220;
const BAND_WIDTH = 92;
const CHARACTER_HEIGHT = 146;
const BORDER_WIDTH = 12;

const STAR_COUNT = 12;
const STAR_RING_RADIUS = 28;
const STAR_RADIUS = 4;

const PLATE_YELLOW = '#ffc91a';
const PLATE_BLACK = '#111111';
const EU_BLUE = '#0b3ea8';
const EU_YELLOW = '#ffcc00';

const PLATE_FONT = "600 200px 'Onest', sans-serif";
const COUNTRY_FONT = "700 54px 'Onest', sans-serif";
