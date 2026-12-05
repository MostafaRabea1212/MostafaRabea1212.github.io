import * as THREE from './vendor/three.module.min.js';

(() => {
  'use strict';

  const canvas = document.getElementById('char3dCanvas');
  const heroStage = document.getElementById('characterStage');
  const hitTarget = document.getElementById('charHitTarget');
  const speechBubble = document.getElementById('speechBubble');
  const scrollHud = document.getElementById('charScrollHud');

  if (!canvas || !heroStage) return;

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =========================================================================
     1. Renderer, Scene & Studio Lighting
     ========================================================================= */
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      alpha: true,
      antialias: true,
      powerPreference: 'high-performance'
    });
  } catch (err) {
    console.warn('WebGL unavailable:', err);
    return;
  }

  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(window.innerWidth, window.innerHeight, false);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.12;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, window.innerWidth / window.innerHeight, 0.1, 100);
  camera.position.set(0, 0.25, 11.5);

  // Crisp Daylight 3-Point Studio Lighting
  const hemiLight = new THREE.HemisphereLight(0xffffff, 0xa7f3d0, 1.55);
  scene.add(hemiLight);

  const keyLight = new THREE.DirectionalLight(0xfffaf0, 2.2);
  keyLight.position.set(5, 8, 7);
  scene.add(keyLight);

  const rimLight = new THREE.DirectionalLight(0x38bdf8, 1.45);
  rimLight.position.set(-6, 4, -5);
  scene.add(rimLight);

  const fillLight = new THREE.DirectionalLight(0x10b981, 0.85);
  fillLight.position.set(4, -3, 4);
  scene.add(fillLight);

  /* =========================================================================
     2. Sculpted 3D Anime Shonen Character (Gon-inspired Emerald & Gold)
     ========================================================================= */
  const rootGroup = new THREE.Group();
  scene.add(rootGroup);

  const character = new THREE.Group();
  rootGroup.add(character);

  // Materials
  const skinMat = new THREE.MeshStandardMaterial({ color: 0xffd7b5, roughness: 0.58, metalness: 0.02 });
  const cheekMat = new THREE.MeshStandardMaterial({ color: 0xfb7185, roughness: 0.6, transparent: true, opacity: 0.36 });
  const hairBaseMat = new THREE.MeshStandardMaterial({ color: 0x062f25, roughness: 0.42, metalness: 0.12 });
  const hairTipMat = new THREE.MeshStandardMaterial({
    color: 0x10b981,
    emissive: 0x059669,
    emissiveIntensity: 0.28,
    roughness: 0.38,
    metalness: 0.15
  });
  const jacketMat = new THREE.MeshStandardMaterial({ color: 0x059669, roughness: 0.46, metalness: 0.06 });
  const jacketDarkMat = new THREE.MeshStandardMaterial({ color: 0x047857, roughness: 0.52, metalness: 0.05 });
  const trimGoldMat = new THREE.MeshStandardMaterial({
    color: 0xf59e0b,
    emissive: 0xd97706,
    emissiveIntensity: 0.22,
    roughness: 0.32,
    metalness: 0.35
  });
  const whiteShirtMat = new THREE.MeshStandardMaterial({ color: 0xf8fafc, roughness: 0.55 });
  const backpackMat = new THREE.MeshStandardMaterial({ color: 0xb45309, roughness: 0.62 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x065f46, roughness: 0.44, metalness: 0.1 });
  const scleraMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.18 });
  const irisMat = new THREE.MeshStandardMaterial({ color: 0x78350f, roughness: 0.2, metalness: 0.1 });
  const pupilMat = new THREE.MeshStandardMaterial({ color: 0x090d16, roughness: 0.1 });
  const eyeSpecMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const mouthMat = new THREE.MeshStandardMaterial({ color: 0x9a3412, roughness: 0.5 });

  // --- Soft Ground Contact Shadow ---
  const shadowGeo = new THREE.CircleGeometry(1.18, 40);
  const shadowMat = new THREE.MeshBasicMaterial({
    color: 0x0f172a,
    transparent: true,
    opacity: 0.14,
    depthWrite: false
  });
  const groundShadow = new THREE.Mesh(shadowGeo, shadowMat);
  groundShadow.rotation.x = -Math.PI / 2;
  groundShadow.position.y = -2.35;
  rootGroup.add(groundShadow);

  // --- TORSO GROUP ---
  const torsoGroup = new THREE.Group();
  torsoGroup.position.y = -0.15;
  character.add(torsoGroup);

  // Jacket Torso
  const torsoMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.56, 0.66, 1.28, 24), jacketMat);
  torsoMesh.position.y = 0.04;
  torsoGroup.add(torsoMesh);

  // Rounded Shoulders Cap
  const chestCap = new THREE.Mesh(new THREE.SphereGeometry(0.58, 24, 16), jacketMat);
  chestCap.scale.set(1.06, 0.58, 0.88);
  chestCap.position.y = 0.58;
  torsoGroup.add(chestCap);

  // Inner White V-Shirt
  const innerTee = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.52, 4), whiteShirtMat);
  innerTee.rotation.x = Math.PI;
  innerTee.rotation.y = Math.PI / 4;
  innerTee.position.set(0, 0.44, 0.44);
  torsoGroup.add(innerTee);

  // Jacket Collar Flaps
  const collarGeo = new THREE.BoxGeometry(0.24, 0.34, 0.14);
  const collarL = new THREE.Mesh(collarGeo, jacketDarkMat);
  collarL.position.set(-0.24, 0.62, 0.42);
  collarL.rotation.set(0.18, 0.3, -0.35);
  torsoGroup.add(collarL);

  const collarR = new THREE.Mesh(collarGeo, jacketDarkMat);
  collarR.position.set(0.24, 0.62, 0.42);
  collarR.rotation.set(0.18, -0.3, 0.35);
  torsoGroup.add(collarR);

  // Golden Center Zipper & Bottom Trim
  const zipper = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.9, 0.08), trimGoldMat);
  zipper.position.set(0, -0.05, 0.59);
  torsoGroup.add(zipper);

  const hemTrim = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.065, 12, 32), trimGoldMat);
  hemTrim.rotation.x = Math.PI / 2;
  hemTrim.position.y = -0.58;
  torsoGroup.add(hemTrim);

  // Adventure Backpack (shines when spinning 360° on scroll!)
  const backpack = new THREE.Mesh(new THREE.BoxGeometry(0.84, 0.94, 0.42), backpackMat);
  backpack.position.set(0, 0.08, -0.62);
  torsoGroup.add(backpack);

  const packTop = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.88, 16), trimGoldMat);
  packTop.rotation.z = Math.PI / 2;
  packTop.position.set(0, 0.58, -0.6);
  torsoGroup.add(packTop);

  // Backpack Straps
  const strapGeo = new THREE.TorusGeometry(0.36, 0.055, 8, 20, Math.PI * 1.15);
  const strapL = new THREE.Mesh(strapGeo, backpackMat);
  strapL.position.set(-0.38, 0.22, -0.02);
  strapL.rotation.y = Math.PI / 2;
  torsoGroup.add(strapL);

  const strapR = new THREE.Mesh(strapGeo, backpackMat);
  strapR.position.set(0.38, 0.22, -0.02);
  strapR.rotation.y = Math.PI / 2;
  torsoGroup.add(strapR);

  // --- HEAD GROUP (Tracks Mouse Independently!) ---
  const headGroup = new THREE.Group();
  headGroup.position.set(0, 1.18, 0.03);
  torsoGroup.add(headGroup);

  // Neck
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.22, 0.34, 16), skinMat);
  neck.position.y = -0.42;
  headGroup.add(neck);

  // Sculpted Anime Head
  const headSphere = new THREE.Mesh(new THREE.SphereGeometry(0.76, 32, 28), skinMat);
  headSphere.scale.set(1.0, 1.04, 0.96);
  headGroup.add(headSphere);

  // Ears
  const earGeo = new THREE.SphereGeometry(0.16, 16, 16);
  const earL = new THREE.Mesh(earGeo, skinMat);
  earL.scale.set(0.55, 1.0, 0.72);
  earL.position.set(-0.74, -0.02, 0.0);
  headGroup.add(earL);

  const earR = new THREE.Mesh(earGeo, skinMat);
  earR.scale.set(0.55, 1.0, 0.72);
  earR.position.set(0.74, -0.02, 0.0);
  headGroup.add(earR);

  // Cute Anime Nose
  const nose = new THREE.Mesh(new THREE.ConeGeometry(0.055, 0.13, 12), skinMat);
  nose.rotation.x = Math.PI / 2.2;
  nose.position.set(0, -0.08, 0.74);
  headGroup.add(nose);

  // Rosy Cheeks
  const cheekL = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 14), cheekMat);
  cheekL.scale.set(1.3, 0.65, 0.35);
  cheekL.position.set(-0.42, -0.2, 0.63);
  headGroup.add(cheekL);

  const cheekR = cheekL.clone();
  cheekR.position.x = 0.42;
  headGroup.add(cheekR);

  // Confident 3D Smile
  const smileCurve = new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(-0.2, -0.32, 0.69),
    new THREE.Vector3(0, -0.42, 0.74),
    new THREE.Vector3(0.2, -0.32, 0.69)
  );
  const smileMesh = new THREE.Mesh(new THREE.TubeGeometry(smileCurve, 16, 0.026, 8, false), mouthMat);
  headGroup.add(smileMesh);

  // --- EXPRESSIVE 3D TRACKING EYES + EYELIDS + BROWS ---
  function buildEye(side) {
    const eyeSocket = new THREE.Group();
    eyeSocket.position.set(side * 0.28, 0.04, 0.64);

    const sclera = new THREE.Mesh(new THREE.SphereGeometry(0.19, 20, 20), scleraMat);
    sclera.scale.set(0.95, 1.12, 0.52);
    eyeSocket.add(sclera);

    const pupilGroup = new THREE.Group();
    pupilGroup.position.z = 0.08;
    eyeSocket.add(pupilGroup);

    const iris = new THREE.Mesh(new THREE.SphereGeometry(0.12, 18, 18), irisMat);
    iris.scale.set(0.92, 1.12, 0.35);
    pupilGroup.add(iris);

    const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.072, 16, 16), pupilMat);
    pupil.scale.set(0.9, 1.1, 0.35);
    pupil.position.z = 0.025;
    pupilGroup.add(pupil);

    const catchlight1 = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 10), eyeSpecMat);
    catchlight1.position.set(-0.04, 0.055, 0.05);
    pupilGroup.add(catchlight1);

    const catchlight2 = new THREE.Mesh(new THREE.SphereGeometry(0.018, 8, 8), trimGoldMat);
    catchlight2.position.set(0.04, -0.045, 0.05);
    pupilGroup.add(catchlight2);

    // Blink Eyelid
    const lid = new THREE.Mesh(new THREE.SphereGeometry(0.205, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.55), skinMat);
    lid.scale.set(0.98, 1.14, 0.58);
    lid.rotation.x = -Math.PI * 0.48; // open by default
    eyeSocket.add(lid);

    // Eyebrow
    const brow = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.055, 0.06), hairBaseMat);
    brow.position.set(0, 0.26, 0.05);
    brow.rotation.z = side * -0.1;
    eyeSocket.add(brow);

    headGroup.add(eyeSocket);
    return { eyeSocket, pupilGroup, lid, brow };
  }

  const leftEye = buildEye(-1);
  const rightEye = buildEye(1);

  // --- ICONIC TALL SPIKY SHONEN HAIR (Gon-inspired Emerald-Black Crown!) ---
  const hairGroup = new THREE.Group();
  headGroup.add(hairGroup);

  // Hair Base Cap covering top/back of skull
  const hairCap = new THREE.Mesh(new THREE.SphereGeometry(0.79, 28, 22, 0, Math.PI * 2, 0, Math.PI * 0.66), hairBaseMat);
  hairCap.rotation.x = -0.22;
  hairCap.position.set(0, 0.08, -0.04);
  hairGroup.add(hairCap);

  function addSpike(radius, height, x, y, z, rx, ry, rz, withEmeraldTip = true) {
    const spikeGroup = new THREE.Group();
    spikeGroup.position.set(x, y, z);
    spikeGroup.rotation.set(rx, ry, rz);

    const base = new THREE.Mesh(new THREE.ConeGeometry(radius, height, 10), hairBaseMat);
    base.position.y = height * 0.45;
    spikeGroup.add(base);

    if (withEmeraldTip) {
      const tip = new THREE.Mesh(new THREE.ConeGeometry(radius * 0.48, height * 0.46, 10), hairTipMat);
      tip.position.y = height * 0.76;
      spikeGroup.add(tip);
    }

    hairGroup.add(spikeGroup);
    return spikeGroup;
  }

  // Tall Iconic Vertical Shonen Spikes (Crown & Swept Back)
  addSpike(0.32, 1.38, 0.0, 0.62, -0.02, -0.12, 0, 0, true);        // Center hero peak!
  addSpike(0.28, 1.24, -0.36, 0.56, 0.02, -0.08, 0, 0.34, true);    // Left upper spike
  addSpike(0.28, 1.24, 0.36, 0.56, 0.02, -0.08, 0, -0.34, true);    // Right upper spike
  addSpike(0.25, 1.05, -0.62, 0.34, -0.06, -0.1, 0, 0.66, true);    // Left side spike
  addSpike(0.25, 1.05, 0.62, 0.34, -0.06, -0.1, 0, -0.66, true);    // Right side spike
  addSpike(0.26, 1.15, -0.22, 0.58, -0.34, -0.48, 0, 0.22, true);   // Back-left crown
  addSpike(0.26, 1.15, 0.22, 0.58, -0.34, -0.48, 0, -0.22, true);   // Back-right crown
  addSpike(0.28, 1.12, 0.0, 0.44, -0.52, -0.78, 0, 0, true);        // Rear center spike
  addSpike(0.22, 0.88, -0.56, 0.04, -0.35, -0.35, 0, 0.92, false);  // Lower left back
  addSpike(0.22, 0.88, 0.56, 0.04, -0.35, -0.35, 0, -0.92, false);  // Lower right back
  addSpike(0.24, 0.84, 0.0, 0.06, -0.62, -1.25, 0, 0, false);       // Nape spike

  // Sculpted Front Bangs
  addSpike(0.16, 0.54, 0.0, 0.66, 0.52, 2.52, 0, 0, false);
  addSpike(0.15, 0.5, -0.25, 0.62, 0.5, 2.56, 0, -0.22, false);
  addSpike(0.15, 0.5, 0.25, 0.62, 0.5, 2.56, 0, 0.22, false);
  addSpike(0.14, 0.52, -0.5, 0.46, 0.42, 2.65, 0, -0.42, false);
  addSpike(0.14, 0.52, 0.5, 0.46, 0.42, 2.65, 0, 0.42, false);

  // --- ARTICULATED ARMS ---
  // Left Arm
  const leftArmPivot = new THREE.Group();
  leftArmPivot.position.set(-0.74, 0.46, 0.02);
  torsoGroup.add(leftArmPivot);

  const leftSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.42, 8, 14), jacketMat);
  leftSleeve.position.y = -0.24;
  leftArmPivot.add(leftSleeve);

  const leftForearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.36, 8, 14), skinMat);
  leftForearm.position.set(-0.04, -0.62, 0.14);
  leftForearm.rotation.x = -0.35;
  leftArmPivot.add(leftForearm);

  const leftHand = new THREE.Mesh(new THREE.SphereGeometry(0.15, 16, 16), skinMat);
  leftHand.position.set(-0.06, -0.84, 0.24);
  leftArmPivot.add(leftHand);

  // Right Arm (Holds the Glowing 3D Nen Energy Orb!)
  const rightArmPivot = new THREE.Group();
  rightArmPivot.position.set(0.74, 0.46, 0.02);
  torsoGroup.add(rightArmPivot);

  const rightSleeve = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.42, 8, 14), jacketMat);
  rightSleeve.position.y = -0.24;
  rightArmPivot.add(rightSleeve);

  const rightForearm = new THREE.Mesh(new THREE.CapsuleGeometry(0.13, 0.38, 8, 14), skinMat);
  rightForearm.position.set(0.1, -0.52, 0.34);
  rightForearm.rotation.set(-1.12, 0, 0.22);
  rightArmPivot.add(rightForearm);

  const rightHand = new THREE.Mesh(new THREE.SphereGeometry(0.155, 16, 16), skinMat);
  rightHand.position.set(0.18, -0.62, 0.62);
  rightArmPivot.add(rightHand);

  // --- GLOWING 3D NEN / AI ENERGY ORB ---
  const orbGroup = new THREE.Group();
  orbGroup.position.set(0.22, -0.28, 0.78);
  rightArmPivot.add(orbGroup);

  const orbCore = new THREE.Mesh(
    new THREE.SphereGeometry(0.2, 24, 24),
    new THREE.MeshBasicMaterial({ color: 0xfef9c3 })
  );
  orbGroup.add(orbCore);

  const orbShell = new THREE.Mesh(
    new THREE.SphereGeometry(0.32, 24, 24),
    new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 1.4,
      transparent: true,
      opacity: 0.52,
      roughness: 0.1
    })
  );
  orbGroup.add(orbShell);

  const orbWire = new THREE.Mesh(
    new THREE.IcosahedronGeometry(0.42, 1),
    new THREE.MeshBasicMaterial({
      color: 0x10b981,
      wireframe: true,
      transparent: true,
      opacity: 0.65
    })
  );
  orbGroup.add(orbWire);

  const orbLight = new THREE.PointLight(0xf59e0b, 3.2, 6);
  orbGroup.add(orbLight);

  // --- ARTICULATED LEGS & BOOTS ---
  const hips = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.56, 0.44, 20), jacketDarkMat);
  hips.position.y = -0.78;
  torsoGroup.add(hips);

  function buildLeg(side) {
    const legPivot = new THREE.Group();
    legPivot.position.set(side * 0.28, -0.94, 0);
    torsoGroup.add(legPivot);

    const shortLeg = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 0.22, 0.44, 16), jacketDarkMat);
    shortLeg.position.y = -0.18;
    legPivot.add(shortLeg);

    const calf = new THREE.Mesh(new THREE.CapsuleGeometry(0.145, 0.44, 8, 14), skinMat);
    calf.position.y = -0.58;
    legPivot.add(calf);

    const boot = new THREE.Mesh(new THREE.CapsuleGeometry(0.175, 0.3, 8, 14), bootMat);
    boot.position.set(0, -0.95, 0.06);
    legPivot.add(boot);

    const bootSole = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.46), trimGoldMat);
    bootSole.position.set(0, -1.14, 0.1);
    legPivot.add(bootSole);

    return legPivot;
  }

  const leftLegPivot = buildLeg(-1);
  const rightLegPivot = buildLeg(1);

  /* =========================================================================
     3. 3D Energy Aura Rings, Shockwave & Spiraling Particle Vortex
     ========================================================================= */
  const auraRing1 = new THREE.Mesh(
    new THREE.TorusGeometry(1.75, 0.025, 12, 72),
    new THREE.MeshBasicMaterial({ color: 0x059669, transparent: true, opacity: 0.42 })
  );
  auraRing1.rotation.x = Math.PI * 0.42;
  rootGroup.add(auraRing1);

  const auraRing2 = new THREE.Mesh(
    new THREE.TorusGeometry(2.15, 0.02, 12, 72),
    new THREE.MeshBasicMaterial({ color: 0x2563eb, transparent: true, opacity: 0.28 })
  );
  auraRing2.rotation.x = Math.PI * 0.56;
  auraRing2.rotation.y = 0.35;
  rootGroup.add(auraRing2);

  // Power-Up Shockwave Ring
  const shockwave = new THREE.Mesh(
    new THREE.TorusGeometry(0.9, 0.055, 12, 64),
    new THREE.MeshBasicMaterial({ color: 0xf59e0b, transparent: true, opacity: 0 })
  );
  shockwave.rotation.x = Math.PI / 2;
  rootGroup.add(shockwave);

  // 80 3D Orbiting Luminous Particles
  const PARTICLE_COUNT = 80;
  const pPositions = new Float32Array(PARTICLE_COUNT * 3);
  const pColors = new Float32Array(PARTICLE_COUNT * 3);
  const pData = [];
  const palette = [new THREE.Color(0x10b981), new THREE.Color(0xf59e0b), new THREE.Color(0x2563eb)];

  for (let i = 0; i < PARTICLE_COUNT; i++) {
    const angle = Math.random() * Math.PI * 2;
    const radius = 1.25 + Math.random() * 1.45;
    const y = (Math.random() - 0.5) * 3.6;
    const speed = 0.45 + Math.random() * 0.9;
    pData.push({ angle, radius, y, speed });

    pPositions[i * 3] = Math.cos(angle) * radius;
    pPositions[i * 3 + 1] = y;
    pPositions[i * 3 + 2] = Math.sin(angle) * radius;

    const c = palette[i % palette.length];
    pColors[i * 3] = c.r;
    pColors[i * 3 + 1] = c.g;
    pColors[i * 3 + 2] = c.b;
  }

  const pGeo = new THREE.BufferGeometry();
  pGeo.setAttribute('position', new THREE.BufferAttribute(pPositions, 3));
  pGeo.setAttribute('color', new THREE.BufferAttribute(pColors, 3));

  const pMat = new THREE.PointsMaterial({
    size: 0.11,
    vertexColors: true,
    transparent: true,
    opacity: 0.85,
    sizeAttenuation: true
  });
  const particleVortex = new THREE.Points(pGeo, pMat);
  rootGroup.add(particleVortex);

  /* =========================================================================
     4. Screen-to-World Mapping + Scroll Choreography + Mouse Tracking
     ========================================================================= */
  const mouse = { nx: 0, ny: 0 };
  const smoothMouse = { nx: 0, ny: 0 };
  let chargeEnergy = 0;      // 1 -> 0 decay burst on click
  let scrollY = window.scrollY;
  let lastScrollY = window.scrollY;
  let scrollVelocity = 0;
  let smoothVelocity = 0;

  // Helpers to place 3D object at exact screen pixel (px, py) at z=0
  function screenToWorld(px, py) {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const ndcX = (px / w) * 2 - 1;
    const ndcY = -(py / h) * 2 + 1;
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const visibleH = 2 * Math.tan(vFov / 2) * camera.position.z;
    const visibleW = visibleH * camera.aspect;
    return {
      x: ndcX * (visibleW / 2),
      y: ndcY * (visibleH / 2)
    };
  }

  function updateResize() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  window.addEventListener('resize', updateResize);

  window.addEventListener('mousemove', (e) => {
    mouse.nx = (e.clientX / window.innerWidth) * 2 - 1;
    mouse.ny = (e.clientY / window.innerHeight) * 2 - 1;
  }, { passive: true });

  window.addEventListener('mouseleave', () => {
    mouse.nx = 0;
    mouse.ny = 0;
  });

  window.addEventListener('scroll', () => {
    scrollY = window.scrollY;
  }, { passive: true });

  const GREETINGS = [
    'Jajanken AI Power-Up! ⚡',
    'Shipping LangGraph Agents! 🚀',
    'Production RAG + Qdrant Ready! 🔥',
    'LoRA + vLLM at Full Speed! ✨',
    'Scroll down — I fly with you! 🌀'
  ];
  let greetIdx = 0;

  function triggerPowerUp() {
    chargeEnergy = 1.0;
    if (speechBubble) {
      speechBubble.textContent = GREETINGS[greetIdx % GREETINGS.length];
      greetIdx++;
      speechBubble.classList.add('pop');
      setTimeout(() => speechBubble.classList.remove('pop'), 420);
    }
  }

  hitTarget?.addEventListener('click', triggerPowerUp);
  hitTarget?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      triggerPowerUp();
    }
  });
  window.addEventListener('mr:powerup', triggerPowerUp);

  /* =========================================================================
     5. Real-Time 60fps Animation & Scroll Choreography Loop
     ========================================================================= */
  const curPos = { x: 0, y: 0, scale: 1.05 };
  const clock = new THREE.Clock();
  let blinkTimer = 0;
  let nextBlink = 2.8;

  function getScrollStageLabel(progress) {
    if (progress < 0.08) return '⚡ Hero Mode · Click Me!';
    if (progress < 0.26) return '🌀 Exploring About & Craft';
    if (progress < 0.48) return '🧠 Channeling RAG Pipeline';
    if (progress < 0.72) return '🚀 Reviewing AI Projects';
    if (progress < 0.88) return '🔥 Supercharged Tech Stack';
    return '👋 Ready to Build Together!';
  }

  function animate() {
    requestAnimationFrame(animate);
    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.getElapsedTime();

    // Scroll progress (0 at top -> 1 at bottom) & velocity
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = THREE.MathUtils.clamp(scrollY / maxScroll, 0, 1);
    const rawVel = (scrollY - lastScrollY) / Math.max(1, dt * 60);
    lastScrollY = scrollY;
    scrollVelocity = THREE.MathUtils.clamp(rawVel * 0.015, -1.2, 1.2);
    smoothVelocity += (scrollVelocity - smoothVelocity) * 0.12;

    // Smooth mouse tracking
    smoothMouse.nx += (mouse.nx - smoothMouse.nx) * 0.1;
    smoothMouse.ny += (mouse.ny - smoothMouse.ny) * 0.1;

    // Dock transition (0 = big centered hero stage, 1 = flying right-side 3D companion)
    const isNarrow = window.innerWidth < 960;
    const dockT = THREE.MathUtils.smoothstep(scrollY, 120, 460);

    // Exact Hero stage center & mathematically fitted scale so spikes + boots NEVER overflow stage
    const stageRect = heroStage.getBoundingClientRect();
    const vFov = THREE.MathUtils.degToRad(camera.fov);
    const visibleH = 2 * Math.tan(vFov / 2) * camera.position.z;
    const availPxH = Math.max(260, stageRect.height - 92);
    const desiredWorldH = (availPxH / Math.max(1, window.innerHeight)) * visibleH;
    const heroScale = THREE.MathUtils.clamp(desiredWorldH / 5.65, 0.52, 0.92);

    const heroCenterX = stageRect.left + stageRect.width / 2;
    const heroCenterY = stageRect.top + stageRect.height / 2 + 24;

    // Companion docked position: sleek, crisp bottom-right corner companion (~155px tall)
    const dockX = isNarrow ? window.innerWidth - 68 : window.innerWidth - 96;
    const dockY = isNarrow ? window.innerHeight - 102 : window.innerHeight - 134;

    const targetPxX = THREE.MathUtils.lerp(heroCenterX, dockX, dockT);
    const targetPxY = THREE.MathUtils.lerp(heroCenterY, dockY, dockT);
    const targetWorld = screenToWorld(targetPxX, targetPxY);

    const dockScale = isNarrow ? 0.30 : 0.39;
    const targetScale = THREE.MathUtils.lerp(heroScale, dockScale, dockT);

    curPos.x += (targetWorld.x - curPos.x) * 0.14;
    curPos.y += (targetWorld.y - curPos.y) * 0.14;
    curPos.scale += (targetScale - curPos.scale) * 0.12;

    rootGroup.position.set(curPos.x, curPos.y, 0);
    rootGroup.scale.setScalar(curPos.scale);

    // Keep clickable hit target & scroll HUD synced to the 3D character!
    if (hitTarget) {
      const hitSize = THREE.MathUtils.lerp(isNarrow ? 250 : 320, isNarrow ? 100 : 140, dockT);
      hitTarget.style.width = `${hitSize}px`;
      hitTarget.style.height = `${hitSize}px`;
      hitTarget.style.left = `${targetPxX}px`;
      hitTarget.style.top = `${targetPxY}px`;
    }

    if (scrollHud) {
      scrollHud.classList.toggle('visible', dockT > 0.45);
      scrollHud.textContent = getScrollStageLabel(progress);
    }

    // Ground shadow only visible when standing in Hero
    shadowMat.opacity = (1 - dockT) * 0.14;

    // --- POWERFUL SCROLL-DRIVEN 3D CHOREOGRAPHY ---
    // Full 360° heroic spin as you scroll from Hero into About, then dynamic facing per section!
    let scrollYaw = 0;
    if (progress < 0.25) {
      // Smooth 360° spin during Hero -> About transition
      scrollYaw = (progress / 0.25) * Math.PI * 2;
    } else if (progress < 0.48) {
      // Architecture section: slight angled heroic power stance
      scrollYaw = -0.32 + Math.sin(t * 1.4) * 0.12;
    } else if (progress < 0.75) {
      // Projects & Stack: face left toward the content cards!
      scrollYaw = -0.45;
    } else if (progress < 0.88) {
      // Supercharged spin boost near Terminal / Skills
      scrollYaw = ((progress - 0.75) / 0.13) * Math.PI * 2;
    } else {
      // Contact section: face forward waving!
      scrollYaw = Math.sin(t * 2.2) * 0.14;
    }

    // Float & Breath + Scroll Velocity Flight Lean (centered vertically so hair spikes stay inside stage)
    const floatY = reducedMotion ? 0 : Math.sin(t * 2.2) * 0.11;
    character.position.y = floatY - 0.36;
    character.rotation.y = scrollYaw + smoothMouse.nx * 0.34;
    character.rotation.x = THREE.MathUtils.clamp(smoothMouse.ny * 0.16 + smoothVelocity * 0.38, -0.48, 0.48);
    character.rotation.z = THREE.MathUtils.clamp(-smoothMouse.nx * 0.08 - smoothVelocity * 0.14, -0.25, 0.25);

    // Head & Eye Mouse Tracking (Super responsive!)
    headGroup.rotation.y = smoothMouse.nx * 0.42;
    headGroup.rotation.x = smoothMouse.ny * 0.24 - smoothVelocity * 0.16;

    const eyeX = THREE.MathUtils.clamp(smoothMouse.nx * 0.055, -0.055, 0.055);
    const eyeY = THREE.MathUtils.clamp(-smoothMouse.ny * 0.045, -0.045, 0.045);
    leftEye.pupilGroup.position.x = eyeX;
    leftEye.pupilGroup.position.y = eyeY;
    rightEye.pupilGroup.position.x = eyeX;
    rightEye.pupilGroup.position.y = eyeY;

    // Natural Eyelid Blink
    blinkTimer += dt;
    let blinkClose = 0;
    if (blinkTimer > nextBlink) {
      const bProg = (blinkTimer - nextBlink) / 0.16;
      if (bProg < 1) {
        blinkClose = Math.sin(bProg * Math.PI);
      } else {
        blinkTimer = 0;
        nextBlink = 2.6 + Math.random() * 2.8;
      }
    }
    const lidRot = THREE.MathUtils.lerp(-Math.PI * 0.48, 0.06, blinkClose);
    leftEye.lid.rotation.x = lidRot;
    rightEye.lid.rotation.x = lidRot;

    // Determined Eyebrows during Charge or Fast Scroll
    const intensity = Math.max(chargeEnergy, Math.abs(smoothVelocity) * 0.85, progress > 0.24 && progress < 0.48 ? 0.5 : 0);
    leftEye.brow.rotation.z = 0.1 + intensity * 0.22;
    rightEye.brow.rotation.z = -0.1 - intensity * 0.22;

    // Articulated Arms Animation (Idle Wave -> Channeling Mode -> Contact Wave -> Flight)
    const isChanneling = progress >= 0.24 && progress < 0.48;
    const isContactWave = progress >= 0.88;

    if (isContactWave) {
      leftArmPivot.rotation.z = -2.35 + Math.sin(t * 7.5) * 0.35;
      leftArmPivot.rotation.x = -0.2;
    } else if (isChanneling) {
      leftArmPivot.rotation.z = -0.75 - Math.sin(t * 3.0) * 0.12;
      leftArmPivot.rotation.x = -0.65;
    } else {
      leftArmPivot.rotation.z = -0.22 - Math.abs(smoothVelocity) * 0.42 + Math.sin(t * 2.0) * 0.08;
      leftArmPivot.rotation.x = smoothVelocity * 0.35;
    }

    rightArmPivot.rotation.z = 0.26 + chargeEnergy * 0.45 + (isChanneling ? 0.35 : 0);
    rightArmPivot.rotation.x = -0.18 - chargeEnergy * 0.55 - (isChanneling ? 0.3 : 0);

    // Legs Mid-Air Hover Kick (reacts dynamically to scroll speed!)
    const hoverKick = Math.sin(t * 2.6) * 0.14;
    leftLegPivot.rotation.x = hoverKick + smoothVelocity * 0.55 + dockT * 0.18;
    rightLegPivot.rotation.x = -hoverKick + smoothVelocity * 0.42 - dockT * 0.1;

    // --- 3D NEN ENERGY ORB & SHOCKWAVE ---
    if (chargeEnergy > 0.001) {
      chargeEnergy = Math.max(0, chargeEnergy - dt * 1.15);
    }

    const orbScale = 1 + Math.sin(t * 4.5) * 0.1 + chargeEnergy * 1.15 + (isChanneling ? 0.3 : 0);
    orbGroup.scale.setScalar(orbScale);
    orbWire.rotation.y += dt * (1.8 + chargeEnergy * 9.0 + Math.abs(smoothVelocity) * 4.0);
    orbWire.rotation.x += dt * (1.2 + chargeEnergy * 6.0);
    orbLight.intensity = 2.8 + chargeEnergy * 9.0 + (isChanneling ? 1.5 : 0);

    // Shockwave Ring expansion on Click Power-Up
    if (chargeEnergy > 0.02) {
      const waveProgress = 1 - chargeEnergy;
      shockwave.scale.setScalar(1 + waveProgress * 4.2);
      shockwave.material.opacity = chargeEnergy * 0.85;
    } else {
      shockwave.material.opacity = 0;
      shockwave.scale.setScalar(1);
    }

    // Aura Rings Rotation (accelerates on scroll & charge!)
    const ringBoost = 1 + chargeEnergy * 6.5 + Math.abs(smoothVelocity) * 4.5 + (progress > 0.72 && progress < 0.88 ? 2.2 : 0);
    auraRing1.rotation.z += dt * 0.65 * ringBoost;
    auraRing1.rotation.y = Math.sin(t * 0.8) * 0.3;
    auraRing2.rotation.z -= dt * 0.48 * ringBoost;
    auraRing2.rotation.x = Math.PI * 0.56 + Math.cos(t * 0.7) * 0.25;

    // 3D Particle Vortex Spiral
    const posArr = pGeo.attributes.position.array;
    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const p = pData[i];
      p.angle += dt * p.speed * ringBoost;
      p.y += dt * (0.45 + chargeEnergy * 2.2 + Math.abs(smoothVelocity) * 1.4);
      if (p.y > 2.0) p.y = -2.0;
      const rPulse = p.radius * (1 - chargeEnergy * 0.25 + Math.sin(t * 2 + i) * 0.08);
      posArr[i * 3] = Math.cos(p.angle) * rPulse;
      posArr[i * 3 + 1] = p.y;
      posArr[i * 3 + 2] = Math.sin(p.angle) * rPulse;
    }
    pGeo.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
  }

  animate();
})();
