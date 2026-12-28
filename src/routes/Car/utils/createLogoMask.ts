import { CanvasTexture, Texture } from 'three';

/**
 * Builds an emissive map from the lamp atlas with only the Tesla logo next to
 * the charge socket: the one saturated blue shape in there.
 */
export const createLogoMask = (atlas: Texture) => {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = SIZE;
  const context = canvas.getContext('2d');

  if (context) {
    context.fillStyle = '#000000';
    context.fillRect(0, 0, SIZE, SIZE);
    context.drawImage(
      atlas.image as CanvasImageSource,
      ...LOGO_AREA,
      ...LOGO_AREA
    );
    const pixels = context.getImageData(...LOGO_AREA);
    for (let i = 0; i < pixels.data.length; i += 4) {
      const [red, , blue] = pixels.data.subarray(i, i + 3);
      const value = blue - red > 60 ? 255 : 0;
      pixels.data.fill(value, i, i + 3);
    }
    context.putImageData(pixels, LOGO_AREA[0], LOGO_AREA[1]);
  }

  const mask = new CanvasTexture(canvas);
  mask.flipY = false;
  return mask;
};

const SIZE = 1024;
const LOGO_AREA: [number, number, number, number] = [470, 605, 105, 100];
