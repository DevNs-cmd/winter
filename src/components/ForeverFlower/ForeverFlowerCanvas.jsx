import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { createLilyPetalTexture, createSparkleTexture } from './lilyTextures';
import { createLilyPetalGeometry, createLilyLeafGeometry } from './lilyGeometry';

export default function ForeverFlowerCanvas({
  shouldStart,
  replaySignal,
  onBloomComplete,
  onPetalTap,
  onCenterTap,
  onDoubleTapGlow,
}) {
  const mountRef = useRef(null);
  const [webglError, setWebglError] = useState(false);
  const animTriggerRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      setWebglError(true);
      onBloomComplete?.();
      return;
    }

    const width = container.clientWidth || 360;
    const height = container.clientHeight || 460;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 50);
    camera.position.set(0, 1.55, 6.4);

    // Lighting: warm key spotlight + soft pink subsurface rim + cool winter ambient
    const ambient = new THREE.AmbientLight(0xffeef4, 0.85);
    scene.add(ambient);

    const keyLight = new THREE.SpotLight(0xfff0d4, 28, 20, Math.PI / 4, 0.55, 1.2);
    keyLight.position.set(2.8, 5.4, 4.6);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xf6c9d4, 1.35);
    rimLight.position.set(-3.2, 2.5, -2.8);
    scene.add(rimLight);

    const warmGlowLight = new THREE.PointLight(0xffb5c8, 0, 7);
    warmGlowLight.position.set(0, 2.15, 0.6);
    scene.add(warmGlowLight);

    // Root flower group for rotation & gentle sway
    const flowerRig = new THREE.Group();
    flowerRig.position.set(0, -1.65, 0);
    scene.add(flowerRig);

    // 1. Snow Mound + Melting Patch + Glowing Seed
    const snowMat = new THREE.MeshStandardMaterial({
      color: 0xf8fbff,
      roughness: 0.78,
      metalness: 0.02,
      transparent: true,
      opacity: 0.94,
    });
    const snowMound = new THREE.Mesh(
      new THREE.SphereGeometry(1.45, 32, 16, 0, Math.PI * 2, 0, Math.PI * 0.45),
      snowMat
    );
    snowMound.scale.set(1.25, 0.28, 1.15);
    snowMound.position.set(0, -0.1, 0);
    flowerRig.add(snowMound);

    const meltRingMat = new THREE.MeshBasicMaterial({
      color: 0xffe4b8,
      transparent: true,
      opacity: 0,
      side: THREE.DoubleSide,
    });
    const meltRing = new THREE.Mesh(new THREE.RingGeometry(0.06, 0.36, 32), meltRingMat);
    meltRing.rotation.x = -Math.PI / 2;
    meltRing.position.set(0, 0.28, 0);
    flowerRig.add(meltRing);

    const seedMat = new THREE.MeshStandardMaterial({
      color: 0xffe0a3,
      emissive: 0xf4a261,
      emissiveIntensity: 1.6,
      roughness: 0.3,
    });
    const seedMesh = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), seedMat);
    seedMesh.position.set(0, 0.32, 0);
    seedMesh.scale.setScalar(0.001);
    flowerRig.add(seedMesh);

    // 2. Stem (grows from y=0.25 up to y=2.65)
    const stemGroup = new THREE.Group();
    stemGroup.position.set(0, 0.25, 0);
    flowerRig.add(stemGroup);

    const stemCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(-0.04, 0.85, 0.03),
      new THREE.Vector3(0.03, 1.7, -0.02),
      new THREE.Vector3(0, 2.4, 0.05),
    ]);
    const stemMat = new THREE.MeshStandardMaterial({
      color: 0x3e723d,
      roughness: 0.62,
    });
    const stemMesh = new THREE.Mesh(
      new THREE.TubeGeometry(stemCurve, 28, 0.055, 12, false),
      stemMat
    );
    stemGroup.scale.set(1, 0.001, 1);
    stemGroup.add(stemMesh);

    // 3. Lanceolate Leaves along the stem
    const leafGeom = createLilyLeafGeometry(1.35, 0.34);
    const leafMat = new THREE.MeshStandardMaterial({
      color: 0x457d43,
      roughness: 0.52,
      side: THREE.DoubleSide,
    });
    const leafConfigs = [
      { y: 0.72, rotY: 0.4, tilt: 1.05, scale: 0.9 },
      { y: 0.98, rotY: 2.6, tilt: 1.12, scale: 1.0 },
      { y: 1.38, rotY: 4.5, tilt: 0.96, scale: 0.88 },
      { y: 1.68, rotY: 1.2, tilt: 0.9, scale: 0.78 },
    ];
    const leafMeshes = leafConfigs.map((cfg) => {
      const leaf = new THREE.Mesh(leafGeom, leafMat);
      leaf.position.set(0, cfg.y, 0);
      leaf.rotation.y = cfg.rotY;
      leaf.rotation.x = cfg.tilt;
      leaf.scale.setScalar(0.001);
      stemGroup.add(leaf);
      return { mesh: leaf, targetScale: cfg.scale, baseTilt: cfg.tilt };
    });

    // 4. Companion unopened lime-green bud (visible in reference!)
    const sideBudGroup = new THREE.Group();
    sideBudGroup.position.set(-0.22, 2.05, -0.18);
    sideBudGroup.rotation.z = 0.28;
    sideBudGroup.scale.setScalar(0.001);
    const budMesh = new THREE.Mesh(
      new THREE.ConeGeometry(0.14, 0.62, 14),
      new THREE.MeshStandardMaterial({ color: 0x9dbb46, roughness: 0.48 })
    );
    budMesh.position.y = 0.31;
    sideBudGroup.add(budMesh);
    stemGroup.add(sideBudGroup);

    // 5. Main Lily Bloom Head at top of stem
    const headGroup = new THREE.Group();
    headGroup.position.set(0, 2.42, 0.08);
    headGroup.rotation.x = 0.28; // Faces gently toward her
    flowerRig.add(headGroup);

    const petalTexture = createLilyPetalTexture();
    const petalMat = new THREE.MeshStandardMaterial({
      map: petalTexture,
      roughness: 0.42,
      metalness: 0.04,
      emissive: new THREE.Color(0x520b22),
      emissiveIntensity: 0.28,
      side: THREE.DoubleSide,
    });

    const outerPetalGeom = createLilyPetalGeometry(1.98, 0.82, 0.76);
    const innerPetalGeom = createLilyPetalGeometry(1.88, 0.88, 0.68);

    const petals = [];
    // 6 Petals: 3 outer (0, 120, 240 deg) + 3 inner (60, 180, 300 deg)
    for (let i = 0; i < 6; i++) {
      const isOuter = i % 2 === 0;
      const pivot = new THREE.Group();
      pivot.rotation.z = (i * Math.PI) / 3; // radial arrangement around flower center

      const tiltGroup = new THREE.Group();
      tiltGroup.rotation.x = 0.14; // Starts closed like a bud

      const mesh = new THREE.Mesh(
        isOuter ? outerPetalGeom : innerPetalGeom,
        petalMat.clone()
      );
      mesh.userData = { petalIndex: i, isPetal: true };
      tiltGroup.add(mesh);
      pivot.add(tiltGroup);
      headGroup.add(pivot);

      petals.push({
        isOuter,
        pivot,
        tiltGroup,
        mesh,
        targetOpenX: isOuter ? 1.08 : 0.94,
        flutterOffset: 0,
      });
    }

    // 6. Flower Center: 6 Curved Stamens with Rust-Orange Anthers + Green Pistil
    const centerGroup = new THREE.Group();
    centerGroup.scale.setScalar(0.001);
    headGroup.add(centerGroup);

    // Invisible generous tap target for the flower center
    const centerTapTarget = new THREE.Mesh(
      new THREE.SphereGeometry(0.46, 12, 12),
      new THREE.MeshBasicMaterial({ visible: false })
    );
    centerTapTarget.position.set(0, 0, 0.35);
    centerTapTarget.userData = { isCenter: true };
    centerGroup.add(centerTapTarget);

    const filamentMat = new THREE.MeshStandardMaterial({ color: 0xb7cf46, roughness: 0.45 });
    const antherMat = new THREE.MeshStandardMaterial({ color: 0xc85d1a, roughness: 0.55 });

    for (let i = 0; i < 6; i++) {
      const angle = (i * Math.PI) / 3 + 0.22;
      const stamen = new THREE.Group();
      stamen.rotation.z = angle;

      const curve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0, 0, 0),
        new THREE.Vector3(0.18, 0, 0.42),
        new THREE.Vector3(0.32, 0, 0.85),
      ]);
      const filament = new THREE.Mesh(new THREE.TubeGeometry(curve, 12, 0.018, 6, false), filamentMat);
      stamen.add(filament);

      const anther = new THREE.Mesh(new THREE.CapsuleGeometry(0.042, 0.16, 6, 10), antherMat);
      anther.position.set(0.33, 0, 0.88);
      anther.rotation.z = Math.PI / 2.2;
      anther.rotation.y = 0.4;
      stamen.add(anther);

      centerGroup.add(stamen);
    }

    // Central Green Pistil + 3-lobed Stigma
    const pistilCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(0, 0, 0),
      new THREE.Vector3(0, 0.04, 0.55),
      new THREE.Vector3(0, 0.06, 1.05),
    ]);
    const pistil = new THREE.Mesh(
      new THREE.TubeGeometry(pistilCurve, 12, 0.025, 8, false),
      new THREE.MeshStandardMaterial({ color: 0x8dbd46, roughness: 0.4 })
    );
    centerGroup.add(pistil);

    const stigma = new THREE.Mesh(
      new THREE.SphereGeometry(0.068, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0x5c9638, roughness: 0.45 })
    );
    stigma.scale.set(1.1, 1.1, 0.85);
    stigma.position.set(0, 0.06, 1.08);
    centerGroup.add(stigma);

    // 7. Ambient Floating Sparkle Particles + Swipe Particles
    const sparkleTex = createSparkleTexture();
    const sparkleCount = 42;
    const sparklePositions = new Float32Array(sparkleCount * 3);
    for (let i = 0; i < sparkleCount; i++) {
      sparklePositions[i * 3] = (Math.random() - 0.5) * 4.5;
      sparklePositions[i * 3 + 1] = Math.random() * 4.2 - 0.5;
      sparklePositions[i * 3 + 2] = (Math.random() - 0.5) * 2.5;
    }
    const sparkleGeom = new THREE.BufferGeometry();
    sparkleGeom.setAttribute('position', new THREE.BufferAttribute(sparklePositions, 3));
    const sparkleMat = new THREE.PointsMaterial({
      size: 0.14,
      map: sparkleTex,
      transparent: true,
      opacity: 0,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });
    const sparklePoints = new THREE.Points(sparkleGeom, sparkleMat);
    scene.add(sparklePoints);

    // Dynamic swipe particle pool
    const swipeParticles = [];
    const swipeGroup = new THREE.Group();
    scene.add(swipeGroup);

    const spawnSwipeParticle = (ndcX, ndcY) => {
      const mat = new THREE.SpriteMaterial({
        map: sparkleTex,
        color: Math.random() > 0.4 ? 0xf6c9d4 : 0xffe4a8,
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
      });
      const sprite = new THREE.Sprite(mat);
      sprite.position.set(ndcX * 2.8, ndcY * 2.4 + 1.3, (Math.random() - 0.5) * 1.2);
      const s = 0.12 + Math.random() * 0.14;
      sprite.scale.set(s, s, 1);
      swipeGroup.add(sprite);
      swipeParticles.push({
        sprite,
        vx: (Math.random() - 0.5) * 0.015,
        vy: 0.012 + Math.random() * 0.018,
        life: 1,
      });
    };

    // Hide petals initially until bud forms
    petals.forEach((p) => {
      p.mesh.scale.setScalar(0.001);
    });

    // Growth & Bloom Timeline
    let isBloomed = false;
    let activeTl = null;

    const setImmediateBloomed = () => {
      seedMesh.scale.setScalar(0.001);
      meltRingMat.opacity = 0.45;
      stemGroup.scale.set(1, 1, 1);
      leafMeshes.forEach((l) => l.mesh.scale.setScalar(l.targetScale));
      sideBudGroup.scale.setScalar(1);
      petals.forEach((p) => {
        p.mesh.scale.setScalar(1);
        p.tiltGroup.rotation.x = p.targetOpenX;
      });
      centerGroup.scale.setScalar(1);
      warmGlowLight.intensity = 2.6;
      sparkleMat.opacity = 0.85;
      isBloomed = true;
      onBloomComplete?.();
    };

    const runGrowthAnimation = () => {
      if (prefersReduced) {
        setImmediateBloomed();
        return;
      }
      if (activeTl) activeTl.kill();

      isBloomed = false;
      seedMesh.scale.setScalar(0.001);
      meltRingMat.opacity = 0;
      stemGroup.scale.set(1, 0.001, 1);
      leafMeshes.forEach((l) => l.mesh.scale.setScalar(0.001));
      sideBudGroup.scale.setScalar(0.001);
      petals.forEach((p) => {
        p.mesh.scale.setScalar(0.001);
        p.tiltGroup.rotation.x = 0.14;
      });
      centerGroup.scale.setScalar(0.001);
      warmGlowLight.intensity = 0;
      sparkleMat.opacity = 0;

      const tl = gsap.timeline({
        onComplete: () => {
          isBloomed = true;
          onBloomComplete?.();
        },
      });
      activeTl = tl;

      // 1-2. Glowing seed appears & snow melts
      tl.to(seedMesh.scale, { x: 1, y: 1, z: 1, duration: 0.7, ease: 'back.out(1.7)' })
        .to(meltRingMat, { opacity: 0.55, duration: 0.9 }, '-=0.3')
        .to(meltRing.scale, { x: 1.5, y: 1.5, duration: 1.1 }, '<')
        // 3-4. Shoot emerges & stem grows
        .to(seedMesh.scale, { x: 0.001, y: 0.001, z: 0.001, duration: 0.4 }, '-=0.2')
        .to(stemGroup.scale, { y: 1, duration: 1.85, ease: 'power2.out' }, '-=0.2')
        // 5. Leaves unfold naturally
        .to(
          leafMeshes.map((l) => l.mesh.scale),
          {
            x: (i) => leafMeshes[i].targetScale,
            y: (i) => leafMeshes[i].targetScale,
            z: (i) => leafMeshes[i].targetScale,
            duration: 0.9,
            stagger: 0.16,
            ease: 'back.out(1.3)',
          },
          '-=1.1'
        )
        // 6. Bud & companion bud form
        .to(sideBudGroup.scale, { x: 1, y: 1, z: 1, duration: 0.75, ease: 'back.out(1.5)' }, '-=0.5')
        .to(
          petals.map((p) => p.mesh.scale),
          { x: 1, y: 1, z: 1, duration: 0.85, stagger: 0.06, ease: 'power2.out' },
          '-=0.55'
        )
        // 7. Outer petals unfurl
        .to(
          petals.filter((p) => p.isOuter).map((p) => p.tiltGroup.rotation),
          {
            x: (i) => petals.filter((p) => p.isOuter)[i].targetOpenX,
            duration: 1.45,
            stagger: 0.12,
            ease: 'power2.inOut',
          },
          '-=0.2'
        )
        // 8. Inner petals unfold
        .to(
          petals.filter((p) => !p.isOuter).map((p) => p.tiltGroup.rotation),
          {
            x: (i) => petals.filter((p) => !p.isOuter)[i].targetOpenX,
            duration: 1.45,
            stagger: 0.12,
            ease: 'power2.inOut',
          },
          '-=0.95'
        )
        // 9. Stamens & center extend
        .to(centerGroup.scale, { x: 1, y: 1, z: 1, duration: 1.0, ease: 'back.out(1.5)' }, '-=0.9')
        // 10. Warm glow & floating particles
        .to(warmGlowLight, { intensity: 2.8, duration: 1.2 }, '-=0.6')
        .to(sparkleMat, { opacity: 0.85, duration: 1.2 }, '<');
    };

    animTriggerRef.current = runGrowthAnimation;
    if (shouldStart) {
      runGrowthAnimation();
    }

    // Pointer, Touch, Drag, Pinch, Raycast & Double-Tap Interaction State
    let rotY = 0.12;
    let rotX = 0.08;
    let targetRotY = 0.12;
    let targetRotX = 0.08;
    let targetZoom = 6.4;
    let pointerInfluenceX = 0;
    let pointerInfluenceY = 0;

    let isDragging = false;
    let dragDist = 0;
    let prevX = 0;
    let prevY = 0;
    let pinchStartDist = null;
    let pinchStartZoom = 6.4;
    let lastTapTime = 0;

    const raycaster = new THREE.Raycaster();
    const pointerNDC = new THREE.Vector2();

    const triggerBloomGlow = () => {
      onDoubleTapGlow?.();
      gsap.fromTo(
        warmGlowLight,
        { intensity: 7.5 },
        { intensity: 2.8, duration: 1.4, ease: 'power2.out' }
      );
      petals.forEach((p, idx) => {
        gsap.to(p.tiltGroup.rotation, {
          x: p.targetOpenX + 0.12,
          duration: 0.45,
          yoyo: true,
          repeat: 1,
          delay: idx * 0.04,
        });
      });
    };

    const handleTapAt = (clientX, clientY) => {
      const rect = renderer.domElement.getBoundingClientRect();
      pointerNDC.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNDC.y = -((clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(pointerNDC, camera);
      const hitCenter = raycaster.intersectObject(centerTapTarget, false);
      if (hitCenter.length > 0 && isBloomed) {
        onCenterTap?.();
        gsap.fromTo(centerGroup.scale, { x: 1.22, y: 1.22, z: 1.22 }, { x: 1, y: 1, z: 1, duration: 0.5 });
        return;
      }

      const hitPetals = raycaster.intersectObjects(
        petals.map((p) => p.mesh),
        false
      );
      if (hitPetals.length > 0 && isBloomed) {
        const hitMesh = hitPetals[0].object;
        const pIdx = hitMesh.userData.petalIndex;
        const pObj = petals[pIdx];
        if (pObj) {
          gsap.to(pObj.tiltGroup.rotation, {
            x: pObj.targetOpenX + 0.18,
            duration: 0.28,
            yoyo: true,
            repeat: 1,
            ease: 'sine.inOut',
          });
          onPetalTap?.(pIdx);
        }
      }
    };

    const dom = renderer.domElement;

    const onPointerDown = (e) => {
      if (e.pointerType === 'touch' && !e.isPrimary) return;
      isDragging = true;
      dragDist = 0;
      prevX = e.clientX;
      prevY = e.clientY;
    };

    const onPointerMove = (e) => {
      const rect = dom.getBoundingClientRect();
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const ny = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerInfluenceX = nx * 0.14;
      pointerInfluenceY = ny * 0.08;

      if (isDragging) {
        const dx = e.clientX - prevX;
        const dy = e.clientY - prevY;
        dragDist += Math.hypot(dx, dy);
        targetRotY += dx * 0.0085;
        targetRotX = Math.max(-0.55, Math.min(0.65, targetRotX + dy * 0.006));
        prevX = e.clientX;
        prevY = e.clientY;
        if (Math.random() > 0.45) spawnSwipeParticle(nx, ny);
      }
    };

    const onPointerUp = (e) => {
      if (!isDragging) return;
      isDragging = false;
      if (dragDist < 10) {
        const now = Date.now();
        if (now - lastTapTime < 300) {
          triggerBloomGlow();
          lastTapTime = 0;
        } else {
          lastTapTime = now;
          handleTapAt(e.clientX, e.clientY);
        }
      }
    };

    const onTouchStart = (e) => {
      if (e.touches.length === 2) {
        isDragging = false;
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        pinchStartDist = Math.hypot(dx, dy);
        pinchStartZoom = targetZoom;
      }
    };

    const onTouchMove = (e) => {
      if (e.touches.length === 2 && pinchStartDist) {
        e.preventDefault();
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.hypot(dx, dy);
        const ratio = pinchStartDist / dist;
        targetZoom = Math.max(4.4, Math.min(8.4, pinchStartZoom * ratio));
      }
    };

    const onTouchEnd = () => {
      pinchStartDist = null;
    };

    dom.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);
    dom.addEventListener('touchstart', onTouchStart, { passive: true });
    dom.addEventListener('touchmove', onTouchMove, { passive: false });
    dom.addEventListener('touchend', onTouchEnd);

    const handleResize = () => {
      if (!container) return;
      const w = container.clientWidth || 360;
      const h = container.clientHeight || 460;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', handleResize);

    // Render loop
    let rafId;
    const clock = new THREE.Clock();

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Gentle breathing / breeze sway
      const swayZ = Math.sin(t * 1.05) * 0.032 + pointerInfluenceX * 0.35;
      const swayX = Math.cos(t * 0.85) * 0.022 + pointerInfluenceY * 0.25;

      rotY += (targetRotY - rotY) * 0.09;
      rotX += (targetRotX - rotX) * 0.09;
      camera.position.z += (targetZoom - camera.position.z) * 0.1;

      flowerRig.rotation.y = rotY;
      flowerRig.rotation.x = rotX + swayX;
      flowerRig.rotation.z = swayZ;

      // Subtle petal & leaf breathing
      if (isBloomed) {
        petals.forEach((p, idx) => {
          p.tiltGroup.rotation.z = Math.sin(t * 1.4 + idx) * 0.022;
        });
        leafMeshes.forEach((l, idx) => {
          l.mesh.rotation.x = l.baseTilt + Math.sin(t * 1.2 + idx * 0.8) * 0.025;
        });
      }

      // Ambient sparkles float gently upward
      const posAttr = sparkleGeom.attributes.position;
      for (let i = 0; i < sparkleCount; i++) {
        let y = posAttr.getY(i) + 0.004;
        if (y > 3.8) y = -0.4;
        posAttr.setY(i, y);
      }
      posAttr.needsUpdate = true;

      // Update swipe particles
      for (let i = swipeParticles.length - 1; i >= 0; i--) {
        const sp = swipeParticles[i];
        sp.sprite.position.x += sp.vx;
        sp.sprite.position.y += sp.vy;
        sp.life -= 0.022;
        sp.sprite.material.opacity = Math.max(0, sp.life);
        if (sp.life <= 0) {
          swipeGroup.remove(sp.sprite);
          sp.sprite.material.dispose();
          swipeParticles.splice(i, 1);
        }
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(rafId);
      if (activeTl) activeTl.kill();
      dom.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      dom.removeEventListener('touchstart', onTouchStart);
      dom.removeEventListener('touchmove', onTouchMove);
      dom.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
      if (dom.parentNode === container) container.removeChild(dom);
    };
  }, []);

  // Trigger growth when scene becomes active or replayed
  useEffect(() => {
    if (shouldStart && animTriggerRef.current) {
      animTriggerRef.current();
    }
  }, [shouldStart, replaySignal]);

  if (webglError) {
    return (
      <div
        style={{
          height: '420px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          color: '#7a5865',
          textAlign: 'center',
          padding: '1.5rem',
        }}
      >
        <p className="font-serif" style={{ fontSize: '1.6rem' }}>
          🌸 A Forever Stargazer Lily for Rishika ♡
        </p>
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      style={{
        width: '100%',
        height: 'clamp(380px, 56vh, 520px)',
        touchAction: 'none',
        cursor: 'grab',
        position: 'relative',
      }}
      aria-label="Interactive 3D Forever Stargazer Lily for Rishika"
    />
  );
}
