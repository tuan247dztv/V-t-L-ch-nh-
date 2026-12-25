/* =========================================================================
   Vật Lý 11 / 6–12 — Seasonal Background Themes & Interactive Particle FX
   Chủ đề: Mặc định • Noel (Tuyết rơi) • Tết (Hoa đào/mai) • Ngân Hà (Bụi sao)
   Hiệu ứng tương tác khi di chuột / chạm tay • Lưu localStorage • Nhẹ 60fps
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
      desc: 'Tuyết rơi mùa Giáng Sinh + vệt tuyết theo chuột',
      bgOverlay: 'radial-gradient(circle at 20% 10%, rgba(185, 28, 28, 0.22), transparent 45%), radial-gradient(circle at 80% 0%, rgba(14, 116, 144, 0.28), transparent 50%), linear-gradient(180deg, rgba(10, 25, 47, 0.55) 0%, rgba(15, 23, 42, 0.28) 100%)',
      accent: '#38bdf8',
      particles: true,
      mode: 'snow'
    },
    tet: {
      id: 'tet',
      label: 'Tết',
      icon: '🌸',
      desc: 'Hoa đào / hoa mai rơi + tia vàng lấp lánh',
      bgOverlay: 'radial-gradient(circle at 15% 15%, rgba(220, 38, 38, 0.28), transparent 48%), radial-gradient(circle at 85% 10%, rgba(245, 158, 11, 0.26), transparent 48%), linear-gradient(180deg, rgba(69, 10, 10, 0.45) 0%, rgba(120, 53, 15, 0.2) 100%)',
      accent: '#f59e0b',
      particles: true,
      mode: 'blossom'
    },
    galaxy: {
      id: 'galaxy',
      label: 'Ngân Hà',
      icon: '✨',
      desc: 'Mưa sao băng & bụi sao vũ trụ',
      bgOverlay: 'radial-gradient(circle at 25% 20%, rgba(139, 92, 246, 0.26), transparent 50%), radial-gradient(circle at 75% 10%, rgba(56, 189, 248, 0.22), transparent 45%), linear-gradient(180deg, rgba(15, 10, 40, 0.52) 0%, rgba(2, 6, 23, 0.3) 100%)',
      accent: '#a78bfa',
      particles: true,
      mode: 'stars'
    }
  };

  let currentThemeId = localStorage.getItem(STORAGE_KEY) || 'default';
  if (!THEMES[currentThemeId]) currentThemeId = 'default';

  let canvas = null;
  let ctx = null;
  let bgLayer = null;
  let rafId = null;
  let w = 0, h = 0;
  let flakes = [];
  let trails = [];
  let lastTrailTs = 0;
  let pointerBound = false;

  function ensureLayers() {
    if (!bgLayer) {
      bgLayer = document.createElement('div');
      bgLayer.id = 'vl-seasonal-bg';
      bgLayer.style.cssText = 'position:fixed;inset:0;z-index:0;pointer-events:none;transition:background 0.45s ease;opacity:0;';
      document.body.prepend(bgLayer);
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
        if (now - lastTrailTs < 18) return; // throttle for smooth 60fps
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
    for (let i = 0; i < count; i++) {
      flakes.push(makeFlake(mode, true));
    }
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
    // stars / galaxy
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
    if (!theme || !theme.particles || !ctx) {
      stopLoop();
      return;
    }
    ctx.clearRect(0, 0, w, h);

    // Ambient particles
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

    // Pointer / touch trail particles
    for (let i = trails.length - 1; i >= 0; i--) {
      const p = trails[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      if (p.life <= 0) {
        trails.splice(i, 1);
        continue;
      }
      if (p.mode === 'snow') {
        drawSnowflake(p.x, p.y, p.r * p.life, p.life);
      } else {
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

  function startLoop() {
    if (rafId) return;
    rafId = requestAnimationFrame(tick);
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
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
      initFlakes(t.mode);
      startLoop();
    } else {
      bgLayer.style.opacity = '0';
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
              <h3 class="text-base font-black text-white">🎨 Đổi Phông Nền &amp; Hiệu Ứng</h3>
              <p class="text-xs text-slate-400">Di chuột hoặc chạm màn hình để tạo vệt hiệu ứng rơi theo tay</p>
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
    if (anchor && anchor.parentNode) {
      anchor.parentNode.insertBefore(btn, anchor);
    }
  }

  window.applySeasonalTheme = applySeasonalTheme;
  window.openSeasonalPicker = openSeasonalPicker;

  document.addEventListener('DOMContentLoaded', () => {
    injectToolbarButton();
    applySeasonalTheme(currentThemeId, true);
  });
})();
