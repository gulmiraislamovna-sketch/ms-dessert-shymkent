(function () {
  if (typeof THREE === 'undefined') {
    console.warn('Three.js не загрузился — проверьте подключение к интернету.');
    return;
  }

  const FLAVORS = {
    berry: {
      name: 'Ваниль & Спелая клубника',
      frosting: 0xf7eee5,
      piping: 0xf6d5dc,
      drip: 0xb81d38,
      berry: 0xb91c34,
      ribbon: 0xc56a4e,
      glow: 'radial-gradient(circle, rgba(201, 68, 92, 0.22), transparent 70%)'
    },
    choco: {
      name: 'Шоколадный трюфель & Карамель',
      frosting: 0x3b221a,
      piping: 0xb87b4b,
      drip: 0x1e0f0b,
      berry: 0x26130e,
      ribbon: 0xd4af63,
      glow: 'radial-gradient(circle, rgba(184, 123, 75, 0.2), transparent 70%)'
    },
    pistachio: {
      name: 'Фисташка & Малина',
      frosting: 0xc9dcbe,
      piping: 0xeef5ea,
      drip: 0xc83764,
      berry: 0xd12c5f,
      ribbon: 0x5d8662,
      glow: 'radial-gradient(circle, rgba(149, 184, 132, 0.2), transparent 70%)'
    },
    newyear: {
      name: 'Новогодний «Мандарин & Золото»',
      frosting: 0xf7efe4,
      piping: 0xf0be75,
      drip: 0xd9751e,
      berry: 0xe07820,
      ribbon: 0xa82e2e,
      glow: 'radial-gradient(circle, rgba(212, 175, 99, 0.24), transparent 70%)'
    }
  };

  // Procedural buttercream spatula-swirl bump texture
  function createButtercreamBump() {
    const canvas = document.createElement('canvas');
    canvas.width = 512;
    canvas.height = 256;
    const ctx = canvas.getContext('2d');

    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, 512, 256);

    // Horizontal palette-knife ridges
    for (let y = 0; y < 256; y += 3) {
      const shade = 115 + Math.sin(y * 0.22) * 18 + (Math.random() - 0.5) * 16;
      ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
      ctx.fillRect(0, y, 512, 2);
    }

    // Subtle cream micro-pores
    for (let i = 0; i < 650; i++) {
      const x = Math.random() * 512;
      const y = Math.random() * 256;
      const r = Math.random() * 1.6 + 0.4;
      const v = Math.random() > 0.5 ? 155 : 95;
      ctx.fillStyle = `rgba(${v},${v},${v},0.35)`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(canvas);
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    return tex;
  }

  const buttercreamBump = createButtercreamBump();

  function buildRealisticBentoCake(options = {}) {
    const palette = FLAVORS[options.initialFlavor || 'berry'] || FLAVORS.berry;
    const root = new THREE.Group();

    const materials = {
      frosting: new THREE.MeshStandardMaterial({
        color: palette.frosting,
        roughness: 0.62,
        metalness: 0.02,
        bumpMap: buttercreamBump,
        bumpScale: 0.016
      }),
      piping: new THREE.MeshStandardMaterial({
        color: palette.piping,
        roughness: 0.5,
        metalness: 0.02,
        bumpMap: buttercreamBump,
        bumpScale: 0.012
      }),
      drip: new THREE.MeshStandardMaterial({
        color: palette.drip,
        roughness: 0.16,
        metalness: 0.08
      }),
      berry: new THREE.MeshStandardMaterial({
        color: palette.berry,
        roughness: 0.24,
        metalness: 0.05
      }),
      ribbon: new THREE.MeshStandardMaterial({
        color: palette.ribbon,
        roughness: 0.38,
        metalness: 0.2
      }),
      gold: new THREE.MeshStandardMaterial({
        color: 0xe3bf68,
        roughness: 0.2,
        metalness: 0.88
      }),
      leaf: new THREE.MeshStandardMaterial({
        color: 0x3b6e44,
        roughness: 0.55
      }),
      box: new THREE.MeshStandardMaterial({
        color: 0x26211e,
        roughness: 0.78,
        metalness: 0.05
      }),
      paper: new THREE.MeshStandardMaterial({
        color: 0xf0e7dc,
        roughness: 0.92,
        side: THREE.DoubleSide
      })
    };

    // 1. Matte Dark Bento Tray
    const trayPoints = [
      new THREE.Vector2(0, -0.96),
      new THREE.Vector2(1.48, -0.96),
      new THREE.Vector2(1.74, -0.78),
      new THREE.Vector2(1.76, -0.66),
      new THREE.Vector2(1.68, -0.66),
      new THREE.Vector2(1.46, -0.88),
      new THREE.Vector2(0, -0.88)
    ];
    const trayGeo = new THREE.LatheGeometry(trayPoints, 56);
    const tray = new THREE.Mesh(trayGeo, materials.box);
    root.add(tray);

    // Satin ribbon around tray
    const ribbonGeo = new THREE.CylinderGeometry(1.73, 1.62, 0.09, 56, 1, true);
    const ribbon = new THREE.Mesh(ribbonGeo, materials.ribbon);
    ribbon.position.y = -0.78;
    root.add(ribbon);

    // Crinkled parchment paper liner
    const paperGeo = new THREE.CylinderGeometry(1.54, 1.42, 0.22, 48, 1, true);
    const posAttr = paperGeo.attributes.position;
    for (let i = 0; i < posAttr.count; i++) {
      const y = posAttr.getY(i);
      if (y > 0) {
        const x = posAttr.getX(i);
        const z = posAttr.getZ(i);
        const angle = Math.atan2(z, x);
        const wave = Math.sin(angle * 18) * 0.045;
        posAttr.setX(i, x * (1 + wave));
        posAttr.setZ(i, z * (1 + wave));
      }
    }
    paperGeo.computeVertexNormals();
    const paper = new THREE.Mesh(paperGeo, materials.paper);
    paper.position.y = -0.68;
    root.add(paper);

    const paperBase = new THREE.Mesh(
      new THREE.CircleGeometry(1.42, 48),
      materials.paper
    );
    paperBase.rotation.x = -Math.PI / 2;
    paperBase.position.y = -0.78;
    root.add(paperBase);

    // 2. Sculpted Bento Cake Body (LatheGeometry with soft buttercream shoulders)
    const cakePoints = [
      new THREE.Vector2(0, -0.66),
      new THREE.Vector2(1.18, -0.66),
      new THREE.Vector2(1.24, -0.58),
      new THREE.Vector2(1.25, -0.1),
      new THREE.Vector2(1.23, 0.36),
      new THREE.Vector2(1.17, 0.52),
      new THREE.Vector2(1.04, 0.58),
      new THREE.Vector2(0, 0.58)
    ];
    const cakeGeo = new THREE.LatheGeometry(cakePoints, 64);
    const cakeMesh = new THREE.Mesh(cakeGeo, materials.frosting);
    root.add(cakeMesh);

    // 3. Optional Custom Inscription Top Disc (for Customizer) OR Glossy Glaze + Drip
    let topTextCanvas = null;
    let topTextCtx = null;
    let topTextTex = null;

    if (options.isCustomizer) {
      topTextCanvas = document.createElement('canvas');
      topTextCanvas.width = 512;
      topTextCanvas.height = 512;
      topTextCtx = topTextCanvas.getContext('2d');
      topTextTex = new THREE.CanvasTexture(topTextCanvas);
      topTextTex.anisotropy = 4;

      const topDiscGeo = new THREE.CircleGeometry(1.05, 64);
      const topDiscMat = new THREE.MeshStandardMaterial({
        map: topTextTex,
        roughness: 0.55,
        metalness: 0.02,
        transparent: true
      });
      const topDisc = new THREE.Mesh(topDiscGeo, topDiscMat);
      topDisc.rotation.x = -Math.PI / 2;
      topDisc.rotation.z = -Math.PI / 2;
      topDisc.position.y = 0.586;
      root.add(topDisc);
    } else {
      // Glossy glaze cap
      const glazeGeo = new THREE.CylinderGeometry(1.06, 1.08, 0.03, 56);
      const glaze = new THREE.Mesh(glazeGeo, materials.drip);
      glaze.position.y = 0.58;
      root.add(glaze);

      // Organic glaze drips around the rim
      const dripCount = 14;
      for (let i = 0; i < dripCount; i++) {
        const angle = (i / dripCount) * Math.PI * 2 + (i % 2) * 0.12;
        const dropLen = 0.22 + (i % 3) * 0.16;
        const dropGeo = new THREE.CylinderGeometry(0.055, 0.04, dropLen, 12);
        const drop = new THREE.Mesh(dropGeo, materials.drip);
        drop.position.set(
          Math.cos(angle) * 1.21,
          0.54 - dropLen * 0.5,
          Math.sin(angle) * 1.21
        );
        root.add(drop);

        const tip = new THREE.Mesh(
          new THREE.SphereGeometry(0.044, 12, 12),
          materials.drip
        );
        tip.position.set(
          Math.cos(angle) * 1.21,
          0.54 - dropLen,
          Math.sin(angle) * 1.21
        );
        root.add(tip);
      }
    }

    // 4. Fluted Cream Piping Crown
    const pipingCount = 18;
    const rosetteGeo = new THREE.ConeGeometry(0.13, 0.22, 10);
    for (let i = 0; i < pipingCount; i++) {
      const angle = (i / pipingCount) * Math.PI * 2;
      const rosette = new THREE.Mesh(rosetteGeo, materials.piping);
      rosette.position.set(Math.cos(angle) * 0.96, 0.65, Math.sin(angle) * 0.96);
      rosette.rotation.y = angle;
      root.add(rosette);
    }

    // Bottom cream pearls
    const pearlCount = 28;
    const pearlGeo = new THREE.SphereGeometry(0.068, 14, 14);
    for (let i = 0; i < pearlCount; i++) {
      const angle = (i / pearlCount) * Math.PI * 2;
      const pearl = new THREE.Mesh(pearlGeo, materials.piping);
      pearl.position.set(Math.cos(angle) * 1.22, -0.62, Math.sin(angle) * 1.22);
      root.add(pearl);
    }

    // 5. Realistic Berries & Gold Leaf (for showcase/hero cakes)
    if (!options.isCustomizer) {
      // Sculpted Strawberry Lathe profile
      const berryProfile = [
        new THREE.Vector2(0, 0),
        new THREE.Vector2(0.13, 0.04),
        new THREE.Vector2(0.19, 0.14),
        new THREE.Vector2(0.16, 0.26),
        new THREE.Vector2(0.08, 0.34),
        new THREE.Vector2(0, 0.37)
      ];
      const berryGeo = new THREE.LatheGeometry(berryProfile, 24);

      const placements = [
        { x: 0, y: 0.58, z: 0.02, rx: 0.12, rz: -0.08, s: 1.05 },
        { x: 0.28, y: 0.57, z: 0.18, rx: 0.35, rz: -0.35, s: 0.85 },
        { x: -0.25, y: 0.57, z: 0.2, rx: 0.25, rz: 0.4, s: 0.82 },
        { x: 0.1, y: 0.57, z: -0.27, rx: -0.3, rz: -0.2, s: 0.9 }
      ];

      placements.forEach((p) => {
        const b = new THREE.Mesh(berryGeo, materials.berry);
        b.position.set(p.x, p.y, p.z);
        b.rotation.set(p.rx, 0, p.rz);
        b.scale.setScalar(p.s);
        root.add(b);
      });

      // Mint leaves
      const leafGeo = new THREE.SphereGeometry(0.11, 10, 10);
      leafGeo.scale(1.6, 0.22, 0.85);
      const leafPositions = [
        { x: 0.34, y: 0.64, z: -0.14, ry: 0.7, rz: 0.25 },
        { x: -0.32, y: 0.63, z: -0.16, ry: -0.6, rz: -0.25 },
        { x: -0.06, y: 0.64, z: 0.36, ry: 1.4, rz: 0.2 }
      ];
      leafPositions.forEach((lp) => {
        const leaf = new THREE.Mesh(leafGeo, materials.leaf);
        leaf.position.set(lp.x, lp.y, lp.z);
        leaf.rotation.set(0, lp.ry, lp.rz);
        root.add(leaf);
      });

      // 24k Gold Leaf flakes
      const flakeGeo = new THREE.PlaneGeometry(0.09, 0.05);
      for (let i = 0; i < 6; i++) {
        const angle = (i / 6) * Math.PI * 2 + 0.4;
        const flake = new THREE.Mesh(flakeGeo, materials.gold);
        flake.position.set(Math.cos(angle) * 0.58, 0.6, Math.sin(angle) * 0.58);
        flake.rotation.set(-Math.PI / 2 + 0.2, angle, 0.4);
        root.add(flake);
      }
    }

    function renderInscription(text, creamHex, textHex) {
      if (!topTextCtx || !topTextTex) return;
      topTextCtx.clearRect(0, 0, 512, 512);

      // Fill cream base matching cake
      topTextCtx.fillStyle = creamHex || '#f7efe6';
      topTextCtx.beginPath();
      topTextCtx.arc(256, 256, 254, 0, Math.PI * 2);
      topTextCtx.fill();

      // Subtle piped swirl texture
      topTextCtx.strokeStyle = 'rgba(255,255,255,0.12)';
      topTextCtx.lineWidth = 4;
      topTextCtx.beginPath();
      topTextCtx.arc(256, 256, 190, 0, Math.PI * 2);
      topTextCtx.stroke();

      // Handwritten cream inscription
      const clean = (text || 'С Новым 2027!').trim();
      topTextCtx.fillStyle = textHex || '#4b2e28';
      topTextCtx.textAlign = 'center';
      topTextCtx.textBaseline = 'middle';

      const fontSize = clean.length > 18 ? 42 : clean.length > 12 ? 50 : 58;
      topTextCtx.font = `${fontSize}px "Marck Script", Georgia, serif`;

      // Word wrap into up to 2 lines
      const words = clean.split(' ');
      if (words.length > 1 && clean.length > 12) {
        const mid = Math.ceil(words.length / 2);
        const line1 = words.slice(0, mid).join(' ');
        const line2 = words.slice(mid).join(' ');
        topTextCtx.fillText(line1, 256, 224);
        topTextCtx.fillText(line2, 256, 286);
      } else {
        topTextCtx.fillText(clean, 256, 256);
      }

      topTextTex.needsUpdate = true;
    }

    return { root, materials, renderInscription };
  }

  function createCakeStage(canvasId, options = {}) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return null;

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 100);
    camera.position.set(0, 2.05, 5.0);
    camera.lookAt(0, -0.05, 0);

    // Studio Three-Point Lighting
    const ambient = new THREE.AmbientLight(0xfff5e8, 0.72);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xfff8ee, 1.15);
    keyLight.position.set(4, 6.5, 4.5);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xe5d4c0, 0.45);
    fillLight.position.set(-4.5, 2.5, -2.5);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xd4af63, 0.75, 14);
    rimLight.position.set(0, 3.2, -4.2);
    scene.add(rimLight);

    const cake = buildRealisticBentoCake(options);
    scene.add(cake.root);

    const initPal = FLAVORS[options.initialFlavor || 'berry'];
    const targetColors = {
      frosting: new THREE.Color(initPal.frosting),
      piping: new THREE.Color(initPal.piping),
      drip: new THREE.Color(initPal.drip),
      berry: new THREE.Color(initPal.berry),
      ribbon: new THREE.Color(initPal.ribbon)
    };

    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragRotY = 0;
    let dragRotX = options.isCustomizer ? 0.34 : 0.08;
    let scrollRotY = 0;
    let scrollTiltX = 0;

    canvas.addEventListener('pointerdown', (e) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
      canvas.setPointerCapture(e.pointerId);
    });

    canvas.addEventListener('pointermove', (e) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      dragRotY += dx * 0.011;
      dragRotX = Math.max(-0.35, Math.min(0.65, dragRotX + dy * 0.007));
      prevX = e.clientX;
      prevY = e.clientY;
    });

    const stopDrag = () => {
      isDragging = false;
    };
    canvas.addEventListener('pointerup', stopDrag);
    canvas.addEventListener('pointercancel', stopDrag);

    function resize() {
      const parent = canvas.parentElement;
      if (!parent) return;
      const width = parent.clientWidth;
      const height = parent.clientHeight;
      if (width === 0 || height === 0) return;
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.position.z = width < 420 ? 5.55 : 5.0;
      camera.updateProjectionMatrix();
    }

    resize();
    window.addEventListener('resize', resize);

    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      cake.materials.frosting.color.lerp(targetColors.frosting, 0.09);
      cake.materials.piping.color.lerp(targetColors.piping, 0.09);
      cake.materials.drip.color.lerp(targetColors.drip, 0.09);
      cake.materials.berry.color.lerp(targetColors.berry, 0.09);
      cake.materials.ribbon.color.lerp(targetColors.ribbon, 0.09);

      const idleSpin = options.autoSpin ? t * 0.32 : options.isCustomizer ? Math.sin(t * 0.5) * 0.18 : t * 0.14;
      const targetY = idleSpin + dragRotY + scrollRotY;
      const targetX = dragRotX + scrollTiltX + Math.sin(t * 1.1) * 0.025;

      cake.root.rotation.y += (targetY - cake.root.rotation.y) * 0.1;
      cake.root.rotation.x += (targetX - cake.root.rotation.x) * 0.1;
      cake.root.position.y = Math.sin(t * 1.5) * 0.05;

      renderer.render(scene, camera);
    }

    animate();

    return {
      setFlavor(flavorKey) {
        const pal = FLAVORS[flavorKey];
        if (!pal) return;
        targetColors.frosting.setHex(pal.frosting);
        targetColors.piping.setHex(pal.piping);
        targetColors.drip.setHex(pal.drip);
        targetColors.berry.setHex(pal.berry);
        targetColors.ribbon.setHex(pal.ribbon);
      },
      setCustomPalette(creamHex, pipingHex, ribbonHex) {
        targetColors.frosting.set(creamHex);
        targetColors.piping.set(pipingHex);
        targetColors.ribbon.set(ribbonHex);
      },
      setInscription(text, creamHex, textHex) {
        cake.renderInscription(text, creamHex, textHex);
      },
      setScrollProgress(progress) {
        scrollRotY = progress * Math.PI * 3.4;
        scrollTiltX = Math.sin(progress * Math.PI * 2) * 0.2;
      }
    };
  }

  // 1. Hero 3D Cake
  const heroStage = createCakeStage('hero-cake-canvas', {
    initialFlavor: 'berry',
    autoSpin: true
  });

  // 2. Scroll-Driven 3D Showcase Cake
  const scrollStage = createCakeStage('scroll-cake-canvas', {
    initialFlavor: 'berry',
    autoSpin: false
  });

  // 3. Live 3D Customizer Cake
  const customizerStage = createCakeStage('customizer-cake-canvas', {
    initialFlavor: 'berry',
    isCustomizer: true
  });

  if (customizerStage) {
    customizerStage.setInscription('С Новым 2027!', '#f7efe6', '#4b2e28');
    window.MSCakeCustomizer = customizerStage;
  }

  // Scroll sync
  const showcaseSection = document.getElementById('showcase-3d');
  const stepCards = Array.from(document.querySelectorAll('.step-card'));
  const hudFlavorName = document.getElementById('hud-flavor-name');
  const stageGlow = document.getElementById('stage-glow');

  function updateScroll3D() {
    if (heroStage) {
      const heroProgress = Math.min(1, Math.max(0, window.scrollY / 600));
      heroStage.setScrollProgress(heroProgress * 0.45);
    }

    if (!showcaseSection || !scrollStage) return;
    const rect = showcaseSection.getBoundingClientRect();
    const totalScrollable = showcaseSection.offsetHeight - window.innerHeight * 0.45;
    const rawProgress = (-rect.top + window.innerHeight * 0.2) / Math.max(1, totalScrollable);
    const progress = Math.min(1, Math.max(0, rawProgress));
    scrollStage.setScrollProgress(progress);
  }

  window.addEventListener('scroll', updateScroll3D, { passive: true });
  updateScroll3D();

  // Flavor switch on scroll
  if (stepCards.length && scrollStage) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const flavor = entry.target.dataset.flavor;
            stepCards.forEach((c) => c.classList.remove('is-active'));
            entry.target.classList.add('is-active');
            scrollStage.setFlavor(flavor);
            if (hudFlavorName && FLAVORS[flavor]) {
              hudFlavorName.textContent = FLAVORS[flavor].name;
            }
            if (stageGlow && FLAVORS[flavor]) {
              stageGlow.style.background = FLAVORS[flavor].glow;
            }
          }
        });
      },
      { threshold: 0.55 }
    );

    stepCards.forEach((card) => observer.observe(card));
  }
})();
