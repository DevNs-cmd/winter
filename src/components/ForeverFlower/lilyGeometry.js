import * as THREE from 'three';

/**
 * Builds a gracefully curved, pointed Stargazer Lily tepal/petal geometry
 * Origin (0,0,0) is at the base of the petal where it attaches to the flower center.
 * It extends upward along +Y and curves outward/back along +Z.
 */
export function createLilyPetalGeometry(length = 2.05, maxWidth = 0.84, recurve = 0.72) {
  const segU = 18; // across width
  const segV = 32; // along length
  const geom = new THREE.PlaneGeometry(1, 1, segU, segV);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    // PlaneGeometry is centered at 0: x in [-0.5, 0.5], y in [-0.5, 0.5]
    const u = pos.getX(i) * 2; // -1 to 1 across width
    const v = pos.getY(i) + 0.5; // 0 (base) to 1 (tip)

    // Lanceolate lily petal width profile: narrow base, lush middle, pointed tip
    const widthProfile = Math.sin(Math.pow(v, 0.78) * Math.PI) * (1 - 0.12 * v);
    const x = u * (maxWidth * 0.5) * widthProfile;

    // Gentle outward arch + graceful recurve toward tip
    const y = v * length - Math.pow(v, 3.1) * 0.28;

    // Transverse cupping + central midrib + outward curl
    const cup = (1 - u * u) * 0.08 * Math.sin(v * Math.PI);
    const curl = Math.pow(v, 2.2) * recurve - Math.sin(v * Math.PI) * 0.14;
    const z = curl - cup;

    pos.setXYZ(i, x, y, z);
  }

  geom.computeVertexNormals();
  return geom;
}

/**
 * Builds a slender lanceolate lily leaf geometry
 */
export function createLilyLeafGeometry(length = 1.45, maxWidth = 0.36) {
  const geom = new THREE.PlaneGeometry(1, 1, 10, 20);
  const pos = geom.attributes.position;

  for (let i = 0; i < pos.count; i++) {
    const u = pos.getX(i) * 2;
    const v = pos.getY(i) + 0.5;
    const widthProfile = Math.sin(Math.pow(v, 0.72) * Math.PI);
    const x = u * (maxWidth * 0.5) * widthProfile;
    const y = v * length;
    const z = Math.pow(v, 1.8) * 0.45 + (1 - u * u) * 0.04;
    pos.setXYZ(i, x, y, z);
  }

  geom.computeVertexNormals();
  return geom;
}
