import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import {
  createCuppedTulipPetalGeometry,
  createTulipLeafGeometry,
  createWrappingSheetGeometry,
  createRibbonTailGeometry,
} from './bouquetGeometry';

function createSparkleSpriteTex() {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 0, 32, 32, 32);
  g.addColorStop(0, 'rgba(255,255,255,1)');
  g.addColorStop(0.4, 'rgba(246, 201, 212, 0.85)');
  g.addColorStop(1, 'rgba(246, 201, 212, 0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  return new THREE.CanvasTexture(c);
}

export default function Bouquet3DCanvas({
  shouldStart,
  replaySignal,
  onAssemblyComplete,
  onFlowerTap,
  onDoubleTapSparkle,
}) {
  const mountRef = useRef(null);
  const [webglError, setWebglError] = useState(false);
  const replayFnRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setWebglError(true);
      onAssemblyComplete?.();
      return;
    }

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 480;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.14;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 40);
    camera.position.set(0, 1.35, 6.8);

    // Soft Luxury Studio Florist Lighting
    const hemi = new THREE.HemisphereLight(0xfff9f5, 0xe8ccd4, 1.15);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfff4e6, 1.75);
    keyLight.position.set(3.2, 5.2, 4.5);
    keyLight.castShadow = true;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xfbe3ec, 0.95);
    fillLight.position.set(-3.5, 2.5, 3.0);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffe6b8, 3.5, 10);
    rimLight.position.set(0, 3.2, -2.2);
    scene.add(rimLight);

    // Root Bouquet Rig (rotates on drag, sways in breeze)
    const bouquetRig = new THREE.Group();
    bouquetRig.position.set(0, -1.15, 0);
    scene.add(bouquetRig);

    const clickables = [];
    const registerHit = (mesh, type) => {
      mesh.userData.hitType = type;
      clickables.push(mesh);
    };

    // Invisible center hit sphere for "I picked every little flower thinking of you."
    const centerCollider = new THREE.Mesh(
      new THREE.SphereGeometry(0.45, 10, 10),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    centerCollider.position.set(0, 2.15, 0.25);
    registerHit(centerCollider, 'center');
    bouquetRig.add(centerCollider);

    // Materials
    const stemMat = new THREE.MeshStandardMaterial({ color: 0x4f7c48, roughness: 0.65 });
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0x56854d,
      roughness: 0.55,
      side: THREE.DoubleSide,
    });
    const tulipColors = {
      purple: new THREE.MeshStandardMaterial({ color: 0x7c4ab3, roughness: 0.42, emissive: 0x1c0a30, emissiveIntensity: 0.16, side: THREE.DoubleSide }),
      pink: new THREE.MeshStandardMaterial({ color: 0xf09ec1, roughness: 0.42, emissive: 0x3b1022, emissiveIntensity: 0.14, side: THREE.DoubleSide }),
      white: new THREE.MeshStandardMaterial({ color: 0xfbf8f3, roughness: 0.38, emissive: 0x2b2520, emissiveIntensity: 0.08, side: THREE.DoubleSide }),
      rosePink: new THREE.MeshStandardMaterial({ color: 0xe6729c, roughness: 0.44, emissive: 0x380c1c, emissiveIntensity: 0.15, side: THREE.DoubleSide }),
    };

    const petalGeom = createCuppedTulipPetalGeometry(0.56, 0.35, 0.14);
    const leafGeom = createTulipLeafGeometry(1.32, 0.28);

    // 1. Stems & Tulips (arranged like the reference bouquet!)
    const tulipSpecs = [
      // Purple tulips
      { x: -0.78, y: 2.38, z: 0.15, rx: 0.22, rz: 0.32, kind: 'purple', scale: 0.96 },
      { x: -0.15, y: 2.68, z: -0.18, rx: 0.08, rz: 0.06, kind: 'purple', scale: 1.0 },
      { x: 0.22, y: 2.74, z: -0.15, rx: 0.06, rz: -0.08, kind: 'purple', scale: 0.98 },
      { x: 0.42, y: 2.36, z: 0.22, rx: 0.25, rz: -0.18, kind: 'purple', scale: 0.92 },
      { x: 0.92, y: 1.92, z: 0.36, rx: 0.42, rz: -0.45, kind: 'purple', scale: 0.9 },
      // Soft pink tulips
      { x: -0.58, y: 2.82, z: -0.22, rx: 0.05, rz: 0.22, kind: 'pink', scale: 0.96 },
      { x: -0.96, y: 2.26, z: 0.28, rx: 0.28, rz: 0.42, kind: 'pink', scale: 0.98 },
      { x: -0.42, y: 2.24, z: 0.38, rx: 0.35, rz: 0.18, kind: 'pink', scale: 1.02 },
      { x: 0.02, y: 2.45, z: 0.12, rx: 0.18, rz: 0.0, kind: 'pink', scale: 1.04 },
      { x: 0.68, y: 2.62, z: -0.05, rx: 0.14, rz: -0.28, kind: 'pink', scale: 0.98 },
      // Creamy white tulips
      { x: -0.82, y: 2.62, z: -0.08, rx: 0.15, rz: 0.34, kind: 'white', scale: 0.95 },
      { x: -0.26, y: 2.08, z: 0.52, rx: 0.44, rz: 0.12, kind: 'white', scale: 0.98 },
      { x: 0.78, y: 2.24, z: 0.24, rx: 0.28, rz: -0.35, kind: 'white', scale: 0.96 },
      { x: -0.98, y: 1.88, z: 0.48, rx: 0.48, rz: 0.46, kind: 'white', scale: 0.9 },
    ];

    const stemsList = [];
    const tulipHeads = [];

    tulipSpecs.forEach((spec, idx) => {
      const unitGroup = new THREE.Group();
      bouquetRig.add(unitGroup);

      // Green stem from pinched waist (0, 0.95, 0) up to bloom head, plus stem tail visible below!
      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(spec.x * 0.08, 0.0, spec.z * 0.08),
        new THREE.Vector3(spec.x * 0.12, 1.0, spec.z * 0.12),
        new THREE.Vector3(spec.x, spec.y, spec.z),
      ]);
      const stemMesh = new THREE.Mesh(
        new THREE.TubeGeometry(curve, 16, 0.026, 8, false),
        stemMat
      );
      stemMesh.scale.set(1, 0.001, 1);
      unitGroup.add(stemMesh);
      stemsList.push(stemMesh);

      // Tulip head (6 cupped petals)
      const head = new THREE.Group();
      head.position.set(spec.x, spec.y, spec.z);
      head.rotation.set(spec.rx, idx * 0.6, spec.rz);
      head.scale.setScalar(0.001);

      const petalPivots = [];
      for (let p = 0; p < 6; p++) {
        const pivot = new THREE.Group();
        pivot.rotation.y = (p * Math.PI) / 3 + (p % 2 === 0 ? 0 : 0.12);
        const tilt = new THREE.Group();
        tilt.rotation.x = p % 2 === 0 ? 0.28 : 0.18;
        const pMesh = new THREE.Mesh(petalGeom, tulipColors[spec.kind]);
        pMesh.position.z = p % 2 === 0 ? -0.05 : -0.03;
        registerHit(pMesh, spec.kind === 'white' ? 'white' : spec.kind === 'purple' ? 'purple' : 'pinkTulip');
        pMesh.userData.headRef = head;
        pMesh.userData.petalPivots = petalPivots;
        tilt.add(pMesh);
        pivot.add(tilt);
        head.add(pivot);
        petalPivots.push(tilt);
      }

      unitGroup.add(head);
      tulipHeads.push({ head, targetScale: spec.scale, kind: spec.kind, petalPivots, baseRot: [spec.rx, idx * 0.6, spec.rz] });
    });

    // 2. Soft Pink Garden Accent Roses (lower-front right like the reference photo!)
    const roseAccentSpots = [
      { x: 0.15, y: 1.88, z: 0.56, s: 1.0 },
      { x: 0.55, y: 2.02, z: 0.48, s: 0.94 },
      { x: -0.58, y: 1.82, z: 0.58, s: 0.85 },
    ];
    const accentBlooms = roseAccentSpots.map((sp) => {
      const g = new THREE.Group();
      g.position.set(sp.x, sp.y, sp.z);
      g.rotation.x = 0.45;
      g.scale.setScalar(0.001);
      for (let ring = 0; ring < 3; ring++) {
        const count = 4 + ring * 2;
        for (let k = 0; k < count; k++) {
          const pm = new THREE.Mesh(petalGeom, tulipColors.rosePink);
          pm.scale.set(0.52 + ring * 0.12, 0.48 + ring * 0.1, 0.6);
          pm.rotation.y = (k * Math.PI * 2) / count + ring * 0.4;
          pm.rotation.x = 0.25 + ring * 0.24;
          registerHit(pm, 'pinkTulip');
          g.add(pm);
        }
      }
      bouquetRig.add(g);
      return { group: g, targetScale: sp.s };
    });

    // 3. Delicate Lavender Sprigs + White & Powder-Blue Blossoms
    const lavenderGroup = new THREE.Group();
    bouquetRig.add(lavenderGroup);
    const lavMat = new THREE.MeshStandardMaterial({ color: 0x9b75cc, roughness: 0.5 });
    const whiteFloretMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.4 });
    const blueFloretMat = new THREE.MeshStandardMaterial({ color: 0xb6d6f2, roughness: 0.4 });

    const lavenderSprigs = [];
    for (let i = 0; i < 10; i++) {
      const sprig = new THREE.Group();
      const angle = (i / 10) * Math.PI * 2;
      const r = 0.45 + (i % 3) * 0.34;
      sprig.position.set(Math.cos(angle) * r, 2.55 + (i % 2) * 0.32, Math.sin(angle) * r * 0.55 - 0.15);
      sprig.rotation.z = -Math.cos(angle) * 0.28;
      sprig.rotation.x = Math.sin(angle) * 0.18;
      sprig.scale.setScalar(0.001);

      const sStem = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.014, 0.85, 6), stemMat);
      sStem.position.y = -0.3;
      sprig.add(sStem);

      for (let b = 0; b < 7; b++) {
        const bud = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), lavMat);
        bud.position.set(((b % 2) - 0.5) * 0.05, b * 0.065, (((b + 1) % 2) - 0.5) * 0.04);
        registerHit(bud, 'lavender');
        sprig.add(bud);
      }
      lavenderGroup.add(sprig);
      lavenderSprigs.push(sprig);
    }

    // Airy White & Tiny Powder-Blue Baby's Breath Clusters
    const tinyBlossoms = [];
    for (let i = 0; i < 36; i++) {
      const isBlue = i % 3 === 0;
      const fl = new THREE.Mesh(
        new THREE.SphereGeometry(isBlue ? 0.036 : 0.042, 8, 8),
        isBlue ? blueFloretMat : whiteFloretMat
      );
      const a = i * 2.39996;
      const rad = 0.25 + (i / 36) * 0.95;
      fl.position.set(
        Math.cos(a) * rad,
        2.15 + Math.sin(i * 0.9) * 0.48,
        Math.sin(a) * rad * 0.52 + 0.08
      );
      fl.scale.setScalar(0.001);
      registerHit(fl, 'white');
      bouquetRig.add(fl);
      tinyBlossoms.push(fl);
    }

    // 4. Natural Green Leaves around the bouquet collar
    const leaves = [];
    for (let i = 0; i < 10; i++) {
      const leaf = new THREE.Mesh(leafGeom, leafMat);
      const a = (i / 10) * Math.PI * 2;
      leaf.position.set(Math.cos(a) * 0.35, 1.35, Math.sin(a) * 0.25);
      leaf.rotation.y = a + Math.PI / 2;
      leaf.rotation.x = 0.55;
      leaf.scale.setScalar(0.001);
      bouquetRig.add(leaf);
      leaves.push(leaf);
    }

    // 5. Layered Pastel Blush-Pink & Crisp White Florist Wrapping Paper
    const wrapGroup = new THREE.Group();
    wrapGroup.scale.setScalar(0.001);
    bouquetRig.add(wrapGroup);

    const pinkPaperMat = new THREE.MeshStandardMaterial({
      color: 0xf4bfd0,
      roughness: 0.72,
      side: THREE.DoubleSide,
    });
    const whitePaperMat = new THREE.MeshStandardMaterial({
      color: 0xf8f6f7,
      roughness: 0.68,
      side: THREE.DoubleSide,
    });

    // Tall back white sheet
    const backWhiteSheet = new THREE.Mesh(createWrappingSheetGeometry(2.3, 0.72, 2.45, 0.42), whitePaperMat);
    backWhiteSheet.position.set(0, 0.85, -0.32);
    wrapGroup.add(backWhiteSheet);

    // Left & Right flared pastel pink wrapping sheets
    const leftPinkSheet = new THREE.Mesh(createWrappingSheetGeometry(1.75, 0.55, 2.25, 0.52), pinkPaperMat);
    leftPinkSheet.position.set(-0.36, 0.78, -0.1);
    leftPinkSheet.rotation.z = 0.26;
    leftPinkSheet.rotation.y = 0.35;
    wrapGroup.add(leftPinkSheet);

    const rightPinkSheet = new THREE.Mesh(createWrappingSheetGeometry(1.75, 0.55, 2.25, 0.52), pinkPaperMat);
    rightPinkSheet.position.set(0.36, 0.78, -0.1);
    rightPinkSheet.rotation.z = -0.26;
    rightPinkSheet.rotation.y = -0.35;
    wrapGroup.add(rightPinkSheet);

    // Front inner white collar & lower folded blush base
    const frontWhiteCollar = new THREE.Mesh(createWrappingSheetGeometry(1.85, 0.5, 1.15, 0.55), whitePaperMat);
    frontWhiteCollar.position.set(0, 0.92, 0.24);
    frontWhiteCollar.rotation.y = Math.PI;
    frontWhiteCollar.rotation.x = -0.22;
    wrapGroup.add(frontWhiteCollar);

    const lowerPinkBase = new THREE.Mesh(
      new THREE.CylinderGeometry(0.32, 0.46, 0.95, 20, 1, true),
      pinkPaperMat
    );
    lowerPinkBase.position.set(0, 0.52, 0);
    wrapGroup.add(lowerPinkBase);

    // 6. Lustrous Pink Satin Ribbon & Flowing Bow
    const ribbonGroup = new THREE.Group();
    ribbonGroup.position.set(0, 0.98, 0);
    ribbonGroup.scale.setScalar(0.001);
    bouquetRig.add(ribbonGroup);

    const satinMat = new THREE.MeshPhysicalMaterial({
      color: 0xf29ac0,
      roughness: 0.26,
      metalness: 0.08,
      clearcoat: 0.5,
      side: THREE.DoubleSide,
    });

    const waistBand = new THREE.Mesh(new THREE.TorusGeometry(0.33, 0.045, 12, 28), satinMat);
    waistBand.rotation.x = Math.PI / 2;
    registerHit(waistBand, 'ribbon');
    ribbonGroup.add(waistBand);

    const bowGroup = new THREE.Group();
    bowGroup.position.set(0, 0.02, 0.36);
    bowGroup.scale.setScalar(0.001);
    ribbonGroup.add(bowGroup);

    const bowKnot = new THREE.Mesh(new THREE.SphereGeometry(0.075, 12, 12), satinMat);
    registerHit(bowKnot, 'ribbon');
    bowGroup.add(bowKnot);

    // 4 satin bow loops
    [
      { rx: 0.1, ry: 0.4, rz: 0.35, x: -0.18, y: 0.06 },
      { rx: 0.1, ry: -0.4, rz: -0.35, x: 0.18, y: 0.06 },
      { rx: -0.15, ry: 0.35, rz: 0.65, x: -0.16, y: -0.05 },
      { rx: -0.15, ry: -0.35, rz: -0.65, x: 0.16, y: -0.05 },
    ].forEach((lp) => {
      const loop = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.036, 10, 22), satinMat);
      loop.position.set(lp.x, lp.y, 0);
      loop.rotation.set(lp.rx, lp.ry, lp.rz);
      loop.scale.set(1.25, 0.72, 0.6);
      registerHit(loop, 'ribbon');
      bowGroup.add(loop);
    });

    // 2 flowing satin tails
    const tailGeom = createRibbonTailGeometry(1.05, 0.09);
    const tailL = new THREE.Mesh(tailGeom, satinMat);
    tailL.position.set(-0.08, -0.02, 0.02);
    tailL.rotation.z = -0.18;
    const tailR = new THREE.Mesh(tailGeom, satinMat);
    tailR.position.set(0.08, -0.02, 0.02);
    tailR.rotation.z = 0.22;
    registerHit(tailL, 'ribbon');
    registerHit(tailR, 'ribbon');
    bowGroup.add(tailL, tailR);

    // 7. Floating Petals & Sparkle Particles (finger move + double-tap)
    const sparkleTex = createSparkleSpriteTex();
    const trailParticles = [];
    const trailGroup = new THREE.Group();
    scene.add(trailGroup);

    const spawnTrail = (nx, ny, burst = false) => {
      const count = burst ? 18 : 1;
      for (let i = 0; i < count; i++) {
        const sp = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: sparkleTex,
            color: Math.random() > 0.45 ? 0xf6b8d0 : 0xc5a8eb,
            transparent: true,
            opacity: 0.95,
            blending: THREE.AdditiveBlending,
          })
        );
        sp.position.set(
          nx * 2.5 + (burst ? (Math.random() - 0.5) * 1.8 : 0),
          ny * 2.2 + 0.8 + (burst ? (Math.random() - 0.5) * 1.4 : 0),
          (Math.random() - 0.5) * 1.0
        );
        const s = burst ? 0.16 + Math.random() * 0.18 : 0.14;
        sp.scale.set(s, s, 1);
        trailGroup.add(sp);
        trailParticles.push({
          sprite: sp,
          vx: (Math.random() - 0.5) * (burst ? 0.035 : 0.014),
          vy: 0.012 + Math.random() * 0.018,
          life: 1,
        });
      }
    };

    // 8. 12-Stage Bouquet Assembly Timeline
    let isComplete = false;
    let tl = null;

    const setImmediateComplete = () => {
      stemsList.forEach((s) => s.scale.set(1, 1, 1));
      tulipHeads.forEach((t) => t.head.scale.setScalar(t.targetScale));
      accentBlooms.forEach((a) => a.group.scale.setScalar(a.targetScale));
      lavenderSprigs.forEach((l) => l.scale.setScalar(1));
      tinyBlossoms.forEach((b) => b.scale.setScalar(1));
      leaves.forEach((l) => l.scale.setScalar(1));
      wrapGroup.scale.setScalar(1);
      ribbonGroup.scale.setScalar(1);
      bowGroup.scale.setScalar(1);
      bouquetRig.position.set(0, -1.15, 0);
      isComplete = true;
      onAssemblyComplete?.();
    };

    const runAssembly = () => {
      if (prefersReduced) {
        setImmediateComplete();
        return;
      }
      if (tl) tl.kill();
      isComplete = false;

      stemsList.forEach((s) => s.scale.set(1, 0.001, 1));
      tulipHeads.forEach((t) => t.head.scale.setScalar(0.001));
      accentBlooms.forEach((a) => a.group.scale.setScalar(0.001));
      lavenderSprigs.forEach((l) => l.scale.setScalar(0.001));
      tinyBlossoms.forEach((b) => b.scale.setScalar(0.001));
      leaves.forEach((l) => l.scale.setScalar(0.001));
      wrapGroup.scale.setScalar(0.001);
      ribbonGroup.scale.setScalar(0.001);
      bowGroup.scale.setScalar(0.001);
      bouquetRig.position.set(0, -1.45, 0);

      tl = gsap.timeline({
        onComplete: () => {
          isComplete = true;
          onAssemblyComplete?.();
        },
      });

      // Stems enter
      tl.to(
        stemsList.map((s) => s.scale),
        { y: 1, duration: 1.1, stagger: 0.05, ease: 'power2.out' }
      )
        // Purple tulips emerge
        .to(
          tulipHeads.filter((t) => t.kind === 'purple').map((t) => t.head.scale),
          {
            x: (i) => tulipHeads.filter((t) => t.kind === 'purple')[i].targetScale,
            y: (i) => tulipHeads.filter((t) => t.kind === 'purple')[i].targetScale,
            z: (i) => tulipHeads.filter((t) => t.kind === 'purple')[i].targetScale,
            duration: 0.85,
            stagger: 0.1,
            ease: 'back.out(1.5)',
          },
          '-=0.45'
        )
        // Pink & white tulips + accent blooms
        .to(
          tulipHeads.filter((t) => t.kind !== 'purple').map((t) => t.head.scale),
          {
            x: (i) => tulipHeads.filter((t) => t.kind !== 'purple')[i].targetScale,
            y: (i) => tulipHeads.filter((t) => t.kind !== 'purple')[i].targetScale,
            z: (i) => tulipHeads.filter((t) => t.kind !== 'purple')[i].targetScale,
            duration: 0.85,
            stagger: 0.07,
            ease: 'back.out(1.4)',
          },
          '-=0.35'
        )
        .to(
          accentBlooms.map((a) => a.group.scale),
          {
            x: (i) => accentBlooms[i].targetScale,
            y: (i) => accentBlooms[i].targetScale,
            z: (i) => accentBlooms[i].targetScale,
            duration: 0.75,
            stagger: 0.1,
            ease: 'back.out(1.4)',
          },
          '-=0.5'
        )
        // Lavender stems grow
        .to(
          lavenderSprigs.map((l) => l.scale),
          { x: 1, y: 1, z: 1, duration: 0.8, stagger: 0.06, ease: 'back.out(1.3)' },
          '-=0.45'
        )
        // White & tiny blue blossoms fill empty spaces
        .to(
          tinyBlossoms.map((b) => b.scale),
          { x: 1, y: 1, z: 1, duration: 0.65, stagger: 0.018, ease: 'back.out(1.5)' },
          '-=0.45'
        )
        // Green leaves unfold
        .to(
          leaves.map((l) => l.scale),
          { x: 1, y: 1, z: 1, duration: 0.75, stagger: 0.05, ease: 'power2.out' },
          '-=0.45'
        )
        // Pink wrapping paper folds around lower stems
        .to(wrapGroup.scale, { x: 1, y: 1, z: 1, duration: 1.0, ease: 'power3.out' }, '-=0.2')
        // Satin ribbon wraps & bow forms
        .to(ribbonGroup.scale, { x: 1, y: 1, z: 1, duration: 0.65, ease: 'power2.out' }, '-=0.25')
        .to(bowGroup.scale, { x: 1, y: 1, z: 1, duration: 0.75, ease: 'back.out(1.7)' }, '-=0.2')
        // Completed bouquet moves gracefully into center
        .to(bouquetRig.position, { y: -1.15, duration: 0.9, ease: 'power2.out' }, '-=0.4');
    };

    replayFnRef.current = runAssembly;
    if (shouldStart) runAssembly();

    // Pointer / Touch Drag, Breeze, Tap & Double-Tap
    let isDragging = false;
    let dragDist = 0;
    let prevX = 0;
    let targetRotY = 0;
    let rotY = 0;
    let pointerX = 0;
    let lastTap = 0;
    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();
    const dom = renderer.domElement;

    const onDown = (e) => {
      isDragging = true;
      dragDist = 0;
      prevX = e.clientX;
    };
    const onMove = (e) => {
      const rect = dom.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerX = nx;
      if (Math.random() > 0.65) spawnTrail(nx, ny, false);

      if (isDragging) {
        const dx = e.clientX - prevX;
        dragDist += Math.abs(dx);
        targetRotY = Math.max(-0.85, Math.min(0.85, targetRotY + dx * 0.008));
        prevX = e.clientX;
      }
    };
    const onUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      if (dragDist < 10 && isComplete) {
        const now = Date.now();
        if (now - lastTap < 300) {
          spawnTrail(0, 0, true);
          onDoubleTapSparkle?.();
          lastTap = 0;
          return;
        }
        lastTap = now;

        const rect = dom.getBoundingClientRect();
        pointerNDC.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointerNDC.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointerNDC, camera);
        const hits = raycaster.intersectObjects(clickables, false);
        if (hits.length > 0) {
          const hitObj = hits[0].object;
          const type = hitObj.userData.hitType;
          if (type === 'ribbon') {
            gsap.to(bowGroup.rotation, { z: 0.22, duration: 0.22, yoyo: true, repeat: 3 });
          } else if (hitObj.userData.petalPivots) {
            hitObj.userData.petalPivots.forEach((pv) => {
              gsap.to(pv.rotation, { x: pv.rotation.x + 0.16, duration: 0.32, yoyo: true, repeat: 1 });
            });
          }
          onFlowerTap?.(type);
        }
      }
    };

    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 480;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId;
    const clock = new THREE.Clock();
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      rotY += (targetRotY - rotY) * 0.08;
      bouquetRig.rotation.y = rotY + pointerX * 0.08;
      bouquetRig.rotation.z = Math.sin(t * 1.1) * 0.025;

      // Gentle breeze on individual flowers
      if (isComplete) {
        tulipHeads.forEach((th, idx) => {
          th.head.rotation.z = th.baseRot[2] + Math.sin(t * 1.4 + idx * 0.7) * 0.03;
        });
      }

      for (let i = trailParticles.length - 1; i >= 0; i--) {
        const tp = trailParticles[i];
        tp.sprite.position.x += tp.vx;
        tp.sprite.position.y += tp.vy;
        tp.life -= 0.024;
        tp.sprite.material.opacity = Math.max(0, tp.life);
        if (tp.life <= 0) {
          trailGroup.remove(tp.sprite);
          tp.sprite.material.dispose();
          trailParticles.splice(i, 1);
        }
      }

      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      if (tl) tl.kill();
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, []);

  useEffect(() => {
    if (shouldStart && replayFnRef.current) {
      replayFnRef.current();
    }
  }, [shouldStart, replaySignal]);

  if (webglError) {
    return (
      <div style={{ padding: '2.5rem', textAlign: 'center', color: '#7a5865' }}>
        💐 A Purple, Pink & White Tulip Bouquet — Made With Love for Rishika ♡
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      style={{
        width: '100%',
        height: 'clamp(400px, 58vh, 540px)',
        touchAction: 'none',
        cursor: 'grab',
        position: 'relative',
      }}
      aria-label="Interactive 3D Flower Bouquet for Rishika"
    />
  );
}
