import * as THREE from 'three';

/**
 * Sculpted cupped oval tulip petal geometry (origin at petal base)
 */
export function createCuppedTulipPetalGeometry(height = 0.56, width = 0.34, cupDepth = 0.14) {
  const geom = new THREE.PlaneGeometry(1, 1, 14, 20);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) * 2; // -1..1
    const v = pos.getY(i) + 0.5; // 0..1

    // Rounded tulip petal profile: narrow base, lush rounded belly, softly tapered top
    const profile = Math.sin(Math.pow(v, 0.65) * Math.PI) * 0.92 + 0.14 * (1 - v);
    const x = u * (width * 0.5) * profile;
    const y = v * height;

    // Cupping inward around the bloom center + gentle outward lip at tip
    const transverseCup = (1 - u * u) * cupDepth * Math.sin(v * Math.PI);
    const verticalCurve = Math.sin(v * Math.PI * 0.85) * 0.14 - Math.pow(v, 2.5) * 0.04;
    const z = transverseCup + verticalCurve;

    pos.setXYZ(i, x, y, z);
  }

  geom.computeVertexNormals();
  return geom;
}

/**
 * Graceful arching green tulip leaf
 */
export function createTulipLeafGeometry(length = 1.35, width = 0.28) {
  const geom = new THREE.PlaneGeometry(1, 1, 8, 18);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) * 2;
    const v = pos.getY(i) + 0.5;
    const profile = Math.sin(Math.pow(v, 0.72) * Math.PI);
    const x = u * (width * 0.5) * profile;
    const y = v * length;
    const z = Math.pow(v, 1.7) * 0.38 + (1 - u * u) * 0.03;
    pos.setXYZ(i, x, y, z);
  }

  geom.computeVertexNormals();
  return geom;
}

/**
 * Sculpted flared florist wrapping paper sheet
 */
export function createWrappingSheetGeometry(topW = 1.9, botW = 0.52, height = 2.15, curveDepth = 0.55) {
  const geom = new THREE.PlaneGeometry(1, 1, 18, 22);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) * 2; // -1..1
    const v = pos.getY(i) + 0.5; // 0 (bottom) .. 1 (top flare)

    // Taper from pinched waist to wide flared top
    const w = THREE.MathUtils.lerp(botW, topW, Math.pow(v, 1.15));
    const x = u * (w * 0.5);
    const y = v * height;

    // Wrap curvature around the bouquet + soft paper pleat folds
    const wrapArc = (1 - u * u) * curveDepth * (0.4 + 0.6 * v);
    const pleat = Math.sin(u * Math.PI * 2.5) * 0.045 * v;
    const z = -wrapArc + pleat;

    pos.setXYZ(i, x, y, z);
  }

  geom.computeVertexNormals();
  return geom;
}

/**
 * Flowing satin ribbon tail geometry
 */
export function createRibbonTailGeometry(length = 1.25, width = 0.11) {
  const geom = new THREE.PlaneGeometry(width, length, 4, 18);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const x = pos.getX(i);
    const v = 0.5 - pos.getY(i) / length; // 0 at top -> 1 at bottom
    const y = -v * length;
    const z = Math.sin(v * Math.PI * 1.4) * 0.12 + v * 0.14;
    pos.setXYZ(i, x, y, z);
  }

  geom.computeVertexNormals();
  return geom;
}
