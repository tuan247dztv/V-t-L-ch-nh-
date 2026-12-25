/* =========================================================================
   Vật Lý 11 / 6–12 — Seasonal Background Themes, Side Decorations & Particle FX
   Chủ đề: Mặc định • Noel (Cây thông, Ông già Noel, đèn lồng, tuyết rơi)
           Tết (Mai/Đào, đèn lồng đỏ, bánh chưng, bao lì xì, hoa rơi)
           Ngân Hà (Sao Thổ, tên lửa, trăng lưỡi liềm, sao băng, bụi sao)
   Hiệu ứng tương tác di chuột / chạm tay • Lưu localStorage • Nhẹ 60fps
   ========================================================================= */

(function initSeasonalThemes() {
  const STORAGE_KEY = 'vatly_seasonal_theme_v1';

  const THEMES = {
    default: {
      id: 'default',
      label: 'Mặc định',
      icon: '⚛️',
      desc: 'Phong cách Khoa học / Vật Lý gốc',
      bgOverlay: 'none',
      accent: '#0ea5e9',
      particles: false
    },
    noel: {
      id: 'noel',
      label: 'Noel',
      icon: '❄️',
      desc: 'Cây thông, ông già Noel, tuyết rơi + vệt tuyết theo chuột',
      bgOverlay: 'radial-gradient(circle at 12% 15%, rgba(185, 28, 28, 0.24), transparent 44%), radial-gradient(circle at 88% 12%, rgba(14, 116, 144, 0.28), transparent 48%), linear-gradient(180deg, rgba(10, 25, 47, 0.50) 0%, rgba(15, 23, 42, 0.22) 100%)',
      accent: '#38bdf8',
      particles: true,
      mode: 'snow'
    },
    tet: {
      id: 'tet',
      label: 'Tết',
      icon: '🌸',
      desc: 'Hoa đào/mai, đèn lồng đỏ, bánh chưng + tia vàng lấp lánh',
      bgOverlay: 'radial-gradient(circle at 15% 15%, rgba(220, 38, 38, 0.28), transparent 48%), radial-gradient(circle at 85% 12%, rgba(245, 158, 11, 0.26), transparent 48%), linear-gradient(180deg, rgba(69, 10, 10, 0.44) 0%, rgba(120, 53, 15, 0.18) 100%)',
      accent: '#f59e0b',
      particles: true,
      mode: 'blossom'
    },
    galaxy: {
      id: 'galaxy',
      label: 'Ngân Hà',
      icon: '✨',
      desc: 'Hành tinh, tên lửa, trăng lưỡi liềm + mưa sao băng',
      bgOverlay: 'radial-gradient(circle at 20% 20%, rgba(139, 92, 246, 0.28), transparent 50%), radial-gradient(circle at 80% 10%, rgba(56, 189, 248, 0.24), transparent 45%), linear-gradient(180deg, rgba(15, 10, 40, 0.54) 0%, rgba(2, 6, 23, 0.30) 100%)',
      accent: '#a78bfa',
      particles: true,
      mode: 'stars'
    }
  };

  // --- SVG Decorations (placed cleanly in outer margins, pointer-events: none) ---
  const DECOR_HTML = {
    noel: `
      <div class="vl-decor-tl vl-sway">
        <svg width="110" height="120" viewBox="0 0 110 120" fill="none">
          <path d="M0 0 Q35 45 95 20" stroke="#15803d" stroke-width="10" stroke-linecap="round"/>
          <path d="M0 10 Q42 52 90 28" stroke="#166534" stroke-width="6" stroke-linecap="round"/>
          <line x1="36" y1="30" x2="36" y2="56" stroke="#fde047" stroke-width="2"/>
          <circle cx="36" cy="68" r="13" fill="#dc2626"/>
          <circle cx="32" cy="63" r="3.5" fill="#fecaca" opacity="0.7"/>
          <rect x="31" y="52" width="10" height="5" rx="1.5" fill="#eab308"/>
          <line x1="72" y1="26" x2="72" y2="48" stroke="#fde047" stroke-width="2"/>
          <circle cx="72" cy="57" r="9.5" fill="#f59e0b"/>
          <circle cx="69" cy="53" r="2.5" fill="#fef08a" opacity="0.8"/>
        </svg>
      </div>
      <div class="vl-decor-tr vl-sway-alt">
        <svg width="110" height="120" viewBox="0 0 110 120" fill="none">
          <path d="M110 0 Q75 45 15 20" stroke="#15803d" stroke-width="10" stroke-linecap="round"/>
          <path d="M110 10 Q68 52 20 28" stroke="#166534" stroke-width="6" stroke-linecap="round"/>
          <line x1="74" y1="30" x2="74" y2="58" stroke="#fde047" stroke-width="2"/>
          <path d="M62 76 L74 54 L86 76 Z" fill="#f59e0b"/>
          <circle cx="74" cy="77" r="3.5" fill="#b45309"/>
          <line x1="38" y1="26" x2="38" y2="50" stroke="#fde047" stroke-width="2"/>
          <circle cx="38" cy="59" r="9.5" fill="#dc2626"/>
          <circle cx="35" cy="55" r="2.5" fill="#fecaca" opacity="0.8"/>
        </svg>
      </div>
      <div class="vl-decor-bl">
        <svg width="150" height="190" viewBox="0 0 150 190" fill="none">
          <!-- Ground snow -->
          <ellipse cx="75" cy="176" rx="64" ry="12" fill="#e2e8f0" opacity="0.9"/>
          <!-- Trunk -->
          <rect x="65" y="148" width="20" height="28" rx="3" fill="#78350f"/>
          <!-- Tree layers -->
          <polygon points="75,46 22,150 128,150" fill="#15803d"/>
          <polygon points="75,30 30,118 120,118" fill="#16a34a"/>
          <polygon points="75,18 40,86 110,86" fill="#22c55e"/>
          <!-- Star on top -->
          <polygon class="vl-blink" points="75,2 79,14 91,14 81,22 85,34 75,26 65,34 69,22 59,14 71,14" fill="#facc15"/>
          <!-- Ornaments -->
          <circle class="vl-blink" cx="62" cy="70" r="5" fill="#ef4444"/>
          <circle class="vl-blink-alt" cx="88" cy="74" r="4.5" fill="#facc15"/>
          <circle class="vl-blink-alt" cx="52" cy="106" r="5.5" fill="#38bdf8"/>
          <circle class="vl-blink" cx="76" cy="102" r="5" fill="#ef4444"/>
          <circle class="vl-blink" cx="98" cy="108" r="5" fill="#facc15"/>
          <circle class="vl-blink-alt" cx="44" cy="138" r="6" fill="#facc15"/>
          <circle class="vl-blink" cx="70" cy="134" r="5.5" fill="#ec4899"/>
          <circle class="vl-blink-alt" cx="104" cy="138" r="5.5" fill="#38bdf8"/>
          <!-- Gift boxes -->
          <rect x="26" y="156" width="26" height="22" rx="2" fill="#dc2626"/>
          <rect x="37" y="156" width="4" height="22" fill="#facc15"/>
          <rect x="26" y="165" width="26" height="4" fill="#facc15"/>
          <rect x="98" y="158" width="24" height="20" rx="2" fill="#0284c7"/>
          <rect x="108" y="158" width="4" height="20" fill="#f8fafc"/>
        </svg>
      </div>
      <div class="vl-decor-br vl-bob">
        <svg width="140" height="175" viewBox="0 0 140 175" fill="none">
          <ellipse cx="70" cy="162" rx="54" ry="10" fill="#e2e8f0" opacity="0.9"/>
          <!-- Santa coat -->
          <path d="M36 102 Q70 86 104 102 L112 158 H28 Z" fill="#dc2626"/>
          <rect x="64" y="96" width="12" height="62" fill="#f8fafc"/>
          <rect x="30" y="128" width="80" height="10" fill="#1e293b"/>
          <rect x="62" y="126" width="16" height="14" rx="2" fill="#facc15"/>
          <!-- Hands -->
          <circle cx="28" cy="126" r="9" fill="#dc2626"/>
          <circle cx="26" cy="128" r="7" fill="#1e293b"/>
          <circle cx="112" cy="120" r="9" fill="#dc2626"/>
          <circle cx="114" cy="118" r="7" fill="#1e293b"/>
          <!-- Face -->
          <circle cx="70" cy="70" r="26" fill="#fed7aa"/>
          <!-- Beard -->
          <path d="M44 74 Q42 106 70 112 Q98 106 96 74 Q82 86 70 84 Q58 86 44 74 Z" fill="#ffffff"/>
          <!-- Eyes & cheeks -->
          <circle cx="60" cy="66" r="3" fill="#0f172a"/>
          <circle cx="80" cy="66" r="3" fill="#0f172a"/>
          <circle cx="53" cy="73" r="4" fill="#fb7185" opacity="0.45"/>
          <circle cx="87" cy="73" r="4" fill="#fb7185" opacity="0.45"/>
          <circle cx="70" cy="74" r="4.5" fill="#f43f5e"/>
          <!-- Hat -->
          <path d="M42 56 Q68 8 106 34 Q96 42 98 56 Z" fill="#dc2626"/>
          <rect x="40" y="50" width="60" height="12" rx="6" fill="#ffffff"/>
          <circle cx="107" cy="36" r="8" fill="#ffffff"/>
        </svg>
      </div>
    `,
    tet: `
      <div class="vl-decor-tl vl-sway">
        <svg width="96" height="145" viewBox="0 0 96 145" fill="none">
          <line x1="48" y1="0" x2="48" y2="30" stroke="#facc15" stroke-width="2.5"/>
          <rect x="34" y="28" width="28" height="8" rx="3" fill="#facc15"/>
          <ellipse cx="48" cy="68" rx="34" ry="36" fill="#dc2626"/>
          <ellipse cx="48" cy="68" rx="22" ry="36" stroke="#b91c1c" stroke-width="2"/>
          <ellipse cx="48" cy="68" rx="10" ry="36" stroke="#facc15" stroke-width="1.5" opacity="0.7"/>
          <text x="48" y="75" text-anchor="middle" fill="#fde047" font-size="19" font-weight="900">福</text>
          <rect x="34" y="100" width="28" height="8" rx="3" fill="#facc15"/>
          <line x1="48" y1="108" x2="48" y2="140" stroke="#facc15" stroke-width="3"/>
          <path d="M42 138 L48 124 L54 138 Z" fill="#dc2626"/>
        </svg>
      </div>
      <div class="vl-decor-tr vl-sway-alt">
        <svg width="96" height="145" viewBox="0 0 96 145" fill="none">
          <line x1="48" y1="0" x2="48" y2="30" stroke="#facc15" stroke-width="2.5"/>
          <rect x="34" y="28" width="28" height="8" rx="3" fill="#facc15"/>
          <ellipse cx="48" cy="68" rx="34" ry="36" fill="#dc2626"/>
          <ellipse cx="48" cy="68" rx="22" ry="36" stroke="#b91c1c" stroke-width="2"/>
          <ellipse cx="48" cy="68" rx="10" ry="36" stroke="#facc15" stroke-width="1.5" opacity="0.7"/>
          <text x="48" y="75" text-anchor="middle" fill="#fde047" font-size="19" font-weight="900">禄</text>
          <rect x="34" y="100" width="28" height="8" rx="3" fill="#facc15"/>
          <line x1="48" y1="108" x2="48" y2="140" stroke="#facc15" stroke-width="3"/>
          <path d="M42 138 L48 124 L54 138 Z" fill="#dc2626"/>
        </svg>
      </div>
      <div class="vl-decor-bl">
        <svg width="160" height="185" viewBox="0 0 160 185" fill="none">
          <!-- Mai / Dao branch -->
          <path d="M0 175 Q45 120 78 96 Q110 72 138 35" stroke="#5c2d16" stroke-width="9" stroke-linecap="round"/>
          <path d="M55 120 Q85 112 115 118" stroke="#5c2d16" stroke-width="5" stroke-linecap="round"/>
          <path d="M84 86 Q72 52 55 32" stroke="#5c2d16" stroke-width="5" stroke-linecap="round"/>
          <!-- Red lucky envelope hanging -->
          <g class="vl-sway" style="transform-origin:112px 118px">
            <line x1="112" y1="118" x2="112" y2="132" stroke="#facc15" stroke-width="2"/>
            <rect x="98" y="132" width="28" height="42" rx="4" fill="#dc2626" stroke="#facc15" stroke-width="1.5"/>
            <circle cx="112" cy="151" r="7" fill="#facc15"/>
          </g>
          <!-- Yellow apricot blossoms (Hoa mai) -->
          <g class="vl-blink"><circle cx="136" cy="36" r="10" fill="#facc15"/><circle cx="136" cy="36" r="3.5" fill="#dc2626"/></g>
          <g><circle cx="56" cy="34" r="9" fill="#fb7185"/><circle cx="56" cy="34" r="3" fill="#fde047"/></g>
          <g class="vl-blink-alt"><circle cx="88" cy="84" r="11" fill="#fde047"/><circle cx="88" cy="84" r="3.5" fill="#b45309"/></g>
          <g><circle cx="48" cy="122" r="10" fill="#f43f5e"/><circle cx="48" cy="122" r="3" fill="#fde047"/></g>
          <g class="vl-blink"><circle cx="104" cy="60" r="9.5" fill="#facc15"/><circle cx="104" cy="60" r="3" fill="#dc2626"/></g>
          <g><circle cx="72" cy="108" r="8.5" fill="#fda4af"/><circle cx="72" cy="108" r="2.8" fill="#fde047"/></g>
        </svg>
      </div>
      <div class="vl-decor-br vl-bob">
        <svg width="145" height="140" viewBox="0 0 145 140" fill="none">
          <!-- Watermelon -->
          <circle cx="96" cy="96" r="34" fill="#15803d"/>
          <path d="M72 72 Q96 100 120 72" stroke="#14532d" stroke-width="4" fill="none" opacity="0.5"/>
          <path d="M68 100 Q96 118 124 100" stroke="#14532d" stroke-width="4" fill="none" opacity="0.5"/>
          <!-- Banh chung -->
          <rect x="20" y="62" width="68" height="68" rx="8" fill="#16a34a" stroke="#14532d" stroke-width="3"/>
          <line x1="20" y1="88" x2="88" y2="88" stroke="#fef08a" stroke-width="3"/>
          <line x1="20" y1="104" x2="88" y2="104" stroke="#fef08a" stroke-width="3"/>
          <line x1="46" y1="62" x2="46" y2="130" stroke="#fef08a" stroke-width="3"/>
          <line x1="62" y1="62" x2="62" y2="130" stroke="#fef08a" stroke-width="3"/>
          <!-- Gold ribbon tag -->
          <rect x="34" y="42" width="40" height="18" rx="4" fill="#dc2626" stroke="#facc15" stroke-width="1.5"/>
          <text x="54" y="55" text-anchor="middle" fill="#fde047" font-size="10" font-weight="800">TẾT</text>
        </svg>
      </div>
    `,
    galaxy: `
      <div class="vl-decor-tl vl-bob">
        <svg width="110" height="110" viewBox="0 0 110 110" fill="none">
          <path d="M62 18 A34 34 0 1 0 88 74 A26 26 0 1 1 62 18 Z" fill="#fef08a" opacity="0.92"/>
          <circle class="vl-blink" cx="84" cy="28" r="3" fill="#c4b5fd"/>
          <circle class="vl-blink-alt" cx="24" cy="26" r="2.5" fill="#7dd3fc"/>
          <circle class="vl-blink" cx="92" cy="52" r="2" fill="#f8fafc"/>
        </svg>
      </div>
      <div class="vl-decor-tr vl-sway">
        <svg width="110" height="100" viewBox="0 0 110 100" fill="none">
          <polyline points="20,30 48,18 76,34 92,16" stroke="#7dd3fc" stroke-width="1.2" opacity="0.55" stroke-dasharray="3 3"/>
          <circle class="vl-blink" cx="20" cy="30" r="3.5" fill="#e0f2fe"/>
          <circle class="vl-blink-alt" cx="48" cy="18" r="4" fill="#a78bfa"/>
          <circle class="vl-blink" cx="76" cy="34" r="3.5" fill="#38bdf8"/>
          <circle class="vl-blink-alt" cx="92" cy="16" r="3" fill="#fde047"/>
        </svg>
      </div>
      <div class="vl-decor-bl vl-bob">
        <svg width="150" height="130" viewBox="0 0 150 130" fill="none">
          <ellipse cx="75" cy="70" rx="64" ry="16" transform="rotate(-18 75 70)" stroke="#c4b5fd" stroke-width="8" opacity="0.45"/>
          <circle cx="75" cy="70" r="36" fill="#6366f1"/>
          <path d="M44 58 Q75 44 106 58" stroke="#a5b4fc" stroke-width="5" opacity="0.5"/>
          <path d="M40 76 Q75 64 110 76" stroke="#38bdf8" stroke-width="4" opacity="0.45"/>
          <path d="M12 88 Q75 64 138 52" stroke="#e9d5ff" stroke-width="4" stroke-linecap="round" opacity="0.85"/>
        </svg>
      </div>
      <div class="vl-decor-br vl-bob-fast">
        <svg width="118" height="145" viewBox="0 0 118 145" fill="none">
          <g transform="rotate(-18 60 72)">
            <!-- Flame -->
            <path class="vl-blink" d="M46 102 Q58 134 70 102 Z" fill="#f59e0b"/>
            <path class="vl-blink-alt" d="M51 102 Q58 122 65 102 Z" fill="#fef08a"/>
            <!-- Fins -->
            <path d="M40 86 L24 108 L44 102 Z" fill="#f43f5e"/>
            <path d="M76 86 L92 108 L72 102 Z" fill="#f43f5e"/>
            <!-- Body -->
            <path d="M58 14 Q82 42 78 102 H38 Q34 42 58 14 Z" fill="#e2e8f0"/>
            <path d="M58 14 Q68 26 71 38 H45 Q48 26 58 14 Z" fill="#ef4444"/>
            <!-- Window -->
            <circle cx="58" cy="60" r="11" fill="#38bdf8" stroke="#334155" stroke-width="3"/>
            <circle cx="54" cy="56" r="3" fill="#e0f2fe"/>
          </g>
        </svg>
      </div>
    `
  };

  function injectDecorStyles() {
    if (document.getElementById('vl-seasonal-decor-style')) return;
    const st = document.createElement('style');
    st.id = 'vl-seasonal-decor-style';
    st.textContent = `
      #vl-seasonal-decor {
        position: fixed; inset: 0; z-index: 42; pointer-events: none; overflow: hidden;
      }
      .vl-decor-tl { position: fixed; top: 0; left: 0; transform-origin: top center; }
      .vl-decor-tr { position: fixed; top: 0; right: 0; transform-origin: top center; }
      .vl-decor-bl { position: fixed; bottom: 0; left: 6px; filter: drop-shadow(0 8px 18px rgba(0,0,0,0.28)); }
      .vl-decor-br { position: fixed; bottom: 4px; right: 8px; filter: drop-shadow(0 8px 18px rgba(0,0,0,0.28)); }
      @keyframes vlSway { 0%,100%{transform:rotate(-3deg)} 50%{transform:rotate(3deg)} }
      @keyframes vlBob { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-8px)} }
      @keyframes vlBlink { 0%,100%{opacity:1} 50%{opacity:0.45} }
      .vl-sway { animation: vlSway 4.2s ease-in-out infinite; }
      .vl-sway-alt { animation: vlSway 4.8s ease-in-out infinite reverse; }
      .vl-bob { animation: vlBob 3.6s ease-in-out infinite; }
      .vl-bob-fast { animation: vlBob 2.4s ease-in-out infinite; }
      .vl-blink { animation: vlBlink 1.8s ease-in-out infinite; }
      .vl-blink-alt { animation: vlBlink 2.3s ease-in-out infinite reverse; }
      /* Mobile: shrink & keep corners clean so content is never covered */
      @media (max-width: 768px) {
        .vl-decor-tl svg, .vl-decor-tr svg { width: 62px; height: auto; opacity: 0.9; }
        .vl-decor-bl svg, .vl-decor-br svg { width: 78px; height: auto; opacity: 0.72; }
      }
      @media (max-width: 480px) {
        .vl-decor-bl, .vl-decor-br { display: none; }
      }
    `;
    document.head.appendChild(st);
  }

  let currentThemeId = localStorage.getItem(STORAGE_KEY) || 'default';
  if (!THEMES[currentThemeId]) currentThemeId = 'default';

  let canvas = null;
  let ctx = null;
  let bgLayer = null;
  let decorLayer = null;
  let rafId = null;
  let w = 0, h = 0;
  let flakes = [];
  let trails = [];
  let lastTrailTs = 0;
  let pointerBound = false;

  function ensureLayers() {
    injectDecorStyles();
    if (!bgLayer) {
      bgLayer = document.createElement('div');
      bgLayer.id = 'vl-seasonal-bg';
      bgLayer.style.cssText = 'position:fixed;inset:0;z-index:0;pointer-events:none;transition:background 0.45s ease;opacity:0;';
      document.body.prepend(bgLayer);
    }
    if (!decorLayer) {
      decorLayer = document.createElement('div');
      decorLayer.id = 'vl-seasonal-decor';
      document.body.appendChild(decorLayer);
    }
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'vl-seasonal-canvas';
      canvas.style.cssText = 'position:fixed;inset:0;z-index:45;pointer-events:none;width:100vw;height:100vh;';
      document.body.appendChild(canvas);
      ctx = canvas.getContext('2d');
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);
    }
    if (!pointerBound) {
      pointerBound = true;
      const onMove = (x, y) => {
        const theme = THEMES[currentThemeId];
        if (!theme || !theme.particles) return;
        const now = performance.now();
        if (now - lastTrailTs < 18) return;
        lastTrailTs = now;
        spawnTrail(x, y, theme.mode);
      };
      window.addEventListener('pointermove', (e) => onMove(e.clientX, e.clientY), { passive: true });
      window.addEventListener('touchmove', (e) => {
        if (e.touches && e.touches[0]) onMove(e.touches[0].clientX, e.touches[0].clientY);
      }, { passive: true });
      window.addEventListener('pointerdown', (e) => {
        const theme = THEMES[currentThemeId];
        if (!theme || !theme.particles) return;
        for (let i = 0; i < 6; i++) spawnTrail(e.clientX, e.clientY, theme.mode, true);
      }, { passive: true });
      document.addEventListener('visibilitychange', () => {
        if (document.hidden) stopLoop();
        else if (THEMES[currentThemeId].particles) startLoop();
      });
    }
  }

  function resizeCanvas() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initFlakes(mode) {
    const count = Math.min(w < 640 ? 45 : 85, 90);
    flakes = [];
    for (let i = 0; i < count; i++) flakes.push(makeFlake(mode, true));
  }

  function makeFlake(mode, randomY = false) {
    if (mode === 'snow') {
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : -12,
        r: 1.5 + Math.random() * 3.8,
        vy: 0.7 + Math.random() * 1.9,
        vx: (Math.random() - 0.5) * 0.6,
        swing: Math.random() * Math.PI * 2,
        swingSpeed: 0.015 + Math.random() * 0.025,
        alpha: 0.55 + Math.random() * 0.45,
        shape: Math.random() > 0.78 ? 'star' : 'dot'
      };
    }
    if (mode === 'blossom') {
      const palette = ['#fb7185', '#f43f5e', '#facc15', '#fde047', '#fda4af'];
      return {
        x: Math.random() * w,
        y: randomY ? Math.random() * h : -16,
        r: 4 + Math.random() * 4.5,
        vy: 0.8 + Math.random() * 1.4,
        vx: 0.3 + Math.random() * 0.8,
        rot: Math.random() * Math.PI * 2,
        vrot: (Math.random() - 0.5) * 0.05,
        swing: Math.random() * Math.PI * 2,
        color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 0.7 + Math.random() * 0.3
      };
    }
    return {
      x: Math.random() * w,
      y: randomY ? Math.random() * h : Math.random() * h * 0.3,
      r: 0.9 + Math.random() * 2.1,
      vy: 0.15 + Math.random() * 0.4,
      vx: -0.15 + Math.random() * 0.3,
      twinkle: Math.random() * Math.PI * 2,
      color: Math.random() > 0.5 ? '#c4b5fd' : '#7dd3fc',
      alpha: 0.4 + Math.random() * 0.6,
      shooting: Math.random() > 0.965
    };
  }

  function spawnTrail(x, y, mode, burst = false) {
    if (trails.length > 140) trails.splice(0, 12);
    const speedMult = burst ? 2.4 : 1.0;
    const count = burst ? 1 : 2;
    for (let i = 0; i < count; i++) {
      let color = '#e0f2fe';
      if (mode === 'blossom') color = Math.random() > 0.4 ? '#fde047' : '#fb7185';
      else if (mode === 'stars') color = Math.random() > 0.5 ? '#a78bfa' : '#38bdf8';
      trails.push({
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 1.4 * speedMult,
        vy: (0.6 + Math.random() * 1.8) * (burst ? 0.9 : 1),
        r: mode === 'snow' ? 2.5 + Math.random() * 3.2 : 2.2 + Math.random() * 3,
        life: 1.0,
        decay: 0.018 + Math.random() * 0.016,
        color,
        mode
      });
    }
  }

  function drawSnowflake(x, y, r, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = `rgba(240, 249, 255, ${alpha})`;
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 6; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(0, r * 1.6);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawPetal(f) {
    ctx.save();
    ctx.translate(f.x, f.y);
    ctx.rotate(f.rot);
    ctx.globalAlpha = f.alpha;
    ctx.fillStyle = f.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, f.r, f.r * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function tick() {
    const theme = THEMES[currentThemeId];
    if (!theme || !theme.particles || !ctx) { stopLoop(); return; }
    ctx.clearRect(0, 0, w, h);

    const mode = theme.mode;
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      if (mode === 'snow') {
        f.swing += f.swingSpeed;
        f.x += f.vx + Math.sin(f.swing) * 0.45;
        f.y += f.vy;
        if (f.y > h + 14) flakes[i] = makeFlake('snow', false);
        if (f.x > w + 10) f.x = -10;
        if (f.x < -10) f.x = w + 10;
        if (f.shape === 'star') drawSnowflake(f.x, f.y, f.r, f.alpha);
        else {
          ctx.fillStyle = `rgba(248, 250, 252, ${f.alpha})`;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
        }
      } else if (mode === 'blossom') {
        f.swing += 0.025;
        f.x += f.vx + Math.sin(f.swing) * 0.7;
        f.y += f.vy;
        f.rot += f.vrot;
        if (f.y > h + 18 || f.x > w + 20) flakes[i] = makeFlake('blossom', false);
        drawPetal(f);
      } else {
        f.twinkle += 0.04;
        if (f.shooting) {
          f.x += 5.5;
          f.y += 3.2;
          ctx.strokeStyle = 'rgba(186, 230, 253, 0.8)';
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(f.x, f.y);
          ctx.lineTo(f.x - 28, f.y - 16);
          ctx.stroke();
          if (f.x > w + 40 || f.y > h + 40) flakes[i] = makeFlake('stars', false);
        } else {
          f.x += f.vx;
          f.y += f.vy;
          if (f.y > h + 8) f.y = -6;
          if (f.x < -8) f.x = w + 6;
          if (f.x > w + 8) f.x = -6;
          const a = f.alpha * (0.45 + 0.55 * Math.abs(Math.sin(f.twinkle)));
          ctx.save();
          ctx.globalAlpha = a;
          ctx.fillStyle = f.color;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    }

    for (let i = trails.length - 1; i >= 0; i--) {
      const p = trails[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      if (p.life <= 0) { trails.splice(i, 1); continue; }
      if (p.mode === 'snow') drawSnowflake(p.x, p.y, p.r * p.life, p.life);
      else {
        ctx.save();
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }

    rafId = requestAnimationFrame(tick);
  }

  function startLoop() { if (!rafId) rafId = requestAnimationFrame(tick); }
  function stopLoop() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    if (ctx) ctx.clearRect(0, 0, w, h);
  }

  function applySeasonalTheme(themeId, silent = false) {
    if (!THEMES[themeId]) themeId = 'default';
    currentThemeId = themeId;
    localStorage.setItem(STORAGE_KEY, themeId);
    ensureLayers();

    const t = THEMES[themeId];
    document.body.dataset.seasonalTheme = themeId;

    if (t.particles) {
      bgLayer.style.background = t.bgOverlay;
      bgLayer.style.opacity = '1';
      decorLayer.innerHTML = DECOR_HTML[themeId] || '';
      initFlakes(t.mode);
      startLoop();
    } else {
      bgLayer.style.opacity = '0';
      decorLayer.innerHTML = '';
      trails = [];
      stopLoop();
    }

    const triggerBtn = document.getElementById('openSeasonalBtn');
    if (triggerBtn) triggerBtn.innerHTML = `${t.icon} Chủ đề: ${t.label}`;

    if (!silent && typeof window.showToast === 'function') {
      window.showToast(`Đã chuyển sang phông nền: ${t.icon} ${t.label}`, 'success', 2400);
    }
  }

  function openSeasonalPicker() {
    let modal = document.getElementById('seasonalThemeModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'seasonalThemeModal';
      modal.className = 'hidden fixed inset-0 z-[60] bg-slate-950/80 flex items-center justify-center p-4';
      modal.innerHTML = `
        <div class="glass-card rounded-3xl w-full max-w-md p-5 pop-in border border-sky-400/35">
          <div class="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-800">
            <div>
              <h3 class="text-base font-black text-white">🎨 Đổi Phông Nền &amp; Trang Trí</h3>
              <p class="text-xs text-slate-400">Kèm hình trang trí theo mùa và hiệu ứng rơi theo chuột</p>
            </div>
            <button type="button" id="closeSeasonalBtn" class="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold">✕</button>
          </div>
          <div id="seasonalOptions" class="grid grid-cols-1 gap-2.5"></div>
        </div>
      `;
      document.body.appendChild(modal);
      document.getElementById('closeSeasonalBtn').addEventListener('click', () => modal.classList.add('hidden'));
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });
    }

    const list = document.getElementById('seasonalOptions');
    list.innerHTML = Object.values(THEMES).map(t => {
      const active = currentThemeId === t.id;
      return `<button type="button" data-theme-id="${t.id}" class="text-left flex items-center gap-3 p-3.5 rounded-2xl border transition ${
        active
          ? 'bg-sky-900/50 border-sky-400 text-white shadow-lg'
          : 'bg-slate-900/80 border-slate-700 text-slate-200 hover:border-slate-500'
      }">
        <span class="text-2xl shrink-0">${t.icon}</span>
        <div class="flex-1 min-w-0">
          <div class="text-sm font-extrabold flex items-center gap-2">${t.label} ${active ? '<span class="text-[10px] px-1.5 py-0.5 rounded bg-sky-500/30 text-sky-200">Đang dùng</span>' : ''}</div>
          <div class="text-[11.5px] text-slate-400">${t.desc}</div>
        </div>
      </button>`;
    }).join('');

    list.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        applySeasonalTheme(btn.dataset.themeId);
        modal.classList.add('hidden');
      });
    });

    modal.classList.remove('hidden');
  }

  function injectToolbarButton() {
    if (document.getElementById('openSeasonalBtn')) return;
    const anchor = document.getElementById('openExam764Btn') || document.getElementById('openLabBtn');
    const btn = document.createElement('button');
    btn.id = 'openSeasonalBtn';
    btn.type = 'button';
    btn.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-pink-500/20 hover:bg-pink-500/30 text-pink-200 border border-pink-400/35 transition';
    const cur = THEMES[currentThemeId];
    btn.innerHTML = `${cur.icon} Chủ đề: ${cur.label}`;
    btn.addEventListener('click', openSeasonalPicker);
    if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(btn, anchor);
  }

  window.applySeasonalTheme = applySeasonalTheme;
  window.openSeasonalPicker = openSeasonalPicker;

  document.addEventListener('DOMContentLoaded', () => {
    injectToolbarButton();
    applySeasonalTheme(currentThemeId, true);
  });
})();
