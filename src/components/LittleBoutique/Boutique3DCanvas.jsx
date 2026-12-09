import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { BOUTIQUE_ZONES } from './boutiqueData';

function createWoodFloorTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#c8a88a';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle Parisian parquet planks
  for (let y = 0; y < 512; y += 32) {
    for (let x = 0; x < 512; x += 64) {
      const shade = ((x + y) / 32) % 3 === 0 ? '#bfa082' : '#cfb093';
      ctx.fillStyle = shade;
      ctx.fillRect(x + 1, y + 1, 62, 30);
    }
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(4, 4);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function Boutique3DCanvas({
  activeZone,
  secretGiftOpened,
  mirrorLit,
  onSelectZone,
  onOpenSecretGift,
}) {
  const mountRef = useRef(null);
  const [webglError, setWebglError] = useState(false);
  const camTargetRef = useRef({ pos: new THREE.Vector3(0, 1.85, 6.2), look: new THREE.Vector3(0, 1.45, 0) });
  const lidRef = useRef(null);
  const mirrorGlowRef = useRef(null);

  useEffect(() => {
    const zone = BOUTIQUE_ZONES.find((z) => z.id === activeZone) || BOUTIQUE_ZONES[0];
    camTargetRef.current = {
      pos: new THREE.Vector3(...zone.cam),
      look: new THREE.Vector3(...zone.look),
    };
  }, [activeZone]);

  useEffect(() => {
    if (lidRef.current && secretGiftOpened) {
      gsap.to(lidRef.current.position, { y: 0.42, z: -0.22, duration: 0.9, ease: 'back.out(1.4)' });
      gsap.to(lidRef.current.rotation, { x: -0.55, duration: 0.9, ease: 'power2.out' });
    }
  }, [secretGiftOpened]);

  useEffect(() => {
    if (mirrorGlowRef.current) {
      gsap.to(mirrorGlowRef.current, {
        emissiveIntensity: mirrorLit ? 0.85 : 0.15,
        duration: 0.6,
      });
    }
  }, [mirrorLit]);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    } catch {
      setWebglError(true);
      return;
    }

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 420;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xf5e8ec);
    scene.fog = new THREE.FogExp2(0xf5e8ec, 0.032);

    const camera = new THREE.PerspectiveCamera(46, width / height, 0.1, 40);
    camera.position.set(0, 1.85, 6.2);

    // Warm Parisian Boutique Lighting
    const hemi = new THREE.HemisphereLight(0xfff8f0, 0xd9b8b0, 0.95);
    scene.add(hemi);

    const chandelierLight = new THREE.PointLight(0xffe1b3, 18, 16, 1.4);
    chandelierLight.position.set(0, 3.35, 0);
    chandelierLight.castShadow = true;
    scene.add(chandelierLight);

    const fillLight = new THREE.DirectionalLight(0xfff0e6, 0.9);
    fillLight.position.set(3, 4.5, 4);
    scene.add(fillLight);

    // Materials
    const woodFloorMat = new THREE.MeshStandardMaterial({
      map: createWoodFloorTexture(),
      roughness: 0.36,
      metalness: 0.05,
    });
    const blushWallMat = new THREE.MeshStandardMaterial({ color: 0xf4dde3, roughness: 0.78 });
    const creamMat = new THREE.MeshStandardMaterial({ color: 0xfbf5ec, roughness: 0.55 });
    const goldMat = new THREE.MeshStandardMaterial({ color: 0xd6b277, metalness: 0.78, roughness: 0.25 });
    const glassMat = new THREE.MeshPhysicalMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.3,
      roughness: 0.08,
      metalness: 0.05,
    });

    // Floor & Walls
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(11, 11), woodFloorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.receiveShadow = true;
    scene.add(floor);

    const backWall = new THREE.Mesh(new THREE.PlaneGeometry(11, 4.8), blushWallMat);
    backWall.position.set(0, 2.4, -4.3);
    backWall.receiveShadow = true;
    scene.add(backWall);

    const leftWall = new THREE.Mesh(new THREE.PlaneGeometry(11, 4.8), blushWallMat);
    leftWall.rotation.y = Math.PI / 2;
    leftWall.position.set(-4.3, 2.4, 0);
    scene.add(leftWall);

    const rightWall = new THREE.Mesh(new THREE.PlaneGeometry(11, 4.8), blushWallMat);
    rightWall.rotation.y = -Math.PI / 2;
    rightWall.position.set(4.3, 2.4, 0);
    scene.add(rightWall);

    // Cream Wainscoting Trim
    const trimBack = new THREE.Mesh(new THREE.BoxGeometry(8.8, 0.9, 0.08), creamMat);
    trimBack.position.set(0, 0.45, -4.25);
    scene.add(trimBack);

    // Chandelier
    const chandelier = new THREE.Group();
    chandelier.position.set(0, 3.65, 0);
    const rod = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 10), goldMat);
    rod.position.y = 0.45;
    chandelier.add(rod);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(0.65, 0.035, 12, 32), goldMat);
    ring.rotation.x = Math.PI / 2;
    chandelier.add(ring);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const bulb = new THREE.Mesh(
        new THREE.SphereGeometry(0.07, 10, 10),
        new THREE.MeshBasicMaterial({ color: 0xfff0c9 })
      );
      bulb.position.set(Math.cos(a) * 0.65, 0.08, Math.sin(a) * 0.65);
      chandelier.add(bulb);
    }
    scene.add(chandelier);

    const clickables = [];
    const registerClickable = (obj, zoneId) => {
      obj.traverse((child) => {
        if (child.isMesh) {
          child.userData.zoneId = zoneId;
          clickables.push(child);
        }
      });
    };

    // 1. Centerpiece Pedestal + Secret Gift Box ("For my Babygurll.")
    const pedestalGroup = new THREE.Group();
    const ped = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.62, 0.95, 24), creamMat);
    ped.position.y = 0.475;
    ped.castShadow = true;
    pedestalGroup.add(ped);
    const pedRim = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.025, 10, 28), goldMat);
    pedRim.rotation.x = Math.PI / 2;
    pedRim.position.y = 0.95;
    pedestalGroup.add(pedRim);

    const boxBase = new THREE.Mesh(
      new THREE.BoxGeometry(0.54, 0.36, 0.54),
      new THREE.MeshStandardMaterial({ color: 0xf4c2cf, roughness: 0.4 })
    );
    boxBase.position.y = 1.14;
    boxBase.castShadow = true;
    pedestalGroup.add(boxBase);

    const lidGroup = new THREE.Group();
    lidGroup.position.set(0, 1.34, 0);
    const lid = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.1, 0.58), creamMat);
    const bow = new THREE.Mesh(new THREE.TorusKnotGeometry(0.1, 0.025, 32, 8), goldMat);
    bow.position.y = 0.11;
    lidGroup.add(lid, bow);
    pedestalGroup.add(lidGroup);
    lidRef.current = lidGroup;

    scene.add(pedestalGroup);
    registerClickable(pedestalGroup, 'secretGift');

    // 2. Pretty Things Display (Left)
    const prettyCabinet = new THREE.Group();
    prettyCabinet.position.set(-3.3, 0, -1.5);
    prettyCabinet.rotation.y = 0.45;
    const pShelf = new THREE.Mesh(new THREE.BoxGeometry(1.5, 2.2, 0.65), creamMat);
    pShelf.position.y = 1.1;
    pShelf.castShadow = true;
    prettyCabinet.add(pShelf);
    const pTrim = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.08, 0.7), goldMat);
    pTrim.position.y = 2.2;
    prettyCabinet.add(pTrim);
    // Pretty items on shelf
    [0xf2a7ba, 0xd6b277, 0xf8efe2].forEach((col, i) => {
      const item = new THREE.Mesh(
        new THREE.CylinderGeometry(0.14, 0.16, 0.22, 14),
        new THREE.MeshStandardMaterial({ color: col, roughness: 0.35 })
      );
      item.position.set(-0.4 + i * 0.4, 2.35, 0);
      prettyCabinet.add(item);
    });
    scene.add(prettyCabinet);
    registerClickable(prettyCabinet, 'pretty');

    // 3. Cozy Corner Display (Back-Left)
    const cozyGroup = new THREE.Group();
    cozyGroup.position.set(-2.1, 0, -3.5);
    const cShelf = new THREE.Mesh(new THREE.BoxGeometry(1.5, 1.9, 0.6), creamMat);
    cShelf.position.y = 0.95;
    cozyGroup.add(cShelf);
    // Plush teddy sphere + folded knit
    const teddy = new THREE.Mesh(
      new THREE.SphereGeometry(0.22, 16, 16),
      new THREE.MeshStandardMaterial({ color: 0xc99c7c, roughness: 0.85 })
    );
    teddy.position.set(-0.25, 2.1, 0);
    const knit = new THREE.Mesh(
      new THREE.BoxGeometry(0.42, 0.18, 0.35),
      new THREE.MeshStandardMaterial({ color: 0xf4c2cf, roughness: 0.9 })
    );
    knit.position.set(0.3, 1.99, 0);
    cozyGroup.add(teddy, knit);
    scene.add(cozyGroup);
    registerClickable(cozyGroup, 'cozy');

    // 4. Memory Collection Wall (Back-Center with actual uploaded photos!)
    const memoryWall = new THREE.Group();
    memoryWall.position.set(0, 1.85, -4.18);
    const loader = new THREE.TextureLoader();
    const wallPhotos = ['/photos/photo-02.jpg', '/photos/photo-03.jpg', '/photos/photo-08.jpg'];
    wallPhotos.forEach((url, idx) => {
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.95, 1.15, 0.06), goldMat);
      frame.position.set((idx - 1) * 1.25, (idx % 2) * 0.15, 0);
      const tex = loader.load(url);
      tex.colorSpace = THREE.SRGBColorSpace;
      const pic = new THREE.Mesh(
        new THREE.PlaneGeometry(0.82, 1.02),
        new THREE.MeshBasicMaterial({ map: tex })
      );
      pic.position.z = 0.035;
      frame.add(pic);
      memoryWall.add(frame);
    });
    scene.add(memoryWall);
    registerClickable(memoryWall, 'memories');

    // 5. Sweetheart Collection (Back-Right)
    const sweetGroup = new THREE.Group();
    sweetGroup.position.set(2.1, 0, -3.5);
    const sTable = new THREE.Mesh(new THREE.CylinderGeometry(0.65, 0.65, 1.1, 20), creamMat);
    sTable.position.y = 0.55;
    sweetGroup.add(sTable);
    const cloche = new THREE.Mesh(new THREE.SphereGeometry(0.36, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), glassMat);
    cloche.position.y = 1.12;
    sweetGroup.add(cloche);
    const macaron = new THREE.Mesh(
      new THREE.CylinderGeometry(0.18, 0.18, 0.12, 16),
      new THREE.MeshStandardMaterial({ color: 0xe88ca3, roughness: 0.45 })
    );
    macaron.position.y = 1.18;
    sweetGroup.add(macaron);
    scene.add(sweetGroup);
    registerClickable(sweetGroup, 'sweetheart');

    // 6. Princess Glass Cabinet (Right)
    const princessGroup = new THREE.Group();
    princessGroup.position.set(3.3, 0, -1.4);
    princessGroup.rotation.y = -0.45;
    const prBase = new THREE.Mesh(new THREE.BoxGeometry(1.4, 1.0, 0.7), creamMat);
    prBase.position.y = 0.5;
    const prGlass = new THREE.Mesh(new THREE.BoxGeometry(1.32, 1.2, 0.62), glassMat);
    prGlass.position.y = 1.6;
    const crown = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.04, 10, 24), goldMat);
    crown.rotation.x = Math.PI / 2;
    crown.position.y = 1.25;
    princessGroup.add(prBase, prGlass, crown);
    scene.add(princessGroup);
    registerClickable(princessGroup, 'princess');

    // 7. Gift-Wrapping Counter (Front-Right)
    const wrapGroup = new THREE.Group();
    wrapGroup.position.set(2.2, 0, 1.1);
    wrapGroup.rotation.y = -0.35;
    const counter = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.95, 0.75), creamMat);
    counter.position.y = 0.475;
    const wrapBox = new THREE.Mesh(
      new THREE.BoxGeometry(0.35, 0.25, 0.35),
      new THREE.MeshStandardMaterial({ color: 0xf4c2cf })
    );
    wrapBox.position.set(-0.25, 1.08, 0);
    const spool = new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.18, 14), goldMat);
    spool.position.set(0.3, 1.04, 0.1);
    wrapGroup.add(counter, wrapBox, spool);
    scene.add(wrapGroup);
    registerClickable(wrapGroup, 'wrapping');

    // 8. Full-Length Vintage Mirror (Front-Left)
    const mirrorGroup = new THREE.Group();
    mirrorGroup.position.set(-2.9, 0, 1.2);
    mirrorGroup.rotation.y = 0.55;
    const mFrame = new THREE.Mesh(new THREE.BoxGeometry(1.05, 2.35, 0.1), goldMat);
    mFrame.position.y = 1.22;
    const mGlassMat = new THREE.MeshStandardMaterial({
      color: 0xfff6f9,
      emissive: 0xffe0c8,
      emissiveIntensity: 0.15,
      metalness: 0.75,
      roughness: 0.12,
    });
    mirrorGlowRef.current = mGlassMat;
    const mGlass = new THREE.Mesh(new THREE.PlaneGeometry(0.88, 2.15), mGlassMat);
    mGlass.position.set(0, 1.22, 0.055);
    mirrorGroup.add(mFrame, mGlass);
    scene.add(mirrorGroup);
    registerClickable(mirrorGroup, 'mirror');

    // Touch / Mouse Drag to look around + Raycast click
    let isDragging = false;
    let dragDist = 0;
    let prevX = 0;
    let prevY = 0;
    let panX = 0;
    let panY = 0;
    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2();
    const currentLook = new THREE.Vector3(0, 1.45, 0);

    const dom = renderer.domElement;

    const onDown = (e) => {
      isDragging = true;
      dragDist = 0;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onMove = (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      dragDist += Math.hypot(dx, dy);
      panX = Math.max(-1.6, Math.min(1.6, panX - dx * 0.0045));
      panY = Math.max(-0.5, Math.min(0.6, panY + dy * 0.003));
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      if (dragDist < 10) {
        const rect = dom.getBoundingClientRect();
        pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
        pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
        raycaster.setFromCamera(pointer, camera);
        const hits = raycaster.intersectObjects(clickables, false);
        if (hits.length > 0) {
          const zId = hits[0].object.userData.zoneId;
          if (zId === 'secretGift') onOpenSecretGift?.();
          else if (zId) onSelectZone?.(zId);
        }
      }
    };

    dom.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 420;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let rafId;
    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const targetPos = camTargetRef.current.pos.clone();
      targetPos.x += panX;
      targetPos.y += panY * 0.4;

      camera.position.lerp(targetPos, 0.065);
      const targetLook = camTargetRef.current.look.clone();
      targetLook.x += panX * 0.6;
      currentLook.lerp(targetLook, 0.07);
      camera.lookAt(currentLook);

      chandelier.rotation.y += 0.002;
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      dom.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, []);

  if (webglError) {
    return (
      <div style={{ padding: '2rem', textAlign: 'center', color: '#6b555f' }}>
        Welcome inside Rishika’s Little Boutique ♡
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      style={{
        width: '100%',
        height: 'clamp(320px, 48vh, 460px)',
        touchAction: 'none',
        cursor: 'grab',
        borderRadius: '24px',
        overflow: 'hidden',
        border: '1px solid rgba(214, 178, 119, 0.42)',
        boxShadow: '0 24px 60px rgba(92, 64, 51, 0.14)',
      }}
      aria-label="3D Parisian Boutique Interior"
    />
  );
}
