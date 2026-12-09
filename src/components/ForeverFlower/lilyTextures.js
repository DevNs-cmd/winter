import * as THREE from 'three';

/**
 * Generates a high-resolution procedural texture for the Crimson/Magenta Stargazer Lily petal
 * matching the reference photograph:
 * - Chartreuse/lime-yellow throat & central nectar guide
 * - Rich crimson-magenta petal blade
 * - Deep maroon speckles across the lower & middle blade
 * - Luminous frosted pink-white rim highlight
 */
export function createLilyPetalTexture() {
  const width = 512;
  const height = 1024;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');

  // Base crimson-magenta gradient from base (y=height) to tip (y=0)
  const baseGrad = ctx.createLinearGradient(0, height, 0, 0);
  baseGrad.addColorStop(0.0, '#c8d636'); // chartreuse-lime throat
  baseGrad.addColorStop(0.16, '#b8254a');
  baseGrad.addColorStop(0.45, '#cf1e4e');
  baseGrad.addColorStop(0.78, '#e33b69');
  baseGrad.addColorStop(1.0, '#f37698');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, width, height);

  // Central lime-yellow nectar stripe radiating up the midrib
  const midGrad = ctx.createRadialGradient(
    width * 0.5,
    height * 0.96,
    10,
    width * 0.5,
    height * 0.72,
    height * 0.42
  );
  midGrad.addColorStop(0.0, 'rgba(224, 232, 68, 0.98)');
  midGrad.addColorStop(0.45, 'rgba(210, 218, 60, 0.75)');
  midGrad.addColorStop(0.8, 'rgba(205, 130, 75, 0.2)');
  midGrad.addColorStop(1.0, 'rgba(205, 40, 80, 0)');
  ctx.fillStyle = midGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle longitudinal botanical veins
  ctx.strokeStyle = 'rgba(130, 12, 42, 0.22)';
  ctx.lineWidth = 2;
  for (let i = -6; i <= 6; i++) {
    ctx.beginPath();
    ctx.moveTo(width * 0.5 + i * 10, height);
    ctx.quadraticCurveTo(
      width * 0.5 + i * 32,
      height * 0.5,
      width * 0.5 + i * 12,
      0
    );
    ctx.stroke();
  }

  // Dark maroon/burgundy speckles (deterministic pseudo-random so it looks crisp & natural)
  let seed = 42;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  for (let i = 0; i < 240; i++) {
    const tY = 0.14 + rand() * 0.68; // concentrate in lower-mid 70%
    const spread = Math.sin(tY * Math.PI) * 0.36 + 0.06;
    const x = width * (0.5 + (rand() - 0.5) * 2 * spread);
    const y = height * (1 - tY);
    const rx = 2.2 + rand() * 4.5;
    const ry = 3.2 + rand() * 6.5;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((rand() - 0.5) * 0.6);
    ctx.fillStyle = rand() > 0.3 ? 'rgba(92, 6, 28, 0.78)' : 'rgba(65, 4, 20, 0.88)';
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Luminous velvety/frosted white-pink edge highlight (matching the reference art!)
  const edgeLeft = ctx.createLinearGradient(0, 0, width * 0.14, 0);
  edgeLeft.addColorStop(0, 'rgba(255, 240, 245, 0.75)');
  edgeLeft.addColorStop(1, 'rgba(255, 240, 245, 0)');
  ctx.fillStyle = edgeLeft;
  ctx.fillRect(0, 0, width * 0.14, height);

  const edgeRight = ctx.createLinearGradient(width, 0, width * 0.86, 0);
  edgeRight.addColorStop(0, 'rgba(255, 240, 245, 0.75)');
  edgeRight.addColorStop(1, 'rgba(255, 240, 245, 0)');
  ctx.fillStyle = edgeRight;
  ctx.fillRect(width * 0.86, 0, width * 0.14, height);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.needsUpdate = true;
  return texture;
}

/**
 * Generates a soft glowing circular particle sprite texture
 */
export function createSparkleTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');

  const grad = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  grad.addColorStop(0.35, 'rgba(255, 218, 232, 0.8)');
  grad.addColorStop(1, 'rgba(255, 218, 232, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const texture = new THREE.CanvasTexture(canvas);
  return texture;
}
