/* 3D Card Tilt & Context-Reactive Three.js Physics Stage */
// 1. Pointer-Reactive 3D Perspective Tilt for Cards (3d-web-ui-design skill)
(function init3dCardTilt() {
  if (!window.matchMedia || !window.matchMedia('(hover: hover)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest('.part-card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    const rotY = (px - 0.5) * 11;
    const rotX = (0.5 - py) * 11;
    card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
    card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
    card.style.transform = `translateY(-4px) rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg)`;
  });

  document.addEventListener('pointerout', (e) => {
    const card = e.target.closest('.part-card');
    if (!card) return;
    if (!card.contains(e.relatedTarget)) {
      card.style.transform = '';
    }
  });
})();


// 6-Model Context-Reactive Three.js 3D Physics Stage (Auto-switches on Chapter / Part click!)
(function initContextReactive3d() {
  const canvas = document.getElementById('hero3dCanvas');
  if (!canvas || typeof THREE === 'undefined') return;

  let renderer;
  try { renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true }); } catch (e) { return; }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.15;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(45, (canvas.clientWidth || 360) / (canvas.clientHeight || 225), 0.1, 100);
  camera.position.set(0, 1.15, 6.2);
  camera.lookAt(0, 0, 0);

  scene.add(new THREE.HemisphereLight(0xdbeafe, 0x0f172a, 0.95));
  const key = new THREE.DirectionalLight(0xffffff, 1.35);
  key.position.set(5, 7, 6);
  scene.add(key);
  const warmRim = new THREE.PointLight(0xd9411e, 2.2, 22);
  warmRim.position.set(-5, -2, -3);
  scene.add(warmRim);
  const coolRim = new THREE.PointLight(0x38bdf8, 1.8, 22);
  coolRim.position.set(4, 2, 4);
  scene.add(coolRim);

  const root = new THREE.Group();
  scene.add(root);

  // --- 1. SPRING OSCILLATOR 3D (Dao động / Cơ học / Lực) ---
  const springGroup = new THREE.Group();
  const topPlate = new THREE.Mesh(
    new THREE.BoxGeometry(2.0, 0.18, 1.2),
    new THREE.MeshStandardMaterial({ color: 0x94a3b8, metalness: 0.7, roughness: 0.3 })
  );
  topPlate.position.y = 2.05;
  springGroup.add(topPlate);
  const coilPts = [];
  for (let i = 0; i <= 90; i++) {
    const f = i / 90;
    const ang = f * Math.PI * 14;
    coilPts.push(new THREE.Vector3(Math.cos(ang) * 0.42, 2.0 - f * 2.6, Math.sin(ang) * 0.42));
  }
  const springCoil = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(coilPts), 96, 0.048, 10, false),
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, metalness: 0.85, roughness: 0.2 })
  );
  springGroup.add(springCoil);
  const bob = new THREE.Mesh(
    new THREE.SphereGeometry(0.54, 28, 28),
    new THREE.MeshStandardMaterial({ color: 0xd9411e, emissive: 0x451205, metalness: 0.35, roughness: 0.25 })
  );
  bob.position.y = -0.8;
  springGroup.add(bob);
  const phaseRing = new THREE.Mesh(
    new THREE.TorusGeometry(1.75, 0.024, 12, 64),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, metalness: 0.6, roughness: 0.3 })
  );
  phaseRing.rotation.x = Math.PI / 2;
  phaseRing.position.y = -0.8;
  springGroup.add(phaseRing);
  root.add(springGroup);

  // --- 2. INTERFERENCE WAVE SURFACE 3D (Sóng / Âm thanh / Ánh sáng) ---
  const waveGroup = new THREE.Group();
  waveGroup.visible = false;
  const waveGeo = new THREE.PlaneGeometry(4.6, 4.6, 30, 30);
  const waveMesh = new THREE.Mesh(
    waveGeo,
    new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0c4a6e, roughness: 0.25, metalness: 0.65, wireframe: true })
  );
  waveMesh.rotation.x = -Math.PI / 2.6;
  waveGroup.add(waveMesh);
  root.add(waveGroup);

  // --- 3. ELECTRIC & MAGNETIC DIPOLE 3D (Điện trường / Dòng điện / Từ trường) ---
  const dipoleGroup = new THREE.Group();
  dipoleGroup.visible = false;
  const posCharge = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 24, 24),
    new THREE.MeshStandardMaterial({ color: 0xef4444, emissive: 0x7f1d1d, roughness: 0.25, metalness: 0.3 })
  );
  posCharge.position.x = -1.35;
  const negCharge = new THREE.Mesh(
    new THREE.SphereGeometry(0.45, 24, 24),
    new THREE.MeshStandardMaterial({ color: 0x3b82f6, emissive: 0x1e3a8a, roughness: 0.25, metalness: 0.3 })
  );
  negCharge.position.x = 1.35;
  dipoleGroup.add(posCharge, negCharge);
  const fieldParticles = [];
  const fieldCurves = [];
  for (let i = 0; i < 6; i++) {
    const rotA = (i / 6) * Math.PI * 2;
    const curve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(-1.35, 0, 0),
      new THREE.Vector3(-0.7, Math.cos(rotA) * 1.9, Math.sin(rotA) * 1.9),
      new THREE.Vector3(0.7, Math.cos(rotA) * 1.9, Math.sin(rotA) * 1.9),
      new THREE.Vector3(1.35, 0, 0)
    );
    fieldCurves.push(curve);
    const tube = new THREE.Mesh(
      new THREE.TubeGeometry(curve, 36, 0.022, 8, false),
      new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0x78350f, roughness: 0.3 })
    );
    dipoleGroup.add(tube);
    const pt = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 12, 12),
      new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7 })
    );
    dipoleGroup.add(pt);
    fieldParticles.push({ mesh: pt, curve, offset: i * 0.17 });
  }
  root.add(dipoleGroup);

  // --- 4. IDEAL GAS THERMAL BOX 3D (Khí lí tưởng / Vật lí nhiệt / Áp suất) ---
  const gasGroup = new THREE.Group();
  gasGroup.visible = false;
  const boxWire = new THREE.LineSegments(
    new THREE.EdgesGeometry(new THREE.BoxGeometry(3.0, 2.4, 2.4)),
    new THREE.LineBasicMaterial({ color: 0x38bdf8 })
  );
  gasGroup.add(boxWire);
  const gasMols = [];
  const mGeo = new THREE.SphereGeometry(0.11, 14, 14);
  for (let i = 0; i < 28; i++) {
    const mat = new THREE.MeshStandardMaterial({
      color: i % 3 === 0 ? 0xfb7185 : (i % 3 === 1 ? 0x38bdf8 : 0xfbbf24),
      emissive: 0x1e293b, roughness: 0.2, metalness: 0.4
    });
    const m = new THREE.Mesh(mGeo, mat);
    m.position.set((Math.random() - 0.5) * 2.5, (Math.random() - 0.5) * 1.9, (Math.random() - 0.5) * 1.9);
    gasGroup.add(m);
    gasMols.push({
      mesh: m,
      vx: (Math.random() - 0.5) * 0.06,
      vy: (Math.random() - 0.5) * 0.06,
      vz: (Math.random() - 0.5) * 0.06
    });
  }
  root.add(gasGroup);

  // --- 5. NUCLEAR ATOM 3D (Vật lí hạt nhân) ---
  const atomGroup = new THREE.Group();
  atomGroup.visible = false;
  const nMat1 = new THREE.MeshStandardMaterial({ color: 0xd9411e, emissive: 0x551100, roughness: 0.25, metalness: 0.35 });
  const nMat2 = new THREE.MeshStandardMaterial({ color: 0xfbbf24, roughness: 0.3, metalness: 0.4 });
  const nGeo = new THREE.SphereGeometry(0.30, 22, 22);
  [[0,0,0],[0.24,0.18,0.1],[-0.24,-0.16,0.14],[0.15,-0.22,-0.18],[-0.18,0.22,-0.15],[0,0.05,0.26]].forEach((p, idx) => {
    const m = new THREE.Mesh(nGeo, idx % 2 === 0 ? nMat1 : nMat2);
    m.position.set(p[0], p[1], p[2]);
    atomGroup.add(m);
  });
  const electrons = [];
  const rMat = new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.2, metalness: 0.85 });
  const eMat = new THREE.MeshStandardMaterial({ color: 0x7dd3fc, emissive: 0x0284c7, roughness: 0.1 });
  [[0.4, 0, 0], [0.4, Math.PI / 3, 1.05], [-0.4, -Math.PI / 3, 2.1]].forEach(([rx, ry, rz], i) => {
    const ring = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.03, 14, 68), rMat);
    ring.rotation.set(rx, ry, rz);
    atomGroup.add(ring);
    const em = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 16), eMat);
    ring.add(em);
    electrons.push({ mesh: em, speed: 1.9 + i * 0.45, phase: i * 2.1 });
  });
  root.add(atomGroup);

  // --- 6. SOLAR SYSTEM 3D (Thiên văn) ---
  const solarGroup = new THREE.Group();
  solarGroup.visible = false;
  solarGroup.add(new THREE.Mesh(
    new THREE.SphereGeometry(0.6, 28, 28),
    new THREE.MeshStandardMaterial({ color: 0xfbbf24, emissive: 0xd97706, roughness: 0.2 })
  ));
  const planets = [];
  [
    { r: 1.15, sz: 0.14, col: 0x94a3b8, spd: 2.2 },
    { r: 1.65, sz: 0.21, col: 0x38bdf8, spd: 1.45 },
    { r: 2.15, sz: 0.18, col: 0xf97316, spd: 1.05 },
    { r: 2.65, sz: 0.26, col: 0xfde047, spd: 0.72 }
  ].forEach((sp, idx) => {
    const orb = new THREE.Mesh(new THREE.TorusGeometry(sp.r, 0.014, 10, 60), new THREE.MeshBasicMaterial({ color: 0x475569, transparent: true, opacity: 0.55 }));
    orb.rotation.x = Math.PI / 2;
    solarGroup.add(orb);
    const pm = new THREE.Mesh(new THREE.SphereGeometry(sp.sz, 20, 20), new THREE.MeshStandardMaterial({ color: sp.col, roughness: 0.4 }));
    solarGroup.add(pm);
    planets.push({ mesh: pm, r: sp.r, spd: sp.spd, ph: idx * 1.6 });
  });
  solarGroup.rotation.x = 0.42;
  root.add(solarGroup);

  const MODELS = { spring: springGroup, wave: waveGroup, dipole: dipoleGroup, gas: gasGroup, atom: atomGroup, solar: solarGroup };
  const MODEL_META = {
    spring: { badge: 'CƠ HỌC & DAO ĐỘNG 3D', eq: 'x = A·cos(ωt + φ)  |  F = m·a', title: 'Con lắc lò xo & Cơ học 3D', desc: 'Quan sát trực quan dao động điều hòa, lực đàn hồi và vòng tròn pha khi học các chương Cơ học & Dao động.' },
    wave:   { badge: 'SÓNG & QUANG HỌC 3D', eq: 'v = λ·f  |  i = λD / a', title: 'Mặt sóng giao thoa 3D', desc: 'Bề mặt sóng 2 nguồn kết hợp tạo cực đại – cực tiểu lan truyền trong không gian 3 chiều.' },
    dipole: { badge: 'ĐIỆN – TỪ TRƯỜNG 3D', eq: 'F = k|q₁q₂|/r²  |  F = BIl·sinα', title: 'Đường sức Điện – Từ trường 3D', desc: 'Hình dung trực tiếp các đường sức cong khép kín giữa hai cực điện – từ và dòng hạt mang điện.' },
    gas:    { badge: 'NHIỆT & KHÍ LÍ TƯỞNG 3D', eq: 'p·V = n·R·T  |  ΔU = A + Q', title: 'Chuyển động nhiệt phân tử khí 3D', desc: 'Các phân tử khí chuyển động hỗn loạn va chạm đàn hồi lên thành bình gây ra áp suất chất khí.' },
    atom:   { badge: 'VẬT LÍ HẠT NHÂN 3D', eq: 'E_lk = Δm·c²  |  N = N₀·2^(−t/T)', title: 'Mô hình Hạt nhân & Nguyên tử 3D', desc: 'Hạt nhân gồm proton & neutron ở tâm với các quỹ đạo chuyển động không gian 3 chiều.' },
    solar:  { badge: 'THIÊN VĂN HỌC 3D', eq: 'F_hd = G·m₁m₂ / r²', title: 'Hệ Mặt Trời & Quỹ đạo hành tinh 3D', desc: 'Quan sát chuyển động quay của các hành tinh quanh Mặt Trời theo lực hấp dẫn.' }
  };

  window.setHero3dScene = function(sceneKey, customLabel) {
    const keyName = MODELS[sceneKey] ? sceneKey : 'spring';
    Object.keys(MODELS).forEach(k => { MODELS[k].visible = (k === keyName); });
    document.querySelectorAll('[data-scene3d]').forEach(b => b.classList.toggle('active', b.dataset.scene3d === keyName));
    const meta = MODEL_META[keyName];
    const bEl = document.getElementById('hero3dChapterBadge');
    const eqEl = document.getElementById('hero3dFormulaBadge');
    const tEl = document.getElementById('hero3dTitle');
    const dEl = document.getElementById('hero3dDesc');
    if (bEl) bEl.textContent = customLabel ? customLabel.toUpperCase() : meta.badge;
    if (eqEl) eqEl.textContent = meta.eq;
    if (tEl) tEl.textContent = meta.title;
    if (dEl) dEl.textContent = meta.desc;
  };

  function resolveSceneForText(rawText) {
    const s = String(rawText || '').toLowerCase();
    if (s.includes('thiên văn') || s.includes('mặt trời') || s.includes('g6_ch2')) return 'solar';
    if (s.includes('hạt nhân') || s.includes('phóng xạ') || s.includes('g12_ch4')) return 'atom';
    if (s.includes('khí') || s.includes('nhiệt') || s.includes('áp suất') || s.includes('g12_ch1') || s.includes('g12_ch2') || s.includes('g8_ch1')) return 'gas';
    if (s.includes('điện') || s.includes('từ trường') || s.includes('nam châm') || s.includes('cảm ứng') || s.includes('ôm') || s.includes('ch3') || s.includes('ch4') || s.includes('g12_ch3')) return 'dipole';
    if (s.includes('sóng') || s.includes('âm thanh') || s.includes('ánh sáng') || s.includes('khúc xạ') || s.includes('thấu kính') || s.includes('y-âng') || s.includes('ch2') || s.includes('g7_ch2') || s.includes('g7_ch3') || s.includes('g9_ch2')) return 'wave';
    return 'spring';
  }

  document.querySelectorAll('[data-scene3d]').forEach(btn => {
    btn.addEventListener('click', () => window.setHero3dScene(btn.dataset.scene3d));
  });

  // Auto-sync 3D model whenever student clicks ANY Grade Tab, Chapter Tab, or Part Card!
  document.addEventListener('click', (e) => {
    const chBtn = e.target.closest('#chapterTabs button');
    if (chBtn) {
      const txt = chBtn.textContent.trim();
      window.setHero3dScene(resolveSceneForText(txt), 'ĐANG CHỌN • ' + txt);
      return;
    }
    const pCard = e.target.closest('.part-card');
    if (pCard) {
      const txt = pCard.innerText.trim();
      const titleLine = (pCard.querySelector('h4')?.textContent || txt.split('\n')[0] || '').slice(0, 42);
      window.setHero3dScene(resolveSceneForText(txt), 'MÔ PHỎNG • ' + titleLine);
      return;
    }
    const gBtn = e.target.closest('#gradeTabs button');
    if (gBtn) {
      const gTxt = gBtn.textContent.trim();
      const mapG = { '6': 'solar', '7': 'wave', '8': 'gas', '9': 'dipole', '10': 'spring', '11': 'spring', '12': 'atom' };
      const num = (gTxt.match(/\d+/) || ['11'])[0];
      window.setHero3dScene(mapG[num] || 'spring', 'KHỐI ' + gTxt.split('(')[0].trim());
    }
  });

  // Drag-to-rotate 360°
  let dragging = false, lx = 0, ly = 0, ry = 0, rx = 0.16;
  canvas.addEventListener('pointerdown', (e) => { dragging = true; lx = e.clientX; ly = e.clientY; canvas.style.cursor = 'grabbing'; });
  window.addEventListener('pointerup', () => { dragging = false; canvas.style.cursor = 'grab'; });
  window.addEventListener('pointermove', (e) => {
    if (!dragging) return;
    ry += (e.clientX - lx) * 0.01;
    rx = Math.max(-0.85, Math.min(0.85, rx + (e.clientY - ly) * 0.008));
    lx = e.clientX; ly = e.clientY;
  });

  function resize3d() {
    const w = canvas.clientWidth || 360, h = canvas.clientHeight || 225;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
  }
  resize3d();
  if (typeof ResizeObserver !== 'undefined') new ResizeObserver(resize3d).observe(canvas);

  const clock = new THREE.Clock();
  function tick3d() {
    const el = clock.getElapsedTime();
    if (!dragging) ry += 0.0055;
    root.rotation.y += (ry - root.rotation.y) * 0.08;
    root.rotation.x += (rx - root.rotation.x) * 0.08;

    if (springGroup.visible) {
      const disp = Math.sin(el * 2.8) * 0.45;
      springCoil.scale.y = 1 - disp * 0.24;
      springCoil.position.y = 2.0 * (1 - springCoil.scale.y);
      bob.position.y = -0.8 + disp * 0.72;
      phaseRing.rotation.z = el * 1.4;
    } else if (waveGroup.visible) {
      const pos = waveGeo.attributes.position;
      for (let i = 0; i < pos.count; i++) {
        const x = pos.getX(i), y = pos.getY(i);
        const r1 = Math.hypot(x - 0.9, y), r2 = Math.hypot(x + 0.9, y);
        pos.setZ(i, 0.28 * (Math.sin(r1 * 3.4 - el * 3.5) + Math.sin(r2 * 3.4 - el * 3.5)));
      }
      pos.needsUpdate = true;
    } else if (dipoleGroup.visible) {
      fieldParticles.forEach(fp => {
        const u = (el * 0.35 + fp.offset) % 1;
        fp.mesh.position.copy(fp.curve.getPoint(u));
      });
    } else if (gasGroup.visible) {
      gasMols.forEach(gm => {
        gm.mesh.position.x += gm.vx;
        gm.mesh.position.y += gm.vy;
        gm.mesh.position.z += gm.vz;
        if (Math.abs(gm.mesh.position.x) > 1.32) gm.vx *= -1;
        if (Math.abs(gm.mesh.position.y) > 1.02) gm.vy *= -1;
        if (Math.abs(gm.mesh.position.z) > 1.02) gm.vz *= -1;
      });
    } else if (atomGroup.visible) {
      electrons.forEach(e => {
        const ang = el * e.speed + e.phase;
        e.mesh.position.set(Math.cos(ang) * 1.9, Math.sin(ang) * 1.9, 0);
      });
    } else if (solarGroup.visible) {
      planets.forEach(p => {
        const ang = el * p.spd + p.ph;
        p.mesh.position.set(Math.cos(ang) * p.r, 0, Math.sin(ang) * p.r);
      });
    }

    renderer.render(scene, camera);
    requestAnimationFrame(tick3d);
  }
  tick3d();
  window.setHero3dScene('spring', 'CHƯƠNG 1 • DAO ĐỘNG 3D');
})();
