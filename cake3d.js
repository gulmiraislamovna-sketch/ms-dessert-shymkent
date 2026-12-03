(function () {
  if (typeof THREE === 'undefined') {
    console.warn('Three.js не загрузился — проверьте подключение к интернету для 3D-витрины.');
    return;
  }

  const FLAVORS = {
    berry: {
      name: 'Ваниль & Клубника',
      frosting: 0xfff4ed,
      piping: 0xfadadd,
      filling: 0xd94862,
      berry: 0xc8233c,
      ribbon: 0xc86d51,
      glow: 'radial-gradient(circle, rgba(217, 72, 98, 0.22), transparent 70%)'
    },
    choco: {
      name: 'Шоколадный трюфель & Карамель',
      frosting: 0x4a2c23,
      piping: 0xc68b59,
      filling: 0x8b4513,
      berry: 0x2d1812,
      ribbon: 0xd4af37,
      glow: 'radial-gradient(circle, rgba(168, 102, 54, 0.24), transparent 70%)'
    },
    pistachio: {
      name: 'Фисташка & Малина',
      frosting: 0xd7e7cf,
      piping: 0xf3f9ef,
      filling: 0x95b884,
      berry: 0xd6336c,
      ribbon: 0x5d8662,
      glow: 'radial-gradient(circle, rgba(149, 184, 132, 0.24), transparent 70%)'
    },
    newyear: {
      name: 'Новогодний «Мандарин & Пряности»',
      frosting: 0xfff8ee,
      piping: 0xf6c27a,
      filling: 0xe67e22,
      berry: 0xe87a24,
      ribbon: 0xb83333,
      glow: 'radial-gradient(circle, rgba(212, 175, 55, 0.26), transparent 70%)'
    }
  };

  function buildBentoCake(initialFlavorKey = 'berry') {
    const palette = FLAVORS[initialFlavorKey] || FLAVORS.berry;
    const root = new THREE.Group();

    // Shared materials we can smoothly recolor
    const materials = {
      frosting: new THREE.MeshStandardMaterial({
        color: palette.frosting,
        roughness: 0.45,
        metalness: 0.02
      }),
      piping: new THREE.MeshStandardMaterial({
        color: palette.piping,
        roughness: 0.35,
        metalness: 0.03
      }),
      berry: new THREE.MeshStandardMaterial({
        color: palette.berry,
        roughness: 0.25,
        metalness: 0.08
      }),
      ribbon: new THREE.MeshStandardMaterial({
        color: palette.ribbon,
        roughness: 0.4,
        metalness: 0.15
      }),
      gold: new THREE.MeshStandardMaterial({
        color: 0xd4af37,
        roughness: 0.22,
        metalness: 0.78
      }),
      leaf: new THREE.MeshStandardMaterial({
        color: 0x4b7f52,
        roughness: 0.5
      }),
      box: new THREE.MeshStandardMaterial({
        color: 0xe9dccb,
        roughness: 0.85
      }),
      paper: new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.9
      })
    };

    // 1. Bento Kraft Tray / Base
    const trayGeo = new THREE.CylinderGeometry(1.75, 1.5, 0.32, 48);
    const tray = new THREE.Mesh(trayGeo, materials.box);
    tray.position.y = -0.82;
    tray.receiveShadow = true;
    root.add(tray);

    // Ribbon band around tray
    const ribbonGeo = new THREE.CylinderGeometry(1.72, 1.66, 0.1, 48, 1, true);
    const ribbon = new THREE.Mesh(ribbonGeo, materials.ribbon);
    ribbon.position.y = -0.78;
    root.add(ribbon);

    // Parchment liner
    const paperGeo = new THREE.CylinderGeometry(1.56, 1.56, 0.04, 48);
    const paper = new THREE.Mesh(paperGeo, materials.paper);
    paper.position.y = -0.64;
    root.add(paper);

    // 2. Main Bento Cake Cylinder
    const cakeGeo = new THREE.CylinderGeometry(1.22, 1.24, 1.15, 64);
    const cakeBody = new THREE.Mesh(cakeGeo, materials.frosting);
    cakeBody.position.y = -0.05;
    cakeBody.castShadow = true;
    cakeBody.receiveShadow = true;
    root.add(cakeBody);

    // Soft rounded top bevel
    const topRingGeo = new THREE.TorusGeometry(1.14, 0.09, 20, 64);
    const topRing = new THREE.Mesh(topRingGeo, materials.frosting);
    topRing.rotation.x = Math.PI / 2;
    topRing.position.y = 0.51;
    root.add(topRing);

    // Top flat cap
    const capGeo = new THREE.CylinderGeometry(1.15, 1.15, 0.1, 64);
    const cap = new THREE.Mesh(capGeo, materials.frosting);
    cap.position.y = 0.54;
    root.add(cap);

    // 3. Cream Piping Dollops around the edge
    const dollopCount = 16;
    const dollopGeo = new THREE.SphereGeometry(0.13, 18, 18);
    for (let i = 0; i < dollopCount; i++) {
      const angle = (i / dollopCount) * Math.PI * 2;
      const dollop = new THREE.Mesh(dollopGeo, materials.piping);
      dollop.position.set(Math.cos(angle) * 0.98, 0.62, Math.sin(angle) * 0.98);
      dollop.scale.set(1.05, 0.82, 1.05);
      root.add(dollop);
    }

    // Bottom cream pearls
    const pearlCount = 24;
    const pearlGeo = new THREE.SphereGeometry(0.075, 14, 14);
    for (let i = 0; i < pearlCount; i++) {
      const angle = (i / pearlCount) * Math.PI * 2;
      const pearl = new THREE.Mesh(pearlGeo, materials.piping);
      pearl.position.set(Math.cos(angle) * 1.24, -0.58, Math.sin(angle) * 1.24);
      root.add(pearl);
    }

    // 4. Centerpiece Berries & Gold Pearls
    const berryPositions = [
      { x: 0.0, y: 0.71, z: 0.0, s: 0.22 },
      { x: 0.26, y: 0.68, z: 0.18, s: 0.17 },
      { x: -0.24, y: 0.68, z: 0.2, s: 0.16 },
      { x: 0.08, y: 0.68, z: -0.26, s: 0.18 }
    ];
    const berryGeo = new THREE.SphereGeometry(1, 24, 24);
    berryPositions.forEach((b) => {
      const mesh = new THREE.Mesh(berryGeo, materials.berry);
      mesh.position.set(b.x, b.y, b.z);
      mesh.scale.set(b.s, b.s * 1.15, b.s);
      root.add(mesh);
    });

    // Little mint leaves
    const leafGeo = new THREE.ConeGeometry(0.09, 0.24, 8);
    const leaf1 = new THREE.Mesh(leafGeo, materials.leaf);
    leaf1.position.set(0.28, 0.72, -0.14);
    leaf1.rotation.set(0.5, 0.2, -0.9);
    root.add(leaf1);

    const leaf2 = new THREE.Mesh(leafGeo, materials.leaf);
    leaf2.position.set(-0.26, 0.71, -0.18);
    leaf2.rotation.set(-0.4, 0.3, 0.85);
    root.add(leaf2);

    // Subtle champagne-gold sprinkles
    const sprinkleGeo = new THREE.SphereGeometry(0.038, 10, 10);
    for (let i = 0; i < 8; i++) {
      const angle = (i / 8) * Math.PI * 2 + 0.3;
      const sp = new THREE.Mesh(sprinkleGeo, materials.gold);
      sp.position.set(Math.cos(angle) * 0.62, 0.61, Math.sin(angle) * 0.62);
      root.add(sp);
    }

    return { root, materials };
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

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 1.9, 4.9);
    camera.lookAt(0, 0.05, 0);

    // Soft studio lighting
    const ambient = new THREE.AmbientLight(0xfff8f0, 0.88);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 0.85);
    keyLight.position.set(4, 6, 4);
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight(0xffdfc8, 0.45);
    fillLight.position.set(-4, 2, -3);
    scene.add(fillLight);

    const rimLight = new THREE.PointLight(0xffebd6, 0.5, 12);
    rimLight.position.set(0, 3, -4);
    scene.add(rimLight);

    const cake = buildBentoCake(options.initialFlavor || 'berry');
    scene.add(cake.root);

    // Shadow disc underneath
    const shadowGeo = new THREE.CircleGeometry(1.75, 48);
    const shadowMat = new THREE.MeshBasicMaterial({
      color: 0x3b2621,
      transparent: true,
      opacity: 0.09
    });
    const shadowDisc = new THREE.Mesh(shadowGeo, shadowMat);
    shadowDisc.rotation.x = -Math.PI / 2;
    shadowDisc.position.y = -1.0;
    scene.add(shadowDisc);

    // Target colors for smooth interpolation
    const targetColors = {
      frosting: new THREE.Color(FLAVORS[options.initialFlavor || 'berry'].frosting),
      piping: new THREE.Color(FLAVORS[options.initialFlavor || 'berry'].piping),
      berry: new THREE.Color(FLAVORS[options.initialFlavor || 'berry'].berry),
      ribbon: new THREE.Color(FLAVORS[options.initialFlavor || 'berry'].ribbon)
    };

    // Drag & Scroll state
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    let dragRotY = 0;
    let dragRotX = 0;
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
      dragRotY += dx * 0.01;
      dragRotX = Math.max(-0.45, Math.min(0.45, dragRotX + dy * 0.006));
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
      camera.position.z = width < 420 ? 5.45 : 4.9;
      camera.updateProjectionMatrix();
    }

    resize();
    window.addEventListener('resize', resize);

    const clock = new THREE.Clock();

    function animate() {
      requestAnimationFrame(animate);
      const t = clock.getElapsedTime();

      // Smooth color morphing
      cake.materials.frosting.color.lerp(targetColors.frosting, 0.08);
      cake.materials.piping.color.lerp(targetColors.piping, 0.08);
      cake.materials.berry.color.lerp(targetColors.berry, 0.08);
      cake.materials.ribbon.color.lerp(targetColors.ribbon, 0.08);

      // Gentle float + idle spin + scroll-driven 3D rotation
      const idleSpin = options.autoSpin ? t * 0.35 : t * 0.15;
      const targetY = idleSpin + dragRotY + scrollRotY;
      const targetX = 0.08 + dragRotX + scrollTiltX + Math.sin(t * 1.1) * 0.03;

      cake.root.rotation.y += (targetY - cake.root.rotation.y) * 0.1;
      cake.root.rotation.x += (targetX - cake.root.rotation.x) * 0.1;
      cake.root.position.y = Math.sin(t * 1.6) * 0.06;

      renderer.render(scene, camera);
    }

    animate();

    return {
      setFlavor(flavorKey) {
        const pal = FLAVORS[flavorKey];
        if (!pal) return;
        targetColors.frosting.setHex(pal.frosting);
        targetColors.piping.setHex(pal.piping);
        targetColors.berry.setHex(pal.berry);
        targetColors.ribbon.setHex(pal.ribbon);
      },
      setScrollProgress(progress) {
        // Full 360+ degree volumetric spin as user scrolls
        scrollRotY = progress * Math.PI * 3.2;
        scrollTiltX = Math.sin(progress * Math.PI * 2) * 0.22;
      }
    };
  }

  // Initialize Hero 3D Cake
  const heroStage = createCakeStage('hero-cake-canvas', {
    initialFlavor: 'newyear',
    autoSpin: true
  });

  // Initialize Scroll-Driven 3D Showcase Cake
  const scrollStage = createCakeStage('scroll-cake-canvas', {
    initialFlavor: 'berry',
    autoSpin: false
  });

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

  // Active Step Observer for Flavor Switching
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
