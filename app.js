/* Core Application Logic — Vật Lý 11 / 6–12 (Phase 1 Extracted) */
    let currentBgTheme = 'all';
    (function initWaveBg() {
      const canvas = document.getElementById('waveBg');
      const ctx = canvas.getContext('2d');
      let w = 0, h = 0, t = 0;
      function resize() {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
      }
      window.addEventListener('resize', resize);
      resize();
      let lastTs = 0;
      function draw(now) {
        requestAnimationFrame(draw);
        if (document.hidden || (now - lastTs) < 55) return; // ~18fps gentle ambient wave
        lastTs = now;
        ctx.clearRect(0, 0, w, h);
        const palettes = {
          all: ['rgba(14,165,233,0.14)', 'rgba(99,102,241,0.11)'],
          ch1: ['rgba(16,185,129,0.16)', 'rgba(52,211,153,0.11)'],
          ch2: ['rgba(14,165,233,0.16)', 'rgba(245,158,11,0.11)'],
          ch3: ['rgba(245,158,11,0.15)', 'rgba(249,115,22,0.11)'],
          ch4: ['rgba(139,92,246,0.15)', 'rgba(14,165,233,0.11)']
        };
        const cols = palettes[currentBgTheme] || palettes.all;
        const waves = [
          { amp: 24, freq: 0.0085, speed: 0.055, color: cols[0], yOff: 0.32 },
          { amp: 18, freq: 0.012, speed: -0.042, color: cols[1], yOff: 0.66 }
        ];
        waves.forEach(wv => {
          ctx.beginPath();
          for (let x = 0; x <= w; x += 28) {
            const y = h * wv.yOff + Math.sin(x * wv.freq + t * wv.speed) * wv.amp;
            if (x === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.strokeStyle = wv.color;
          ctx.lineWidth = 2;
          ctx.stroke();
        });
        t += 1;
      }
      requestAnimationFrame(draw);
    })();

    // On-demand particle celebration burst (0% CPU when idle!)
    const fxParticles = [];
    let fxRunning = false;
    const fxCanvasEl = document.getElementById('fxCanvas');
    const fxCtx = fxCanvasEl.getContext('2d');
    function resizeFxCanvas() {
      fxCanvasEl.width = window.innerWidth;
      fxCanvasEl.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeFxCanvas);
    resizeFxCanvas();

    function runFxLoop() {
      if (!fxParticles.length) {
        fxCtx.clearRect(0, 0, fxCanvasEl.width, fxCanvasEl.height);
        fxRunning = false;
        return;
      }
      fxCtx.clearRect(0, 0, fxCanvasEl.width, fxCanvasEl.height);
      for (let i = fxParticles.length - 1; i >= 0; i--) {
        const p = fxParticles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.18;
        p.life -= 0.028;
        if (p.life <= 0) { fxParticles.splice(i, 1); continue; }
        fxCtx.globalAlpha = p.life;
        fxCtx.fillStyle = p.color;
        fxCtx.beginPath();
        fxCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        fxCtx.fill();
      }
      fxCtx.globalAlpha = 1;
      requestAnimationFrame(runFxLoop);
    }

    function spawnCorrectBurst() {
      const cx = window.innerWidth * 0.5;
      const cy = window.innerHeight * 0.45;
      const colors = ['#0ea5e9', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899'];
      for (let i = 0; i < 22; i++) {
        const ang = (Math.PI * 2 * i) / 22 + Math.random() * 0.2;
        const spd = 2.6 + Math.random() * 4.2;
        fxParticles.push({
          x: cx, y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 2,
          r: 2.5 + Math.random() * 2.8,
          color: colors[i % colors.length],
          life: 1
        });
      }
      if (!fxRunning) {
        fxRunning = true;
        requestAnimationFrame(runFxLoop);
      }
    }

    // =========================================================================
    // 2. LIVE PHYSICS EXPERIMENT SIMULATOR (PER QUESTION / TOPIC)
    // =========================================================================
    let expAnimId = null;
    let expMode = 'pendulum';

    function pickScientistAndExperiment(part, q) {
      const txt = ((q.topic || '') + ' ' + (q.question || '')).toLowerCase();
      if (part.chapter === 'ch1') {
        const mode = (txt.includes('lò xo') || txt.includes('đàn hồi') || txt.includes('tắt dần') || txt.includes('cộng hưởng'))
          ? 'spring' : 'pendulum';
        const label = mode === 'spring' ? 'Thí nghiệm: Con lắc lò xo dao động' : 'Thí nghiệm: Con lắc đơn & Đồ thị x-t';
        return { scientistKey: 'galileo', mode, label };
      }
      if (part.chapter === 'ch2') {
        if (part.id === 'sas_p1' || txt.includes('tán sắc') || txt.includes('lăng kính') || txt.includes('quang phổ') || txt.includes('cầu vồng')) {
          return { scientistKey: 'newton', mode: 'prism', label: 'Thí nghiệm Niu-tơn: Tán sắc qua lăng kính' };
        }
        if (part.id === 'sas_p2' || txt.includes('y-âng') || txt.includes('khoảng vân')) {
          return { scientistKey: 'young', mode: 'young_slit', label: 'Thí nghiệm khe Y-âng: Giao thoa ánh sáng' };
        }
        if (part.id === 'sas_p3' || part.id === 'song_dien_tu' || txt.includes('điện từ') || txt.includes('hồng ngoại') || txt.includes('tử ngoại') || txt.includes('tia x')) {
          return { scientistKey: part.id === 'sas_p3' ? 'newton' : 'young', mode: 'em_wave', label: 'Mô phỏng: Sóng điện từ (E ⊥ B)' };
        }
        if (part.id === 'giao_thoa_song' || txt.includes('giao thoa')) {
          return { scientistKey: 'young', mode: 'interference', label: 'Thí nghiệm: Giao thoa 2 nguồn sóng S₁, S₂' };
        }
        return { scientistKey: 'young', mode: 'wave_prop', label: 'Mô phỏng: Sóng cơ lan truyền trên dây' };
      }
      if (part.chapter === 'ch3') {
        if (part.id === 'ch3_p3' || txt.includes('tụ điện') || txt.includes('điện trường đều')) {
          return { scientistKey: 'coulomb', mode: 'capacitor', label: 'Thí nghiệm: Tụ điện phẳng & Điện trường đều' };
        }
        return { scientistKey: 'coulomb', mode: 'coulomb', label: 'Thí nghiệm Cu-lông: Đường sức 2 điện tích' };
      }
      // ch4
      return { scientistKey: 'ohm', mode: 'circuit', label: 'Thí nghiệm Ôm: Dòng êlectron trong mạch kín' };
    }

    function stopExpAnim() {
      if (expAnimId) {
        cancelAnimationFrame(expAnimId);
        expAnimId = null;
      }
    }

    function startExperimentVisual(part, q) {
      stopExpAnim();
      const info = pickScientistAndExperiment(part, q);
      const sci = SCIENTISTS[info.scientistKey] || SCIENTISTS.galileo;

      document.getElementById('scientistPortrait').src = sci.img;
      document.getElementById('scientistName').textContent = sci.name;
      document.getElementById('scientistYears').textContent = `(${sci.years})`;
      document.getElementById('scientistTitle').textContent = sci.title;
      document.getElementById('scientistFact').textContent = sci.fact;

      const wrap = document.getElementById('expCanvasWrap');
      if (q.graph) {
        // Đồ thị sóng already shows its dedicated questionGraphCanvas
        wrap.classList.add('hidden');
        return;
      }
      wrap.classList.remove('hidden');
      document.getElementById('expLabel').textContent = info.label;
      expMode = info.mode;

      const canvas = document.getElementById('expCanvas');
      const ctx = canvas.getContext('2d');
      const W = canvas.width, H = canvas.height;
      let t = 0;

      function frame() {
        ctx.clearRect(0, 0, W, H);
        t += 0.045;

        if (expMode === 'pendulum') {
          const px = 85, py = 16, L = 76;
          const theta = 0.45 * Math.sin(t * 1.4);
          const bx = px + L * Math.sin(theta);
          const by = py + L * Math.cos(theta);
          // pivot
          ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(px - 22, py); ctx.lineTo(px + 22, py); ctx.stroke();
          // string
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(bx, by); ctx.stroke();
          // bob
          ctx.fillStyle = '#34d399';
          ctx.beginPath(); ctx.arc(bx, by, 10, 0, Math.PI * 2); ctx.fill();
          // live x-t sine curve on right
          ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2;
          ctx.beginPath();
          for (let x = 0; x < 210; x += 3) {
            const yy = H * 0.56 + 26 * Math.sin((x * 0.05) - t * 1.4);
            if (x === 0) ctx.moveTo(185 + x, yy); else ctx.lineTo(185 + x, yy);
          }
          ctx.stroke();
        } else if (expMode === 'spring') {
          const cy = H * 0.62;
          const disp = 34 * Math.sin(t * 1.8);
          const bx = 190 + disp;
          // wall
          ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(30, cy - 22); ctx.lineTo(30, cy + 22); ctx.stroke();
          // zigzag spring
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(30, cy);
          const coils = 10;
          for (let i = 1; i <= coils; i++) {
            const sx = 30 + ((bx - 46) * i) / coils;
            const sy = cy + (i === coils ? 0 : (i % 2 === 0 ? -11 : 11));
            ctx.lineTo(sx, sy);
          }
          ctx.stroke();
          // mass block
          ctx.fillStyle = '#10b981';
          ctx.fillRect(bx - 16, cy - 16, 32, 32);
          ctx.fillStyle = '#052e16'; ctx.font = 'bold 12px Inter'; ctx.fillText('m', bx - 5, cy + 4);
          // velocity vector
          const vx = 28 * Math.cos(t * 1.8);
          drawArrow(ctx, bx, cy - 24, bx + vx, cy - 24, '#fbbf24', 2.2, 6);
        } else if (expMode === 'prism') {
          // White beam
          ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(20, 82); ctx.lineTo(165, 62); ctx.stroke();
          // Prism triangle
          ctx.fillStyle = 'rgba(186, 230, 253, 0.16)';
          ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(195, 22); ctx.lineTo(145, 102); ctx.lineTo(245, 102); ctx.closePath();
          ctx.fill(); ctx.stroke();
          // Rainbow rays
          const rainbow = ['#ef4444', '#f97316', '#eab308', '#22c55e', '#3b82f6', '#6366f1', '#a855f7'];
          rainbow.forEach((col, i) => {
            const yOut = 48 + i * 9 + Math.sin(t + i * 0.4) * 1.2;
            ctx.strokeStyle = col; ctx.lineWidth = 2.4;
            ctx.beginPath(); ctx.moveTo(165, 62); ctx.lineTo(222, 58 + i * 4); ctx.lineTo(400, yOut); ctx.stroke();
          });
        } else if (expMode === 'young_slit') {
          // Barrier with 2 slits
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.moveTo(95, 15); ctx.lineTo(95, 42);
          ctx.moveTo(95, 52); ctx.lineTo(95, 72);
          ctx.moveTo(95, 82); ctx.lineTo(95, 108);
          ctx.stroke();
          // Ripples from 2 slits
          [47, 77].forEach(sy => {
            for (let r = (t * 22) % 24; r < 230; r += 24) {
              ctx.strokeStyle = `rgba(56, 189, 248, ${Math.max(0.05, 0.55 - r / 260)})`;
              ctx.lineWidth = 1.5;
              ctx.beginPath(); ctx.arc(95, sy, r, -Math.PI / 2.5, Math.PI / 2.5); ctx.stroke();
            }
          });
          // Screen with fringes
          ctx.fillStyle = '#0f172a'; ctx.fillRect(340, 14, 14, 94);
          for (let i = -3; i <= 3; i++) {
            const fy = 61 + i * 13;
            ctx.fillStyle = i === 0 ? '#fef08a' : '#38bdf8';
            ctx.fillRect(341, fy - 3, 12, 6);
          }
        } else if (expMode === 'em_wave') {
          const cy = H * 0.58;
          ctx.strokeStyle = '#475569'; ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(25, cy); ctx.lineTo(395, cy); ctx.stroke();
          // E wave (vertical)
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.2;
          ctx.beginPath();
          for (let x = 30; x <= 385; x += 4) {
            const y = cy - 28 * Math.sin(x * 0.045 - t * 2);
            if (x === 30) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
          // B wave (tilted perspective)
          ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2;
          ctx.beginPath();
          for (let x = 30; x <= 385; x += 4) {
            const v = 16 * Math.sin(x * 0.045 - t * 2);
            const px = x + v * 0.45, py = cy + v * 0.55;
            if (x === 30) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
        } else if (expMode === 'interference') {
          const s1 = { x: 155, y: 66 }, s2 = { x: 265, y: 66 };
          [s1, s2].forEach(s => {
            for (let r = (t * 20) % 22; r < 140; r += 22) {
              ctx.strokeStyle = `rgba(56, 189, 248, ${Math.max(0.05, 0.55 - r / 150)})`;
              ctx.lineWidth = 1.5;
              ctx.beginPath(); ctx.arc(s.x, s.y, r, 0, Math.PI * 2); ctx.stroke();
            }
            ctx.fillStyle = '#fbbf24';
            ctx.beginPath(); ctx.arc(s.x, s.y, 5, 0, Math.PI * 2); ctx.fill();
          });
        } else if (expMode === 'wave_prop') {
          const cy = H * 0.58;
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.6;
          ctx.beginPath();
          for (let x = 24; x <= 396; x += 4) {
            const y = cy - 26 * Math.sin(x * 0.042 - t * 2);
            if (x === 24) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
          const mx = 190, my = cy - 26 * Math.sin(mx * 0.042 - t * 2);
          ctx.fillStyle = '#facc15';
          ctx.beginPath(); ctx.arc(mx, my, 5.5, 0, Math.PI * 2); ctx.fill();
        } else if (expMode === 'capacitor') {
          // Two parallel plates
          ctx.fillStyle = '#f43f5e'; ctx.fillRect(105, 24, 8, 76);
          ctx.fillStyle = '#38bdf8'; ctx.fillRect(305, 24, 8, 76);
          ctx.fillStyle = '#fda4af'; ctx.font = 'bold 12px Inter'; ctx.fillText('+Q', 82, 66);
          ctx.fillStyle = '#7dd3fc'; ctx.fillText('-Q', 320, 66);
          for (let y = 34; y <= 90; y += 14) {
            drawArrow(ctx, 122, y, 294, y, 'rgba(251, 191, 36, 0.7)', 1.5, 6);
          }
          // moving test charge
          const qx = 130 + ((t * 55) % 155);
          ctx.fillStyle = '#fbbf24';
          ctx.beginPath(); ctx.arc(qx, 62, 5, 0, Math.PI * 2); ctx.fill();
        } else if (expMode === 'coulomb') {
          const x1 = 135, x2 = 285, cy = 64;
          // Field lines
          [-32, -16, 0, 16, 32].forEach(off => {
            ctx.strokeStyle = 'rgba(251, 191, 36, 0.55)'; ctx.lineWidth = 1.5;
            ctx.beginPath();
            ctx.moveTo(x1, cy);
            ctx.quadraticCurveTo(210, cy + off * 1.9, x2, cy);
            ctx.stroke();
          });
          // + and - spheres
          ctx.fillStyle = '#f43f5e'; ctx.beginPath(); ctx.arc(x1, cy, 13, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(x2, cy, 13, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = 'bold 15px Inter';
          ctx.fillText('+', x1 - 5, cy + 5); ctx.fillText('−', x2 - 4, cy + 5);
        } else if (expMode === 'circuit') {
          const l = 70, r = 350, top = 28, bot = 96;
          ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2.5;
          ctx.strokeRect(l, top, r - l, bot - top);
          // Resistor on top
          ctx.fillStyle = '#1e293b'; ctx.fillRect(185, top - 9, 50, 18);
          ctx.strokeStyle = '#a78bfa'; ctx.strokeRect(185, top - 9, 50, 18);
          ctx.fillStyle = '#e9d5ff'; ctx.font = 'bold 11px Inter'; ctx.fillText('R', 206, top + 4);
          // Battery on bottom
          ctx.fillStyle = '#0f172a'; ctx.fillRect(195, bot - 8, 30, 16);
          ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(203, bot - 11); ctx.lineTo(203, bot + 11); ctx.stroke();
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(217, bot - 6); ctx.lineTo(217, bot + 6); ctx.stroke();
          // Moving electrons around loop
          const perim = 2 * ((r - l) + (bot - top));
          for (let i = 0; i < 12; i++) {
            let d = ((t * 48 + i * (perim / 12)) % perim);
            let ex = l, ey = top;
            const wLen = r - l, hLen = bot - top;
            if (d < wLen) { ex = l + d; ey = top; }
            else if (d < wLen + hLen) { ex = r; ey = top + (d - wLen); }
            else if (d < 2 * wLen + hLen) { ex = r - (d - wLen - hLen); ey = bot; }
            else { ex = l; ey = bot - (d - 2 * wLen - hLen); }
            ctx.fillStyle = '#38bdf8';
            ctx.beginPath(); ctx.arc(ex, ey, 3.5, 0, Math.PI * 2); ctx.fill();
          }
        }

        expAnimId = requestAnimationFrame(frame);
      }
      frame();
    }

    // =========================================================================
    // 3. WAVE GRAPH RENDERER FOR ĐỒ THỊ SÓNG
    // =========================================================================
    function drawArrow(ctx, x1, y1, x2, y2, color, lineWidth = 2.5, headLen = 9) {
      const angle = Math.atan2(y2 - y1, x2 - x1);
      ctx.save();
      ctx.strokeStyle = color;
      ctx.fillStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 - headLen * Math.cos(angle - Math.PI / 6), y2 - headLen * Math.sin(angle - Math.PI / 6));
      ctx.lineTo(x2 - headLen * Math.cos(angle + Math.PI / 6), y2 - headLen * Math.sin(angle + Math.PI / 6));
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    function renderQuestionGraph(graphCfg) {
      const card = document.getElementById('graphCard');
      const canvas = document.getElementById('questionGraphCanvas');
      if (!graphCfg || !canvas) {
        if (card) card.classList.add('hidden');
        return;
      }
      card.classList.remove('hidden');

      const ctx = canvas.getContext('2d');
      const W = canvas.width;
      const H = canvas.height;
      ctx.clearRect(0, 0, W, H);

      const padL = 44, padR = 32, padT = 36, padB = 26;
      const plotW = W - padL - padR;
      const midY = padT + (H - padT - padB) / 2;
      const amp = 48;
      const numWaves = 1.65;

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.12)';
      ctx.lineWidth = 1;
      for (let gx = padL; gx <= W - padR; gx += plotW / 8) {
        ctx.beginPath(); ctx.moveTo(gx, padT - 10); ctx.lineTo(gx, H - padB + 8); ctx.stroke();
      }
      [midY - amp, midY + amp].forEach(gy => {
        ctx.beginPath(); ctx.setLineDash([4, 4]); ctx.moveTo(padL, gy); ctx.lineTo(W - padR, gy); ctx.stroke(); ctx.setLineDash([]);
      });

      drawArrow(ctx, padL, midY, W - padR + 14, midY, '#64748b', 1.5, 7);
      drawArrow(ctx, padL, H - padB + 6, padL, padT - 18, '#64748b', 1.5, 7);

      ctx.fillStyle = '#94a3b8';
      ctx.font = 'bold 12px Inter, sans-serif';
      ctx.fillText('u', padL - 16, padT - 12);
      ctx.fillText('x', W - padR + 16, midY + 4);
      ctx.fillText('O', padL - 15, midY + 14);

      const xToPx = (lambdaFrac) => padL + (lambdaFrac / numWaves) * plotW;
      const yAtFrac = (lambdaFrac) => midY - amp * Math.sin(2 * Math.PI * lambdaFrac);

      ctx.beginPath();
      for (let px = 0; px <= plotW; px += 2) {
        const frac = (px / plotW) * numWaves;
        const py = yAtFrac(frac);
        if (px === 0) ctx.moveTo(padL + px, py); else ctx.lineTo(padL + px, py);
      }
      ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3; ctx.stroke();

      if (graphCfg.waveDir === 'right') {
        drawArrow(ctx, W * 0.38, 18, W * 0.62, 18, '#fbbf24', 3, 10);
        ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 12px Inter, sans-serif'; ctx.fillText('Chiều truyền sóng v', W * 0.64, 22);
      } else if (graphCfg.waveDir === 'left') {
        drawArrow(ctx, W * 0.62, 18, W * 0.38, 18, '#fbbf24', 3, 10);
        ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 12px Inter, sans-serif'; ctx.fillText('Chiều truyền sóng v', W * 0.14, 22);
      }

      if (graphCfg.type === 'wavelength') {
        const x1 = xToPx(0.25), x2 = xToPx(1.25), yTop = midY - amp - 14;
        ctx.strokeStyle = '#34d399'; ctx.lineWidth = 1.5;
        ctx.beginPath(); ctx.moveTo(x1, midY - amp); ctx.lineTo(x1, yTop - 4); ctx.moveTo(x2, midY - amp); ctx.lineTo(x2, yTop - 4); ctx.stroke();
        drawArrow(ctx, (x1 + x2) / 2, yTop, x1, yTop, '#34d399', 2, 7);
        drawArrow(ctx, (x1 + x2) / 2, yTop, x2, yTop, '#34d399', 2, 7);
        ctx.fillStyle = '#34d399'; ctx.font = 'bold 13px Inter, sans-serif'; ctx.fillText('?', (x1 + x2) / 2 - 4, yTop - 6);
      }
      if (graphCfg.type === 'amplitude') {
        const xC = xToPx(0.25);
        drawArrow(ctx, xC, midY, xC, midY - amp, '#f472b6', 2.5, 8);
        ctx.fillStyle = '#f472b6'; ctx.font = 'bold 13px Inter, sans-serif'; ctx.fillText('?', xC + 8, midY - amp / 2 + 4);
      }
      if (graphCfg.type === 'crest_trough') {
        const x1 = xToPx(0.25), x2 = xToPx(0.75);
        ctx.strokeStyle = '#a78bfa'; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(x1, midY - amp); ctx.lineTo(x1, midY); ctx.moveTo(x2, midY + amp); ctx.lineTo(x2, midY); ctx.stroke(); ctx.setLineDash([]);
        ctx.fillStyle = '#c4b5fd'; ctx.font = 'bold 12px Inter, sans-serif'; ctx.fillText('Đỉnh', x1 - 14, midY - amp - 8); ctx.fillText('Hõm', x2 - 14, midY + amp + 16);
      }

      function drawPoint(frac, label, velDir) {
        const px = xToPx(frac), py = yAtFrac(frac);
        ctx.strokeStyle = 'rgba(248, 250, 252, 0.25)'; ctx.setLineDash([3, 3]);
        ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px, midY); ctx.stroke(); ctx.setLineDash([]);
        if (velDir === 'up') drawArrow(ctx, px, py, px, py - 34, '#34d399', 3, 9);
        else if (velDir === 'down') drawArrow(ctx, px, py, px, py + 34, '#fb7185', 3, 9);
        ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(px, py, 6, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#0f172a'; ctx.lineWidth = 2; ctx.stroke();
        ctx.fillStyle = '#fef08a'; ctx.font = 'bold 14px Inter, sans-serif';
        ctx.fillText(label, px + 8, py <= midY ? py - 12 : py + 20);
      }
      if (typeof graphCfg.pointX === 'number') drawPoint(graphCfg.pointX, graphCfg.pointLabel || 'M', graphCfg.showPointVel);
      if (Array.isArray(graphCfg.twoPoints)) graphCfg.twoPoints.forEach(pt => drawPoint(pt.x, pt.label, null));
    }

    // =========================================================================
    // 4. ACCOUNT & PERSISTENT SESSION SYSTEM (AUTO-LOGIN VIA localStorage)
    // =========================================================================
    const ACCOUNTS_KEY = 'vl11_accounts_v1';
    const SESSION_KEY = 'vl11_active_session_v1';
    let currentUser = null;

    function simpleHash(str) {
      let h = 5381;
      for (let i = 0; i < str.length; i++) h = ((h << 5) + h) ^ str.charCodeAt(i);
      return 'h_' + (h >>> 0).toString(16);
    }

    let _accountsCache = null;
    function loadAccounts() {
      if (_accountsCache) return _accountsCache;
      try { _accountsCache = JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || '{}'); }
      catch (e) { _accountsCache = {}; }
      return _accountsCache;
    }

    function saveAccounts(accs) {
      _accountsCache = accs;
      try { localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(accs)); } catch (e) {}
    }

    function saveSession(username, persist = true) {
      try {
        if (persist) {
          localStorage.setItem(SESSION_KEY, JSON.stringify({ username, savedAt: Date.now() }));
        } else {
          localStorage.removeItem(SESSION_KEY);
        }
      } catch (e) {}
    }

    function restoreSession() {
      try {
        const sess = JSON.parse(localStorage.getItem(SESSION_KEY) || 'null');
        if (sess && sess.username) {
          const accs = loadAccounts();
          if (accs[sess.username]) {
            currentUser = accs[sess.username];
          }
        }
      } catch (e) {}
    }

    function getUserStats(user) {
      const hist = (user && Array.isArray(user.history)) ? user.history : [];
      const bestByPart = {};
      hist.forEach(h => {
        const prev = bestByPart[h.partId];
        if (!prev || h.score > prev.score || (h.score === prev.score && h.duration < prev.duration)) {
          bestByPart[h.partId] = h;
        }
      });
      let mastered = 0;
      PARTS.forEach(p => {
        const b = bestByPart[p.id];
        if (b && (b.score / b.total) >= 0.8) mastered++;
      });
      const avgPct = hist.length
        ? Math.round(hist.reduce((s, h) => s + (h.score / h.total) * 100, 0) / hist.length)
        : 0;
      const totalSec = hist.reduce((s, h) => s + Number(h.duration || 0), 0);
      let rank = 'Tân binh Vật lý';
      if (mastered >= 14) rank = 'Giáo sư Vật lý 11';
      else if (mastered >= 10) rank = 'Tiến sĩ Vật lý';
      else if (mastered >= 5) rank = 'Nhà nghiên cứu trẻ';
      else if (mastered >= 2) rank = 'Học viên xuất sắc';
      return { hist, bestByPart, mastered, avgPct, totalSec, rank };
    }

    function recordUserAttempt(part, scoreVal, totalVal, livesVal, durationVal) {
      if (!currentUser) return;
      const accs = loadAccounts();
      const u = accs[currentUser.username];
      if (!u) return;
      if (!Array.isArray(u.history)) u.history = [];
      u.history.unshift({
        partId: part.id,
        chapter: part.chapter,
        chapterLabel: part.chapterLabel,
        partTitle: part.title,
        score: scoreVal,
        total: totalVal,
        lives: livesVal,
        duration: durationVal,
        date: Date.now()
      });
      u.history = u.history.slice(0, 80);
      saveAccounts(accs);
      currentUser = u;
      syncAuthUI();
    }

    function syncAuthUI() {
      const openAuthBtn = document.getElementById('openAuthBtn');
      const openProfileBtn = document.getElementById('openProfileBtn');
      const logoutBtn = document.getElementById('logoutBtn');
      const banner = document.getElementById('userProgressBanner');

      if (currentUser) {
        const st = getUserStats(currentUser);
        const initial = (currentUser.fullName || currentUser.username || 'U').trim().charAt(0).toUpperCase();
        openAuthBtn.classList.add('hidden');
        openProfileBtn.classList.remove('hidden');
        logoutBtn.classList.remove('hidden');
        banner.classList.remove('hidden');

        document.getElementById('navAvatar').textContent = initial;
        document.getElementById('navUserName').textContent = currentUser.fullName;
        document.getElementById('bannerAvatar').textContent = initial;
        document.getElementById('bannerName').textContent = currentUser.fullName;
        document.getElementById('bannerClass').textContent = currentUser.className || 'Lớp 11';
        document.getElementById('bannerRank').textContent = st.rank;
        document.getElementById('bannerMastered').textContent = `${st.mastered}/${PARTS.length}`;
        document.getElementById('bannerAttempts').textContent = st.hist.length;
        document.getElementById('bannerAvg').textContent = `${st.avgPct}%`;

        document.getElementById('playerNameInput').value = currentUser.fullName;
        document.getElementById('loginGateBanner').classList.add('hidden');
        const pInput = document.getElementById('playerNameInput');
        pInput.readOnly = true;
        pInput.placeholder = 'Tên tài khoản đang đăng nhập';
      } else {
        openAuthBtn.classList.remove('hidden');
        openProfileBtn.classList.add('hidden');
        logoutBtn.classList.add('hidden');
        banner.classList.add('hidden');
        document.getElementById('loginGateBanner').classList.remove('hidden');
        const pInput = document.getElementById('playerNameInput');
        pInput.value = '';
        pInput.readOnly = true;
        pInput.placeholder = '🔒 Vui lòng đăng nhập tài khoản để bắt đầu...';
      }
      renderParts();
      updateWrongCountBadge();
      if (typeof updateNotifBtnUI === 'function') updateNotifBtnUI();
      if (typeof fetchTeacherAssignments === 'function') fetchTeacherAssignments();
    }

    function openProfileModal() {
      if (!currentUser) return;
      const st = getUserStats(currentUser);
      document.getElementById('profHeaderName').textContent = `📊 Hồ sơ: ${currentUser.fullName} (${currentUser.className || 'Lớp 11'})`;
      document.getElementById('profHeaderMeta').textContent = `Tài khoản: @${currentUser.username}${currentUser.email ? ' • ' + currentUser.email + ' ✅' : ''} • Cấp bậc: ${st.rank}`;
      document.getElementById('profStatMastered').textContent = `${st.mastered}/${PARTS.length}`;
      document.getElementById('profStatAttempts').textContent = st.hist.length;
      document.getElementById('profStatAvg').textContent = `${st.avgPct}%`;
      document.getElementById('profStatTime').textContent = `${Math.max(1, Math.round(st.totalSec / 60))}p`;

      // Chapter bars
      const barsEl = document.getElementById('profChapterBars');
      barsEl.innerHTML = CHAPTERS.filter(c => c.id !== 'all').map(ch => {
        const chParts = PARTS.filter(p => p.chapter === ch.id);
        const done = chParts.filter(p => st.bestByPart[p.id] && (st.bestByPart[p.id].score / st.bestByPart[p.id].total) >= 0.8).length;
        const pct = Math.round((done / chParts.length) * 100);
        return `
          <div>
            <div class="flex justify-between text-xs mb-1">
              <span class="font-semibold text-slate-200">${escapeHtml(ch.shortLabel)}</span>
              <span class="text-slate-400">${done}/${chParts.length} phần (${pct}%)</span>
            </div>
            <div class="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div class="h-full bg-gradient-to-r from-sky-400 to-emerald-400 rounded-full" style="width: ${pct}%"></div>
            </div>
          </div>
        `;
      }).join('');

      // History table
      const histEl = document.getElementById('profHistoryTable');
      if (!st.hist.length) {
        histEl.innerHTML = `<p class="text-xs text-slate-400 text-center py-3">Chưa có lượt làm bài nào. Hãy chọn một phần để bắt đầu luyện tập!</p>`;
      } else {
        histEl.innerHTML = `
          <table class="w-full text-left text-xs">
            <thead>
              <tr class="text-slate-400 border-b border-slate-800">
                <th class="py-1.5 pr-2">Thời điểm</th>
                <th class="py-1.5 pr-2">Chuyên đề</th>
                <th class="py-1.5 pr-2 text-right">Điểm</th>
                <th class="py-1.5 text-right">Thời gian</th>
              </tr>
            </thead>
            <tbody>
              ${st.hist.slice(0, 15).map(h => {
                const d = new Date(h.date);
                const ds = `${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')} ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
                const pass = (h.score / h.total) >= 0.8;
                return `
                  <tr class="border-b border-slate-800/60 text-slate-200">
                    <td class="py-1.5 pr-2 text-slate-400 whitespace-nowrap">${ds}</td>
                    <td class="py-1.5 pr-2">${escapeHtml(h.chapterLabel)} • ${escapeHtml(h.partTitle)}</td>
                    <td class="py-1.5 pr-2 text-right font-bold ${pass ? 'text-emerald-400' : 'text-amber-300'}">${h.score}/${h.total}</td>
                    <td class="py-1.5 text-right text-sky-300">${Number(h.duration).toFixed(1)}s</td>
                  </tr>
                `;
              }).join('')}
            </tbody>
          </table>
        `;
      }

      document.getElementById('exportToast').classList.add('hidden');
      document.getElementById('profileModal').classList.remove('hidden');
    }

    // =========================================================================
    // 5. AUDIO SFX
    // =========================================================================
    let audioCtx = null;
    let isMuted = false;

    function playTone(freq, dur, type = 'sine', vol = 0.12) {
      if (isMuted) return;
      try {
        if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        if (audioCtx.state === 'suspended') audioCtx.resume();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(vol, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + dur);
      } catch (e) {}
    }

    function playCorrectSfx() {
      playTone(587.33, 0.1, 'triangle', 0.14);
      setTimeout(() => playTone(880, 0.16, 'triangle', 0.14), 80);
    }

    function playWrongSfx() {
      playTone(220, 0.16, 'sawtooth', 0.12);
      setTimeout(() => playTone(165, 0.22, 'sawtooth', 0.12), 110);
    }

    // =========================================================================
    // 6. STATE & LEADERBOARD
    // =========================================================================



    let selectedGrade = localStorage.getItem('vatly_selected_grade') || "11";
    if (!GRADE_META.some(g => g.id === selectedGrade)) selectedGrade = "11";
    let selectedChapterFilter = "all";

    let selectedPartId = PARTS[0].id;
    let playerName = "";
    let activeQuestions = [];
    let currentIndex = 0;
    let score = 0;
    let lives = MAX_LIVES;
    let answered = false;
    let isWrongReviewMode = false;
    let fixedInReviewSession = 0;
    let timerInterval = null;
    let currentQuestionDuration = 10;
    let timeLeft = 10;
    let quizStartMs = 0;
    let totalDurationSec = 0;

    function getSelectedPart() {
      return PARTS.find(p => p.id === selectedPartId) || PARTS[0];
    }

    function shuffleArray(arr) {
      const copy = [...arr];
      for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
      }
      return copy;
    }

    function escapeHtml(str) {
      return String(str ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      }[c]));
    }

    function getLocalKey(quizId) { return `vl11_lb_${quizId}`; }
    function loadLocalLeaderboard(quizId) {
      try { return JSON.parse(localStorage.getItem(getLocalKey(quizId)) || "[]"); }
      catch (e) { return []; }
    }
    function saveLocalLeaderboard(quizId, entry) {
      try {
        let list = loadLocalLeaderboard(quizId).filter(
          item => (item.name || "").trim().toLowerCase() !== entry.name.trim().toLowerCase()
        );
        list.push(entry);
        list.sort((a, b) => (b.score - a.score) || (a.duration - b.duration) || (b.timestamp - a.timestamp));
        localStorage.setItem(getLocalKey(quizId), JSON.stringify(list.slice(0, 20)));
      } catch (e) {}
    }

    function normalizeLeaderboard(rows) {
      const map = new Map();
      rows.forEach(r => {
        const name = String(r.name || r.playerName || "Ẩn danh").trim();
        const key = name.toLowerCase();
        const ts = Number(r.timestamp || r.date || 0);
        const sc = Number(r.score || 0);
        const lv = Number(r.lives ?? 0);
        const dur = Number(r.duration ?? r.time ?? 0);
        const prev = map.get(key);
        if (!prev || ts >= prev.timestamp) {
          map.set(key, { name, score: sc, lives: lv, duration: dur, timestamp: ts });
        }
      });
      return Array.from(map.values())
        .sort((a, b) => (b.score - a.score) || (a.duration - b.duration) || (b.timestamp - a.timestamp))
        .slice(0, 10);
    }

    function renderLeaderboardTable(containerId, rows) {
      const el = document.getElementById(containerId);
      if (!rows || rows.length === 0) {
        el.innerHTML = `<p class="text-xs text-slate-400 py-3 text-center">Chưa có dữ liệu xếp hạng cho phần này. Hãy là người đầu tiên ghi điểm!</p>`;
        return;
      }
      el.innerHTML = `
        <table class="w-full text-left text-xs">
          <thead>
            <tr class="text-slate-400 border-b border-slate-800">
              <th class="py-2 pr-2">#</th>
              <th class="py-2 pr-2">Người chơi</th>
              <th class="py-2 pr-2 text-right">Điểm</th>
              <th class="py-2 pr-2 text-right">Mạng</th>
              <th class="py-2 text-right">Thời gian</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map((r, i) => `
              <tr class="border-b border-slate-800/60 ${i === 0 ? 'text-amber-300 font-bold' : 'text-slate-200'}">
                <td class="py-2 pr-2">${i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}</td>
                <td class="py-2 pr-2 truncate max-w-[160px]">${escapeHtml(r.name)}</td>
                <td class="py-2 pr-2 text-right font-bold text-emerald-400">${r.score}</td>
                <td class="py-2 pr-2 text-right">${r.lives}❤️</td>
                <td class="py-2 text-right text-sky-300">${Number(r.duration || 0).toFixed(1)}s</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    }

    const _lbCache = {};
    async function fetchLeaderboard(quizId, targetId, statusId, forceRefresh = false) {
      const localRows = normalizeLeaderboard(loadLocalLeaderboard(quizId));
      const cached = _lbCache[quizId];
      if (!forceRefresh && cached && (Date.now() - cached.at) < 30000) {
        renderLeaderboardTable(targetId, normalizeLeaderboard([...localRows, ...cached.rows]));
        if (statusId) document.getElementById(statusId).textContent = "Đã đồng bộ trực tuyến";
        return;
      }
      renderLeaderboardTable(targetId, localRows);
      if (statusId) document.getElementById(statusId).textContent = "Đang đồng bộ từ Google Sheets...";
      try {
        const url = `${GOOGLE_SCRIPT_URL}?quizId=${encodeURIComponent(quizId)}&t=${Date.now()}`;
        const res = await fetch(url);
        const data = await res.json();
        const raw = Array.isArray(data) ? data : (Array.isArray(data.records) ? data.records : []);
        _lbCache[quizId] = { rows: raw, at: Date.now() };
        const merged = normalizeLeaderboard([...localRows, ...raw]);
        renderLeaderboardTable(targetId, merged);
        if (statusId) document.getElementById(statusId).textContent = "Đã đồng bộ trực tuyến";
      } catch (e) {
        if (statusId) document.getElementById(statusId).textContent = "Đang dùng bảng xếp hạng cục bộ";
      }
    }

    async function submitScore(part, entry) {
      saveLocalLeaderboard(part.quizId, entry);
      const totalQ = activeQuestions.length || part.questions.length || 20;
      const pct = Math.round((entry.score / totalQ) * 100);
      try {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: "POST",
          mode: "no-cors",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            action: "record_attempt",
            quizId: part.quizId,
            name: entry.name,
            username: currentUser ? currentUser.username : "",
            className: currentUser ? (currentUser.className || "11A1") : "Khách",
            email: currentUser ? (currentUser.email || "") : "",
            chapter: part.chapter,
            chapterLabel: part.chapterLabel,
            partId: part.id,
            partTitle: part.title,
            score: entry.score,
            total: totalQ,
            pct: pct,
            passed: pct >= 80,
            lives: entry.lives,
            duration: entry.duration,
            timestamp: entry.timestamp
          })
        });
      } catch (e) {}
    }

    // =========================================================================
    // 7. RENDER SCIENTIST STRIP, CHAPTER TABS & PART CARDS
    // =========================================================================
    function renderScientistStrip() {
      const el = document.getElementById('scientistStrip');
      const items = [
        { key: 'galileo', ch: 'ch1', tag: 'Ch.1' },
        { key: 'young', ch: 'ch2', tag: 'Ch.2' },
        { key: 'newton', ch: 'ch2', tag: 'Ánh sáng' },
        { key: 'coulomb', ch: 'ch3', tag: 'Ch.3' },
        { key: 'ohm', ch: 'ch4', tag: 'Ch.4' }
      ];
      el.innerHTML = '';
      items.forEach(it => {
        const sci = SCIENTISTS[it.key];
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'group rounded-2xl bg-slate-900/75 border border-slate-800 hover:border-sky-400/60 p-2 text-center transition';
        btn.innerHTML = `
          <img src="${sci.img}" alt="${escapeHtml(sci.name)}" class="w-12 h-12 sm:w-14 sm:h-14 mx-auto rounded-xl object-cover border border-slate-700 group-hover:scale-105 transition" />
          <div class="text-[11px] font-bold text-white mt-1.5 truncate">${escapeHtml(sci.name.split(' ').slice(-1)[0])}</div>
          <div class="text-[10px] text-sky-300 font-semibold">${it.tag}</div>
        `;
        btn.addEventListener('click', () => {
          selectedChapterFilter = it.ch;
          currentBgTheme = it.ch;
          const firstInChapter = PARTS.find(p => p.chapter === it.ch);
          if (firstInChapter) selectedPartId = firstInChapter.id;
          renderChapterTabs();
          renderParts();
          updateSelectedLeaderboard();
    fetchTeacherAssignments();
        });
        el.appendChild(btn);
      });
    }

    function renderGradeTabs() {
      const el = document.getElementById('gradeTabs');
      if (!el) return;
      el.innerHTML = "";
      GRADE_META.forEach(g => {
        const gParts = PARTS.filter(p => (p.grade || "11") === g.id);
        const totalQ = gParts.reduce((s, p) => s + p.questions.length, 0);
        const isActive = selectedGrade === g.id;
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = isActive
          ? 'px-3.5 py-2 rounded-xl text-xs font-extrabold bg-gradient-to-r from-sky-500 to-indigo-600 text-white shadow-md shadow-sky-500/25 border border-sky-400/60 transition'
          : 'px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900/80 text-slate-300 border border-slate-700 hover:border-sky-400/60 transition';
        btn.innerHTML = `${g.label} <span class="opacity-80 font-semibold">(${totalQ})</span>`;
        btn.addEventListener('click', () => {
          selectedGrade = g.id;
          localStorage.setItem('vatly_selected_grade', selectedGrade);
          selectedChapterFilter = 'all';
          const firstPart = PARTS.find(p => (p.grade || "11") === selectedGrade);
          if (firstPart) {
            selectedPartId = firstPart.id;
            updateSelectedLeaderboard();
          }
          renderGradeTabs();
          renderChapterTabs();
          renderParts();
        });
        el.appendChild(btn);
      });
    }

    function renderChapterTabs() {
      renderGradeTabs();
      const tabsEl = document.getElementById('chapterTabs');
      tabsEl.innerHTML = "";
      const gradeChapters = CHAPTERS.filter(ch => ch.id !== 'all' && (ch.grade || "11") === selectedGrade);
      const allBtnItem = { id: "all", shortLabel: `Tất cả Lớp ${selectedGrade} (${gradeChapters.length} Chương)` };
      [allBtnItem, ...gradeChapters].forEach(ch => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const isActive = selectedChapterFilter === ch.id;
        btn.className = `chapter-tab px-3.5 py-1.5 rounded-full text-xs font-bold border ${
          isActive ? 'active' : 'bg-slate-900/80 text-slate-300 border-slate-700 hover:border-sky-400/60'
        }`;
        btn.textContent = ch.shortLabel;
        btn.addEventListener('click', () => {
          selectedChapterFilter = ch.id;
          currentBgTheme = ch.id;
          if (ch.id !== 'all') {
            const firstInChapter = PARTS.find(p => p.chapter === ch.id);
            if (firstInChapter && getSelectedPart().chapter !== ch.id) {
              selectedPartId = firstInChapter.id;
              updateSelectedLeaderboard();
            }
          }
          renderChapterTabs();
          renderParts();
        });
        tabsEl.appendChild(btn);
      });
    }

    function renderParts() {
      const container = document.getElementById('chaptersContainer');
      container.innerHTML = "";
      const userBest = currentUser ? getUserStats(currentUser).bestByPart : {};

      const visibleChapters = CHAPTERS.filter(
        ch => ch.id !== 'all' && (ch.grade || "11") === selectedGrade && (selectedChapterFilter === 'all' || selectedChapterFilter === ch.id)
      );

      visibleChapters.forEach(ch => {
        const chParts = PARTS.filter(p => p.chapter === ch.id);
        const totalQ = chParts.reduce((sum, p) => sum + p.questions.length, 0);

        const section = document.createElement('div');
        section.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2.5 pb-1.5 border-b border-slate-800/80">
            <h3 class="text-xs sm:text-sm font-extrabold uppercase tracking-wider ${ch.accent}">${escapeHtml(ch.title)}</h3>
            <span class="text-xs text-slate-400 font-medium">${chParts.length} phần • ${totalQ} câu</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3"></div>
        `;
        const grid = section.querySelector('.grid');

        chParts.forEach(part => {
          const isSelected = part.id === selectedPartId;
          const best = userBest[part.id];
          let statusBadge = '';
          if (best) {
            const passed = (best.score / best.total) >= 0.8;
            statusBadge = `<span class="mt-2 inline-block px-2 py-0.5 rounded-md text-[10px] font-bold ${passed ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30' : 'bg-amber-500/15 text-amber-300 border border-amber-400/30'}">${passed ? '✅ Đạt' : '📝 Cao nhất'}: ${best.score}/${best.total}</span>`;
          }
          const card = document.createElement('button');
          card.type = 'button';
          card.className = `part-card text-left rounded-2xl p-4 bg-slate-900/80 border border-slate-800 ${isSelected ? 'active' : ''}`;
          card.innerHTML = `
            <div class="flex items-start justify-between gap-2 mb-1.5">
              <div class="flex items-center gap-1.5">
                <span class="text-lg">${part.icon}</span>
                <span class="px-2 py-0.5 rounded-md text-[10px] font-bold border ${ch.badgeClass}">${escapeHtml(part.chapterLabel)}</span>
              </div>
              <span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-slate-800 text-slate-200">
                ${part.questions.length} câu
              </span>
            </div>
            <div class="font-bold text-sm text-white mb-1 leading-snug">${escapeHtml(part.title)}</div>
            <div class="text-xs text-slate-400 leading-relaxed">${escapeHtml(part.subtitle)}</div>
            ${statusBadge}
          `;
          card.dataset.partId = part.id;
          card.addEventListener('click', () => {
            if (selectedPartId === part.id) return;
            selectedPartId = part.id;
            currentBgTheme = part.chapter;
            document.querySelectorAll('#chaptersContainer .part-card.active').forEach(el => el.classList.remove('active'));
            card.classList.add('active');
            updateSelectedLeaderboard();
          });
          grid.appendChild(card);
        });

        container.appendChild(section);
      });
    }

    function updateSelectedLeaderboard() {
      const part = getSelectedPart();
      document.getElementById('lbSelectedTitle').textContent = `${part.chapterLabel} — ${part.title}`;
      fetchLeaderboard(part.quizId, 'startLeaderboard', 'lbSyncStatus');
    }

    // =========================================================================
    // 8. QUIZ ENGINE
    // =========================================================================
    function showScreen(id) {
      ['startScreen', 'quizScreen', 'resultScreen'].forEach(s => {
        document.getElementById(s).classList.toggle('hidden', s !== id);
      });
      document.getElementById('homeNavBtn').classList.toggle('hidden', id === 'startScreen');
      if (id !== 'quizScreen') stopExpAnim();
    }

    function renderLives() {
      const el = document.getElementById('livesDisplay');
      let html = '';
      for (let i = 0; i < MAX_LIVES; i++) {
        html += `<span class="${i < lives ? 'opacity-100' : 'opacity-20 grayscale'}">❤️</span>`;
      }
      el.innerHTML = html;
    }

    function stopTimer() {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
    }

    function startQuiz(shouldShuffle = false) {
      if (!currentUser) { requireLoginPrompt(); return; }
      if (!requireNotificationPermission()) return;
      isWrongReviewMode = false;
      const part = getSelectedPart();
      currentBgTheme = part.chapter;
      activeQuestions = shouldShuffle ? shuffleArray(part.questions) : [...part.questions];
      currentIndex = 0;
      score = 0;
      lives = MAX_LIVES;
      quizStartMs = Date.now();
      document.getElementById('quizPartBadge').textContent = `${part.icon} ${part.chapterLabel} • ${part.title}`;
      document.getElementById('qTotalText').textContent = activeQuestions.length;
      showScreen('quizScreen');
      loadQuestion();
    }

    function loadQuestion() {
      stopTimer();
      answered = false;
      const part = getSelectedPart();
      const q = activeQuestions[currentIndex];
      document.getElementById('qIndexText').textContent = currentIndex + 1;
      document.getElementById('scoreText').textContent = score;
      document.getElementById('topicBadge').textContent = q.topic || "Vật Lý 11";
      document.getElementById('questionText').textContent = q.question;
      document.getElementById('feedbackBox').classList.add('hidden');
      document.getElementById('aiTutorBox').classList.add('hidden');
      renderLives();
      renderQuestionGraph(q.graph || null);
      startExperimentVisual(part, q);

      const container = document.getElementById('optionsContainer');
      container.innerHTML = '';
      q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'option-btn w-full text-left px-4 py-3.5 rounded-2xl bg-slate-900/90 border border-slate-700/80 text-slate-100 text-sm sm:text-base font-medium flex items-start gap-3';
        btn.innerHTML = `
          <span class="w-7 h-7 rounded-lg bg-slate-800 border border-slate-700 text-sky-300 font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
            ${LETTERS[idx]}
          </span>
          <span class="leading-snug">${escapeHtml(opt)}</span>
        `;
        btn.addEventListener('click', () => handleAnswer(idx));
        container.appendChild(btn);
      });

      const diffInfo = getQuestionDifficultyAndTime(q);
      currentQuestionDuration = diffInfo.seconds;
      const diffBadge = document.getElementById('diffTimeBadge');
      diffBadge.textContent = `${diffInfo.label} • ${diffInfo.seconds}s`;
      diffBadge.className = `inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold border ${diffInfo.badgeClass}`;

      timeLeft = currentQuestionDuration;
      updateTimerUI();
      const qStart = Date.now();
      timerInterval = setInterval(() => {
        const elapsed = (Date.now() - qStart) / 1000;
        timeLeft = Math.max(0, currentQuestionDuration - elapsed);
        document.getElementById('totalElapsedText').textContent = `${((Date.now() - quizStartMs) / 1000).toFixed(1)}s`;
        updateTimerUI();
        if (timeLeft <= 0) {
          stopTimer();
          handleAnswer(-1);
        }
      }, 80);
    }

    function getQuestionDifficultyAndTime(q) {
      if (typeof q.timeLimit === 'number') {
        const sec = q.timeLimit;
        if (sec >= 22) return { seconds: sec, label: '🔴 Khó / Vận dụng', badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-400/30' };
        if (sec >= 15) return { seconds: sec, label: '🟡 Trung bình', badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-400/30' };
        return { seconds: sec, label: '🟢 Dễ / Nhận biết', badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30' };
      }
      const qText = String(q.question || '');
      const optsText = (q.options || []).join(' ');
      const fullLen = qText.length + optsText.length;
      const lower = qText.toLowerCase();

      // Khó / Vận dụng (25s): câu có đồ thị, tính toán số liệu, đơn vị đo cụ thể hoặc đề rất dài
      const hasCalc = /\d+[,.]?\d*\s*(mm|cm|m|km|µm|nm|hz|khz|mhz|s|ms|v|mv|a|ma|w|kw|kwh|ω|f|µf|nf|pf|c|j|°c)/i.test(qText)
        || lower.includes('bài tập')
        || lower.includes('tính ')
        || lower.includes('bằng bao nhiêu');
      if (q.graph || hasCalc || fullLen > 310) {
        return { seconds: 25, label: '🔴 Khó / Vận dụng', badgeClass: 'bg-rose-500/15 text-rose-300 border-rose-400/30' };
      }

      // Trung bình / Thông hiểu (18s): câu phủ định (KHÔNG/SAI), so sánh tỉ lệ, tăng giảm lần, sắp xếp, câu dài vừa
      const isMedium = lower.includes('không phải')
        || lower.includes('sai')
        || lower.includes('tăng ')
        || lower.includes('giảm ')
        || lower.includes('sắp xếp')
        || lower.includes('tại sao')
        || lower.includes('so với')
        || lower.includes('khi ')
        || lower.includes('nếu ')
        || fullLen > 195;
      if (isMedium) {
        return { seconds: 18, label: '🟡 Trung bình', badgeClass: 'bg-amber-500/15 text-amber-300 border-amber-400/30' };
      }

      // Dễ / Nhận biết (10s): định nghĩa, đơn vị, khái niệm ngắn gọn
      return { seconds: 10, label: '🟢 Dễ / Nhận biết', badgeClass: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/30' };
    }

    function updateTimerUI() {
      const pct = Math.max(0, (timeLeft / Math.max(1, currentQuestionDuration)) * 100);
      document.getElementById('timerBar').style.width = `${pct}%`;
      const txt = document.getElementById('timerText');
      txt.textContent = `${timeLeft.toFixed(1)}s`;
      const warnThreshold = Math.max(3, currentQuestionDuration * 0.25);
      txt.className = timeLeft <= warnThreshold
        ? 'text-base font-black text-rose-400 tabular-nums'
        : 'text-base font-black text-amber-400 tabular-nums';
    }

    function handleAnswer(selectedIdx) {
      if (answered) return;
      answered = true;
      stopTimer();

      const q = activeQuestions[currentIndex];
      const buttons = Array.from(document.getElementById('optionsContainer').children);
      buttons.forEach((btn, idx) => {
        btn.disabled = true;
        if (idx === q.correct) {
          btn.classList.remove('bg-slate-900/90', 'border-slate-700/80');
          btn.classList.add('bg-emerald-500/20', 'border-emerald-400', 'text-emerald-100');
        } else if (idx === selectedIdx) {
          btn.classList.remove('bg-slate-900/90', 'border-slate-700/80');
          btn.classList.add('bg-rose-500/20', 'border-rose-400', 'text-rose-100', 'shake');
        } else {
          btn.classList.add('opacity-55');
        }
      });

      const fb = document.getElementById('feedbackBox');
      const fbTitle = document.getElementById('feedbackTitle');
      const fbExplain = document.getElementById('feedbackExplain');
      fb.classList.remove('hidden', 'bg-emerald-500/10', 'border-emerald-500/30', 'bg-rose-500/10', 'border-rose-500/30');

      if (selectedIdx === q.correct) {
        score++;
        playCorrectSfx();
        spawnCorrectBurst();
        fb.classList.add('bg-emerald-500/10', 'border-emerald-500/30');
        fbTitle.className = 'font-extrabold text-sm mb-1 text-emerald-300';
        if (isWrongReviewMode) {
          scheduleWrongQuestionReview(q._wrongKey);
          fixedInReviewSession++;
          const reviewedItem = getWrongBank().find(item => item.key === q._wrongKey);
          fbTitle.textContent = reviewedItem
            ? `🎉 Chính xác! Lần ôn tiếp theo sau ${WRONG_REVIEW_INTERVALS_DAYS[Math.min((reviewedItem.reviewLevel || 1) - 1, WRONG_REVIEW_INTERVALS_DAYS.length - 1)]} ngày`
            : '🎉 Chính xác! Đã cập nhật lịch ôn';
        } else {
          fbTitle.textContent = '✅ Chính xác!';
        }
      } else {
        lives--;
        renderLives();
        playWrongSfx();
        fb.classList.add('bg-rose-500/10', 'border-rose-500/30');
        fbTitle.className = 'font-extrabold text-sm mb-1 text-rose-300';
        fbTitle.textContent = selectedIdx === -1 ? '⏰ Hết giờ! Mất 1 mạng' : '❌ Chưa đúng! Mất 1 mạng';
        saveWrongQuestion(isWrongReviewMode ? (q._origPart || getSelectedPart()) : getSelectedPart(), q, selectedIdx);
        showAiWrongExplanation(q, selectedIdx);
        openWrongAiModal(q, selectedIdx);
      }

      document.getElementById('scoreText').textContent = score;
      fbExplain.textContent = q.explanation || `Đáp án đúng là ${LETTERS[q.correct]}.`;

      if (lives <= 0) {
        document.getElementById('nextBtn').textContent = 'Xem kết quả →';
      } else if (currentIndex >= activeQuestions.length - 1) {
        document.getElementById('nextBtn').textContent = 'Hoàn thành →';
      } else {
        document.getElementById('nextBtn').textContent = 'Câu tiếp (Enter) →';
      }
    }

    let wrongAiLockActive = false;
    let wrongAiCountdownTimer = null;

    function openWrongAiModal(q, selectedIdx) {
      const modal = document.getElementById('wrongAiModal');
      const badge = document.getElementById('wrongAiBadge');
      const qEl = document.getElementById('wrongAiQuestion');
      const yourEl = document.getElementById('wrongAiYourAns');
      const corrEl = document.getElementById('wrongAiCorrectAns');
      const bodyEl = document.getElementById('wrongAiExplainBody');
      const btn = document.getElementById('wrongAiContinueBtn');
      const bar = document.getElementById('wrongAiCountdownBar');
      if (!modal || !btn) return;

      if (wrongAiCountdownTimer) { clearInterval(wrongAiCountdownTimer); wrongAiCountdownTimer = null; }
      wrongAiLockActive = true;

      const mainNextBtn = document.getElementById('nextBtn');
      if (mainNextBtn) mainNextBtn.disabled = true;

      const wrongText = selectedIdx >= 0 ? `${LETTERS[selectedIdx]}. ${q.options[selectedIdx]}` : '⏰ Hết thời gian trả lời';
      const correctText = `${LETTERS[q.correct]}. ${q.options[q.correct]}`;
      qEl.textContent = q.question;
      yourEl.textContent = wrongText;
      corrEl.textContent = correctText;

      const fallbackExplain = q.explanation || `Đáp án đúng là ${correctText}.`;
      bodyEl.innerHTML = `<p><strong>📌 Trọng tâm:</strong> ${escapeHtml(fallbackExplain)}</p><p class="text-[11px] text-slate-400 italic">⏳ Đang kết nối Gemini AI phân tích sâu thêm lỗi sai...</p>`;
      badge.textContent = '⚡ Đang gọi Gemini AI...';

      // Start mandatory 5-second lock countdown
      let secsLeft = 5;
      btn.disabled = true;
      btn.className = 'w-full py-3 rounded-xl font-extrabold text-sm transition bg-slate-700 text-slate-300 cursor-not-allowed';
      btn.textContent = `⏳ Hãy đọc kỹ giải thích (${secsLeft}s)...`;
      if (bar) bar.style.width = '100%';

      modal.classList.remove('hidden');

      wrongAiCountdownTimer = setInterval(() => {
        secsLeft--;
        if (bar) bar.style.width = `${Math.max(0, (secsLeft / 5) * 100)}%`;
        if (secsLeft > 0) {
          btn.textContent = `⏳ Hãy đọc kỹ giải thích (${secsLeft}s)...`;
        } else {
          clearInterval(wrongAiCountdownTimer);
          wrongAiCountdownTimer = null;
          wrongAiLockActive = false;
          if (mainNextBtn) mainNextBtn.disabled = false;
          btn.disabled = false;
          btn.className = 'w-full py-3 rounded-xl font-extrabold text-sm transition bg-gradient-to-r from-emerald-500 to-sky-500 hover:from-emerald-400 hover:to-sky-400 text-slate-950 shadow-lg cursor-pointer';
          btn.textContent = (lives <= 0) ? '✅ Đã hiểu — Xem kết quả →' : ((currentIndex >= activeQuestions.length - 1) ? '✅ Đã hiểu — Hoàn thành →' : '✅ Đã hiểu — Chuyển câu tiếp →');
        }
      }, 1000);

      btn.onclick = () => {
        if (wrongAiLockActive) return;
        modal.classList.add('hidden');
        nextStep();
      };

      // Fetch live Gemini AI explanation via Google Apps Script
      const reqQuestion = q;
      const aiUrl = `${GOOGLE_SCRIPT_URL}?action=ai_explain&q=${encodeURIComponent(q.question)}&wrong=${encodeURIComponent(wrongText)}&correct=${encodeURIComponent(correctText)}&exp=${encodeURIComponent(fallbackExplain)}`;
      fetch(aiUrl)
        .then(r => r.json())
        .then(data => {
          if (activeQuestions[currentIndex] !== reqQuestion) return;
          if (data && data.ok && data.aiText) {
            badge.textContent = '⚡ Gemini AI';
            bodyEl.innerHTML = escapeHtml(data.aiText).replace(/\n/g, '<br/>');
          } else {
            badge.textContent = '🧠 Gia sư AI tích hợp';
            bodyEl.innerHTML = `<p><strong>📌 Giải thích chuẩn:</strong> ${escapeHtml(fallbackExplain)}</p><p class="text-xs text-amber-300">💡 Mẹo ghi nhớ: So sánh kỹ từ khóa câu hỏi với đáp án đúng <strong>${escapeHtml(correctText)}</strong> trước khi chuyển câu.</p>`;
          }
        })
        .catch(() => {
          if (activeQuestions[currentIndex] !== reqQuestion) return;
          badge.textContent = '🧠 Gia sư AI tích hợp';
          bodyEl.innerHTML = `<p><strong>📌 Giải thích chuẩn:</strong> ${escapeHtml(fallbackExplain)}</p><p class="text-xs text-amber-300">💡 Mẹo ghi nhớ: Hãy đọc kỹ công thức/định nghĩa ở trên để không nhầm lại câu này nhé.</p>`;
        });
    }

    function nextStep() {
      if (!answered || wrongAiLockActive) return;
      if (lives <= 0 || currentIndex >= activeQuestions.length - 1) {
        finishQuiz();
      } else {
        currentIndex++;
        loadQuestion();
      }
    }

    function finishQuiz() {
      stopTimer();
      stopExpAnim();
      totalDurationSec = Number(((Date.now() - quizStartMs) / 1000).toFixed(1));
      const part = getSelectedPart();
      const won = lives > 0;
      if (isWrongReviewMode) {
        document.getElementById('resultIcon').textContent = fixedInReviewSession > 0 ? '🎯' : '💪';
        document.getElementById('resultTitle').textContent = fixedInReviewSession > 0
          ? `Đã khắc phục ${fixedInReviewSession} câu hay sai!`
          : 'Hoàn thành lượt ôn lỗi sai!';
        document.getElementById('resultSubtitle').textContent = `Bạn trả lời đúng ${score}/${activeQuestions.length} câu trong Sổ tay câu sai. Số câu còn lại cần ôn: ${getWrongBank().length} câu.`;
        document.getElementById('resScore').textContent = `${score}/${activeQuestions.length}`;
        document.getElementById('resLives').textContent = `${Math.max(0, lives)}/${MAX_LIVES}`;
        document.getElementById('resTime').textContent = `${totalDurationSec}s`;
        document.getElementById('resLbTitle').textContent = 'Chế độ ôn tập Sổ tay câu sai';
        document.getElementById('resultLeaderboard').innerHTML = `<p class="text-xs text-slate-400 text-center py-3">Lượt ôn tập Sổ tay câu sai giúp bạn xóa dần các lỗ hổng kiến thức mà không ảnh hưởng bảng xếp hạng chương.</p>`;
        showScreen('resultScreen');
        return;
      }

      document.getElementById('resultIcon').textContent = won ? '🏆' : '💥';
      document.getElementById('resultTitle').textContent = won ? 'Hoàn thành xuất sắc!' : 'Hết 3 mạng rồi!';
      document.getElementById('resultSubtitle').textContent = won
        ? `Bạn đã vượt qua ${part.chapterLabel} — ${part.title} với ${score}/${activeQuestions.length} câu đúng.`
        : `Bạn đạt ${score}/${activeQuestions.length} câu trước khi hết mạng. Bấm "Đảo câu & Chơi lại" để thử lại nhé!`;

      document.getElementById('resScore').textContent = `${score}/${activeQuestions.length}`;
      document.getElementById('resLives').textContent = `${Math.max(0, lives)}/${MAX_LIVES}`;
      document.getElementById('resTime').textContent = `${totalDurationSec}s`;
      document.getElementById('resLbTitle').textContent = `${part.chapterLabel} — ${part.title}`;

      // Record into logged-in account history
      recordUserAttempt(part, score, activeQuestions.length, Math.max(0, lives), totalDurationSec);

      const entry = {
        name: playerName,
        score,
        lives: Math.max(0, lives),
        duration: totalDurationSec,
        timestamp: Date.now()
      };
      submitScore(part, entry);
      showScreen('resultScreen');
      setTimeout(() => fetchLeaderboard(part.quizId, 'resultLeaderboard', null), 350);
    }

    // =========================================================================
    // 9. MODAL & BUTTON EVENTS
    // =========================================================================
    function switchAuthTab(mode) {
      const isLogin = mode === 'login';
      document.getElementById('loginForm').classList.toggle('hidden', !isLogin);
      document.getElementById('registerForm').classList.toggle('hidden', isLogin);
      document.getElementById('tabLoginBtn').className = isLogin
        ? 'py-2 rounded-lg text-xs font-bold bg-sky-500 text-slate-950 transition'
        : 'py-2 rounded-lg text-xs font-bold text-slate-300 hover:text-white transition';
      document.getElementById('tabRegisterBtn').className = !isLogin
        ? 'py-2 rounded-lg text-xs font-bold bg-emerald-500 text-slate-950 transition'
        : 'py-2 rounded-lg text-xs font-bold text-slate-300 hover:text-white transition';
      document.getElementById('loginError').classList.add('hidden');
      document.getElementById('regError').classList.add('hidden');
    }

    document.getElementById('openAuthBtn').addEventListener('click', () => {
      switchAuthTab('login');
      document.getElementById('authModal').classList.remove('hidden');
    });
    document.getElementById('closeAuthBtn').addEventListener('click', () => {
      document.getElementById('authModal').classList.add('hidden');
    });
    document.getElementById('tabLoginBtn').addEventListener('click', () => switchAuthTab('login'));
    document.getElementById('tabRegisterBtn').addEventListener('click', () => switchAuthTab('register'));

    // OTP State
    let pendingDemoOtp = null;
    let pendingOtpEmail = "";
    let otpViaServer = false;
    let otpCooldownTimer = null;

    function startOtpCooldown() {
      const btn = document.getElementById('sendOtpBtn');
      let sec = 60;
      btn.disabled = true;
      btn.textContent = `Gửi lại (${sec}s)`;
      if (otpCooldownTimer) clearInterval(otpCooldownTimer);
      otpCooldownTimer = setInterval(() => {
        sec--;
        if (sec <= 0) {
          clearInterval(otpCooldownTimer);
          otpCooldownTimer = null;
          btn.disabled = false;
          btn.textContent = '📨 Gửi mã';
        } else {
          btn.textContent = `Gửi lại (${sec}s)`;
        }
      }, 1000);
    }

    document.getElementById('sendOtpBtn').addEventListener('click', async () => {
      const email = document.getElementById('regEmail').value.trim().toLowerCase();
      const fullName = document.getElementById('regFullName').value.trim() || 'Bạn';
      const msg = document.getElementById('otpStatusMsg');
      const err = document.getElementById('regError');
      err.classList.add('hidden');

      if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        msg.className = 'text-[11px] mt-1 font-medium text-rose-400';
        msg.textContent = '❌ Vui lòng nhập đúng định dạng email trước khi gửi mã.';
        msg.classList.remove('hidden');
        return;
      }

      const btn = document.getElementById('sendOtpBtn');
      btn.disabled = true;
      btn.textContent = 'Đang gửi...';
      msg.className = 'text-[11px] mt-1 font-medium text-sky-300';
      msg.textContent = '⏳ Đang gửi mã xác thực 6 số về email...';
      msg.classList.remove('hidden');

      pendingOtpEmail = email;
      otpViaServer = false;
      pendingDemoOtp = null;

      try {
        const url = `${GOOGLE_SCRIPT_URL}?action=send_otp&email=${encodeURIComponent(email)}&name=${encodeURIComponent(fullName)}&t=${Date.now()}`;
        const res = await fetch(url);
        const data = await res.json();
        if (data && data.ok && data.otpSent) {
          otpViaServer = true;
          msg.className = 'text-[11px] mt-1 font-medium text-emerald-400';
          msg.textContent = `✅ Đã gửi mã OTP 6 số đến ${email}! Hãy kiểm tra hộp thư (kể cả mục Thư rác/Spam).`;
          startOtpCooldown();
          return;
        }
      } catch (e) {}

      // Fallback when new Apps Script Code.gs is not deployed yet
      pendingDemoOtp = String(Math.floor(100000 + Math.random() * 900000));
      msg.className = 'text-[11px] mt-1 font-medium text-amber-300';
      msg.textContent = `⚠️ Google Apps Script chưa cập nhật hàm gửi mail mới. Mã dùng thử ngay: ${pendingDemoOtp} (cập nhật Code.gs để gửi thật về Gmail).`;
      startOtpCooldown();
    });

    document.getElementById('loginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const uname = document.getElementById('loginUsername').value.trim().toLowerCase();
      const pw = document.getElementById('loginPassword').value;
      const remember = document.getElementById('rememberMeCheckbox').checked;
      const err = document.getElementById('loginError');
      err.classList.add('hidden');
      const pwHash = simpleHash(pw);
      const accs = loadAccounts();

      // Check local first
      let matchedKey = null;
      if (accs[uname] && accs[uname].passHash === pwHash) {
        matchedKey = uname;
      } else {
        for (const k of Object.keys(accs)) {
          if ((accs[k].email || '').toLowerCase() === uname && accs[k].passHash === pwHash) {
            matchedKey = k;
            break;
          }
        }
      }

      if (matchedKey) {
        currentUser = accs[matchedKey];
        saveSession(matchedKey, remember);
        document.getElementById('authModal').classList.add('hidden');
        document.getElementById('loginForm').reset();
        syncAuthUI();
        return;
      }

      // Fallback: check Google Sheet accounts (cross-device login)
      try {
        const url = `${GOOGLE_SCRIPT_URL}?action=login&username=${encodeURIComponent(uname)}&passHash=${encodeURIComponent(pwHash)}&t=${Date.now()}`;
        const res = await fetch(url);
        const data = await res.json();
        if (data && data.ok && data.user) {
          const u = data.user;
          accs[u.username] = {
            username: u.username,
            fullName: u.fullName,
            className: u.className || '11A1',
            email: u.email || '',
            passHash: pwHash,
            createdAt: Date.now(),
            history: []
          };
          saveAccounts(accs);
          currentUser = accs[u.username];
          saveSession(u.username, remember);
          document.getElementById('authModal').classList.add('hidden');
          document.getElementById('loginForm').reset();
          syncAuthUI();
          return;
        }
      } catch (ex) {}

      err.textContent = 'Sai tên đăng nhập/email hoặc mật khẩu. Nếu chưa có, hãy bấm tab "Tạo tài khoản".';
      err.classList.remove('hidden');
    });

    document.getElementById('registerForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const fullName = document.getElementById('regFullName').value.trim();
      const className = document.getElementById('regClassName').value.trim() || '11A1';
      const email = document.getElementById('regEmail').value.trim().toLowerCase();
      const otpInput = document.getElementById('regOtpCode').value.trim();
      const uname = document.getElementById('regUsername').value.trim().toLowerCase().replace(/\s+/g, '');
      const pw = document.getElementById('regPassword').value;
      const err = document.getElementById('regError');
      err.classList.add('hidden');

      if (!fullName || uname.length < 3 || pw.length < 4) {
        err.textContent = 'Tên đăng nhập tối thiểu 3 ký tự và mật khẩu tối thiểu 4 ký tự.';
        err.classList.remove('hidden');
        return;
      }
      if (!email || email !== pendingOtpEmail) {
        err.textContent = 'Vui lòng bấm "Gửi mã" cho địa chỉ email này trước khi xác thực.';
        err.classList.remove('hidden');
        return;
      }
      if (!/^\d{6}$/.test(otpInput)) {
        err.textContent = 'Mã xác thực OTP phải gồm đúng 6 chữ số.';
        err.classList.remove('hidden');
        return;
      }

      const accs = loadAccounts();
      if (accs[uname]) {
        err.textContent = 'Tên đăng nhập này đã tồn tại trên máy. Hãy chọn tên khác hoặc chuyển sang Đăng nhập.';
        err.classList.remove('hidden');
        return;
      }

      const pwHash = simpleHash(pw);
      const submitBtn = document.getElementById('regSubmitBtn');
      submitBtn.disabled = true;
      submitBtn.textContent = 'Đang xác thực...';

      if (otpViaServer) {
        try {
          const url = `${GOOGLE_SCRIPT_URL}?action=register&username=${encodeURIComponent(uname)}&fullName=${encodeURIComponent(fullName)}&className=${encodeURIComponent(className)}&email=${encodeURIComponent(email)}&passHash=${encodeURIComponent(pwHash)}&otp=${encodeURIComponent(otpInput)}&t=${Date.now()}`;
          const res = await fetch(url);
          const data = await res.json();
          if (!data || !data.ok) {
            err.textContent = (data && data.error) ? data.error : 'Xác thực OTP thất bại. Kiểm tra lại mã trong email.';
            err.classList.remove('hidden');
            submitBtn.disabled = false;
            submitBtn.textContent = 'Tạo tài khoản & Lưu đăng nhập';
            return;
          }
        } catch (ex) {
          err.textContent = 'Không kết nối được máy chủ xác thực. Vui lòng thử lại.';
          err.classList.remove('hidden');
          submitBtn.disabled = false;
          submitBtn.textContent = 'Tạo tài khoản & Lưu đăng nhập';
          return;
        }
      } else {
        if (!pendingDemoOtp || otpInput !== pendingDemoOtp) {
          err.textContent = 'Mã OTP chưa đúng. Vui lòng nhập đúng mã 6 số vừa nhận.';
          err.classList.remove('hidden');
          submitBtn.disabled = false;
          submitBtn.textContent = 'Tạo tài khoản & Lưu đăng nhập';
          return;
        }
      }

      accs[uname] = {
        username: uname,
        fullName,
        className,
        email,
        emailVerified: true,
        passHash: pwHash,
        createdAt: Date.now(),
        history: []
      };
      saveAccounts(accs);
      currentUser = accs[uname];
      saveSession(uname, true);
      submitBtn.disabled = false;
      submitBtn.textContent = 'Tạo tài khoản & Lưu đăng nhập';
      document.getElementById('authModal').classList.add('hidden');
      document.getElementById('registerForm').reset();
      document.getElementById('otpStatusMsg').classList.add('hidden');
      syncAuthUI();
    });

    document.getElementById('logoutBtn').addEventListener('click', () => {
      currentUser = null;
      saveSession('', false);
      stopTimer();
      showScreen('startScreen');
      syncAuthUI();
    });

    document.getElementById('openProfileBtn').addEventListener('click', openProfileModal);
    document.getElementById('bannerDetailBtn').addEventListener('click', openProfileModal);
    document.getElementById('closeProfileBtn').addEventListener('click', () => {
      document.getElementById('profileModal').classList.add('hidden');
    });

    document.getElementById('exportProgressBtn').addEventListener('click', () => {
      if (!currentUser) return;
      const st = getUserStats(currentUser);
      const summary = [
        `BÁO CÁO HỌC TẬP VẬT LÝ 11`,
        `Học sinh: ${currentUser.fullName} (${currentUser.className}) - @${currentUser.username}`,
        `Cấp bậc: ${st.rank} | Đạt chuẩn: ${st.mastered}/${PARTS.length} phần | Điểm TB: ${st.avgPct}% | Lượt làm: ${st.hist.length}`,
        `Lịch sử gần nhất:`,
        ...st.hist.slice(0, 10).map(h => `- ${h.chapterLabel} (${h.partTitle}): ${h.score}/${h.total} (${h.duration}s)`)
      ].join('\n');

      const showCopied = () => document.getElementById('exportToast').classList.remove('hidden');
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(summary).then(showCopied).catch(() => {
          const ta = document.createElement('textarea');
          ta.value = summary; document.body.appendChild(ta); ta.select();
          try { document.execCommand('copy'); showCopied(); } catch (e) {}
          document.body.removeChild(ta);
        });
      } else {
        const ta = document.createElement('textarea');
        ta.value = summary; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); showCopied(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });

    function requireLoginPrompt(customMsg) {
      if (currentUser) return true;
      const err = document.getElementById('loginError');
      switchAuthTab('login');
      err.textContent = customMsg || '🔒 Bạn cần đăng nhập (hoặc tạo tài khoản xác thực email) để bắt đầu làm bài!';
      err.classList.remove('hidden');
      document.getElementById('authModal').classList.remove('hidden');
      return false;
    }

    document.getElementById('gateLoginBtn').addEventListener('click', () => {
      switchAuthTab('login');
      document.getElementById('authModal').classList.remove('hidden');
    });

    document.getElementById('startBtn').addEventListener('click', () => {
      if (!requireLoginPrompt('🔒 Vui lòng đăng nhập tài khoản trước khi làm bài Quiz!')) return;
      if (!requireNotificationPermission()) return;
      document.getElementById('nameError').classList.add('hidden');
      playerName = currentUser.fullName || currentUser.username;
      startQuiz(false);
    });

    document.getElementById('playerNameInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') document.getElementById('startBtn').click();
    });

    document.getElementById('nextBtn').addEventListener('click', nextStep);
    document.getElementById('retryBtn').addEventListener('click', () => { if (isWrongReviewMode) startWrongReviewQuiz(isDueWrongReviewMode); else startQuiz(true); });
    document.getElementById('backHomeBtn').addEventListener('click', () => {
      stopTimer();
      showScreen('startScreen');
      updateSelectedLeaderboard();
    });
    document.getElementById('homeNavBtn').addEventListener('click', () => {
      stopTimer();
      showScreen('startScreen');
      updateSelectedLeaderboard();
    });
    document.getElementById('refreshLbBtn').addEventListener('click', () => { const p = getSelectedPart(); fetchLeaderboard(p.quizId, 'startLeaderboard', 'lbSyncStatus', true); });

    document.getElementById('muteBtn').addEventListener('click', () => {
      isMuted = !isMuted;
      document.getElementById('muteBtn').textContent = isMuted ? '🔇 Đã tắt' : '🔊 Âm thanh';
    });

    document.addEventListener('keydown', (e) => {
      if (document.getElementById('quizScreen').classList.contains('hidden')) return;
      if (!document.getElementById('authModal').classList.contains('hidden')) return;
      if (!document.getElementById('profileModal').classList.contains('hidden')) return;
      if (document.activeElement && (document.activeElement.tagName === 'INPUT' || document.activeElement.tagName === 'TEXTAREA')) return;
      const key = e.key.toLowerCase();
      if (!answered) {
        const map = { '1': 0, '2': 1, '3': 2, '4': 3, 'a': 0, 'b': 1, 'c': 2, 'd': 3 };
        if (key in map && map[key] < activeQuestions[currentIndex].options.length) {
          handleAnswer(map[key]);
        }
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        nextStep();
      }
    });

    // =========================================================================
    // 10. HOMEWORK PHOTO CAPTURE, COMPRESSION & TEACHER VIEWER
    // =========================================================================
    const HW_LOCAL_KEY = 'vl11_homework_local_v1';
    let hwSelectedImages = [];
    let hwCachedRemoteList = [];

    function loadLocalHomework() {
      try { return JSON.parse(localStorage.getItem(HW_LOCAL_KEY) || '[]'); }
      catch (e) { return []; }
    }

    function saveLocalHomework(item) {
      try {
        const list = loadLocalHomework();
        list.unshift(item);
        localStorage.setItem(HW_LOCAL_KEY, JSON.stringify(list.slice(0, 15)));
      } catch (e) {}
    }

    function compressImageFile(file, maxDim = 1280, quality = 0.78) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onerror = reject;
        reader.onload = () => {
          const img = new Image();
          img.onerror = reject;
          img.onload = () => {
            let w = img.width, h = img.height;
            if (w > maxDim || h > maxDim) {
              if (w >= h) { h = Math.round((h * maxDim) / w); w = maxDim; }
              else { w = Math.round((w * maxDim) / h); h = maxDim; }
            }
            const cv = document.createElement('canvas');
            cv.width = w; cv.height = h;
            const ctx = cv.getContext('2d');
            ctx.fillStyle = '#ffffff';
            ctx.fillRect(0, 0, w, h);
            ctx.drawImage(img, 0, 0, w, h);
            resolve(cv.toDataURL('image/jpeg', quality));
          };
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    }

    function renderHwPreviews() {
      const grid = document.getElementById('hwPreviewGrid');
      if (!hwSelectedImages.length) {
        grid.classList.add('hidden');
        grid.innerHTML = '';
        return;
      }
      grid.classList.remove('hidden');
      grid.innerHTML = '';
      hwSelectedImages.forEach((dataUrl, idx) => {
        const wrap = document.createElement('div');
        wrap.className = 'relative group rounded-xl overflow-hidden border border-slate-700 bg-slate-950 aspect-square';
        wrap.innerHTML = `
          <img src="${dataUrl}" alt="Ảnh ${idx + 1}" class="w-full h-full object-cover cursor-pointer" />
          <button type="button" class="absolute top-1 right-1 w-6 h-6 rounded-full bg-rose-600 text-white text-xs font-black shadow">✕</button>
        `;
        wrap.querySelector('img').addEventListener('click', () => openLightbox(dataUrl));
        wrap.querySelector('button').addEventListener('click', () => {
          hwSelectedImages.splice(idx, 1);
          renderHwPreviews();
        });
        grid.appendChild(wrap);
      });
    }

    async function handleHwFiles(fileList) {
      const files = Array.from(fileList || []);
      const status = document.getElementById('hwStatusMsg');
      for (const f of files) {
        if (hwSelectedImages.length >= 5) {
          status.className = 'text-xs font-semibold text-amber-300';
          status.textContent = '⚠️ Chỉ chọn tối đa 5 ảnh cho mỗi lần nộp.';
          status.classList.remove('hidden');
          break;
        }
        try {
          const compressed = await compressImageFile(f);
          hwSelectedImages.push(compressed);
        } catch (e) {}
      }
      renderHwPreviews();
    }

    function openLightbox(src) {
      document.getElementById('hwLightboxImg').src = src;
      document.getElementById('hwLightbox').classList.remove('hidden');
    }

    function switchHwTab(tab) {
      const isUp = tab === 'upload';
      document.getElementById('homeworkForm').classList.toggle('hidden', !isUp);
      document.getElementById('hwListSection').classList.toggle('hidden', isUp);
      document.getElementById('hwTabUploadBtn').className = isUp
        ? 'py-2 rounded-lg text-xs font-bold bg-emerald-500 text-slate-950 transition'
        : 'py-2 rounded-lg text-xs font-bold text-slate-300 hover:text-white transition';
      document.getElementById('hwTabListBtn').className = !isUp
        ? 'py-2 rounded-lg text-xs font-bold bg-sky-500 text-slate-950 transition'
        : 'py-2 rounded-lg text-xs font-bold text-slate-300 hover:text-white transition';
      if (!isUp) fetchHomeworkList();
    }

    function renderHomeworkSubmissions() {
      const q = (document.getElementById('hwSearchInput').value || '').trim().toLowerCase();
      const box = document.getElementById('hwSubmissionsContainer');
      const merged = hwCachedRemoteList.length ? hwCachedRemoteList : loadLocalHomework();
      const filtered = merged.filter(it => {
        if (!q) return true;
        return (`${it.name} ${it.className} ${it.chapter} ${it.note}`).toLowerCase().includes(q);
      });

      if (!filtered.length) {
        box.innerHTML = `<p class="text-xs text-slate-400 text-center py-6">Chưa có bài tập nào được nộp.</p>`;
        return;
      }

      box.innerHTML = '';
      filtered.forEach(it => {
        const card = document.createElement('div');
        card.className = 'rounded-2xl bg-slate-900/90 border border-slate-800 p-3.5';
        const imgs = Array.isArray(it.images) ? it.images : [];
        card.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div>
              <span class="text-sm font-extrabold text-white">${escapeHtml(it.name)}</span>
              <span class="ml-1.5 px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-500/20 text-sky-300">${escapeHtml(it.className)}</span>
              <span class="ml-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/15 text-emerald-300">${escapeHtml(it.chapter)}</span>
            </div>
            <span class="text-[11px] text-slate-400">${escapeHtml(it.time || '')}</span>
          </div>
          ${it.note ? `<p class="text-xs text-slate-300 mb-2">📝 ${escapeHtml(it.note)}</p>` : ''}
          ${(it.grade || it.comment) ? `<div class="mb-2.5 px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-400/30 text-xs text-amber-200">👨‍🏫 <strong>Giáo viên chấm:</strong> ${it.grade ? `<span class="text-emerald-300 font-black">${escapeHtml(it.grade)} điểm</span>` : ''} ${it.comment ? `— ${escapeHtml(it.comment)}` : ''}</div>` : ''}
          <div class="flex flex-wrap gap-2"></div>
        `;
        const imgRow = card.querySelector('.flex.flex-wrap.gap-2');
        imgs.forEach((im, i) => {
          const thumb = im.thumbUrl || im.dataUrl || im.viewUrl;
          const link = im.viewUrl || '';
          const itemWrap = document.createElement('div');
          itemWrap.className = 'flex flex-col items-center gap-1';
          if (thumb) {
            const imgEl = document.createElement('img');
            imgEl.src = thumb;
            imgEl.alt = `Ảnh ${i + 1}`;
            imgEl.className = 'w-20 h-20 rounded-xl object-cover border border-slate-700 cursor-pointer hover:border-sky-400 transition';
            imgEl.addEventListener('click', () => openLightbox(thumb));
            itemWrap.appendChild(imgEl);
          }
          if (link) {
            const a = document.createElement('a');
            a.href = link;
            a.target = '_blank';
            a.rel = 'noopener noreferrer';
            a.className = 'text-[10px] font-bold text-sky-300 hover:underline';
            a.textContent = `Mở Drive #${i + 1} ↗`;
            itemWrap.appendChild(a);
          }
          imgRow.appendChild(itemWrap);
        });
        box.appendChild(card);
      });
    }

    async function fetchHomeworkList() {
      const stEl = document.getElementById('hwListStatus');
      stEl.textContent = '⏳ Đang tải danh sách bài tập từ Google Sheets...';
      try {
        const res = await fetch(`${GOOGLE_SCRIPT_URL}?action=list_homework&t=${Date.now()}`);
        const data = await res.json();
        if (data && data.ok && Array.isArray(data.items)) {
          hwCachedRemoteList = data.items;
          stEl.textContent = `✅ Đã đồng bộ ${data.items.length} bài nộp từ Google Sheets / Drive.`;
          renderHomeworkSubmissions();
          return;
        }
      } catch (e) {}
      stEl.textContent = '⚠️ Hiển thị bài nộp lưu tạm trên máy (hãy cập nhật Code.gs mới để đồng bộ ảnh lên Google Drive).';
      renderHomeworkSubmissions();
    }

    document.getElementById('openHomeworkBtn').addEventListener('click', () => {
      if (!requireLoginPrompt('🔒 Vui lòng đăng nhập tài khoản để chụp ảnh nộp bài tập!')) return;
      if (!requireNotificationPermission()) return;
      if (currentUser) {
        document.getElementById('hwName').value = currentUser.fullName || '';
        document.getElementById('hwClass').value = currentUser.className || '11A1';
      } else {
        const saved = document.getElementById('playerNameInput').value.trim();
        if (saved) document.getElementById('hwName').value = saved;
      }
      document.getElementById('hwStatusMsg').classList.add('hidden');
      switchHwTab('upload');
      document.getElementById('homeworkModal').classList.remove('hidden');
    });
    document.getElementById('closeHomeworkBtn').addEventListener('click', () => {
      document.getElementById('homeworkModal').classList.add('hidden');
    });
    document.getElementById('closeLightboxBtn').addEventListener('click', () => {
      document.getElementById('hwLightbox').classList.add('hidden');
    });
    document.getElementById('hwTabUploadBtn').addEventListener('click', () => switchHwTab('upload'));
    document.getElementById('hwTabListBtn').addEventListener('click', () => switchHwTab('list'));
    document.getElementById('hwCameraInput').addEventListener('change', (e) => {
      handleHwFiles(e.target.files);
      e.target.value = '';
    });
    document.getElementById('hwGalleryInput').addEventListener('change', (e) => {
      handleHwFiles(e.target.files);
      e.target.value = '';
    });
    document.getElementById('hwSearchInput').addEventListener('input', renderHomeworkSubmissions);
    document.getElementById('hwRefreshListBtn').addEventListener('click', fetchHomeworkList);

    document.getElementById('homeworkForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('hwName').value.trim();
      const className = document.getElementById('hwClass').value.trim() || '11A1';
      const chapter = document.getElementById('hwChapter').value;
      const note = document.getElementById('hwNote').value.trim();
      const status = document.getElementById('hwStatusMsg');
      const btn = document.getElementById('hwSubmitBtn');

      if (!hwSelectedImages.length) {
        status.className = 'text-xs font-semibold text-rose-400';
        status.textContent = '❌ Vui lòng chụp hoặc chọn ít nhất 1 ảnh bài làm trước khi gửi.';
        status.classList.remove('hidden');
        return;
      }

      btn.disabled = true;
      btn.textContent = '⏳ Đang nén và tải ảnh lên Google Drive...';
      status.className = 'text-xs font-semibold text-sky-300';
      status.textContent = `Đang gửi ${hwSelectedImages.length} ảnh bài tập...`;
      status.classList.remove('hidden');

      const nowStr = new Date().toLocaleString('vi-VN');
      saveLocalHomework({
        time: nowStr,
        name,
        className,
        chapter,
        note,
        count: hwSelectedImages.length,
        images: hwSelectedImages.map(d => ({ dataUrl: d, thumbUrl: d }))
      });

      try {
        await fetch(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'upload_homework',
            name,
            username: currentUser ? currentUser.username : '',
            className,
            email: currentUser ? (currentUser.email || '') : '',
            chapter,
            note,
            images: hwSelectedImages
          })
        });
        status.className = 'text-xs font-semibold text-emerald-400';
        status.textContent = `✅ Đã gửi ${hwSelectedImages.length} ảnh bài tập thành công! Giáo viên có thể xem ngay trong mục "Xem bài đã nộp" hoặc tab "BaiTapDaNop" trên Google Sheet.`;
        hwSelectedImages = [];
        renderHwPreviews();
        document.getElementById('hwNote').value = '';
      } catch (err) {
        status.className = 'text-xs font-semibold text-amber-300';
        status.textContent = '⚠️ Có lỗi mạng khi gửi lên Google Drive, ảnh đã được lưu tạm trên máy.';
      } finally {
        btn.disabled = false;
        btn.textContent = '🚀 Gửi bài tập cho giáo viên';
      }
    });

    // =========================================================================
    // 11. FETCH & RENDER TEACHER ASSIGNMENTS FROM ADMIN
    // =========================================================================
    function formatAssignDeadline(val) {
      if (!val) return '';
      const str = String(val).trim();
      if (/^\d{2}\/\d{2}\/\d{4}/.test(str)) return str;
      if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(str)) {
        const [dP, tP] = str.split('T');
        const [y, m, d] = dP.split('-');
        return `${d}/${m}/${y} ${tP.slice(0, 5)}`;
      }
      const dt = new Date(str);
      if (!isNaN(dt.getTime())) {
        const dd = String(dt.getDate()).padStart(2, '0');
        const mm = String(dt.getMonth() + 1).padStart(2, '0');
        const yyyy = dt.getFullYear();
        const hh = String(dt.getHours()).padStart(2, '0');
        const mi = String(dt.getMinutes()).padStart(2, '0');
        return `${dd}/${mm}/${yyyy} ${hh}:${mi}`;
      }
      return str;
    }

    function isAssignmentForCurrentUser(a) {
      const raw = String(a.targetStudents || 'ALL').trim();
      if (!raw || raw.toUpperCase() === 'ALL' || raw.toLowerCase() === 'tất cả') return true;
      if (!currentUser) return false;
      const targets = raw.split(',').map(x => x.trim().toLowerCase()).filter(Boolean);
      const uName = (currentUser.username || '').trim().toLowerCase();
      const uFull = (currentUser.fullName || '').trim().toLowerCase();
      const uEmail = (currentUser.email || '').trim().toLowerCase();
      return targets.some(t => t === uName || t === uFull || (uEmail && t === uEmail));
    }

    async function fetchTeacherAssignments() {
      const box = document.getElementById('teacherAssignmentsBox');
      const listEl = document.getElementById('teacherAssignmentsList');
      try {
        const res = await fetch(`${GOOGLE_SCRIPT_URL}?action=list_assignments&t=${Date.now()}`);
        const data = await res.json();
        const allItems = (data && data.ok && Array.isArray(data.assignments)) ? data.assignments : [];
        const items = allItems.filter(isAssignmentForCurrentUser);
        if (typeof checkNewAssignmentsAndNotify === 'function') checkNewAssignmentsAndNotify(items);
        if (!items.length) {
          box.classList.add('hidden');
          return;
        }
        box.classList.remove('hidden');
        listEl.innerHTML = '';
        items.forEach(a => {
          const isPdfOnly = (a.type === 'pdf' || a.type === 'homework');
          const badge = isPdfOnly ? '📄 Bài tập PDF' : '⚡ Bài tập Quiz';
          const isPersonal = a.targetStudents && a.targetStudents !== 'ALL' && a.targetStudents.toLowerCase() !== 'tất cả';
          const dlStr = formatAssignDeadline(a.deadline);
          const row = document.createElement('div');
          row.className = 'rounded-xl bg-slate-950/75 border border-slate-800 p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5';
          row.innerHTML = `
            <div>
              <div class="flex flex-wrap items-center gap-1.5 mb-0.5">
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300">${badge}</span>
                <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-500/15 text-sky-300">Lớp: ${escapeHtml(a.className)}</span>
                ${isPersonal ? `<span class="px-2 py-0.5 rounded text-[10px] font-bold bg-violet-500/20 text-violet-300">🎯 Giao riêng cho bạn</span>` : ''}
                ${dlStr ? `<span class="text-[10px] text-rose-300 font-semibold">Hạn: ${escapeHtml(dlStr)}</span>` : ''}
              </div>
              <div class="text-xs sm:text-sm font-bold text-white">${escapeHtml(a.title)}</div>
              ${a.description ? `<p class="text-[11px] text-slate-400 mt-0.5">${escapeHtml(a.description)}</p>` : ''}
            </div>
            <div class="flex flex-wrap items-center gap-2 shrink-0">
              ${isPdfOnly && a.pdfUrl ? `<a href="${escapeHtml(a.pdfUrl)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-2 rounded-xl text-xs font-extrabold bg-rose-500/20 hover:bg-rose-500/35 text-rose-200 border border-rose-400/35 transition">📄 Mở đề PDF ↗</a>` : ''}
              ${isPdfOnly
                ? `<button type="button" class="do-assign-btn px-3.5 py-2 rounded-xl text-xs font-extrabold bg-emerald-500 hover:bg-emerald-400 text-slate-950 transition">📷 Nộp ảnh bài làm</button>`
                : `<button type="button" class="do-assign-btn px-3.5 py-2 rounded-xl text-xs font-extrabold bg-sky-500 hover:bg-sky-400 text-slate-950 transition">▶ Làm Quiz ngay</button>`
              }
            </div>
          `;
          row.querySelector('.do-assign-btn').addEventListener('click', () => {
            if (isPdfOnly) {
              document.getElementById('openHomeworkBtn').click();
              if (a.chapter && document.getElementById('hwChapter')) {
                const sel = document.getElementById('hwChapter');
                if (Array.from(sel.options).some(o => o.value === a.chapter)) sel.value = a.chapter;
              }
              document.getElementById('hwNote').value = a.title;
            } else {
              // If teacher pushed a custom AI-generated exam, launch those exact questions!
              let customQs = null;
              if (a.customQuestionsJson) {
                try {
                  const parsedQs = JSON.parse(a.customQuestionsJson);
                  if (Array.isArray(parsedQs) && parsedQs.length) customQs = parsedQs;
                } catch (ex) {}
              }
              if (customQs) {
                if (!requireLoginPrompt('🔒 Vui lòng đăng nhập để làm đề kiểm tra giáo viên giao!')) return;
                if (!requireNotificationPermission()) return;
                isWrongReviewMode = false;
                activeQuestions = customQs;
                currentIndex = 0;
                score = 0;
                lives = MAX_LIVES;
                quizStartMs = Date.now();
                playerName = currentUser.fullName || currentUser.username;
                document.getElementById('quizPartBadge').textContent = `🤖 Đề GV giao • ${a.title}`;
                document.getElementById('qTotalText').textContent = activeQuestions.length;
                showScreen('quizScreen');
                loadQuestion();
                return;
              }
              if (a.partId && PARTS.some(p => p.id === a.partId)) {
                selectedPartId = a.partId;
                renderParts();
                updateSelectedLeaderboard();
              }
              document.getElementById('startBtn').click();
            }
          });
          listEl.appendChild(row);
        });
      } catch (e) {
        box.classList.add('hidden');
      }
    }

    document.getElementById('refreshAssignBtn').addEventListener('click', fetchTeacherAssignments);

    // =========================================================================
    // 12. AI WRONG-ANSWER TUTOR (GEMINI VIA APPS SCRIPT + SMART BUILT-IN FALLBACK)
    // =========================================================================
    let lastWrongContext = null;

    function buildSmartLocalWrongAnalysis(q, selectedIdx, followupText = "") {
      const correctLetter = LETTERS[q.correct];
      const correctText = q.options[q.correct];
      const wrongLetter = selectedIdx >= 0 ? LETTERS[selectedIdx] : null;
      const wrongText = selectedIdx >= 0 ? q.options[selectedIdx] : null;
      const topic = q.topic || "Vật Lý 11";
      const baseExp = q.explanation || "";

      const lowerTopic = (topic + " " + q.question).toLowerCase();
      let tip = "Hãy gạch chân các từ khóa quan trọng (như 'KHÔNG', 'tỉ lệ thuận/nghịch', 'cực đại/bằng 0') trước khi chọn đáp án.";
      if (lowerTopic.includes("đồ thị") || lowerTopic.includes("chiều truyền")) {
        tip = "Mẹo đồ thị sóng: Sườn trước theo chiều truyền sóng đi LÊN, sườn sau đi XUỐNG (hoặc dời nhẹ đường sóng theo chiều truyền v một đoạn nhỏ để xem điểm M lên hay xuống).";
      } else if (lowerTopic.includes("y-âng") || lowerTopic.includes("khoảng vân")) {
        tip = "Mẹo khe Y-âng: Nhớ công thức i = λD/a (i tỉ lệ thuận với λ và D, tỉ lệ nghịch với a; ánh sáng đỏ có λ lớn nhất nên i lớn nhất).";
      } else if (lowerTopic.includes("tán sắc") || lowerTopic.includes("lăng kính")) {
        tip = "Mẹo tán sắc: Chiết suất n tăng từ Đỏ → Tím (n_đỏ < n_tím), nên tia đỏ lệch ít nhất và truyền nhanh nhất trong môi trường, còn tia tím lệch nhiều nhất.";
      } else if (lowerTopic.includes("dao động") || lowerTopic.includes("vận tốc") || lowerTopic.includes("gia tốc")) {
        tip = "Mẹo dao động điều hòa: Ở vị trí cân bằng (x=0) thì |v| max, a=0; ở hai biên (x=±A) thì v=0, |a| max; vận tốc sớm pha π/2 so với li độ, gia tốc ngược pha với li độ.";
      } else if (lowerTopic.includes("cu-lông") || lowerTopic.includes("điện trường") || lowerTopic.includes("đường sức")) {
        tip = "Mẹo điện trường: F và E tỉ lệ nghịch với r²; lực điện cùng chiều E khi q > 0 và ngược chiều E khi q < 0; đường sức tĩnh điện không khép kín.";
      } else if (lowerTopic.includes("tụ điện") || lowerTopic.includes("điện dung")) {
        tip = "Mẹo tụ điện: Q = C·U, năng lượng W = ½CU²; ghép song song thì C_b = C1 + C2 (tăng C), ghép nối tiếp thì 1/C_b = 1/C1 + 1/C2 (giảm C).";
      } else if (lowerTopic.includes("ôm") || lowerTopic.includes("suất điện động") || lowerTopic.includes("công suất")) {
        tip = "Mẹo mạch điện: Định luật Ôm toàn mạch I = E/(R + r), hiệu điện thế mạch ngoài U = E - Ir; công suất tỏa nhiệt P = RI² = U²/R.";
      } else if (lowerTopic.includes("sóng điện từ") || lowerTopic.includes("hồng ngoại") || lowerTopic.includes("tử ngoại") || lowerTopic.includes("tia x")) {
        tip = "Mẹo thang sóng điện từ: Bước sóng giảm dần từ Sóng vô tuyến → Hồng ngoại → Ánh sáng nhìn thấy → Tử ngoại → Tia X → Gamma (tần số tăng dần ngược lại).";
      }

      if (followupText) {
        return `
          <p><strong class="text-sky-300">💬 Trả lời thắc mắc "${escapeHtml(followupText)}":</strong></p>
          <p>• Trọng tâm của câu hỏi thuộc chủ đề <strong>${escapeHtml(topic)}</strong>: ${escapeHtml(baseExp)}</p>
          <p>• Đáp án chính xác là <strong class="text-emerald-300">${correctLetter}. ${escapeHtml(correctText)}</strong>${wrongText ? ` — khác hoàn toàn với phương án ${wrongLetter} (${escapeHtml(wrongText)}) vì phương án đó sai về bản chất/công thức nêu trên.` : '.'}</p>
          <p class="text-amber-200">💡 <strong>Mẹo nhớ nhanh:</strong> ${escapeHtml(tip)}</p>
        `;
      }

      const whyWrongHtml = wrongText
        ? `<p><strong class="text-rose-300">❌ Vì sao chọn ${wrongLetter} là sai?</strong> Bạn đã chọn <em>"${escapeHtml(wrongText)}"</em> — phương án này nhầm lẫn kiến thức cốt lõi của phần <strong>${escapeHtml(topic)}</strong> và không phù hợp với định luật/tính chất vật lý.</p>`
        : `<p><strong class="text-rose-300">⏰ Lý do mất mạng:</strong> Hết thời gian ${currentQuestionDuration} giây trước khi chọn đáp án.</p>`;

      return `
        ${whyWrongHtml}
        <p><strong class="text-emerald-300">✅ Bản chất đúng (${correctLetter}):</strong> ${escapeHtml(baseExp || correctText)}</p>
        <p class="text-amber-200">💡 <strong>Mẹo ghi nhớ nhanh:</strong> ${escapeHtml(tip)}</p>
      `;
    }

    async function showAiWrongExplanation(q, selectedIdx) {
      const box = document.getElementById('aiTutorBox');
      const badge = document.getElementById('aiModeBadge');
      const content = document.getElementById('aiTutorContent');
      const input = document.getElementById('aiFollowupInput');
      input.value = '';
      box.classList.remove('hidden');

      lastWrongContext = { q, selectedIdx };

      // Show instant smart analysis first so student never waits on a blank screen
      badge.textContent = '✨ Đang gọi Gemini AI...';
      content.innerHTML = buildSmartLocalWrongAnalysis(q, selectedIdx);

      const wrongText = selectedIdx >= 0 ? `${LETTERS[selectedIdx]}. ${q.options[selectedIdx]}` : 'Hết giờ chưa chọn';
      const rightText = `${LETTERS[q.correct]}. ${q.options[q.correct]}`;

      try {
        const url = `${GOOGLE_SCRIPT_URL}?action=ai_explain&q=${encodeURIComponent(q.question)}&wrong=${encodeURIComponent(wrongText)}&right=${encodeURIComponent(rightText)}&exp=${encodeURIComponent(q.explanation || '')}&t=${Date.now()}`;
        const res = await fetch(url);
        const data = await res.json();
        if (data && data.ok && data.aiText && lastWrongContext && lastWrongContext.q === q) {
          badge.textContent = '⚡ Gemini AI';
          content.innerHTML = escapeHtml(data.aiText).replace(/\n/g, '<br/>');
          return;
        }
      } catch (e) {}

      badge.textContent = '🧠 Gia sư AI tích hợp';
    }

    async function handleAiFollowup() {
      if (!lastWrongContext) return;
      const input = document.getElementById('aiFollowupInput');
      const ask = input.value.trim();
      if (!ask) return;
      const btn = document.getElementById('aiFollowupBtn');
      const content = document.getElementById('aiTutorContent');
      const badge = document.getElementById('aiModeBadge');
      const { q, selectedIdx } = lastWrongContext;

      btn.disabled = true;
      btn.textContent = 'Đang nghĩ...';
      input.value = '';

      const wrongText = selectedIdx >= 0 ? `${LETTERS[selectedIdx]}. ${q.options[selectedIdx]}` : 'Hết giờ';
      const rightText = `${LETTERS[q.correct]}. ${q.options[q.correct]}`;

      try {
        const url = `${GOOGLE_SCRIPT_URL}?action=ai_explain&q=${encodeURIComponent(q.question)}&wrong=${encodeURIComponent(wrongText)}&right=${encodeURIComponent(rightText)}&exp=${encodeURIComponent(q.explanation || '')}&ask=${encodeURIComponent(ask)}&t=${Date.now()}`;
        const res = await fetch(url);
        const data = await res.json();
        if (data && data.ok && data.aiText) {
          badge.textContent = '⚡ Gemini AI';
          content.innerHTML += `<div class="mt-2 pt-2 border-t border-slate-800"><p class="text-sky-300 font-bold mb-1">💬 Bạn hỏi: ${escapeHtml(ask)}</p><p>${escapeHtml(data.aiText).replace(/\n/g, '<br/>')}</p></div>`;
          btn.disabled = false;
          btn.textContent = 'Hỏi AI ↵';
          return;
        }
      } catch (e) {}

      content.innerHTML += `<div class="mt-2 pt-2 border-t border-slate-800">${buildSmartLocalWrongAnalysis(q, selectedIdx, ask)}</div>`;
      btn.disabled = false;
      btn.textContent = 'Hỏi AI ↵';
    }

    document.getElementById('aiFollowupBtn').addEventListener('click', handleAiFollowup);
    document.getElementById('aiFollowupInput').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleAiFollowup();
      }
    });

    // =========================================================================
    // 13. PHYSICS 11 HANDBOOK (2-COL TEXTBOOK FRACTIONS + CONSTANTS TABLE)
    // =========================================================================

    let activeHbGrade = selectedGrade || '11';
    let activeHbChapter = 'ch1';

    function renderHandbookTabs() {
      const gradeEl = document.getElementById('hbGradeTabs');
      if (gradeEl) {
        gradeEl.innerHTML = '';
        GRADE_META.forEach(g => {
          const gb = document.createElement('button');
          gb.type = 'button';
          const isAct = activeHbGrade === g.id;
          gb.className = isAct
            ? 'px-3 py-1 rounded-lg text-xs font-extrabold bg-sky-500 text-white shadow transition'
            : 'px-3 py-1 rounded-lg text-xs font-bold bg-slate-900 text-slate-300 border border-slate-700 hover:border-sky-400/60 transition';
          gb.textContent = g.label;
          gb.addEventListener('click', () => {
            activeHbGrade = g.id;
            const firstCh = CHAPTERS.find(c => c.id !== 'all' && (c.grade || '11') === activeHbGrade);
            activeHbChapter = firstCh ? firstCh.id : 'const';
            document.getElementById('hbSearchInput').value = '';
            renderHandbookTabs();
            renderHandbookContent();
          });
          gradeEl.appendChild(gb);
        });
      }
      const tabsEl = document.getElementById('hbChapterTabs');
      tabsEl.innerHTML = '';
      const gradeChs = CHAPTERS.filter(c => c.id !== 'all' && (c.grade || '11') === activeHbGrade);
      const tabs = gradeChs.map(c => [c.id, c.shortLabel]);
      tabs.push(['const', '🔢 Hằng số Vật lý']);
      if (!tabs.some(([id]) => id === activeHbChapter)) activeHbChapter = tabs[0][0];
      tabs.forEach(([id, lbl]) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        const isActive = activeHbChapter === id;
        btn.className = isActive
          ? 'px-3.5 py-1.5 rounded-xl text-xs font-extrabold bg-amber-500 text-slate-950 shadow transition'
          : 'px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-slate-300 border border-slate-700 hover:border-amber-400/50 transition';
        btn.textContent = lbl;
        btn.addEventListener('click', () => {
          activeHbChapter = id;
          document.getElementById('hbSearchInput').value = '';
          renderHandbookTabs();
          renderHandbookContent();
        });
        tabsEl.appendChild(btn);
      });
    }

    function stripHtmlTags(h) {
      return String(h || '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    }

    function renderHandbookContent() {
      renderHandbookRecall();
      const q = (document.getElementById('hbSearchInput').value || '').trim().toLowerCase();
      const box = document.getElementById('hbContent');
      box.innerHTML = '';

      // Constants tab
      if (activeHbChapter === 'const' && !q) {
        renderConstantsTable(box, '');
        return;
      }
      if (activeHbChapter === 'const' && q) {
        renderConstantsTable(box, q);
        return;
      }

      const chaptersToShow = q ? ['ch1', 'ch2', 'ch3', 'ch4'] : [activeHbChapter];
      let matchedAny = false;

      chaptersToShow.forEach(chId => {
        const ch = HANDBOOK_DATA[chId];
        ch.sections.forEach(sec => {
          const filteredFormulas = q
            ? sec.formulas.filter(f => (f.label + ' ' + stripHtmlTags(f.html)).toLowerCase().includes(q))
            : sec.formulas;
          if (!filteredFormulas.length) return;
          matchedAny = true;

          const card = document.createElement('div');
          card.className = 'rounded-2xl bg-slate-900/90 border border-slate-800 p-4 sm:p-5';
          card.innerHTML = `
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3 pb-2 border-b border-slate-800/80">
              <h4 class="text-sm sm:text-base font-extrabold text-white">${escapeHtml(sec.name)}</h4>
              <span class="px-2.5 py-0.5 rounded-md text-[10px] font-bold bg-sky-500/15 text-sky-300 border border-sky-400/25">${escapeHtml(ch.title)}</span>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3 mb-3.5">
              ${filteredFormulas.map(f => `
                <div class="rounded-2xl bg-slate-950/90 border border-slate-800 hover:border-sky-400/60 px-4 py-3 flex flex-col justify-between gap-1.5 shadow-sm transition">
                  <span class="text-xs font-bold text-sky-300 leading-snug">${escapeHtml(f.label)}</span>
                  <div class="math-expr text-center py-1">${f.html}</div>
                </div>
              `).join('')}
            </div>
            <ul class="space-y-1.5 text-xs sm:text-[13px] text-slate-300 leading-relaxed list-disc pl-4">
              ${sec.notes.map(n => `<li>${n}</li>`).join('')}
            </ul>
          `;
          box.appendChild(card);
        });
      });

      if (q) {
        // Also search constants if query matches any constant
        const matchedConsts = PHYSICS_CONSTANTS.filter(c => (`${c.name} ${c.sym} ${c.val} ${c.unit}`).toLowerCase().includes(q));
        if (matchedConsts.length) {
          matchedAny = true;
          renderConstantsTable(box, q);
        }
      }

      if (!matchedAny) {
        box.innerHTML = `<p class="text-xs text-slate-400 text-center py-6">Không tìm thấy công thức hoặc hằng số khớp với "${escapeHtml(q)}".</p>`;
      }
    }

    function renderHandbookRecall() {
      const box = document.getElementById('hbRecall');
      if (!box) return;
      const chapterId = activeHbChapter === 'const' ? 'ch1' : activeHbChapter;
      const questions = PARTS.filter(p => p.chapter === chapterId).flatMap(p => p.questions.map(question => ({ part: p, question }))).slice(0, 3);
      box.innerHTML = `<div class="flex items-center justify-between gap-2 mb-2"><strong class="text-xs font-extrabold text-indigo-200">🧠 Tự kiểm tra nhanh · Active Recall</strong><span class="text-[10px] text-slate-400">Tự trả lời rồi mới mở gợi ý</span></div>${questions.length ? questions.map(({part, question}, index) => `<details class="group border-t border-indigo-300/10 py-2"><summary class="cursor-pointer list-none text-xs font-semibold text-slate-100">${index + 1}. ${escapeHtml(question.question)} <span class="ml-1 text-indigo-300">Mở gợi ý</span></summary><div class="mt-2 rounded-xl bg-slate-950/50 p-2.5 text-xs text-slate-300"><p><strong class="text-emerald-300">Đáp án:</strong> ${escapeHtml(question.options[question.correct] || '')}</p><p class="mt-1"><strong class="text-sky-300">Giải thích:</strong> ${escapeHtml(question.explanation || 'Đối chiếu công thức và điều kiện áp dụng trong phần ghi nhớ.')}</p><p class="mt-1 text-[10px] text-slate-500">${escapeHtml(part.title)}</p></div></details>`).join('') : '<p class="text-xs text-slate-400">Chương này chưa có câu hỏi tự kiểm tra.</p>'}`;
    }

    function renderConstantsTable(container, query) {
      const rows = PHYSICS_CONSTANTS.filter(c => !query || (`${c.name} ${c.sym} ${c.val} ${c.unit} ${c.tag}`).toLowerCase().includes(query));
      const wrap = document.createElement('div');
      wrap.className = 'rounded-2xl bg-slate-900/90 border border-slate-800 p-4 overflow-x-auto';
      wrap.innerHTML = `
        <h4 class="text-sm font-extrabold text-amber-300 mb-3">🔢 Bảng Hằng Số Vật Lý Thông Dụng</h4>
        <table class="w-full text-left text-xs">
          <thead>
            <tr class="text-slate-400 border-b border-slate-800">
              <th class="py-2 pr-3">Đại lượng</th>
              <th class="py-2 pr-3">Ký hiệu</th>
              <th class="py-2 pr-3">Giá trị</th>
              <th class="py-2 pr-3">Đơn vị</th>
              <th class="py-2 text-right">Chủ đề</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(c => `
              <tr class="border-b border-slate-800/60 hover:bg-slate-800/35">
                <td class="py-2 pr-3 font-semibold text-white">${escapeHtml(c.name)}</td>
                <td class="py-2 pr-3 font-serif italic font-bold text-sky-300 text-sm">${escapeHtml(c.sym)}</td>
                <td class="py-2 pr-3 font-bold text-amber-200">${escapeHtml(c.val)}</td>
                <td class="py-2 pr-3 text-slate-300">${escapeHtml(c.unit)}</td>
                <td class="py-2 text-right"><span class="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] font-bold">${escapeHtml(c.tag)}</span></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
      container.appendChild(wrap);
    }

    document.getElementById('openHandbookBtn').addEventListener('click', () => {
      activeHbGrade = selectedGrade || '11';
      const _hbFirst = CHAPTERS.find(c => c.id !== 'all' && (c.grade || '11') === activeHbGrade);
      if (_hbFirst) activeHbChapter = _hbFirst.id;
      renderHandbookTabs();
      renderHandbookContent();
      document.getElementById('handbookModal').classList.remove('hidden');
    });
    document.getElementById('closeHandbookBtn').addEventListener('click', () => {
      document.getElementById('handbookModal').classList.add('hidden');
    });
    document.getElementById('hbSearchInput').addEventListener('input', renderHandbookContent);
    document.getElementById('hbPracticeChapterBtn').addEventListener('click', () => {
      if (activeHbGrade && activeHbGrade !== selectedGrade) { selectedGrade = activeHbGrade; localStorage.setItem('vatly_selected_grade', selectedGrade); }
      document.getElementById('handbookModal').classList.add('hidden');
      const targetCh = activeHbChapter === 'const' ? 'ch1' : activeHbChapter;
      selectedChapterFilter = targetCh;
      currentBgTheme = targetCh;
      const firstInCh = PARTS.find(p => p.chapter === targetCh);
      if (firstInCh) selectedPartId = firstInCh.id;
      stopTimer();
      showScreen('startScreen');
      renderChapterTabs();
      renderParts();
      updateSelectedLeaderboard();
    });

    // =========================================================================
    // 14. INTERACTIVE VIRTUAL PHYSICS LAB
    // =========================================================================
    const VLAB_EXPS = [
      { id: 'optics', label: '🔭 Quang hình', title: 'Quang hình tương tác (Thấu kính, Gương phẳng, Khúc xạ)', desc: 'Chọn Thấu kính hội tụ, phân kì, Gương phẳng hoặc Khúc xạ ánh sáng để kéo vị trí vật, tiêu cự và góc tới.' },
      { id: 'vector_circle', label: '🎯 Vectơ quay', title: 'Vòng tròn lượng giác & Vectơ quay dao động điều hòa', desc: 'Kéo biên độ A và pha φ để thấy vectơ quay và hình chiếu li độ x = A·cos(φ) xuống trục Ox.' },
      { id: 'ch3_coulomb', label: '🧲 Đường sức điện-từ', title: 'Mô phỏng Đường sức điện trường & Từ trường', desc: 'Chọn cấu hình điện tích đơn, trái dấu, cùng dấu, 2 bản phẳng hoặc nam châm thẳng và thay đổi số đường sức.' },
      { id: 'free_body', label: '📦 Sơ đồ lực', title: 'Sơ đồ phân tích lực tác dụng lên vật', desc: 'Chọn tình huống vật trên mặt phẳng ngang, nghiêng hoặc treo dây và bật/tắt các vectơ lực P, N, Fms, T, F.' },
      { id: 'ch1_spring', label: '🌀 Con lắc lò xo', title: 'Mô phỏng Con lắc lò xo & Đồ thị x − t', desc: 'Thay đổi A, k, m để xem chu kì, vận tốc cực đại và cơ năng thay đổi theo thời gian thực.' },
      { id: 'ch2_wave', label: '🌊 Sóng trên dây', title: 'Sóng truyền trên dây (Đồ thị u − x)', desc: 'Đổi chiều truyền sóng và quan sát mũi tên vận tốc lên/xuống của phần tử dây tại điểm M.' },
      { id: 'ch2_young', label: '🌈 Khe Y-âng', title: 'Thí nghiệm giao thoa ánh sáng khe Y-âng', desc: 'Kéo bước sóng λ (380–760 nm), a và D để quan sát vân giao thoa đổi màu và co giãn trực tiếp.' },
      { id: 'ch4_ohm', label: '💡 Định luật Ôm', title: 'Mạch điện kín & Định luật Ôm toàn mạch', desc: 'Chỉnh E, r và biến trở R để xem tốc độ êlectron, độ sáng đèn và cực đại công suất khi R = r.' },
      { id: 'v_water_inter', label: '💧 Giao thoa nước', title: 'Thí nghiệm Giao thoa sóng nước (2 nguồn S₁, S₂)', desc: 'Quan sát vân cực đại - cực tiểu và các đường hypebol giao thoa khi thay đổi tần số f và khoảng cách S₁S₂.' },
      { id: 'v_resonance', label: '🔔 Cộng hưởng cơ', title: 'Dao động cưỡng bức & Hiện tượng cộng hưởng', desc: 'Thay đổi tần số ngoại lực f (f₀ = 1 Hz) và lực cản để xem biên độ tăng vọt tại đỉnh cộng hưởng trên đồ thị A(f).' },
      { id: 'v_standing', label: '🎸 Sóng dừng dây', title: 'Thí nghiệm Sóng dừng trên sợi dây (L = 1,2 m)', desc: 'Chỉnh tần số cần rung f để tạo các bó sóng ổn định, quan sát nút sóng và bụng sóng rõ nét.' },
      { id: 'v_sound_tube', label: '🔊 Ống cộng hưởng âm', title: 'Đo tốc độ truyền âm bằng ống cộng hưởng', desc: 'Kéo pít-tông thay đổi chiều dài cột khí L và quan sát đồ thị độ to đạt đỉnh tại các vị trí cộng hưởng âm.' },
      { id: 'v_rc_cap', label: '🔋 Nạp/Phóng tụ RC', title: 'Thí nghiệm Nạp điện & Phóng điện của tụ điện', desc: 'Gạt khóa K giữa vị trí 1 (Nạp điện) và 2 (Phóng điện) để xem đồng hồ U, I và đồ thị U(t), I(t) biến thiên theo hàm mũ.' },
      { id: 'v_archimedes', label: '⚓ Archimedes (L8)', title: 'Lớp 8 • Lực đẩy Archimedes & Sự nổi của vật', desc: 'Thay đổi khối lượng riêng của vật và chất lỏng để quan sát vật chìm, lơ lửng hay nổi và số chỉ lực kế.' },
      { id: 'v_lever', label: '⚖️ Đòn bẩy (L8)', title: 'Lớp 8 • Cân bằng Đòn bẩy & Moment lực', desc: 'Điều chỉnh lực F₁, F₂ và cánh tay đòn d₁, d₂ để kiểm nghiệm quy tắc cân bằng F₁·d₁ = F₂·d₂.' },
      { id: 'v_projectile', label: '🎯 Ném xiên (L10)', title: 'Lớp 10 • Chuyển động Ném ngang & Ném xiên', desc: 'Thay đổi vận tốc đầu v₀ và góc ném α để quan sát quỹ đạo parabol, tầm xa L và độ cao cực đại H.' },
      { id: 'v_ideal_gas', label: '💨 Khí lí tưởng (L12)', title: 'Lớp 12 • Khí lí tưởng (Định luật Boyle & Charles)', desc: 'Kéo pít-tông đổi thể tích V và chỉnh nhiệt độ T để quan sát chuyển động nhiệt phân tử & đồ thị p(V).' },
      { id: 'v_faraday', label: '⚡ Faraday (L9/12)', title: 'Lớp 9 & 12 • Cảm ứng điện từ Faraday', desc: 'Thay đổi tốc độ di chuyển nam châm qua ống dây và số vòng N để quan sát kim điện kế và độ sáng bóng đèn.' },
      { id: 'v_radioactive', label: '☢️ Phóng xạ (L12)', title: 'Lớp 12 • Phân rã phóng xạ & Chu kì bán rã T', desc: 'Quan sát 100 hạt nhân phân rã theo định luật hàm mũ N(t) = N₀·2^(−t/T) và đường cong phân rã.' },
      { id: 'v_density', label: '⚖️ Đo khối lượng riêng (L6)', title: 'Lớp 6 • Thực hành đo khối lượng riêng', desc: 'Thay đổi khối lượng và thể tích mẫu vật để tính khối lượng riêng, so sánh với nước và dự đoán vật nổi hay chìm.' },
      { id: 'v_sound_vibration', label: '🔊 Dao động âm (L7)', title: 'Lớp 7 • Âm cao, âm thấp và độ to', desc: 'Điều chỉnh tần số và biên độ dao động của nguồn âm để quan sát dạng sóng, độ cao và độ to của âm.' },
      { id: 'v_liquid_pressure', label: '🌊 Áp suất chất lỏng (L8)', title: 'Lớp 8 • Áp suất chất lỏng theo độ sâu', desc: 'Thay đổi độ sâu và khối lượng riêng chất lỏng để quan sát áp suất tăng theo độ sâu: p = ρgh.' },
      { id: 'v_series_parallel', label: '💡 Mạch nối tiếp/song song (L9)', title: 'Lớp 9 • Khảo sát mạch điện nối tiếp và song song', desc: 'Đổi cách mắc hai điện trở, thay đổi hiệu điện thế và điện trở để so sánh cường độ dòng điện trong mỗi mạch.' },
      { id: 'v_newton2', label: '🚗 Định luật II Newton (L10)', title: 'Lớp 10 • Khảo sát định luật II Newton', desc: 'Thay đổi lực kéo và khối lượng xe để quan sát gia tốc, kiểm nghiệm a = F/m trong điều kiện bỏ qua ma sát.' },
      { id: 'v_doppler', label: '🚑 Hiệu ứng Doppler (L11)', title: 'Lớp 11 • Hiệu ứng Doppler của sóng âm', desc: 'Điều chỉnh tần số nguồn và tốc độ chuyển động tương đối để so sánh âm nghe được phía trước và phía sau nguồn.' },
      { id: 'v_photoelectric', label: '☀️ Quang điện (L12)', title: 'Lớp 12 • Khảo sát hiện tượng quang điện', desc: 'Thay đổi bước sóng và công thoát để xác định điều kiện bật electron, động năng cực đại và hiệu điện thế hãm.' },
    ];

    const vlabParams = {
      // Optics
      opticsMode: 'converging', // converging | diverging | mirror | refraction
      optD: 18, optF: 10, optH: 4.5,
      refN1: 1.0, refN2: 1.33, refI: 45,
      // Vector circle
      vcA: 4, vcPhiDeg: 60, vcAutoSpin: false,
      // Field lines
      fieldMode: 'dipole', // pos | neg | dipole | same | plates | magnet
      fieldCount: 14, fieldArrows: true,
      // Free body
      fbScene: 'horizontal', // horizontal | inclined | hanging
      fbForces: { P: true, N: true, Fms: true, F: true, T: false, Fdh: false },
      // Core experiments
      amp: 6, k: 40, m: 0.4,
      wAmp: 36, wLambda: 140, wFreq: 1.2, wDir: 1,
      lambdaNm: 580, slitA: 1.0, distD: 2.0,
      emf: 12, rIn: 2, rOut: 4,
      // Additional curriculum experiments
      wiFreq: 20, wiDist: 6, wiShowHyper: true,
      resFreq: 0.8, resDamp: 0.25,
      stFreq: 15, stLen: 1.2,
      sndFreq: 500, sndL: 17,
      rcSwitch: 1, rcR: 1.0, rcC: 1000, rcClock: 0, rcV0: 0,
      archRhoObj: 800, archRhoLiq: 1000, archVol: 2.0,
      levF1: 40, levD1: 1.5, levF2: 30, levD2: 2.0,
      projV0: 25, projAng: 45, projH0: 0,
      gasV: 4.0, gasT: 300,
      farSpeed: 2.0, farTurns: 6,
      radHalfLife: 4.0, radClock: 0,
      densityMass: 250, densityVol: 100,
      soundAmp: 35, soundFreq: 440,
      liquidRho: 1000, liquidDepth: 2.0,
      circuitMode: 'series', circuitVoltage: 6, circuitR1: 4, circuitR2: 6,
      newtonForce: 8, newtonMass: 2,
      dopFreq: 500, dopSourceSpeed: 0, dopObserverSpeed: 0,
      photoLambda: 400, photoWorkFn: 2.2, photoIntensity: 50
    };

    let activeVlabId = 'optics';
    let vlabAnimId = null;
    let vlabTime = 0;

    function wavelengthToRgb(nm) {
      if (nm < 440) return '#8b5cf6';
      if (nm < 485) return '#3b82f6';
      if (nm < 510) return '#06b6d4';
      if (nm < 565) return '#22c55e';
      if (nm < 590) return '#eab308';
      if (nm < 625) return '#f97316';
      return '#ef4444';
    }

    function stopVlabAnim() {
      if (vlabAnimId) { cancelAnimationFrame(vlabAnimId); vlabAnimId = null; }
    }

    const VLAB_GRADE_GROUPS = [
      { id: 'all', label: 'Tất cả' },
      { id: '6-7', label: 'Lớp 6–7' },
      { id: '8',   label: 'Lớp 8' },
      { id: '9',   label: 'Lớp 9' },
      { id: '10',  label: 'Lớp 10' },
      { id: '11',  label: 'Lớp 11' },
      { id: '12',  label: 'Lớp 12' }
    ];

    // Chapter-grouped & textbook-lesson-ordered Virtual Labs per grade
    const VLAB_CURRICULUM_TREE = {
      '6-7': [
        { ch: 'L6 • Ch.1: Lực', items: [{ id: 'free_body', lbl: '1. 📦 Sơ đồ lực' }] },
        { ch: 'L6 • Ch.2: Đo lường', items: [{ id: 'v_density', lbl: '2. ⚖️ Khối lượng riêng' }] },
        { ch: 'L7 • Ch.2: Âm thanh', items: [{ id: 'v_sound_tube', lbl: '3. 🔊 Sóng âm & Cộng hưởng' }] },
        { ch: 'L7 • Ch.2: Dao động âm', items: [{ id: 'v_sound_vibration', lbl: '4. 🎵 Cao độ & độ to' }] },
        { ch: 'L7 • Ch.3: Ánh sáng & Từ', items: [{ id: 'optics', lbl: '5. 🔭 Gương phẳng & Phản xạ' }, { id: 'ch3_coulomb', lbl: '6. 🧲 Đường sức nam châm' }] }
      ],
      '8': [
        { ch: 'Ch.1: KLR & Áp suất', items: [{ id: 'v_archimedes', lbl: '1. ⚓ Lực đẩy Archimedes' }, { id: 'v_liquid_pressure', lbl: '2. 🌊 Áp suất chất lỏng' }] },
        { ch: 'Ch.2: Moment & Đòn bẩy', items: [{ id: 'v_lever', lbl: '3. ⚖️ Đòn bẩy cân bằng' }] },
        { ch: 'Ch.3: Điện học', items: [{ id: 'ch4_ohm', lbl: '4. 💡 Mạch điện cơ bản' }] }
      ],
      '9': [
        { ch: 'Ch.2: Quang hình', items: [{ id: 'optics', lbl: '1. 🔭 Khúc xạ & Thấu kính' }] },
        { ch: 'Ch.3: Điện & Cảm ứng', items: [{ id: 'ch4_ohm', lbl: '2. 💡 Định luật Ôm' }, { id: 'v_series_parallel', lbl: '3. 🔌 Mạch nối tiếp/song song' }, { id: 'v_faraday', lbl: '4. ⚡ Cảm ứng Faraday' }] }
      ],
      '10': [
        { ch: 'Ch.1: Động học', items: [{ id: 'v_projectile', lbl: '1. 🎯 Chuyển động ném' }] },
        { ch: 'Ch.2: Động lực học', items: [{ id: 'free_body', lbl: '2. 📦 Phân tích lực Newton' }] },
        { ch: 'Ch.2: Động lực học', items: [{ id: 'v_newton2', lbl: '3. 🚗 Định luật II Newton' }] },
        { ch: 'Ch.3: Moment lực', items: [{ id: 'v_lever', lbl: '4. ⚖️ Cân bằng Moment' }] }
      ],
      '11': [
        { ch: 'Ch.1: Dao động', items: [
          { id: 'vector_circle', lbl: '1. 🎯 Vectơ quay (B1–2)' },
          { id: 'ch1_spring', lbl: '2. 🌀 Con lắc lò xo (B3–5)' },
          { id: 'v_resonance', lbl: '3. 🔔 Cộng hưởng cơ (B6)' }
        ]},
        { ch: 'Ch.2: Sóng', items: [
          { id: 'ch2_wave', lbl: '4. 🌊 Sóng trên dây (B8)' },
          { id: 'v_water_inter', lbl: '5. 💧 Giao thoa nước (B12)' },
          { id: 'ch2_young', lbl: '6. 🌈 Khe Y-âng (B12)' },
          { id: 'v_standing', lbl: '7. 🎸 Sóng dừng dây (B13)' },
          { id: 'v_sound_tube', lbl: '8. 🔊 Ống cộng hưởng âm (B13)' },
          { id: 'v_doppler', lbl: '9. 🚑 Hiệu ứng Doppler' }
        ]},
        { ch: 'Ch.3: Điện trường', items: [
          { id: 'ch3_coulomb', lbl: '10. 🧲 Đường sức điện (B16)' },
          { id: 'v_rc_cap', lbl: '11. 🔋 Nạp/Phóng tụ RC (B21)' }
        ]},
        { ch: 'Ch.4: Dòng điện', items: [
          { id: 'ch4_ohm', lbl: '12. 💡 Định luật Ôm toàn mạch (B24)' }
        ]}
      ],
      '12': [
        { ch: 'Ch.2: Khí lí tưởng', items: [{ id: 'v_ideal_gas', lbl: '1. 💨 Boyle – Charles (B9–11)' }] },
        { ch: 'Ch.3: Từ trường', items: [{ id: 'ch3_coulomb', lbl: '2. 🧲 Đường sức từ (B14)' }, { id: 'v_faraday', lbl: '3. ⚡ Cảm ứng Faraday (B16)' }] },
        { ch: 'Ch.4: Vật lí hiện đại', items: [{ id: 'v_photoelectric', lbl: '4. ☀️ Hiện tượng quang điện' }, { id: 'v_radioactive', lbl: '5. ☢️ Phân rã phóng xạ (B23)' }] }
      ]
    };

    let activeVlabGrade = '11';

    function getVlabFlatIdsForGrade(gId) {
      if (gId === 'all') return VLAB_EXPS.map(e => e.id);
      const groups = VLAB_CURRICULUM_TREE[gId] || [];
      return groups.flatMap(grp => grp.items.map(it => it.id));
    }

    function renderVlabTabs() {
      const gEl = document.getElementById('vlabGradeTabs');
      if (gEl) {
        gEl.innerHTML = '';
        VLAB_GRADE_GROUPS.forEach(g => {
          const cnt = getVlabFlatIdsForGrade(g.id).length;
          const btn = document.createElement('button');
          btn.type = 'button';
          const isAct = activeVlabGrade === g.id;
          btn.className = isAct
            ? 'px-3 py-1 rounded-lg text-xs font-extrabold bg-[#d9411e] text-white border border-[#101828] shadow transition'
            : 'px-3 py-1 rounded-lg text-xs font-bold bg-slate-900 text-slate-300 border border-slate-700 hover:border-sky-400/60 transition';
          btn.textContent = `${g.label} (${cnt})`;
          btn.addEventListener('click', () => {
            activeVlabGrade = g.id;
            const ids = getVlabFlatIdsForGrade(activeVlabGrade);
            if (ids.length && !ids.includes(activeVlabId)) activeVlabId = ids[0];
            renderVlabTabs();
            renderVlabControls();
          });
          gEl.appendChild(btn);
        });
      }

      const el = document.getElementById('vlabTabs');
      el.innerHTML = '';
      el.className = 'space-y-2 mb-3.5 shrink-0';

      const validIds = getVlabFlatIdsForGrade(activeVlabGrade);
      if (validIds.length && !validIds.includes(activeVlabId)) activeVlabId = validIds[0];

      if (activeVlabGrade === 'all') {
        const wrap = document.createElement('div');
        wrap.className = 'flex flex-wrap gap-1.5';
        VLAB_EXPS.forEach(exp => {
          const btn = document.createElement('button');
          btn.type = 'button';
          const isActive = activeVlabId === exp.id;
          btn.className = isActive
            ? 'px-3 py-1.5 rounded-xl text-xs font-extrabold bg-[#164e87] text-white shadow transition'
            : 'px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-slate-300 border border-slate-700 hover:border-violet-400/50 transition';
          btn.textContent = exp.label;
          btn.addEventListener('click', () => {
            activeVlabId = exp.id;
            renderVlabTabs();
            renderVlabControls();
          });
          wrap.appendChild(btn);
        });
        el.appendChild(wrap);
      } else {
        const chapters = VLAB_CURRICULUM_TREE[activeVlabGrade] || [];
        chapters.forEach(group => {
          const row = document.createElement('div');
          row.className = 'flex flex-wrap items-center gap-1.5';
          const chTag = document.createElement('span');
          chTag.className = 'px-2 py-1 rounded-md text-[10.5px] font-extrabold uppercase tracking-wide bg-slate-800/90 text-amber-300 border border-slate-700 shrink-0';
          chTag.textContent = group.ch;
          row.appendChild(chTag);

          group.items.forEach(item => {
            const btn = document.createElement('button');
            btn.type = 'button';
            const isActive = activeVlabId === item.id;
            btn.className = isActive
              ? 'px-3 py-1 rounded-xl text-xs font-extrabold bg-[#164e87] text-white shadow transition'
              : 'px-3 py-1 rounded-xl text-xs font-bold bg-slate-900 text-slate-300 border border-slate-700 hover:border-sky-400/50 transition';
            btn.textContent = item.lbl;
            btn.addEventListener('click', () => {
              activeVlabId = item.id;
              renderVlabTabs();
              renderVlabControls();
            });
            row.appendChild(btn);
          });
          el.appendChild(row);
        });
      }

      const cur = VLAB_EXPS.find(e => e.id === activeVlabId) || VLAB_EXPS[0];
      document.getElementById('vlabTitle').textContent = cur.title;
      document.getElementById('vlabDesc').textContent = cur.desc;
    }

    function makeSliderRow(label, key, min, max, step, unit) {
      const val = vlabParams[key];
      const div = document.createElement('div');
      div.innerHTML = `
        <div class="flex justify-between text-xs mb-1">
          <span class="font-semibold text-slate-300">${label}</span>
          <span class="font-extrabold text-sky-300 val-out">${val} ${unit}</span>
        </div>
        <input type="range" min="${min}" max="${max}" step="${step}" value="${val}"
          class="w-full accent-violet-400 cursor-pointer" />
      `;
      const inp = div.querySelector('input');
      const out = div.querySelector('.val-out');
      inp.addEventListener('input', () => {
        vlabParams[key] = Number(inp.value);
        out.textContent = `${vlabParams[key]} ${unit}`;
        updateVlabReadouts();
      });
      return div;
    }

    function makeSelectRow(label, key, options, onChangeExtra) {
      const div = document.createElement('div');
      div.innerHTML = `
        <label class="block text-xs font-semibold text-slate-300 mb-1">${label}</label>
        <select class="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-bold">
          ${options.map(([v, t]) => `<option value="${v}" ${vlabParams[key] === v ? 'selected' : ''}>${t}</option>`).join('')}
        </select>
      `;
      div.querySelector('select').addEventListener('change', (e) => {
        vlabParams[key] = e.target.value;
        if (onChangeExtra) onChangeExtra();
        updateVlabReadouts();
      });
      return div;
    }

    function renderVlabControls() {
      const exp = VLAB_EXPS.find(e => e.id === activeVlabId) || VLAB_EXPS[0];
      document.getElementById('vlabTitle').textContent = exp.title;
      document.getElementById('vlabDesc').textContent = exp.desc;
      const box = document.getElementById('vlabControls');
      const fBox = document.getElementById('vlabFormulaBox');
      box.innerHTML = '';

      if (activeVlabId === 'optics') {
        box.appendChild(makeSelectRow('Tình huống quang hình', 'opticsMode', [
          ['converging', 'Thấu kính hội tụ'],
          ['diverging', 'Thấu kính phân kì'],
          ['mirror', 'Gương phẳng'],
          ['refraction', 'Khúc xạ ánh sáng (n₁·sin i = n₂·sin r)']
        ], () => renderVlabControls()));
        if (vlabParams.opticsMode === 'refraction') {
          box.appendChild(makeSliderRow('Chiết suất n₁ (môi trường tới)', 'refN1', 1.0, 2.42, 0.01, ''));
          box.appendChild(makeSliderRow('Chiết suất n₂ (môi trường khúc xạ)', 'refN2', 1.0, 2.42, 0.01, ''));
          box.appendChild(makeSliderRow('Góc tới i', 'refI', 5, 85, 1, '°'));
          const presets = document.createElement('div');
          presets.className = 'flex flex-wrap gap-1.5';
          [['Khí→Nước', 1.0, 1.33], ['Khí→Thủy tinh', 1.0, 1.5], ['Nước→Khí (PXTP)', 1.33, 1.0], ['Khí→Kim cương', 1.0, 2.42]].forEach(([lbl, a, b]) => {
            const pb = document.createElement('button');
            pb.type = 'button';
            pb.className = 'px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-sky-500/25 text-[11px] font-bold text-sky-200 border border-slate-700';
            pb.textContent = lbl;
            pb.addEventListener('click', () => { vlabParams.refN1 = a; vlabParams.refN2 = b; renderVlabControls(); });
            presets.appendChild(pb);
          });
          box.appendChild(presets);
          fBox.innerHTML = `<div class="math-expr justify-center"><i>n</i><sub>1</sub>·sin <i>i</i> = <i>n</i><sub>2</sub>·sin <i>r</i></div>`;
        } else {
          box.appendChild(makeSliderRow('Khoảng cách vật d', 'optD', 3, 30, 0.5, 'cm'));
          if (vlabParams.opticsMode !== 'mirror') {
            box.appendChild(makeSliderRow('Độ lớn tiêu cự |f|', 'optF', 5, 16, 0.5, 'cm'));
          }
          box.appendChild(makeSliderRow('Chiều cao vật AB', 'optH', 2, 7, 0.5, 'cm'));
          fBox.innerHTML = vlabParams.opticsMode === 'mirror'
            ? `<div class="math-expr justify-center"><i>AH</i> = <i>A'H</i> &nbsp;|&nbsp; <i>i</i> = <i>i'</i></div>`
            : `<div class="math-expr justify-center"><span class="math-frac"><span class="math-num">1</span><span class="math-den"><i>f</i></span></span> = <span class="math-frac"><span class="math-num">1</span><span class="math-den"><i>d</i></span></span> + <span class="math-frac"><span class="math-num">1</span><span class="math-den"><i>d'</i></span></span> &nbsp;|&nbsp; <i>k</i> = −<span class="math-frac"><span class="math-num"><i>d'</i></span><span class="math-den"><i>d</i></span></span></div>`;
        }
      } else if (activeVlabId === 'vector_circle') {
        box.appendChild(makeSliderRow('Biên độ A', 'vcA', 2, 8, 0.5, 'cm'));
        box.appendChild(makeSliderRow('Góc pha φ', 'vcPhiDeg', -180, 180, 5, '°'));
        const spinBtn = document.createElement('button');
        spinBtn.type = 'button';
        spinBtn.className = 'w-full py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-200 border border-sky-400/35 text-xs font-extrabold';
        spinBtn.textContent = vlabParams.vcAutoSpin ? '⏸ Dừng quay vectơ' : '▶ Cho vectơ tự quay đều (ω)';
        spinBtn.addEventListener('click', () => { vlabParams.vcAutoSpin = !vlabParams.vcAutoSpin; renderVlabControls(); });
        box.appendChild(spinBtn);
        fBox.innerHTML = `<div class="math-expr justify-center"><i>x</i> = <i>A</i>·cos(<i>φ</i>)</div>`;
      } else if (activeVlabId === 'ch3_coulomb') {
        box.appendChild(makeSelectRow('Cấu hình đường sức', 'fieldMode', [
          ['dipole', 'Hai điện tích trái dấu (+ và −)'],
          ['same', 'Hai điện tích cùng dấu (+ và +)'],
          ['pos', 'Điện tích dương cô lập (+)'],
          ['neg', 'Điện tích âm cô lập (−)'],
          ['plates', 'Hai bản phẳng tích điện trái dấu'],
          ['magnet', 'Nam châm thẳng (Bắc N − Nam S)']
        ]));
        box.appendChild(makeSliderRow('Số đường sức', 'fieldCount', 6, 20, 2, 'đường'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>E</i> = <i>k</i><span class="math-frac"><span class="math-num">|<i>Q</i>|</span><span class="math-den"><i>εr</i><sup>2</sup></span></span></div>`;
      } else if (activeVlabId === 'free_body') {
        box.appendChild(makeSelectRow('Tình huống vật lý', 'fbScene', [
          ['horizontal', 'Vật trên mặt phẳng ngang'],
          ['inclined', 'Vật trên mặt phẳng nghiêng'],
          ['hanging', 'Vật treo bằng dây']
        ]));
        const grid = document.createElement('div');
        grid.className = 'grid grid-cols-3 gap-1.5';
        [['P', 'Trọng lực P'], ['N', 'Phản lực N'], ['Fms', 'Ma sát Fms'], ['F', 'Lực kéo F'], ['T', 'Căng dây T'], ['Fdh', 'Đàn hồi Fđh']].forEach(([k, lbl]) => {
          const b = document.createElement('button');
          b.type = 'button';
          const on = !!vlabParams.fbForces[k];
          b.className = on
            ? 'px-2 py-1.5 rounded-lg bg-emerald-500/25 text-emerald-200 border border-emerald-400/40 text-[11px] font-bold'
            : 'px-2 py-1.5 rounded-lg bg-slate-950 text-slate-400 border border-slate-700 text-[11px] font-semibold';
          b.textContent = (on ? '✓ ' : '+ ') + lbl;
          b.addEventListener('click', () => { vlabParams.fbForces[k] = !vlabParams.fbForces[k]; renderVlabControls(); });
          grid.appendChild(b);
        });
        box.appendChild(grid);
        fBox.innerHTML = `<div class="math-expr justify-center"><i>F⃗</i><sub>hl</sub> = <i>P⃗</i> + <i>N⃗</i> + <i>F⃗</i><sub>ms</sub> + <i>F⃗</i> = <i>m</i>·<i>a⃗</i></div>`;
      } else if (activeVlabId === 'ch1_spring') {
        box.appendChild(makeSliderRow('Biên độ A', 'amp', 2, 10, 0.5, 'cm'));
        box.appendChild(makeSliderRow('Độ cứng lò xo k', 'k', 10, 100, 5, 'N/m'));
        box.appendChild(makeSliderRow('Khối lượng vật m', 'm', 0.1, 2.0, 0.1, 'kg'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>ω</i> = <span class="math-sqrt">√<span class="math-rad"><span class="math-frac"><span class="math-num"><i>k</i></span><span class="math-den"><i>m</i></span></span></span></span> &nbsp;|&nbsp; <i>T</i> = <span class="math-frac"><span class="math-num">2π</span><span class="math-den"><i>ω</i></span></span></div>`;
      } else if (activeVlabId === 'ch2_wave') {
        box.appendChild(makeSliderRow('Biên độ sóng A', 'wAmp', 16, 54, 2, 'px'));
        box.appendChild(makeSliderRow('Bước sóng λ', 'wLambda', 90, 220, 10, 'px'));
        box.appendChild(makeSliderRow('Tần số f', 'wFreq', 0.5, 2.5, 0.1, 'Hz'));
        const dirBtn = document.createElement('button');
        dirBtn.type = 'button';
        dirBtn.className = 'w-full py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/35 text-xs font-extrabold';
        dirBtn.textContent = vlabParams.wDir === 1 ? 'Chiều truyền: Trái → Phải (Bấm để đảo)' : 'Chiều truyền: Phải → Trái (Bấm để đảo)';
        dirBtn.addEventListener('click', () => { vlabParams.wDir *= -1; renderVlabControls(); });
        box.appendChild(dirBtn);
        fBox.innerHTML = `<div class="math-expr justify-center"><i>λ</i> = <i>v</i>·<i>T</i> = <span class="math-frac"><span class="math-num"><i>v</i></span><span class="math-den"><i>f</i></span></span></div>`;
      } else if (activeVlabId === 'ch2_young') {
        box.appendChild(makeSliderRow('Bước sóng λ', 'lambdaNm', 380, 760, 10, 'nm'));
        box.appendChild(makeSliderRow('Khoảng cách 2 khe a', 'slitA', 0.5, 2.5, 0.1, 'mm'));
        box.appendChild(makeSliderRow('Khoảng cách màn D', 'distD', 1.0, 3.5, 0.1, 'm'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>i</i> = <span class="math-frac"><span class="math-num"><i>λD</i></span><span class="math-den"><i>a</i></span></span> &nbsp;|&nbsp; <i>x</i><sub>s</sub> = <i>k</i>·<i>i</i></div>`;
      } else if (activeVlabId === 'ch4_ohm') {
        box.appendChild(makeSliderRow('Suất điện động E', 'emf', 3, 24, 1, 'V'));
        box.appendChild(makeSliderRow('Điện trở trong r', 'rIn', 1, 6, 0.5, 'Ω'));
        box.appendChild(makeSliderRow('Biến trở mạch ngoài R', 'rOut', 0.5, 12, 0.5, 'Ω'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>I</i> = <span class="math-frac"><span class="math-num"><i>E</i></span><span class="math-den"><i>R</i> + <i>r</i></span></span> &nbsp;|&nbsp; <i>P</i> = <i>R</i>·<i>I</i><sup>2</sup></div>`;
      } else if (activeVlabId === 'v_water_inter') {
        box.appendChild(makeSliderRow('Tần số 2 nguồn f', 'wiFreq', 10, 35, 1, 'Hz'));
        box.appendChild(makeSliderRow('Khoảng cách S₁S₂', 'wiDist', 3, 10, 0.5, 'cm'));
        const hypBtn = document.createElement('button');
        hypBtn.type = 'button';
        hypBtn.className = 'w-full py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-400/35 text-xs font-extrabold';
        hypBtn.textContent = vlabParams.wiShowHyper ? '✓ Đang hiện đường cực đại (Bấm để ẩn)' : '+ Hiện đường cực đại hypebol';
        hypBtn.addEventListener('click', () => { vlabParams.wiShowHyper = !vlabParams.wiShowHyper; renderVlabControls(); });
        box.appendChild(hypBtn);
        fBox.innerHTML = `<div class="math-expr justify-center"><i>λ</i> = <span class="math-frac"><span class="math-num"><i>v</i></span><span class="math-den"><i>f</i></span></span> &nbsp;|&nbsp; <i>d</i><sub>2</sub> − <i>d</i><sub>1</sub> = <i>kλ</i></div>`;
      } else if (activeVlabId === 'v_resonance') {
        box.appendChild(makeSliderRow('Tần số lực cưỡng bức f (f₀ = 1 Hz)', 'resFreq', 0.2, 2.0, 0.05, 'Hz'));
        box.appendChild(makeSliderRow('Hệ số lực cản', 'resDamp', 0.12, 0.65, 0.05, ''));
        fBox.innerHTML = `<div class="math-expr justify-center">Cộng hưởng khi <i>f</i> = <i>f</i><sub>0</sub> = 1,0 Hz ⇒ <i>A</i><sub>max</sub></div>`;
      } else if (activeVlabId === 'v_standing') {
        box.appendChild(makeSliderRow('Tần số cần rung f', 'stFreq', 5, 35, 5, 'Hz'));
        box.appendChild(makeSliderRow('Chiều dài dây L', 'stLen', 0.8, 1.6, 0.2, 'm'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>L</i> = <i>k</i>·<span class="math-frac"><span class="math-num"><i>λ</i></span><span class="math-den">2</span></span> &nbsp;(<i>k</i> bó sóng, <i>k</i>+1 nút)</div>`;
      } else if (activeVlabId === 'v_sound_tube') {
        box.appendChild(makeSliderRow('Vị trí pít-tông L', 'sndL', 2, 78, 1, 'cm'));
        box.appendChild(makeSliderRow('Tần số loa phát f', 'sndFreq', 350, 750, 50, 'Hz'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>v</i> = 2<i>f</i>·Δ<i>L</i> ≈ 340 m/s</div>`;
      } else if (activeVlabId === 'v_rc_cap') {
        const swRow = document.createElement('div');
        swRow.className = 'grid grid-cols-2 gap-2';
        const b1 = document.createElement('button');
        b1.type = 'button';
        b1.className = vlabParams.rcSwitch === 1
          ? 'py-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs shadow'
          : 'py-2 rounded-xl bg-slate-950 text-slate-300 border border-slate-700 font-bold text-xs';
        b1.textContent = '⚡ Khóa K → 1 (Nạp điện)';
        const b2 = document.createElement('button');
        b2.type = 'button';
        b2.className = vlabParams.rcSwitch === 2
          ? 'py-2 rounded-xl bg-rose-500 text-white font-extrabold text-xs shadow'
          : 'py-2 rounded-xl bg-slate-950 text-slate-300 border border-slate-700 font-bold text-xs';
        b2.textContent = '🔋 Khóa K → 2 (Phóng điện)';
        b1.addEventListener('click', () => { vlabParams.rcSwitch = 1; vlabParams.rcClock = 0; renderVlabControls(); });
        b2.addEventListener('click', () => { vlabParams.rcSwitch = 2; vlabParams.rcClock = 0; renderVlabControls(); });
        swRow.appendChild(b1); swRow.appendChild(b2);
        box.appendChild(swRow);
        box.appendChild(makeSliderRow('Điện trở R', 'rcR', 0.5, 3.0, 0.5, 'kΩ'));
        box.appendChild(makeSliderRow('Điện dung tụ C', 'rcC', 500, 2000, 250, 'µF'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>τ</i> = <i>R</i>·<i>C</i> &nbsp;|&nbsp; <i>U</i><sub>nạp</sub> = <i>E</i>(1 − <i>e</i><sup>−<i>t</i>/<i>τ</i></sup>)</div>`;
      } else if (activeVlabId === 'v_archimedes') {
        box.appendChild(makeSliderRow('KLR vật ρ_vật', 'archRhoObj', 300, 2500, 100, 'kg/m³'));
        box.appendChild(makeSliderRow('KLR chất lỏng ρ_lỏng', 'archRhoLiq', 700, 1400, 50, 'kg/m³'));
        box.appendChild(makeSliderRow('Thể tích vật V', 'archVol', 1.0, 5.0, 0.5, 'dm³'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>F</i><sub>A</sub> = <i>d</i>·<i>V</i><sub>chìm</sub> = <i>ρ</i><sub>lỏng</sub><i>gV</i><sub>chìm</sub></div>`;
      } else if (activeVlabId === 'v_lever') {
        box.appendChild(makeSliderRow('Lực bên trái F₁', 'levF1', 10, 100, 5, 'N'));
        box.appendChild(makeSliderRow('Cánh tay đòn d₁', 'levD1', 0.5, 3.0, 0.25, 'm'));
        box.appendChild(makeSliderRow('Lực bên phải F₂', 'levF2', 10, 100, 5, 'N'));
        box.appendChild(makeSliderRow('Cánh tay đòn d₂', 'levD2', 0.5, 3.0, 0.25, 'm'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>M</i><sub>1</sub> = <i>F</i><sub>1</sub><i>d</i><sub>1</sub> &nbsp;?&nbsp; <i>M</i><sub>2</sub> = <i>F</i><sub>2</sub><i>d</i><sub>2</sub></div>`;
      } else if (activeVlabId === 'v_projectile') {
        box.appendChild(makeSliderRow('Vận tốc đầu v₀', 'projV0', 10, 40, 1, 'm/s'));
        box.appendChild(makeSliderRow('Góc ném α', 'projAng', 0, 80, 5, '°'));
        box.appendChild(makeSliderRow('Độ cao ban đầu h₀', 'projH0', 0, 30, 2, 'm'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>x</i> = (<i>v</i><sub>0</sub>cos<i>α</i>)<i>t</i> &nbsp;|&nbsp; <i>y</i> = <i>h</i><sub>0</sub> + (<i>v</i><sub>0</sub>sin<i>α</i>)<i>t</i> − ½<i>gt</i>²</div>`;
      } else if (activeVlabId === 'v_ideal_gas') {
        box.appendChild(makeSliderRow('Thể tích xi-lanh V', 'gasV', 1.5, 8.0, 0.5, 'lít'));
        box.appendChild(makeSliderRow('Nhiệt độ tuyệt đối T', 'gasT', 200, 600, 20, 'K'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>p</i>·<i>V</i> = <i>n</i>·<i>R</i>·<i>T</i> &nbsp; (<i>n</i> = 0,2 mol)</div>`;
      } else if (activeVlabId === 'v_faraday') {
        box.appendChild(makeSliderRow('Tốc độ nam châm', 'farSpeed', 0, 5, 0.5, 'x'));
        box.appendChild(makeSliderRow('Số vòng cuộn dây N', 'farTurns', 3, 12, 1, 'vòng'));
        fBox.innerHTML = `<div class="math-expr justify-center">|<i>e</i><sub>c</sub>| = <i>N</i> · |Δ<i>Φ</i> / Δ<i>t</i>|</div>`;
      } else if (activeVlabId === 'v_radioactive') {
        box.appendChild(makeSliderRow('Chu kì bán rã T', 'radHalfLife', 2, 10, 1, 's'));
        const resetBtn = document.createElement('button');
        resetBtn.type = 'button';
        resetBtn.className = 'w-full py-2 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs shadow';
        resetBtn.textContent = '🔄 Bắt đầu lại mẫu 100 hạt nhân';
        resetBtn.addEventListener('click', () => { vlabParams.radClock = 0; updateVlabReadouts(); });
        box.appendChild(resetBtn);
        fBox.innerHTML = `<div class="math-expr justify-center"><i>N</i>(<i>t</i>) = <i>N</i><sub>0</sub> · 2<sup>−<i>t</i>/<i>T</i></sup></div>`;
      } else if (activeVlabId === 'v_density') {
        box.appendChild(makeSliderRow('Khối lượng mẫu m', 'densityMass', 50, 500, 10, 'g'));
        box.appendChild(makeSliderRow('Thể tích mẫu V', 'densityVol', 20, 200, 5, 'cm³'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>ρ</i> = <span class="math-frac"><span class="math-num"><i>m</i></span><span class="math-den"><i>V</i></span></span> &nbsp;|&nbsp; đơn vị: g/cm³</div>`;
      } else if (activeVlabId === 'v_sound_vibration') {
        box.appendChild(makeSliderRow('Biên độ dao động', 'soundAmp', 5, 60, 5, '%'));
        box.appendChild(makeSliderRow('Tần số âm f', 'soundFreq', 100, 1000, 50, 'Hz'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>T</i> = <span class="math-frac"><span class="math-num">1</span><span class="math-den"><i>f</i></span></span> &nbsp;|&nbsp; <i>λ</i> = <span class="math-frac"><span class="math-num"><i>v</i></span><span class="math-den"><i>f</i></span></span> &nbsp;(<i>v</i> ≈ 340 m/s)</div>`;
      } else if (activeVlabId === 'v_liquid_pressure') {
        box.appendChild(makeSliderRow('Khối lượng riêng ρ', 'liquidRho', 700, 1300, 50, 'kg/m³'));
        box.appendChild(makeSliderRow('Độ sâu h', 'liquidDepth', 0.5, 5, 0.5, 'm'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>p</i> = <i>ρgh</i> &nbsp;|&nbsp; <i>g</i> ≈ 10 m/s²</div>`;
      } else if (activeVlabId === 'v_series_parallel') {
        box.appendChild(makeSelectRow('Cách mắc', 'circuitMode', [
          ['series', 'Nối tiếp'],
          ['parallel', 'Song song']
        ], () => renderVlabControls()));
        box.appendChild(makeSliderRow('Hiệu điện thế nguồn U', 'circuitVoltage', 3, 12, 1, 'V'));
        box.appendChild(makeSliderRow('Điện trở R₁', 'circuitR1', 2, 20, 1, 'Ω'));
        box.appendChild(makeSliderRow('Điện trở R₂', 'circuitR2', 2, 20, 1, 'Ω'));
        fBox.innerHTML = vlabParams.circuitMode === 'series'
          ? `<div class="math-expr justify-center"><i>R</i><sub>tđ</sub> = <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> &nbsp;|&nbsp; <i>I</i> = <span class="math-frac"><span class="math-num"><i>U</i></span><span class="math-den"><i>R</i><sub>tđ</sub></span></span></div>`
          : `<div class="math-expr justify-center"><span class="math-frac"><span class="math-num">1</span><span class="math-den"><i>R</i><sub>tđ</sub></span></span> = <span class="math-frac"><span class="math-num">1</span><span class="math-den"><i>R</i><sub>1</sub></span></span> + <span class="math-frac"><span class="math-num">1</span><span class="math-den"><i>R</i><sub>2</sub></span></span></div>`;
      } else if (activeVlabId === 'v_newton2') {
        box.appendChild(makeSliderRow('Lực kéo tổng hợp F', 'newtonForce', 1, 20, 1, 'N'));
        box.appendChild(makeSliderRow('Khối lượng xe m', 'newtonMass', 0.5, 5, 0.5, 'kg'));
        fBox.innerHTML = `<div class="math-expr justify-center">Σ<i>F</i> = <i>ma</i> &nbsp;|&nbsp; <i>a</i> = <span class="math-frac"><span class="math-num"><i>F</i></span><span class="math-den"><i>m</i></span></span> &nbsp;(bỏ qua ma sát)</div>`;
      } else if (activeVlabId === 'v_doppler') {
        box.appendChild(makeSliderRow('Tần số nguồn f', 'dopFreq', 200, 1000, 50, 'Hz'));
        box.appendChild(makeSliderRow('Tốc độ nguồn tiến về người nghe', 'dopSourceSpeed', 0, 100, 5, 'm/s'));
        box.appendChild(makeSliderRow('Tốc độ người nghe tiến về nguồn', 'dopObserverSpeed', 0, 30, 2.5, 'm/s'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>f'</i> = <i>f</i>·<span class="math-frac"><span class="math-num"><i>v</i> + <i>v</i><sub>o</sub></span><span class="math-den"><i>v</i> − <i>v</i><sub>s</sub></span></span> &nbsp;(<i>v</i> ≈ 340 m/s)</div>`;
      } else if (activeVlabId === 'v_photoelectric') {
        box.appendChild(makeSliderRow('Bước sóng ánh sáng λ', 'photoLambda', 200, 700, 10, 'nm'));
        box.appendChild(makeSliderRow('Công thoát kim loại A', 'photoWorkFn', 1.5, 4, 0.1, 'eV'));
        box.appendChild(makeSliderRow('Cường độ ánh sáng', 'photoIntensity', 0, 100, 10, '%'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>ε</i> = <span class="math-frac"><span class="math-num">1240</span><span class="math-den"><i>λ</i> (nm)</span></span> &nbsp;|&nbsp; <i>W</i><sub>đ max</sub> = <i>ε</i> − <i>A</i></div>`;
      }
      updateVlabReadouts();
    }

    function updateVlabReadouts() {
      const box = document.getElementById('vlabReadouts');
      let cards = [];
      if (activeVlabId === 'optics') {
        if (vlabParams.opticsMode === 'refraction') {
          const sinR = (vlabParams.refN1 / vlabParams.refN2) * Math.sin(vlabParams.refI * Math.PI / 180);
          const tir = Math.abs(sinR) > 1;
          const rDeg = tir ? 'PXTP!' : `${(Math.asin(sinR) * 180 / Math.PI).toFixed(1)}°`;
          cards = [
            ['Chiết suất n₁', vlabParams.refN1.toFixed(2), 'text-sky-300'],
            ['Chiết suất n₂', vlabParams.refN2.toFixed(2), 'text-emerald-400'],
            ['Góc tới i', `${vlabParams.refI}°`, 'text-amber-300'],
            ['Góc khúc xạ r', rDeg, tir ? 'text-rose-400' : 'text-violet-300']
          ];
        } else if (vlabParams.opticsMode === 'mirror') {
          cards = [
            ['Khoảng cách AH', `${vlabParams.optD} cm`, 'text-sky-300'],
            ["Khoảng cách ảnh A'H", `${vlabParams.optD} cm`, 'text-emerald-400'],
            ["Chiều cao A'B'", `${vlabParams.optH} cm`, 'text-amber-300'],
            ['Tính chất ảnh', 'Ảnh ảo, cùng chiều', 'text-violet-300']
          ];
        } else {
          const f = vlabParams.opticsMode === 'converging' ? vlabParams.optF : -vlabParams.optF;
          const d = vlabParams.optD;
          const dp = Math.abs(d - f) < 0.05 ? Infinity : (d * f) / (d - f);
          const k = !isFinite(dp) ? Infinity : -dp / d;
          cards = [
            ['Vị trí vật d', `${d.toFixed(1)} cm`, 'text-sky-300'],
            ['Tiêu cự f', `${f.toFixed(1)} cm`, 'text-amber-300'],
            ["Vị trí ảnh d'", isFinite(dp) ? `${dp.toFixed(1)} cm` : '∞ (ở vô cực)', dp < 0 ? 'text-violet-300' : 'text-emerald-400'],
            ['Độ phóng đại k', isFinite(k) ? k.toFixed(2) : '∞', k < 0 ? 'text-rose-300' : 'text-emerald-300']
          ];
        }
      } else if (activeVlabId === 'vector_circle') {
        const rad = vlabParams.vcPhiDeg * Math.PI / 180;
        const x = vlabParams.vcA * Math.cos(rad);
        cards = [
          ['Biên độ A', `${vlabParams.vcA} cm`, 'text-sky-300'],
          ['Pha φ (độ)', `${Math.round(vlabParams.vcPhiDeg)}°`, 'text-amber-300'],
          ['Pha φ (rad)', `${(rad / Math.PI).toFixed(2)}π`, 'text-violet-300'],
          ['Li độ x = A·cosφ', `${x.toFixed(2)} cm`, 'text-emerald-400']
        ];
      } else if (activeVlabId === 'ch3_coulomb') {
        const names = { dipole: 'Trái dấu (+/−)', same: 'Cùng dấu (+/+)', pos: 'Đ.tích dương (+)', neg: 'Đ.tích âm (−)', plates: '2 bản phẳng', magnet: 'Nam châm N−S' };
        cards = [
          ['Cấu hình', names[vlabParams.fieldMode] || '', 'text-sky-300'],
          ['Số đường sức', `${vlabParams.fieldCount}`, 'text-amber-300'],
          ['Đặc điểm', vlabParams.fieldMode === 'magnet' ? 'Đường cong kín' : 'Không khép kín', 'text-emerald-400'],
          ['Chiều đường sức', vlabParams.fieldMode === 'magnet' ? 'Ra Bắc vào Nam' : 'Ra (+) vào (−)', 'text-violet-300']
        ];
      } else if (activeVlabId === 'free_body') {
        const activeList = Object.keys(vlabParams.fbForces).filter(k => vlabParams.fbForces[k]);
        cards = [
          ['Số lực đang vẽ', `${activeList.length} lực`, 'text-emerald-400'],
          ['Các lực', activeList.join(', ') || 'Chưa chọn', 'text-sky-300'],
          ['Định luật II Newton', 'F⃗_hl = m·a⃗', 'text-amber-300'],
          ['Cân bằng', 'ΣF⃗ = 0⃗', 'text-violet-300']
        ];
      } else if (activeVlabId === 'ch1_spring') {
        const w = Math.sqrt(vlabParams.k / vlabParams.m);
        const T = (2 * Math.PI) / w;
        const vmax = w * vlabParams.amp;
        const W = 0.5 * vlabParams.k * Math.pow(vlabParams.amp / 100, 2);
        cards = [
          ['Tần số góc ω', `${w.toFixed(1)} rad/s`, 'text-emerald-400'],
          ['Chu kì T', `${T.toFixed(2)} s`, 'text-sky-300'],
          ['v_max', `${vmax.toFixed(1)} cm/s`, 'text-amber-300'],
          ['Cơ năng W', `${(W * 1000).toFixed(1)} mJ`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'ch2_wave') {
        const v = (vlabParams.wLambda * vlabParams.wFreq).toFixed(0);
        const T = (1 / vlabParams.wFreq).toFixed(2);
        cards = [
          ['Chiều truyền', vlabParams.wDir === 1 ? 'Trái → Phải' : 'Phải → Trái', 'text-amber-300'],
          ['Chu kì T', `${T} s`, 'text-sky-300'],
          ['Tốc độ v', `${v} px/s`, 'text-emerald-400'],
          ['Quy tắc M', 'Sườn trước LÊN', 'text-violet-300']
        ];
      } else if (activeVlabId === 'ch2_young') {
        const lamUm = vlabParams.lambdaNm / 1000;
        const iMm = (lamUm * vlabParams.distD) / vlabParams.slitA;
        cards = [
          ['Khoảng vân i', `${iMm.toFixed(2)} mm`, 'text-emerald-400'],
          ['Vân sáng bậc 2', `${(2 * iMm).toFixed(2)} mm`, 'text-sky-300'],
          ['Vân tối thứ 1', `${(0.5 * iMm).toFixed(2)} mm`, 'text-amber-300'],
          ['Bước sóng λ', `${vlabParams.lambdaNm} nm`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'ch4_ohm') {
        const I = vlabParams.emf / (vlabParams.rOut + vlabParams.rIn);
        const U = vlabParams.emf - I * vlabParams.rIn;
        const P = vlabParams.rOut * I * I;
        const H = (vlabParams.rOut / (vlabParams.rOut + vlabParams.rIn)) * 100;
        const isPmax = Math.abs(vlabParams.rOut - vlabParams.rIn) < 0.01;
        cards = [
          ['Cường độ I', `${I.toFixed(2)} A`, 'text-sky-300'],
          ['Hiệu điện thế U', `${U.toFixed(2)} V`, 'text-emerald-400'],
          ['Công suất P', `${P.toFixed(1)} W${isPmax ? ' (MAX!)' : ''}`, isPmax ? 'text-amber-300' : 'text-violet-300'],
          ['Hiệu suất H', `${H.toFixed(0)}%`, 'text-rose-300']
        ];
      } else if (activeVlabId === 'v_water_inter') {
        const vWater = 30; // cm/s
        const lam = vWater / vlabParams.wiFreq;
        const maxK = Math.floor(vlabParams.wiDist / lam);
        const numMax = 2 * maxK + 1;
        cards = [
          ['Tốc độ v', '30 cm/s', 'text-sky-300'],
          ['Bước sóng λ', `${lam.toFixed(2)} cm`, 'text-emerald-400'],
          ['S₁S₂', `${vlabParams.wiDist} cm`, 'text-amber-300'],
          ['Số cực đại S₁S₂', `${numMax} đường`, 'text-rose-300']
        ];
      } else if (activeVlabId === 'v_resonance') {
        const f = vlabParams.resFreq, f0 = 1.0, g = vlabParams.resDamp;
        const A = 1.4 / Math.sqrt(Math.pow(f0 * f0 - f * f, 2) + Math.pow(g * f, 2));
        const isRes = Math.abs(f - f0) < 0.06;
        cards = [
          ['Tần số ngoại lực f', `${f.toFixed(2)} Hz`, 'text-sky-300'],
          ['Tần số riêng f₀', '1.00 Hz', 'text-amber-300'],
          ['Biên độ A', `${Math.min(12, A).toFixed(1)} cm`, isRes ? 'text-rose-400' : 'text-emerald-400'],
          ['Trạng thái', isRes ? '🔥 CỘNG HƯỞNG!' : 'Cưỡng bức', isRes ? 'text-amber-300' : 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_standing') {
        const kB = Math.max(1, Math.round(vlabParams.stFreq / 5));
        const lam = (2 * vlabParams.stLen) / kB;
        cards = [
          ['Số bó sóng (bụng)', `${kB} bụng`, 'text-emerald-400'],
          ['Số nút sóng', `${kB + 1} nút`, 'text-sky-300'],
          ['Bước sóng λ', `${lam.toFixed(2)} m`, 'text-amber-300'],
          ['Chiều dài dây L', `${vlabParams.stLen} m`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_sound_tube') {
        const lamCm = (34000 / vlabParams.sndFreq); // v = 340 m/s = 34000 cm/s
        const n1 = lamCm / 4, n2 = 3 * lamCm / 4;
        const d1 = Math.abs(vlabParams.sndL - n1), d2 = Math.abs(vlabParams.sndL - n2);
        const loud = Math.max(Math.exp(-(d1 * d1) / 14), Math.exp(-(d2 * d2) / 14));
        cards = [
          ['Vị trí pít-tông L', `${vlabParams.sndL} cm`, 'text-sky-300'],
          ['Bước sóng λ', `${lamCm.toFixed(1)} cm`, 'text-amber-300'],
          ['Độ to âm', `${Math.round(loud * 100)}%`, loud > 0.85 ? 'text-rose-400' : 'text-emerald-400'],
          ['Cộng hưởng 1 & 2', `${n1.toFixed(0)} & ${n2.toFixed(0)} cm`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_rc_cap') {
        const tau = (vlabParams.rcR * 1000) * (vlabParams.rcC * 1e-6); // seconds
        const t = Math.min(14, vlabParams.rcClock);
        const E = 6.0;
        const U = vlabParams.rcSwitch === 1 ? E * (1 - Math.exp(-t / tau)) : E * Math.exp(-t / tau);
        const I = (E / vlabParams.rcR) * Math.exp(-t / tau) * (vlabParams.rcSwitch === 1 ? 1 : -1);
        cards = [
          ['Chế độ khóa K', vlabParams.rcSwitch === 1 ? 'Đang NẠP điện' : 'Đang PHÓNG điện', vlabParams.rcSwitch === 1 ? 'text-emerald-400' : 'text-rose-400'],
          ['Hằng số τ = RC', `${tau.toFixed(2)} s`, 'text-amber-300'],
          ['Hiệu điện thế U', `${U.toFixed(2)} V`, 'text-sky-300'],
          ['Dòng điện I', `${I.toFixed(2)} mA`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_archimedes') {
        const g = 10;
        const Vm3 = vlabParams.archVol / 1000;
        const P = vlabParams.archRhoObj * Vm3 * g;
        const subRatio = Math.min(1, vlabParams.archRhoObj / vlabParams.archRhoLiq);
        const FA = vlabParams.archRhoLiq * (Vm3 * subRatio) * g;
        const state = vlabParams.archRhoObj < vlabParams.archRhoLiq ? 'NỔI trên mặt' : (vlabParams.archRhoObj === vlabParams.archRhoLiq ? 'LƠ LỬNG' : 'CHÌM xuống đáy');
        cards = [
          ['Trạng thái', state, vlabParams.archRhoObj <= vlabParams.archRhoLiq ? 'text-emerald-400' : 'text-rose-400'],
          ['Trọng lượng P', `${P.toFixed(1)} N`, 'text-amber-300'],
          ['Lực đẩy FA', `${FA.toFixed(1)} N`, 'text-sky-300'],
          ['Tỉ lệ chìm', `${Math.round(subRatio * 100)}%`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_lever') {
        const M1 = vlabParams.levF1 * vlabParams.levD1;
        const M2 = vlabParams.levF2 * vlabParams.levD2;
        const diff = M1 - M2;
        const st = Math.abs(diff) < 0.1 ? '✅ CÂN BẰNG' : (diff > 0 ? '↙ Nghiêng Trái' : '↘ Nghiêng Phải');
        cards = [
          ['Trạng thái', st, Math.abs(diff) < 0.1 ? 'text-emerald-400' : 'text-amber-300'],
          ['Moment trái M₁', `${M1.toFixed(1)} N·m`, 'text-sky-300'],
          ['Moment phải M₂', `${M2.toFixed(1)} N·m`, 'text-rose-300'],
          ['Chênh lệch ΔM', `${Math.abs(diff).toFixed(1)} N·m`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_projectile') {
        const g = 10;
        const rad = vlabParams.projAng * Math.PI / 180;
        const vx = vlabParams.projV0 * Math.cos(rad);
        const vy = vlabParams.projV0 * Math.sin(rad);
        const tTotal = (vy + Math.sqrt(vy * vy + 2 * g * vlabParams.projH0)) / g;
        const range = vx * tTotal;
        const hMax = vlabParams.projH0 + (vy * vy) / (2 * g);
        cards = [
          ['Thời gian bay t', `${tTotal.toFixed(2)} s`, 'text-sky-300'],
          ['Tầm bay xa L', `${range.toFixed(1)} m`, 'text-emerald-400'],
          ['Độ cao cực đại H', `${hMax.toFixed(1)} m`, 'text-amber-300'],
          ['Vận tốc ngang vx', `${vx.toFixed(1)} m/s`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_ideal_gas') {
        const n = 0.2, R = 0.082; // atm·L/(mol·K)
        const pAtm = (n * R * vlabParams.gasT) / vlabParams.gasV;
        const pKpa = pAtm * 101.3;
        cards = [
          ['Áp suất p (atm)', `${pAtm.toFixed(2)} atm`, 'text-rose-400'],
          ['Áp suất p (kPa)', `${pKpa.toFixed(0)} kPa`, 'text-amber-300'],
          ['Tích p·V', `${(pAtm * vlabParams.gasV).toFixed(2)} atm·L`, 'text-sky-300'],
          ['Nhiệt độ °C', `${(vlabParams.gasT - 273).toFixed(0)} °C`, 'text-emerald-400']
        ];
      } else if (activeVlabId === 'v_faraday') {
        const eMax = vlabParams.farSpeed * vlabParams.farTurns * 0.45;
        cards = [
          ['Tốc độ biến thiên', vlabParams.farSpeed === 0 ? 'Đứng yên (0)' : `${vlabParams.farSpeed.toFixed(1)}x`, 'text-sky-300'],
          ['Số vòng dây N', `${vlabParams.farTurns} vòng`, 'text-amber-300'],
          ['Suất ĐĐ cực đại', `${eMax.toFixed(2)} V`, 'text-emerald-400'],
          ['Trạng thái đèn', vlabParams.farSpeed > 0 ? '💡 Sáng nhấp nháy' : '⚫ Tắt (ΔΦ = 0)', vlabParams.farSpeed > 0 ? 'text-yellow-300' : 'text-slate-400']
        ];
      } else if (activeVlabId === 'v_radioactive') {
        const t = vlabParams.radClock;
        const T = vlabParams.radHalfLife;
        const remain = 100 * Math.pow(2, -t / T);
        const decayed = 100 - remain;
        cards = [
          ['Thời gian t', `${t.toFixed(1)} s`, 'text-sky-300'],
          ['Hạt còn lại N', `${remain.toFixed(1)}%`, 'text-emerald-400'],
          ['Đã phân rã ΔN', `${decayed.toFixed(1)}%`, 'text-rose-400'],
          ['Số chu kì t/T', `${(t / T).toFixed(2)} T`, 'text-amber-300']
        ];
      } else if (activeVlabId === 'v_density') {
        const rho = vlabParams.densityMass / vlabParams.densityVol;
        const state = rho < 1 ? 'Nhẹ hơn nước • nổi' : (rho > 1 ? 'Nặng hơn nước • chìm' : 'Bằng nước • lơ lửng');
        cards = [
          ['Khối lượng m', `${vlabParams.densityMass} g`, 'text-sky-300'],
          ['Thể tích V', `${vlabParams.densityVol} cm³`, 'text-amber-300'],
          ['Khối lượng riêng ρ', `${rho.toFixed(2)} g/cm³`, 'text-emerald-400'],
          ['So với nước', state, rho <= 1 ? 'text-violet-300' : 'text-rose-300']
        ];
      } else if (activeVlabId === 'v_sound_vibration') {
        const f = vlabParams.soundFreq;
        const pitch = f < 250 ? 'Âm trầm' : (f >= 700 ? 'Âm cao' : 'Âm trung');
        cards = [
          ['Tần số f', `${f} Hz`, 'text-sky-300'],
          ['Chu kì T', `${(1000 / f).toFixed(2)} ms`, 'text-amber-300'],
          ['Bước sóng λ', `${(340 / f).toFixed(2)} m`, 'text-emerald-400'],
          ['Cảm nhận', `${pitch} • ${vlabParams.soundAmp}% biên độ`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_liquid_pressure') {
        const pressurePa = vlabParams.liquidRho * 10 * vlabParams.liquidDepth;
        cards = [
          ['Khối lượng riêng ρ', `${vlabParams.liquidRho} kg/m³`, 'text-sky-300'],
          ['Độ sâu h', `${vlabParams.liquidDepth.toFixed(1)} m`, 'text-amber-300'],
          ['Áp suất dư p', `${(pressurePa / 1000).toFixed(1)} kPa`, 'text-rose-300'],
          ['Lực trên 1 cm²', `${(pressurePa / 10000).toFixed(2)} N`, 'text-emerald-400']
        ];
      } else if (activeVlabId === 'v_series_parallel') {
        const r1 = vlabParams.circuitR1, r2 = vlabParams.circuitR2;
        const isSeries = vlabParams.circuitMode === 'series';
        const req = isSeries ? r1 + r2 : (r1 * r2) / (r1 + r2);
        const totalI = vlabParams.circuitVoltage / req;
        cards = [
          ['Cách mắc', isSeries ? 'Nối tiếp' : 'Song song', 'text-sky-300'],
          ['Điện trở tương đương', `${req.toFixed(2)} Ω`, 'text-amber-300'],
          ['Dòng mạch chính', `${totalI.toFixed(2)} A`, 'text-emerald-400'],
          [isSeries ? 'Dòng qua R₁, R₂' : 'Dòng nhánh I₁ / I₂', isSeries ? `${totalI.toFixed(2)} A (như nhau)` : `${(vlabParams.circuitVoltage / r1).toFixed(2)} / ${(vlabParams.circuitVoltage / r2).toFixed(2)} A`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_newton2') {
        const acceleration = vlabParams.newtonForce / vlabParams.newtonMass;
        cards = [
          ['Lực tổng hợp F', `${vlabParams.newtonForce} N`, 'text-sky-300'],
          ['Khối lượng m', `${vlabParams.newtonMass.toFixed(1)} kg`, 'text-amber-300'],
          ['Gia tốc a = F/m', `${acceleration.toFixed(2)} m/s²`, 'text-emerald-400'],
          ['Trạng thái', 'Chuyển động nhanh dần', 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_doppler') {
        const f = vlabParams.dopFreq, vs = vlabParams.dopSourceSpeed, vo = vlabParams.dopObserverSpeed;
        const soundSpeed = 340;
        const fFront = f * (soundSpeed + vo) / (soundSpeed - vs);
        const fBehind = f * (soundSpeed - vo) / (soundSpeed + vs);
        cards = [
          ['Tần số nguồn f', `${f} Hz`, 'text-sky-300'],
          ['Nghe phía trước', `${fFront.toFixed(0)} Hz`, 'text-rose-300'],
          ['Nghe phía sau', `${fBehind.toFixed(0)} Hz`, 'text-emerald-400'],
          ['Độ lệch phía trước', `+${(fFront - f).toFixed(0)} Hz`, 'text-amber-300']
        ];
      } else if (activeVlabId === 'v_photoelectric') {
        const photonEnergy = 1240 / vlabParams.photoLambda;
        const kineticEnergy = Math.max(0, photonEnergy - vlabParams.photoWorkFn);
        const emitted = kineticEnergy > 0;
        cards = [
          ['Năng lượng photon ε', `${photonEnergy.toFixed(2)} eV`, 'text-sky-300'],
          ['Công thoát A', `${vlabParams.photoWorkFn.toFixed(1)} eV`, 'text-amber-300'],
          ['Electron bật ra?', emitted ? 'Có • phát quang điện' : 'Không • photon chưa đủ năng lượng', emitted ? 'text-emerald-400' : 'text-rose-300'],
          ['Wđ max / U_h', emitted ? `${kineticEnergy.toFixed(2)} eV / ${kineticEnergy.toFixed(2)} V` : '0 eV / 0 V', 'text-violet-300']
        ];
      }
      box.innerHTML = cards.map(([k, v, cls]) => `
        <div class="rounded-xl bg-slate-900/90 border border-slate-800 p-2.5 text-center">
          <div class="text-[10px] text-slate-400">${k}</div>
          <div class="text-xs sm:text-sm font-black ${cls} mt-0.5">${v}</div>
        </div>
      `).join('');
    }

    function startVlabLoop() {
      stopVlabAnim();
      const canvas = document.getElementById('vlabCanvas');
      const ctx = canvas.getContext('2d');
      const W = canvas.width, H = canvas.height;

      function tick() {
        ctx.clearRect(0, 0, W, H);
        vlabTime += 0.03;

        if (activeVlabId === 'optics') {
          const cy = H * 0.54, ox = W * 0.5, scale = 7.2;
          if (vlabParams.opticsMode === 'refraction') {
            // Interface + Normal
            ctx.fillStyle = 'rgba(56, 189, 248, 0.12)'; ctx.fillRect(0, cy, W, H - cy);
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(16, cy); ctx.lineTo(W - 16, cy); ctx.stroke();
            ctx.setLineDash([5, 5]); ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(ox, 16); ctx.lineTo(ox, H - 16); ctx.stroke(); ctx.setLineDash([]);
            const iRad = vlabParams.refI * Math.PI / 180;
            const len = 115;
            const sx = ox - len * Math.sin(iRad), sy = cy - len * Math.cos(iRad);
            drawArrow(ctx, sx, sy, ox, cy, '#f43f5e', 2.6, 8);
            const sinR = (vlabParams.refN1 / vlabParams.refN2) * Math.sin(iRad);
            if (Math.abs(sinR) <= 1) {
              const rRad = Math.asin(sinR);
              const rx = ox + len * Math.sin(rRad), ry = cy + len * Math.cos(rRad);
              drawArrow(ctx, ox, cy, rx, ry, '#fbbf24', 2.6, 8);
              // faint reflected ray
              ctx.strokeStyle = 'rgba(244, 63, 94, 0.25)'; ctx.lineWidth = 1.5;
              ctx.beginPath(); ctx.moveTo(ox, cy); ctx.lineTo(ox + len * Math.sin(iRad), sy); ctx.stroke();
            } else {
              // Total internal reflection
              drawArrow(ctx, ox, cy, ox + len * Math.sin(iRad), sy, '#fb7185', 3, 9);
              ctx.fillStyle = '#fda4af'; ctx.font = 'bold 12px Inter'; ctx.fillText('Phản xạ toàn phần!', ox + 16, cy - 20);
            }
            ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px Inter';
            ctx.fillText(`n₁ = ${vlabParams.refN1.toFixed(2)}`, W - 82, cy - 12);
            ctx.fillText(`n₂ = ${vlabParams.refN2.toFixed(2)}`, W - 82, cy + 20);
            ctx.fillText('N', ox + 6, 26); ctx.fillText('I', ox - 14, cy + 15);
          } else if (vlabParams.opticsMode === 'mirror') {
            const mx = W * 0.56;
            // Mirror
            ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(mx, 24); ctx.lineTo(mx, H - 24); ctx.stroke();
            for (let y = 28; y < H - 28; y += 12) {
              ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.2;
              ctx.beginPath(); ctx.moveTo(mx, y); ctx.lineTo(mx + 10, y + 8); ctx.stroke();
            }
            // Principal line
            ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.moveTo(20, cy); ctx.lineTo(W - 20, cy); ctx.stroke();
            const dPx = vlabParams.optD * 6.5;
            const hPx = vlabParams.optH * 11;
            const ax = mx - dPx, apx = mx + dPx;
            drawArrow(ctx, ax, cy, ax, cy - hPx, '#38bdf8', 3, 8);
            ctx.setLineDash([5, 4]);
            drawArrow(ctx, apx, cy, apx, cy - hPx, '#c084fc', 3, 8);
            ctx.setLineDash([]);
            // Rays
            ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.moveTo(ax, cy - hPx); ctx.lineTo(mx, cy); ctx.lineTo(ax, cy + hPx); ctx.stroke();
            ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(244,63,94,0.5)';
            ctx.beginPath(); ctx.moveTo(mx, cy); ctx.lineTo(apx, cy - hPx); ctx.stroke(); ctx.setLineDash([]);
            ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px Inter';
            ctx.fillText('A', ax - 4, cy + 16); ctx.fillText('B', ax - 4, cy - hPx - 8);
            ctx.fillText("A'", apx - 4, cy + 16); ctx.fillText("B'", apx - 4, cy - hPx - 8);
          } else {
            // Converging or Diverging Lens
            const isConv = vlabParams.opticsMode === 'converging';
            const f = isConv ? vlabParams.optF : -vlabParams.optF;
            const d = vlabParams.optD;
            const dp = Math.abs(d - f) < 0.05 ? 999 : (d * f) / (d - f);
            const k = -dp / d;
            // Optical axis
            ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.moveTo(14, cy); ctx.lineTo(W - 14, cy); ctx.stroke();
            // Lens vertical line + arrowheads
            ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(ox, 22); ctx.lineTo(ox, H - 22); ctx.stroke();
            if (isConv) {
              drawArrow(ctx, ox, 40, ox, 18, '#38bdf8', 3, 10);
              drawArrow(ctx, ox, H - 40, ox, H - 18, '#38bdf8', 3, 10);
            } else {
              drawArrow(ctx, ox, 18, ox, 32, '#38bdf8', 3, 8);
              drawArrow(ctx, ox, H - 18, ox, H - 32, '#38bdf8', 3, 8);
            }
            // Focal points F, F'
            const fPx = Math.abs(f) * scale;
            const fx1 = ox - fPx, fx2 = ox + fPx;
            [fx1, fx2].forEach((fx, idx) => {
              ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(fx, cy, 4, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = '#fde68a'; ctx.font = 'bold 12px Inter';
              const lbl = isConv ? (idx === 0 ? 'F' : "F'") : (idx === 0 ? "F'" : 'F');
              ctx.fillText(lbl, fx - 5, cy + 18);
            });
            // Object AB
            const ax = ox - d * scale, hPx = vlabParams.optH * 10;
            drawArrow(ctx, ax, cy, ax, cy - hPx, '#38bdf8', 3, 8);
            ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px Inter';
            ctx.fillText('A', ax - 4, cy + 16); ctx.fillText('B', ax - 4, cy - hPx - 8);
            // Image A'B'
            if (Math.abs(dp) < 120) {
              const apx = ox + dp * scale;
              const hpPx = hPx * k;
              const isVirt = dp < 0;
              if (isVirt) ctx.setLineDash([5, 4]);
              drawArrow(ctx, apx, cy, apx, cy - hpPx, '#c084fc', 3, 8);
              ctx.setLineDash([]);
              // Ray 1: parallel -> through F'
              ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 1.6;
              ctx.beginPath(); ctx.moveTo(ax, cy - hPx); ctx.lineTo(ox, cy - hPx);
              const fTargetX = isConv ? fx2 : fx1;
              const slope1 = (cy - (cy - hPx)) / (fTargetX - ox);
              ctx.lineTo(W - 14, (cy - hPx) + slope1 * (W - 14 - ox));
              ctx.stroke();
              // Ray 2: through O straight
              ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 1.6;
              const slope2 = (cy - (cy - hPx)) / (ox - ax);
              ctx.beginPath(); ctx.moveTo(ax, cy - hPx); ctx.lineTo(W - 14, (cy - hPx) + slope2 * (W - 14 - ax)); ctx.stroke();
              if (isVirt) {
                ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(244,63,94,0.5)';
                ctx.beginPath(); ctx.moveTo(ox, cy - hPx); ctx.lineTo(apx, cy - hpPx); ctx.stroke(); ctx.setLineDash([]);
              }
              ctx.fillStyle = '#e9d5ff'; ctx.fillText("A'", apx - 5, cy + (hpPx > 0 ? 16 : -8));
            }
          }
        } else if (activeVlabId === 'vector_circle') {
          if (vlabParams.vcAutoSpin) {
            vlabParams.vcPhiDeg = ((vlabParams.vcPhiDeg + 1.5 + 180) % 360) - 180;
            updateVlabReadouts();
          }
          const cx = W * 0.44, cy = H * 0.52, R = vlabParams.vcA * 12;
          const rad = vlabParams.vcPhiDeg * Math.PI / 180;
          // Axes
          drawArrow(ctx, 24, cy, W - 24, cy, '#64748b', 1.5, 7);
          drawArrow(ctx, cx, H - 20, cx, 20, '#64748b', 1.5, 7);
          // Circle
          ctx.setLineDash([5, 4]); ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
          // Vector & projection
          const vx = cx + R * Math.cos(rad), vy = cy - R * Math.sin(rad);
          drawArrow(ctx, cx, cy, vx, vy, '#38bdf8', 3, 9);
          ctx.setLineDash([4, 4]); ctx.strokeStyle = '#34d399'; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(vx, cy); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = '#34d399'; ctx.beginPath(); ctx.arc(vx, cy, 5.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px Inter';
          ctx.fillText(`+A (${vlabParams.vcA})`, cx + R + 6, cy + 16);
          ctx.fillText(`−A`, cx - R - 22, cy + 16);
          ctx.fillText(`x = ${(vlabParams.vcA * Math.cos(rad)).toFixed(2)}`, vx - 18, cy + 20);
        } else if (activeVlabId === 'ch3_coulomb') {
          const cy = H / 2, mode = vlabParams.fieldMode, nL = vlabParams.fieldCount;
          if (mode === 'plates') {
            ctx.fillStyle = '#f43f5e'; ctx.fillRect(110, 34, 10, H - 68);
            ctx.fillStyle = '#38bdf8'; ctx.fillRect(W - 120, 34, 10, H - 68);
            for (let i = 0; i < nL; i++) {
              const y = 46 + (i * (H - 92)) / Math.max(1, nL - 1);
              drawArrow(ctx, 130, y, W - 130, y, '#fb923c', 1.8, 7);
            }
            ctx.fillStyle = '#fda4af'; ctx.font = 'bold 14px Inter'; ctx.fillText('+Q', 80, cy + 5);
            ctx.fillStyle = '#7dd3fc'; ctx.fillText('−Q', W - 102, cy + 5);
          } else if (mode === 'magnet') {
            ctx.fillStyle = '#ef4444'; ctx.fillRect(W / 2 - 75, cy - 22, 75, 44);
            ctx.fillStyle = '#3b82f6'; ctx.fillRect(W / 2, cy - 22, 75, 44);
            ctx.fillStyle = '#fff'; ctx.font = 'bold 18px Inter';
            ctx.fillText('N', W / 2 - 46, cy + 6); ctx.fillText('S', W / 2 + 32, cy + 6);
            const rings = Math.max(2, Math.floor(nL / 3));
            for (let i = 1; i <= rings; i++) {
              const hOff = 36 + i * 24;
              ctx.strokeStyle = 'rgba(251, 146, 60, 0.7)'; ctx.lineWidth = 1.6;
              ctx.beginPath(); ctx.moveTo(W / 2 - 75, cy - 10); ctx.bezierCurveTo(W / 2 - 140, cy - hOff, W / 2 + 140, cy - hOff, W / 2 + 75, cy - 10); ctx.stroke();
              ctx.beginPath(); ctx.moveTo(W / 2 - 75, cy + 10); ctx.bezierCurveTo(W / 2 - 140, cy + hOff, W / 2 + 140, cy + hOff, W / 2 + 75, cy + 10); ctx.stroke();
            }
          } else if (mode === 'pos' || mode === 'neg') {
            const cx = W / 2;
            for (let i = 0; i < nL; i++) {
              const ang = (2 * Math.PI * i) / nL;
              const r1 = 22, r2 = 116;
              const x1 = cx + r1 * Math.cos(ang), y1 = cy + r1 * Math.sin(ang);
              const x2 = cx + r2 * Math.cos(ang), y2 = cy + r2 * Math.sin(ang);
              if (mode === 'pos') drawArrow(ctx, x1, y1, x2, y2, '#fb923c', 1.8, 7);
              else drawArrow(ctx, x2, y2, x1, y1, '#fb923c', 1.8, 7);
            }
            ctx.fillStyle = mode === 'pos' ? '#ef4444' : '#3b82f6';
            ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fff'; ctx.font = 'bold 20px Inter';
            ctx.fillText(mode === 'pos' ? '+' : '−', cx - 6, cy + 7);
          } else {
            const x1 = W * 0.34, x2 = W * 0.66;
            const isDipole = mode === 'dipole';
            const half = Math.max(2, Math.floor(nL / 2));
            for (let i = -half; i <= half; i++) {
              const off = i * 24;
              ctx.strokeStyle = 'rgba(251, 146, 60, 0.72)'; ctx.lineWidth = 1.6;
              ctx.beginPath();
              if (isDipole) {
                ctx.moveTo(x1, cy); ctx.quadraticCurveTo(W / 2, cy + off * 1.9, x2, cy);
              } else {
                ctx.moveTo(x1, cy); ctx.quadraticCurveTo(W / 2 - 20, cy + off * 2.1, W / 2 - 14, off >= 0 ? H - 10 : 10);
                ctx.moveTo(x2, cy); ctx.quadraticCurveTo(W / 2 + 20, cy + off * 2.1, W / 2 + 14, off >= 0 ? H - 10 : 10);
              }
              ctx.stroke();
            }
            ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(x1, cy, 16, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = isDipole ? '#3b82f6' : '#ef4444'; ctx.beginPath(); ctx.arc(x2, cy, 16, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fff'; ctx.font = 'bold 18px Inter';
            ctx.fillText('+', x1 - 5, cy + 6); ctx.fillText(isDipole ? '−' : '+', x2 - 5, cy + 6);
          }
        } else if (activeVlabId === 'free_body') {
          const cx = W / 2, cy = H / 2 + 10;
          if (vlabParams.fbScene === 'horizontal') {
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(50, cy + 32); ctx.lineTo(W - 50, cy + 32); ctx.stroke();
          } else if (vlabParams.fbScene === 'inclined') {
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(80, H - 30); ctx.lineTo(W - 70, 60); ctx.stroke();
          } else {
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(cx - 50, 24); ctx.lineTo(cx + 50, 24); ctx.stroke();
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(cx, 24); ctx.lineTo(cx, cy - 30); ctx.stroke();
          }
          // Box
          ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#e2e8f0'; ctx.lineWidth = 2.5;
          ctx.fillRect(cx - 38, cy - 28, 76, 58); ctx.strokeRect(cx - 38, cy - 28, 76, 58);
          ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, 4, 0, Math.PI * 2); ctx.fill();
          const ff = vlabParams.fbForces;
          ctx.font = 'bold 13px Inter';
          if (ff.P) { drawArrow(ctx, cx, cy, cx, cy + 84, '#ef4444', 3, 9); ctx.fillStyle = '#fca5a5'; ctx.fillText('P⃗', cx + 8, cy + 80); }
          if (ff.N) { drawArrow(ctx, cx, cy, cx, cy - 82, '#3b82f6', 3, 9); ctx.fillStyle = '#93c5fd'; ctx.fillText('N⃗', cx + 8, cy - 72); }
          if (ff.Fms) { drawArrow(ctx, cx, cy, cx - 86, cy, '#22c55e', 3, 9); ctx.fillStyle = '#86efac'; ctx.fillText('F⃗ms', cx - 102, cy - 10); }
          if (ff.F) { drawArrow(ctx, cx, cy, cx + 92, cy - 26, '#fbbf24', 3, 9); ctx.fillStyle = '#fde68a'; ctx.fillText('F⃗', cx + 96, cy - 22); }
          if (ff.T) { drawArrow(ctx, cx, cy, cx, cy - 92, '#c084fc', 3, 9); ctx.fillStyle = '#e9d5ff'; ctx.fillText('T⃗', cx - 22, cy - 84); }
          if (ff.Fdh) { drawArrow(ctx, cx, cy, cx + 80, cy, '#f472b6', 3, 9); ctx.fillStyle = '#fbcfe8'; ctx.fillText('F⃗đh', cx + 84, cy + 16); }
        } else if (activeVlabId === 'ch1_spring') {
          const w = Math.sqrt(vlabParams.k / vlabParams.m) * 0.28;
          const pxAmp = vlabParams.amp * 6.2;
          const xDisp = pxAmp * Math.cos(w * vlabTime);
          const cy = 78, bx = 185 + xDisp;
          ctx.strokeStyle = '#64748b'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(30, cy - 30); ctx.lineTo(30, cy + 30); ctx.stroke();
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(30, cy);
          for (let i = 1; i <= 12; i++) {
            const sx = 30 + ((bx - 48) * i) / 12;
            const sy = cy + (i === 12 ? 0 : (i % 2 === 0 ? -14 : 14));
            ctx.lineTo(sx, sy);
          }
          ctx.stroke();
          ctx.fillStyle = '#10b981'; ctx.fillRect(bx - 18, cy - 18, 36, 36);
          ctx.fillStyle = '#052e16'; ctx.font = 'bold 13px Inter'; ctx.fillText('m', bx - 5, cy + 5);
          const gy = 200;
          ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(30, gy); ctx.lineTo(W - 24, gy); ctx.stroke();
          ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let px = 0; px <= W - 64; px += 3) {
            const yy = gy - (pxAmp * 0.72) * Math.cos(w * (vlabTime - px * 0.015));
            if (px === 0) ctx.moveTo(36 + px, yy); else ctx.lineTo(36 + px, yy);
          }
          ctx.stroke();
        } else if (activeVlabId === 'ch2_wave') {
          const cy = H * 0.55;
          const kWave = (2 * Math.PI) / vlabParams.wLambda;
          const omega = 2 * Math.PI * vlabParams.wFreq;
          drawArrow(ctx, 24, cy, W - 18, cy, '#64748b', 1.5, 7);
          drawArrow(ctx, 36, H - 24, 36, 36, '#64748b', 1.5, 7);
          if (vlabParams.wDir === 1) {
            drawArrow(ctx, W * 0.36, 22, W * 0.64, 22, '#fbbf24', 3, 9);
            ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 12px Inter'; ctx.fillText('Chiều truyền sóng v', W * 0.66, 26);
          } else {
            drawArrow(ctx, W * 0.64, 22, W * 0.36, 22, '#fbbf24', 3, 9);
            ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 12px Inter'; ctx.fillText('Chiều truyền sóng v', W * 0.1, 26);
          }
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
          ctx.beginPath();
          for (let x = 36; x <= W - 26; x += 3) {
            const phase = omega * vlabTime - vlabParams.wDir * kWave * (x - 36);
            const y = cy - vlabParams.wAmp * Math.sin(phase);
            if (x === 36) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
          const mx = 240, mPhase = omega * vlabTime - vlabParams.wDir * kWave * (mx - 36);
          const my = cy - vlabParams.wAmp * Math.sin(mPhase), vy = -Math.cos(mPhase);
          drawArrow(ctx, mx, my, mx, my + (vy < 0 ? -38 : 38), vy < 0 ? '#34d399' : '#fb7185', 3, 9);
          ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(mx, my, 7, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fef08a'; ctx.font = 'bold 13px Inter';
          ctx.fillText(`M (${vy < 0 ? 'LÊN ↑' : 'XUỐNG ↓'})`, mx + 12, my - 10);
        } else if (activeVlabId === 'ch2_young') {
          const col = wavelengthToRgb(vlabParams.lambdaNm);
          const iMm = ((vlabParams.lambdaNm / 1000) * vlabParams.distD) / vlabParams.slitA;
          const slitSep = 16 + vlabParams.slitA * 10;
          const s1y = H / 2 - slitSep / 2, s2y = H / 2 + slitSep / 2;
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(78, 16); ctx.lineTo(78, s1y - 4); ctx.moveTo(78, s1y + 4); ctx.lineTo(78, s2y - 4); ctx.moveTo(78, s2y + 4); ctx.lineTo(78, H - 16); ctx.stroke();
          [s1y, s2y].forEach(sy => {
            for (let r = (vlabTime * 45) % 24; r < 290; r += 24) {
              ctx.strokeStyle = col; ctx.globalAlpha = Math.max(0.06, 0.45 - r / 340); ctx.lineWidth = 1.5;
              ctx.beginPath(); ctx.arc(78, sy, r, -Math.PI / 2.5, Math.PI / 2.5); ctx.stroke();
            }
          });
          ctx.globalAlpha = 1;
          const screenX = 370, iPx = Math.max(12, Math.min(54, iMm * 22));
          ctx.fillStyle = '#020617'; ctx.fillRect(screenX, 16, 128, H - 32);
          for (let y = 18; y < H - 18; y += 2) {
            ctx.fillStyle = col; ctx.globalAlpha = Math.pow(Math.cos((Math.PI * (y - H / 2)) / iPx), 2);
            ctx.fillRect(screenX + 2, y, 124, 2);
          }
          ctx.globalAlpha = 1;
        } else if (activeVlabId === 'ch4_ohm') {
          const I = vlabParams.emf / (vlabParams.rOut + vlabParams.rIn);
          const P = vlabParams.rOut * I * I;
          const l = 76, r = W - 76, top = 56, bot = H - 56;
          ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3; ctx.strokeRect(l, top, r - l, bot - top);
          const glow = Math.min(1, P / 25);
          ctx.fillStyle = `rgba(251, 191, 36, ${0.12 + glow * 0.55})`;
          ctx.beginPath(); ctx.arc(W / 2, top, 24 + glow * 16, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#1e293b'; ctx.fillRect(W / 2 - 36, top - 13, 72, 26);
          ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2; ctx.strokeRect(W / 2 - 36, top - 13, 72, 26);
          ctx.fillStyle = '#fef08a'; ctx.font = 'bold 12px Inter'; ctx.fillText(`R = ${vlabParams.rOut}Ω`, W / 2 - 26, top + 4);
          ctx.fillStyle = '#0f172a'; ctx.fillRect(W / 2 - 22, bot - 14, 44, 28);
          ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(W / 2 - 8, bot - 16); ctx.lineTo(W / 2 - 8, bot + 16); ctx.stroke();
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(W / 2 + 8, bot - 9); ctx.lineTo(W / 2 + 8, bot + 9); ctx.stroke();
          const perim = 2 * ((r - l) + (bot - top)), speed = Math.min(260, 25 + I * 38);
          for (let i = 0; i < 16; i++) {
            const d = (vlabTime * speed + i * (perim / 16)) % perim;
            const wLen = r - l, hLen = bot - top;
            let ex = l, ey = top;
            if (d < wLen) { ex = l + d; ey = top; }
            else if (d < wLen + hLen) { ex = r; ey = top + (d - wLen); }
            else if (d < 2 * wLen + hLen) { ex = r - (d - wLen - hLen); ey = bot; }
            else { ex = l; ey = bot - (d - 2 * wLen - hLen); }
            ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(ex, ey, 4.2, 0, Math.PI * 2); ctx.fill();
          }
        } else if (activeVlabId === 'v_water_inter') {
          // 2D Water Ripple Interference Tank (fast 5px grid)
          const tankX = 16, tankY = 14, tankW = W - 32, tankH = H - 28;
          const lamPx = (30 / vlabParams.wiFreq) * 26;
          const distPx = vlabParams.wiDist * 26;
          const s1x = W / 2 - distPx / 2, s2x = W / 2 + distPx / 2, sy = 76;
          const kW = (2 * Math.PI) / lamPx;
          const step = 6;
          for (let y = tankY; y < tankY + tankH; y += step) {
            for (let x = tankX; x < tankX + tankW; x += step) {
              const r1 = Math.hypot(x - s1x, y - sy);
              const r2 = Math.hypot(x - s2x, y - sy);
              const val = Math.sin(kW * r1 - vlabTime * 4) + Math.sin(kW * r2 - vlabTime * 4);
              const b = Math.round(135 + val * 52);
              ctx.fillStyle = `rgb(${Math.max(25, b - 65)}, ${Math.max(60, b - 15)}, ${Math.min(255, b + 45)})`;
              ctx.fillRect(x, y, step, step);
            }
          }
          // Hyperbolic antinodal lines (k = -2..2)
          if (vlabParams.wiShowHyper) {
            const maxK = Math.min(3, Math.floor(vlabParams.wiDist / (30 / vlabParams.wiFreq)));
            ctx.strokeStyle = 'rgba(244, 63, 94, 0.85)';
            ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6;
            for (let k = -maxK; k <= maxK; k++) {
              ctx.beginPath();
              if (k === 0) {
                ctx.moveTo(W / 2, tankY); ctx.lineTo(W / 2, tankY + tankH);
              } else {
                const aH = (k * lamPx) / 2;
                const cH = distPx / 2;
                const bH = Math.sqrt(Math.max(1, cH * cH - aH * aH));
                for (let dy = -60; dy <= tankH - 60; dy += 6) {
                  const hx = W / 2 + aH * Math.sqrt(1 + (dy * dy) / (bH * bH));
                  if (dy === -60) ctx.moveTo(hx, sy + dy); else ctx.lineTo(hx, sy + dy);
                }
              }
              ctx.stroke();
            }
            ctx.setLineDash([]);
          }
          // Sources S1, S2
          [s1x, s2x].forEach((sx, idx) => {
            ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(sx, sy, 6, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2; ctx.stroke();
            ctx.fillStyle = '#fef08a'; ctx.font = 'bold 12px Inter'; ctx.fillText(idx === 0 ? 'S₁' : 'S₂', sx - 8, sy - 10);
          });
        } else if (activeVlabId === 'v_resonance') {
          const f = vlabParams.resFreq, f0 = 1.0, g = vlabParams.resDamp;
          const A = Math.min(11.5, 1.4 / Math.sqrt(Math.pow(f0 * f0 - f * f, 2) + Math.pow(g * f, 2)));
          // Left: Motor + vertical spring + mass + ruler
          const mx = 105, topY = 30;
          ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(mx, topY, 12, 0, Math.PI * 2); ctx.fill();
          const crankY = topY + 7 * Math.sin(vlabTime * f * 4.5);
          const massY = 148 + (A * 5.2) * Math.sin(vlabTime * f * 4.5);
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(mx, crankY);
          for (let i = 1; i <= 10; i++) {
            const sy = crankY + ((massY - 18 - crankY) * i) / 10;
            ctx.lineTo(mx + (i === 10 ? 0 : (i % 2 === 0 ? -10 : 10)), sy);
          }
          ctx.stroke();
          ctx.fillStyle = '#10b981'; ctx.fillRect(mx - 18, massY - 18, 36, 36);
          // Ruler
          ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(154, 70); ctx.lineTo(154, 230); ctx.stroke();
          ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(mx + 18, massY); ctx.lineTo(154, massY); ctx.stroke();
          // Right: Live Resonance Curve A(f)
          const gx0 = 225, gy0 = 225, gw = 265, gh = 175;
          drawArrow(ctx, gx0, gy0, gx0 + gw, gy0, '#94a3b8', 1.5, 7);
          drawArrow(ctx, gx0, gy0, gx0, gy0 - gh, '#94a3b8', 1.5, 7);
          ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 11px Inter';
          ctx.fillText('A (cm)', gx0 - 16, gy0 - gh - 6); ctx.fillText('f (Hz)', gx0 + gw - 20, gy0 + 16);
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let ff = 0.2; ff <= 2.0; ff += 0.03) {
            const aa = Math.min(12, 1.4 / Math.sqrt(Math.pow(1 - ff * ff, 2) + Math.pow(g * ff, 2)));
            const px = gx0 + ((ff / 2.1) * (gw - 15));
            const py = gy0 - (aa / 12.5) * (gh - 15);
            if (ff === 0.2) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          // Current dot on curve
          const curX = gx0 + ((f / 2.1) * (gw - 15));
          const curY = gy0 - (A / 12.5) * (gh - 15);
          ctx.fillStyle = '#f43f5e'; ctx.beginPath(); ctx.arc(curX, curY, 6, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
        } else if (activeVlabId === 'v_standing') {
          const xStart = 95, xEnd = W - 75, cy = H * 0.48;
          const kB = Math.max(1, Math.round(vlabParams.stFreq / 5));
          // Vibrator box left
          ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
          ctx.fillRect(30, cy - 26, 60, 52); ctx.strokeRect(30, cy - 26, 60, 52);
          ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 11px Inter'; ctx.fillText('Cần rung', 36, cy + 4);
          // Pulley & weight right
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(xEnd, cy + 8, 10, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(xEnd + 10, cy + 8); ctx.lineTo(xEnd + 10, cy + 78); ctx.stroke();
          ctx.fillStyle = '#64748b'; ctx.fillRect(xEnd, cy + 78, 20, 26);
          // Standing wave envelope (faint) + live vibrating string
          const Lpx = xEnd - xStart;
          const amp = 46;
          [1, -1].forEach(sign => {
            ctx.strokeStyle = 'rgba(244, 63, 94, 0.25)'; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.5;
            ctx.beginPath();
            for (let i = 0; i <= Lpx; i += 3) {
              const y = cy - sign * amp * Math.sin((kB * Math.PI * i) / Lpx);
              if (i === 0) ctx.moveTo(xStart + i, y); else ctx.lineTo(xStart + i, y);
            }
            ctx.stroke();
          });
          ctx.setLineDash([]);
          const osc = Math.cos(vlabTime * 4.5);
          ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 3;
          ctx.beginPath();
          for (let i = 0; i <= Lpx; i += 3) {
            const y = cy - amp * osc * Math.sin((kB * Math.PI * i) / Lpx);
            if (i === 0) ctx.moveTo(xStart + i, y); else ctx.lineTo(xStart + i, y);
          }
          ctx.stroke();
          // Nodes dots
          for (let n = 0; n <= kB; n++) {
            const nx = xStart + (n * Lpx) / kB;
            ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(nx, cy, 4.5, 0, Math.PI * 2); ctx.fill();
          }
        } else if (activeVlabId === 'v_sound_tube') {
          const tubeX = 86, tubeY = 34, tubeW = 380, tubeH = 44;
          const lamCm = 34000 / vlabParams.sndFreq;
          const n1 = lamCm / 4, n2 = 3 * lamCm / 4;
          // Speaker
          ctx.fillStyle = '#334155'; ctx.fillRect(28, tubeY + 6, 26, 32);
          ctx.beginPath(); ctx.moveTo(54, tubeY + 6); ctx.lineTo(74, tubeY - 4); ctx.lineTo(74, tubeY + tubeH + 4); ctx.lineTo(54, tubeY + 38); ctx.closePath(); ctx.fill();
          // Tube
          ctx.fillStyle = 'rgba(186, 230, 253, 0.14)'; ctx.fillRect(tubeX, tubeY, tubeW, tubeH);
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2; ctx.strokeRect(tubeX, tubeY, tubeW, tubeH);
          // Piston at sndL (2..80 cm)
          const pistX = tubeX + (vlabParams.sndL / 80) * (tubeW - 14);
          ctx.fillStyle = '#64748b'; ctx.fillRect(pistX, tubeY + 2, 12, tubeH - 4);
          ctx.fillRect(pistX + 12, tubeY + tubeH / 2 - 4, tubeX + tubeW - pistX + 16, 8);
          // Sound standing waves inside air column
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
          ctx.beginPath();
          for (let x = 0; x <= pistX - tubeX; x += 4) {
            const phase = (2 * Math.PI * x) / ((lamCm / 80) * (tubeW - 14));
            const yy = tubeY + tubeH / 2 + 12 * Math.cos(phase) * Math.sin(vlabTime * 6);
            if (x === 0) ctx.moveTo(tubeX + x, yy); else ctx.lineTo(tubeX + x, yy);
          }
          ctx.stroke();
          // Loudness Graph below
          const gx = 86, gy = 235, gw = 380, gh = 110;
          drawArrow(ctx, gx, gy, gx + gw + 10, gy, '#94a3b8', 1.5, 6);
          drawArrow(ctx, gx, gy, gx, gy - gh - 10, '#94a3b8', 1.5, 6);
          ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 11px Inter'; ctx.fillText('Độ to', gx - 38, gy - gh); ctx.fillText('L (cm)', gx + gw - 18, gy + 18);
          ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 2.4;
          ctx.beginPath();
          for (let L = 2; L <= 80; L += 1) {
            const d1 = Math.abs(L - n1), d2 = Math.abs(L - n2);
            const val = Math.max(Math.exp(-(d1 * d1) / 14), Math.exp(-(d2 * d2) / 14));
            const px = gx + (L / 80) * gw, py = gy - val * gh;
            if (L === 2) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          // Vertical cursor for current L
          const cxL = gx + (vlabParams.sndL / 80) * gw;
          ctx.strokeStyle = '#facc15'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(cxL, gy); ctx.lineTo(cxL, gy - gh); ctx.stroke(); ctx.setLineDash([]);
        } else if (activeVlabId === 'v_rc_cap') {
          vlabParams.rcClock = Math.min(14, vlabParams.rcClock + 0.045);
          const tau = (vlabParams.rcR * 1000) * (vlabParams.rcC * 1e-6);
          const E = 6.0;
          const t = vlabParams.rcClock;
          const U = vlabParams.rcSwitch === 1 ? E * (1 - Math.exp(-t / tau)) : E * Math.exp(-t / tau);
          const I = (E / vlabParams.rcR) * Math.exp(-t / tau) * (vlabParams.rcSwitch === 1 ? 1 : -1);
          // Left: Circuit schematic (Battery 6V, Switch K, R, C, Meters)
          ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 2.2;
          ctx.strokeRect(36, 44, 200, 178);
          // Battery
          ctx.fillStyle = '#0284c7'; ctx.fillRect(20, 100, 34, 62);
          ctx.fillStyle = '#fff'; ctx.font = 'bold 12px Inter'; ctx.fillText('6V', 28, 135);
          // Capacitor plates on right branch
          ctx.fillStyle = '#0f172a'; ctx.fillRect(220, 138, 32, 24);
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.moveTo(214, 142); ctx.lineTo(258, 142); ctx.moveTo(214, 158); ctx.lineTo(258, 158); ctx.stroke();
          // Live meters
          ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 11px Inter';
          ctx.fillText(`U = ${U.toFixed(2)} V`, 148, 134);
          ctx.fillStyle = '#34d399'; ctx.fillText(`I = ${I.toFixed(2)} mA`, 104, 34);
          ctx.fillStyle = '#e2e8f0'; ctx.fillText(vlabParams.rcSwitch === 1 ? 'Khóa K: NẠP (1)' : 'Khóa K: PHÓNG (2)', 68, 240);
          // Right Top: U(t) graph
          const gx = 290, gw = 205, gh = 86;
          drawArrow(ctx, gx, 114, gx + gw, 114, '#94a3b8', 1.4, 6);
          drawArrow(ctx, gx, 114, gx, 22, '#94a3b8', 1.4, 6);
          ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 11px Inter'; ctx.fillText('U (V)', gx + 6, 26);
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.4;
          ctx.beginPath();
          for (let tt = 0; tt <= t; tt += 0.2) {
            const uu = vlabParams.rcSwitch === 1 ? E * (1 - Math.exp(-tt / tau)) : E * Math.exp(-tt / tau);
            const px = gx + (tt / 14) * (gw - 12), py = 114 - (uu / 6.5) * gh;
            if (tt === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          // Right Bottom: I(t) graph
          drawArrow(ctx, gx, 200, gx + gw, 200, '#94a3b8', 1.4, 6);
          drawArrow(ctx, gx, 246, gx, 144, '#94a3b8', 1.4, 6);
          ctx.fillStyle = '#fb7185'; ctx.fillText('I (mA)', gx + 6, 150);
          ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2.4;
          ctx.beginPath();
          for (let tt = 0; tt <= t; tt += 0.2) {
            const ii = (E / vlabParams.rcR) * Math.exp(-tt / tau) * (vlabParams.rcSwitch === 1 ? 1 : -1);
            const px = gx + (tt / 14) * (gw - 12), py = 200 - (ii / 13) * 44;
            if (tt === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          if (Math.floor(vlabTime * 10) % 4 === 0) updateVlabReadouts();
        } else if (activeVlabId === 'v_archimedes') {
          const rhoO = vlabParams.archRhoObj, rhoL = vlabParams.archRhoLiq;
          const ratio = Math.min(1, rhoO / rhoL);
          const tankX = 135, tankY = 55, tankW = 230, tankH = 185;
          const baseWaterY = 120 - ratio * 16;
          // Liquid body
          ctx.fillStyle = rhoL > 1100 ? 'rgba(14,165,233,0.45)' : 'rgba(56,189,248,0.34)';
          ctx.fillRect(tankX + 3, baseWaterY, tankW - 6, tankY + tankH - baseWaterY - 3);
          // Tank walls
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(tankX, tankY); ctx.lineTo(tankX, tankY + tankH); ctx.lineTo(tankX + tankW, tankY + tankH); ctx.lineTo(tankX + tankW, tankY); ctx.stroke();
          // Block position
          const boxSize = 54;
          const bob = Math.sin(vlabTime * 2.5) * (rhoO < rhoL ? 2.5 : 0);
          let boxY;
          if (rhoO < rhoL) boxY = baseWaterY - boxSize * (1 - ratio) + bob;
          else if (rhoO === rhoL) boxY = baseWaterY + 35 + bob;
          else boxY = tankY + tankH - boxSize - 4;
          const bx = tankX + tankW / 2 - boxSize / 2;
          ctx.fillStyle = rhoO > rhoL ? '#64748b' : '#f59e0b';
          ctx.fillRect(bx, boxY, boxSize, boxSize);
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.strokeRect(bx, boxY, boxSize, boxSize);
          ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px Inter'; ctx.fillText(`${rhoO}`, bx + 12, boxY + 32);
          // Force arrows P (down) and FA (up)
          const cx = bx + boxSize / 2, cy = boxY + boxSize / 2;
          drawArrow(ctx, cx - 10, cy, cx - 10, cy + 48, '#f43f5e', 2.5, 7);
          ctx.fillStyle = '#fb7185'; ctx.font = 'bold 11px Inter'; ctx.fillText('P', cx - 24, cy + 45);
          const faLen = Math.min(54, Math.max(16, 48 * (rhoL / rhoO) * ratio));
          drawArrow(ctx, cx + 10, cy, cx + 10, cy - faLen, '#34d399', 2.5, 7);
          ctx.fillStyle = '#34d399'; ctx.fillText('FA', cx + 18, cy - faLen + 8);
          ctx.fillStyle = '#e2e8f0'; ctx.fillText(`Mực chất lỏng: ρ = ${rhoL} kg/m³`, tankX + 20, tankY - 12);
        } else if (activeVlabId === 'v_lever') {
          const M1 = vlabParams.levF1 * vlabParams.levD1;
          const M2 = vlabParams.levF2 * vlabParams.levD2;
          const tilt = Math.max(-0.32, Math.min(0.32, (M2 - M1) / 140));
          const ox = 250, oy = 155;
          // Fulcrum triangle
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox - 24, oy + 58); ctx.lineTo(ox + 24, oy + 58); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#94a3b8'; ctx.fillRect(100, oy + 58, 300, 8);
          // Rotating beam
          ctx.save();
          ctx.translate(ox, oy);
          ctx.rotate(tilt);
          ctx.fillStyle = Math.abs(M1 - M2) < 0.1 ? '#10b981' : '#38bdf8';
          ctx.fillRect(-190, -7, 380, 14);
          // Scale ticks
          ctx.fillStyle = '#0f172a';
          for (let d = -3; d <= 3; d++) ctx.fillRect(d * 58 - 1, -7, 2, 14);
          // Left weight & arrow
          const x1 = -vlabParams.levD1 * 58;
          ctx.fillStyle = '#0284c7'; ctx.fillRect(x1 - 18, -36, 36, 28);
          ctx.fillStyle = '#fff'; ctx.font = 'bold 11px Inter'; ctx.fillText(`${vlabParams.levF1}N`, x1 - 13, -18);
          // Right weight & arrow
          const x2 = vlabParams.levD2 * 58;
          ctx.fillStyle = '#e11d48'; ctx.fillRect(x2 - 18, -36, 36, 28);
          ctx.fillStyle = '#fff'; ctx.fillText(`${vlabParams.levF2}N`, x2 - 13, -18);
          ctx.restore();
          ctx.fillStyle = Math.abs(M1 - M2) < 0.1 ? '#34d399' : '#fbbf24';
          ctx.font = 'bold 13px Inter';
          ctx.fillText(Math.abs(M1 - M2) < 0.1 ? '✅ ĐÒN BẨY CÂN BẰNG (F₁d₁ = F₂d₂)' : `M₁ = ${M1.toFixed(1)} N·m  vs  M₂ = ${M2.toFixed(1)} N·m`, 125, 34);
        } else if (activeVlabId === 'v_projectile') {
          const g = 10, rad = vlabParams.projAng * Math.PI / 180;
          const vx = vlabParams.projV0 * Math.cos(rad), vy = vlabParams.projV0 * Math.sin(rad);
          const tTotal = (vy + Math.sqrt(vy * vy + 2 * g * vlabParams.projH0)) / g;
          const range = Math.max(10, vx * tTotal);
          const hMax = Math.max(10, vlabParams.projH0 + (vy * vy) / (2 * g));
          const ox = 46, oy = 228, pw = 420, ph = 185;
          const scaleX = pw / Math.max(range * 1.15, 40);
          const scaleY = ph / Math.max(hMax * 1.25, 25);
          // Ground & axes
          ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + pw + 10, oy); ctx.moveTo(ox, oy); ctx.lineTo(ox, oy - ph - 10); ctx.stroke();
          // Parabolic path
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5; ctx.setLineDash([5, 4]);
          ctx.beginPath();
          for (let i = 0; i <= 60; i++) {
            const tt = (i / 60) * tTotal;
            const px = ox + vx * tt * scaleX;
            const py = oy - (vlabParams.projH0 + vy * tt - 0.5 * g * tt * tt) * scaleY;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke(); ctx.setLineDash([]);
          // Animated projectile ball
          const curT = (vlabTime * 1.2) % (tTotal + 0.6);
          const ct = Math.min(curT, tTotal);
          const bx = ox + vx * ct * scaleX;
          const by = oy - (vlabParams.projH0 + vy * ct - 0.5 * g * ct * ct) * scaleY;
          ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 11px Inter';
          ctx.fillText(`Tầm xa L = ${range.toFixed(1)} m`, ox + pw - 125, oy - 10);
          ctx.fillText(`H_max = ${hMax.toFixed(1)} m`, ox + 8, oy - ph + 6);
        } else if (activeVlabId === 'v_ideal_gas') {
          const V = vlabParams.gasV, T = vlabParams.gasT;
          const n = 0.2, R = 0.082;
          const pAtm = (n * R * T) / V;
          // Left: Cylinder with moving gas molecules
          const cx = 36, cy = 40, cw = 180, chMax = 190;
          const pistonY = cy + chMax - (V / 8.0) * (chMax - 20) - 16;
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
          ctx.strokeRect(cx, cy, cw, chMax);
          ctx.fillStyle = '#334155'; ctx.fillRect(cx + 2, pistonY - 12, cw - 4, 12);
          ctx.fillStyle = '#cbd5e1'; ctx.fillRect(cx + cw / 2 - 5, cy - 16, 10, pistonY - cy + 4);
          // Animated gas molecules
          const speed = Math.sqrt(T / 300) * 3.2;
          const gasTop = pistonY + 6, gasH = Math.max(18, cy + chMax - gasTop - 6);
          ctx.fillStyle = T > 420 ? '#fb7185' : (T < 260 ? '#38bdf8' : '#34d399');
          for (let i = 0; i < 24; i++) {
            const sx = (Math.sin(i * 12.7 + vlabTime * speed * (1 + (i % 3) * 0.2)) * 0.5 + 0.5) * (cw - 18) + cx + 9;
            const sy = (Math.cos(i * 7.3 + vlabTime * speed * (0.9 + (i % 4) * 0.15)) * 0.5 + 0.5) * gasH + gasTop;
            ctx.beginPath(); ctx.arc(sx, sy, 3.6, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 11px Inter';
          ctx.fillText(`V = ${V.toFixed(1)} L  •  T = ${T} K`, cx + 18, cy + chMax + 18);
          // Right: p-V Isotherm Hyperbola
          const gx = 268, gy = 225, gw = 205, gh = 175;
          drawArrow(ctx, gx, gy, gx + gw, gy, '#94a3b8', 1.5, 6);
          drawArrow(ctx, gx, gy, gx, gy - gh, '#94a3b8', 1.5, 6);
          ctx.fillStyle = '#cbd5e1'; ctx.fillText('p (atm)', gx + 6, gy - gh + 10); ctx.fillText('V (L)', gx + gw - 30, gy + 16);
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.4;
          ctx.beginPath();
          for (let vv = 1.5; vv <= 8.0; vv += 0.2) {
            const pp = (n * R * T) / vv;
            const px = gx + ((vv - 1) / 7.5) * (gw - 15);
            const py = gy - Math.min(gh - 8, (pp / 6.5) * gh);
            if (vv === 1.5) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          // Current state dot
          const curX = gx + ((V - 1) / 7.5) * (gw - 15);
          const curY = gy - Math.min(gh - 8, (pAtm / 6.5) * gh);
          ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(curX, curY, 6, 0, Math.PI * 2); ctx.fill();
        } else if (activeVlabId === 'v_faraday') {
          const spd = vlabParams.farSpeed, N = vlabParams.farTurns;
          const phase = vlabTime * spd * 1.8;
          const magX = 110 + Math.sin(phase) * 70;
          const emf = Math.cos(phase) * spd * N * 0.45; // derivative of flux
          // Solenoid coil
          const coilX = 240, coilY = 125;
          ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3;
          for (let i = 0; i < N; i++) {
            ctx.beginPath(); ctx.ellipse(coilX + i * 11, coilY, 9, 40, 0, 0, Math.PI * 2); ctx.stroke();
          }
          // Moving bar magnet
          ctx.fillStyle = '#ef4444'; ctx.fillRect(magX, coilY - 16, 46, 32);
          ctx.fillStyle = '#3b82f6'; ctx.fillRect(magX - 46, coilY - 16, 46, 32);
          ctx.fillStyle = '#fff'; ctx.font = 'bold 13px Inter';
          ctx.fillText('N', magX + 18, coilY + 5); ctx.fillText('S', magX - 28, coilY + 5);
          // Galvanometer dial at top right
          const gx = 425, gy = 95, gr = 42;
          ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2; ctx.stroke();
          const ang = -Math.PI / 2 + Math.max(-1.1, Math.min(1.1, emf / 10));
          ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(ang) * 32, gy + Math.sin(ang) * 32); ctx.stroke();
          ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 11px Inter'; ctx.fillText('Điện kế G', gx - 28, gy + gr + 16);
          // Bulb glow proportional to |emf|
          const glow = Math.min(1, Math.abs(emf) / 8);
          ctx.fillStyle = `rgba(250,204,21,${0.15 + glow * 0.85})`;
          ctx.beginPath(); ctx.arc(425, 195, 18, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#fde047'; ctx.stroke();
          ctx.fillStyle = '#e2e8f0'; ctx.fillText(`e_c = ${emf.toFixed(2)} V`, 390, 232);
        } else if (activeVlabId === 'v_radioactive') {
          vlabParams.radClock = Math.min(vlabParams.radHalfLife * 4, vlabParams.radClock + 0.035);
          const T = vlabParams.radHalfLife, t = vlabParams.radClock;
          const remainFrac = Math.pow(2, -t / T);
          const remainCount = Math.round(remainFrac * 100);
          // Left: 10x10 grid of nuclei (deterministic pseudo-random decay order)
          for (let i = 0; i < 100; i++) {
            const col = i % 10, row = Math.floor(i / 10);
            const rank = (i * 37 + 13) % 100;
            const alive = rank < remainCount;
            ctx.fillStyle = alive ? '#10b981' : '#475569';
            ctx.beginPath(); ctx.arc(38 + col * 18, 42 + row * 18, 6.5, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = '#34d399'; ctx.font = 'bold 11px Inter'; ctx.fillText(`Còn lại: ${remainCount}/100 hạt`, 45, 235);
          // Right: Exponential decay curve N(t)
          const gx = 258, gy = 220, gw = 215, gh = 170;
          drawArrow(ctx, gx, gy, gx + gw, gy, '#94a3b8', 1.5, 6);
          drawArrow(ctx, gx, gy, gx, gy - gh, '#94a3b8', 1.5, 6);
          ctx.fillStyle = '#cbd5e1'; ctx.fillText('N (%)', gx + 6, gy - gh + 10); ctx.fillText('t (s)', gx + gw - 25, gy + 16);
          ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let tt = 0; tt <= t; tt += 0.15) {
            const px = gx + (tt / (T * 4)) * (gw - 15);
            const py = gy - Math.pow(2, -tt / T) * (gh - 12);
            if (tt === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          if (Math.floor(vlabTime * 10) % 4 === 0) updateVlabReadouts();
        } else if (activeVlabId === 'v_density') {
          const rho = vlabParams.densityMass / vlabParams.densityVol;
          const scaleY = 192;
          ctx.fillStyle = '#334155'; ctx.fillRect(46, scaleY, 150, 12);
          ctx.fillStyle = '#64748b'; ctx.fillRect(95, 78, 52, 112);
          ctx.fillStyle = '#94a3b8'; ctx.fillRect(84, 74, 74, 7);
          ctx.fillStyle = '#f59e0b'; ctx.fillRect(102, 91, 38, 38);
          ctx.fillStyle = '#0f172a'; ctx.font = 'bold 11px Inter'; ctx.fillText(`${vlabParams.densityMass} g`, 106, 115);
          ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px Inter'; ctx.fillText('CÂN ĐO KHỐI LƯỢNG', 36, 226);
          const bx = 310, by = 52, bw = 136, bh = 170;
          ctx.fillStyle = 'rgba(56,189,248,0.28)'; ctx.fillRect(bx + 4, by + 72, bw - 8, bh - 76);
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3; ctx.strokeRect(bx, by, bw, bh);
          for (let i = 0; i < 7; i++) {
            const ty = by + 84 + i * 16;
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(bx + 5, ty); ctx.lineTo(bx + (i % 2 ? 22 : 32), ty); ctx.stroke();
          }
          ctx.fillStyle = rho <= 1 ? '#34d399' : '#f59e0b';
          const sampleY = rho <= 1 ? by + 52 : by + 132;
          ctx.fillRect(bx + 49, sampleY, 38, 38);
          ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px Inter';
          ctx.fillText('ỐNG ĐONG • MẪU VẬT', 282, 244);
          ctx.fillStyle = '#7dd3fc'; ctx.fillText(`V = ${vlabParams.densityVol} cm³`, bx + 24, by + bh + 20);
          ctx.fillStyle = rho <= 1 ? '#34d399' : '#fbbf24';
          ctx.fillText(rho <= 1 ? 'Vật nổi (ρ < ρ nước)' : 'Vật chìm (ρ > ρ nước)', 322, 30);
        } else if (activeVlabId === 'v_sound_vibration') {
          const cy = 140, amplitude = vlabParams.soundAmp * 0.65;
          const cycles = 1.5 + (vlabParams.soundFreq / 1000) * 5;
          ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(56, cy, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(56, cy, 12, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(20, 200); ctx.lineTo(W - 20, 200); ctx.stroke();
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
          ctx.beginPath();
          for (let x = 105; x <= W - 24; x += 2) {
            const phase = ((x - 105) / (W - 130)) * cycles * Math.PI * 2 - vlabTime * 4;
            const y = cy - amplitude * Math.sin(phase);
            if (x === 105) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 12px Inter';
          ctx.fillText(`${vlabParams.soundFreq} Hz • ${vlabParams.soundAmp}% biên độ`, 156, 228);
          for (let i = 0; i < 3; i++) {
            const radius = 48 + ((vlabTime * 30 + i * 28) % 86);
            ctx.strokeStyle = `rgba(56,189,248,${Math.max(0.12, 0.55 - radius / 240)})`;
            ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(56, cy, radius, -0.75, 0.75); ctx.stroke();
          }
        } else if (activeVlabId === 'v_liquid_pressure') {
          const tankX = 96, tankY = 28, tankW = 212, tankH = 220;
          ctx.fillStyle = 'rgba(14,165,233,0.32)'; ctx.fillRect(tankX + 4, tankY + 8, tankW - 8, tankH - 12);
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3; ctx.strokeRect(tankX, tankY, tankW, tankH);
          ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 12px Inter'; ctx.fillText(`ρ = ${vlabParams.liquidRho} kg/m³`, tankX + 28, tankY + 22);
          const pointY = tankY + 30 + (vlabParams.liquidDepth / 5) * 160;
          const centerY = tankY + 30;
          ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(tankX + 92, pointY, 7, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#fbbf24'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(tankX + 101, pointY); ctx.lineTo(400, pointY); ctx.stroke(); ctx.setLineDash([]);
          const arrowLen = 20 + vlabParams.liquidDepth * 10;
          for (let i = 0; i < 3; i++) {
            const y = pointY - 18 + i * 18;
            drawArrow(ctx, tankX + tankW + 12, y, tankX + tankW + 12 + arrowLen, y, '#fb7185', 2.2, 7);
          }
          ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px Inter';
          ctx.fillText(`h = ${vlabParams.liquidDepth.toFixed(1)} m`, 330, Math.max(34, pointY - 8));
          ctx.fillStyle = '#fda4af'; ctx.fillText(`p = ${(vlabParams.liquidRho * 10 * vlabParams.liquidDepth / 1000).toFixed(1)} kPa`, 330, Math.min(H - 16, pointY + 28));
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(tankX - 18, centerY); ctx.lineTo(tankX - 18, pointY); ctx.stroke();
          drawArrow(ctx, tankX - 18, centerY, tankX - 18, pointY, '#38bdf8', 1.5, 6);
        } else if (activeVlabId === 'v_series_parallel') {
          const top = 60, bottom = 218, left = 74, right = 456;
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
          ctx.beginPath();
          if (vlabParams.circuitMode === 'series') {
            ctx.moveTo(left, bottom); ctx.lineTo(left, top); ctx.lineTo(172, top);
            ctx.moveTo(228, top); ctx.lineTo(292, top);
            ctx.moveTo(348, top); ctx.lineTo(right, top); ctx.lineTo(right, bottom); ctx.lineTo(left, bottom);
          } else {
            ctx.moveTo(left, bottom); ctx.lineTo(left, top); ctx.lineTo(178, top);
            ctx.moveTo(left, bottom); ctx.lineTo(178, bottom);
            ctx.moveTo(right, top); ctx.lineTo(right, bottom);
            ctx.moveTo(234, top); ctx.lineTo(234, bottom);
            ctx.moveTo(400, top); ctx.lineTo(400, bottom);
            ctx.moveTo(234, top); ctx.lineTo(right, top);
            ctx.moveTo(234, bottom); ctx.lineTo(right, bottom);
          }
          ctx.stroke();
          ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(left - 8, 128); ctx.lineTo(left + 8, 128); ctx.moveTo(left - 14, 150); ctx.lineTo(left + 14, 150); ctx.stroke();
          ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 12px Inter'; ctx.fillText(`${vlabParams.circuitVoltage} V`, 30, 116);
          const drawResistor = (x, y, label, value) => {
            ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
            ctx.fillRect(x, y, 56, 32); ctx.strokeRect(x, y, 56, 32);
            ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 11px Inter'; ctx.fillText(`${label} ${value}Ω`, x + 5, y + 20);
          };
          if (vlabParams.circuitMode === 'series') {
            drawResistor(172, top - 16, 'R₁', vlabParams.circuitR1);
            drawResistor(292, top - 16, 'R₂', vlabParams.circuitR2);
            ctx.fillStyle = '#a7f3d0'; ctx.font = 'bold 13px Inter'; ctx.fillText('Dòng điện như nhau trên mọi phần tử', 115, 252);
          } else {
            drawResistor(206, 84, 'R₁', vlabParams.circuitR1);
            drawResistor(372, 84, 'R₂', vlabParams.circuitR2);
            ctx.fillStyle = '#a7f3d0'; ctx.font = 'bold 13px Inter'; ctx.fillText('Hiệu điện thế hai nhánh bằng nhau', 135, 252);
          }
          ctx.fillStyle = '#fda4af'; ctx.font = 'bold 12px Inter'; ctx.fillText(vlabParams.circuitMode === 'series' ? 'MẠCH NỐI TIẾP' : 'MẠCH SONG SONG', 195, 32);
        } else if (activeVlabId === 'v_newton2') {
          const acceleration = vlabParams.newtonForce / vlabParams.newtonMass;
          const t = (vlabTime % 3);
          const cartX = 44 + Math.min(350, 0.5 * acceleration * t * t * 9);
          const cartY = 180;
          ctx.strokeStyle = '#64748b'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(22, cartY + 34); ctx.lineTo(W - 20, cartY + 34); ctx.stroke();
          ctx.fillStyle = '#0f172a'; ctx.fillRect(22, cartY + 35, W - 42, 28);
          ctx.fillStyle = '#38bdf8'; ctx.fillRect(cartX, cartY, 94, 34);
          ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 12px Inter'; ctx.fillText(`m = ${vlabParams.newtonMass.toFixed(1)} kg`, cartX + 9, cartY + 21);
          ctx.fillStyle = '#0f172a';
          [cartX + 20, cartX + 74].forEach(wx => { ctx.beginPath(); ctx.arc(wx, cartY + 38, 10, 0, Math.PI * 2); ctx.fill(); });
          drawArrow(ctx, cartX + 94, cartY + 16, cartX + 94 + Math.min(125, 22 + vlabParams.newtonForce * 4), cartY + 16, '#fbbf24', 3, 10);
          ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 12px Inter'; ctx.fillText(`F = ${vlabParams.newtonForce} N`, 48, 42);
          ctx.fillStyle = '#a7f3d0'; ctx.fillText(`a = ${acceleration.toFixed(2)} m/s²`, 330, 42);
          ctx.fillStyle = '#94a3b8'; ctx.font = '11px Inter'; ctx.fillText('Mặt phẳng không ma sát', 190, 248);
        } else if (activeVlabId === 'v_doppler') {
          const sourceX = 230, sourceY = 132;
          for (let i = 1; i <= 6; i++) {
            const radius = i * 23;
            const pastX = sourceX - (vlabParams.dopSourceSpeed / 340) * radius;
            ctx.strokeStyle = `rgba(56,189,248,${0.72 - i * 0.07})`;
            ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(pastX, sourceY, radius, 0, Math.PI * 2); ctx.stroke();
          }
          ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(sourceX, sourceY, 17, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = 'bold 11px Inter'; ctx.fillText('🚑', sourceX - 10, sourceY + 4);
          drawArrow(ctx, sourceX + 18, sourceY - 28, sourceX + 92, sourceY - 28, '#fbbf24', 2.5, 9);
          ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 11px Inter'; ctx.fillText('Nguồn tiến về phía trước', sourceX - 60, 34);
          ctx.fillStyle = '#34d399'; ctx.beginPath(); ctx.arc(474, sourceY, 12, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 11px Inter'; ctx.fillText('Người nghe', 438, 166);
          ctx.fillStyle = '#7dd3fc'; ctx.fillText(`Phía trước: ${(vlabParams.dopFreq * (340 + vlabParams.dopObserverSpeed) / (340 - vlabParams.dopSourceSpeed)).toFixed(0)} Hz`, 24, 226);
          ctx.fillStyle = '#c4b5fd'; ctx.fillText(`Phía sau: ${(vlabParams.dopFreq * (340 - vlabParams.dopObserverSpeed) / (340 + vlabParams.dopSourceSpeed)).toFixed(0)} Hz`, 284, 226);
        } else if (activeVlabId === 'v_photoelectric') {
          const lambda = vlabParams.photoLambda, energy = 1240 / lambda;
          const emits = energy > vlabParams.photoWorkFn;
          const beamColor = wavelengthToRgb(lambda);
          ctx.fillStyle = '#334155'; ctx.fillRect(356, 44, 18, 184);
          ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 12px Inter'; ctx.fillText('KIM LOẠI', 326, 244);
          const photonCount = Math.round(vlabParams.photoIntensity / 14);
          for (let i = 0; i < photonCount; i++) {
            const y = 62 + i * (156 / Math.max(1, photonCount - 1));
            ctx.strokeStyle = beamColor; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(36, y); ctx.lineTo(348, y); ctx.stroke();
            const px = 36 + ((vlabTime * 95 + i * 44) % 300);
            ctx.fillStyle = beamColor; ctx.beginPath(); ctx.arc(px, y, 4, 0, Math.PI * 2); ctx.fill();
            if (emits) {
              const travel = (vlabTime * 70 + i * 35) % 125;
              ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(374 + travel, y + Math.sin(vlabTime * 4 + i) * 8, 3.5, 0, Math.PI * 2); ctx.fill();
            }
          }
          ctx.fillStyle = emits ? '#34d399' : '#fb7185'; ctx.font = 'bold 13px Inter';
          ctx.fillText(emits ? 'Photon đủ năng lượng → electron bật ra' : 'Photon chưa đủ năng lượng để bật electron', 60, 30);
          ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px Inter';
          ctx.fillText(`λ = ${lambda} nm  •  ε = ${energy.toFixed(2)} eV  •  A = ${vlabParams.photoWorkFn.toFixed(1)} eV`, 56, 254);
        }

        vlabAnimId = requestAnimationFrame(tick);
      }
      tick();
    }

    document.getElementById('openLabBtn').addEventListener('click', () => {
      activeVlabGrade = (selectedGrade === '6' || selectedGrade === '7') ? '6-7' : (selectedGrade || '11');

      renderVlabTabs();
      renderVlabControls();
      document.getElementById('virtualLabModal').classList.remove('hidden');
      startVlabLoop();
    });
    document.getElementById('closeLabBtn').addEventListener('click', () => {
      stopVlabAnim();
      document.getElementById('virtualLabModal').classList.add('hidden');
    });

    // Theme toggle (Light default, optional Dark)
    function applyTheme(mode) {
      const isLight = mode !== 'dark';
      document.body.classList.toggle('light-theme', isLight);
      const btn = document.getElementById('themeToggleBtn');
      if (btn) btn.textContent = isLight ? '🌙 Nền tối' : '☀️ Nền sáng';
      try { localStorage.setItem('vl11_theme_mode', isLight ? 'light' : 'dark'); } catch (e) {}
    }
    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      const next = document.body.classList.contains('light-theme') ? 'dark' : 'light';
      applyTheme(next);
    });
    try {
      const savedTheme = localStorage.getItem('vl11_theme_mode');
      applyTheme(savedTheme || 'light');
    } catch (e) { applyTheme('light'); }

    // =========================================================================
    // 15. WRONG QUESTIONS NOTEBOOK (SỔ TAY CÂU HAY SAI & LUYỆN LẠI LỖI SAI)
    // =========================================================================
    let activeWbFilter = 'all';
    let isDueWrongReviewMode = false;
    const WRONG_REVIEW_INTERVALS_DAYS = [1, 3, 7, 14, 30, 60];

    function getWrongReviewDueAt(item) {
      return Number(item.nextReviewAt) || 0;
    }

    function formatWrongReviewDue(item) {
      const dueAt = getWrongReviewDueAt(item);
      if (!dueAt || dueAt <= Date.now()) return 'Đến hạn ôn';
      return `Ôn lại ${new Date(dueAt).toLocaleString('vi-VN', {
        day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit'
      })}`;
    }

    function getWrongBank() {
      if (!currentUser) return [];
      const accs = loadAccounts();
      const u = accs[currentUser.username];
      return (u && Array.isArray(u.wrongBank)) ? u.wrongBank : [];
    }

    function setWrongBank(list) {
      if (!currentUser) return;
      const accs = loadAccounts();
      const u = accs[currentUser.username];
      if (!u) return;
      u.wrongBank = list.slice(0, 120);
      saveAccounts(accs);
      currentUser = u;
      updateWrongCountBadge();
    }

    function makeWrongKey(partId, qText) {
      return `${partId || 'vl11'}::${String(qText || '').trim().slice(0, 80)}`;
    }

    function saveWrongQuestion(part, q, selectedIdx) {
      if (!currentUser || !q) return;
      const key = q._wrongKey || makeWrongKey(part.id, q.question);
      const bank = getWrongBank();
      const existing = bank.find(item => item.key === key);
      const chosenText = selectedIdx >= 0 ? `${LETTERS[selectedIdx]}. ${q.options[selectedIdx]}` : 'Hết giờ';
      if (existing) {
        existing.wrongCount = (existing.wrongCount || 1) + 1;
        existing.lastWrong = chosenText;
        existing.updatedAt = Date.now();
        existing.reviewLevel = 0;
        existing.nextReviewAt = Date.now() + (isWrongReviewMode ? 10 * 60 * 1000 : 0);
        existing.lastReviewedAt = Date.now();
      } else {
        const now = Date.now();
        bank.unshift({
          key,
          partId: part.id,
          chapter: part.chapter || 'ch1',
          chapterLabel: part.chapterLabel || 'Vật Lý 11',
          partTitle: part.title || '',
          wrongCount: 1,
          lastWrong: chosenText,
          updatedAt: now,
          reviewLevel: 0,
          nextReviewAt: now,
          q: {
            topic: q.topic || '',
            question: q.question,
            options: q.options,
            correct: q.correct,
            explanation: q.explanation || '',
            graph: q.graph || null
          }
        });
      }
      setWrongBank(bank);
    }

    function scheduleWrongQuestionReview(key) {
      if (!currentUser || !key) return;
      const bank = getWrongBank();
      const item = bank.find(entry => entry.key === key);
      if (!item) return;
      const nextLevel = Math.max(0, Number(item.reviewLevel) || 0) + 1;
      const intervalDays = WRONG_REVIEW_INTERVALS_DAYS[
        Math.min(nextLevel - 1, WRONG_REVIEW_INTERVALS_DAYS.length - 1)
      ];
      const now = Date.now();
      item.reviewLevel = nextLevel;
      item.lastReviewedAt = now;
      item.nextReviewAt = now + intervalDays * 24 * 60 * 60 * 1000;
      setWrongBank(bank);
    }

    function removeWrongQuestion(key) {
      if (!currentUser || !key) return;
      const bank = getWrongBank().filter(item => item.key !== key);
      setWrongBank(bank);
    }

    function updateWrongCountBadge() {
      const badge = document.getElementById('wrongCountBadge');
      if (!badge) return;
      badge.textContent = getWrongBank().length;
    }

    function renderWrongBookTabs() {
      const el = document.getElementById('wbFilterTabs');
      el.innerHTML = '';
      [['all', 'Tất cả'], ['ch1', 'Ch.1'], ['ch2', 'Ch.2'], ['ch3', 'Ch.3'], ['ch4', 'Ch.4']].forEach(([id, lbl]) => {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = activeWbFilter === id
          ? 'px-3 py-1 rounded-lg text-xs font-extrabold bg-rose-500 text-white transition'
          : 'px-3 py-1 rounded-lg text-xs font-bold bg-slate-900 text-slate-300 border border-slate-700 transition';
        b.textContent = lbl;
        b.addEventListener('click', () => {
          activeWbFilter = id;
          renderWrongBookTabs();
          renderWrongBookList();
        });
        el.appendChild(b);
      });
    }

    function renderWrongBookList() {
      const bank = getWrongBank();
      const filtered = activeWbFilter === 'all' ? bank : bank.filter(it => it.chapter === activeWbFilter);
      const dueCount = filtered.filter(it => !getWrongReviewDueAt(it) || getWrongReviewDueAt(it) <= Date.now()).length;
      const pracBtn = document.getElementById('practiceWrongBtn');
      pracBtn.textContent = `🔥 Luyện lại các câu sai (${filtered.length})`;
      pracBtn.disabled = filtered.length === 0;
      const dueBtn = document.getElementById('practiceDueWrongBtn');
      dueBtn.textContent = `🗓️ Ôn câu đến hạn (${dueCount})`;
      dueBtn.disabled = dueCount === 0;
      document.getElementById('wbReviewSummary').textContent =
        `${dueCount} câu đến hạn trong ${filtered.length} câu · Ôn sau 1, 3, 7, 14, 30 ngày, sau đó mỗi 60 ngày.`;

      const box = document.getElementById('wbListContainer');
      if (!filtered.length) {
        box.innerHTML = `<div class="text-center py-8 text-xs text-slate-400">
          <div class="text-3xl mb-2">🎉</div>
          <p class="font-bold text-slate-300">Tuyệt vời! Chưa có câu sai nào trong mục này.</p>
          <p class="mt-1">Khi làm Quiz, bất kỳ câu nào bạn chọn sai sẽ tự động được lưu vào đây để ôn lại.</p>
        </div>`;
        return;
      }

      box.innerHTML = '';
      filtered.forEach(item => {
        const card = document.createElement('div');
        card.className = 'rounded-2xl bg-slate-900/90 border border-slate-800 p-3.5';
        const correctOpt = `${LETTERS[item.q.correct]}. ${item.q.options[item.q.correct]}`;
        const isDue = !getWrongReviewDueAt(item) || getWrongReviewDueAt(item) <= Date.now();
        card.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
            <div class="flex flex-wrap items-center gap-1.5">
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-sky-500/15 text-sky-300">${escapeHtml(item.chapterLabel)}</span>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/20 text-rose-300">Sai ${item.wrongCount || 1} lần</span>
              <span class="px-2 py-0.5 rounded text-[10px] font-bold ${isDue ? 'bg-amber-500/20 text-amber-300' : 'bg-emerald-500/15 text-emerald-300'}">${isDue ? '📌 ' : '✅ '}${escapeHtml(formatWrongReviewDue(item))}</span>
            </div>
            <button type="button" class="mark-done-btn px-2.5 py-1 rounded-lg text-[11px] font-bold bg-emerald-500/15 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-400/30 transition">
              ✓ Đã thuộc (Gỡ)
            </button>
          </div>
          <p class="text-xs sm:text-sm font-bold text-white mb-1.5">${escapeHtml(item.q.question)}</p>
          <p class="text-xs text-rose-300 mb-1">❌ Lần trước chọn: <em>${escapeHtml(item.lastWrong || '')}</em></p>
          <p class="text-xs text-emerald-400 font-semibold mb-1">✅ Đáp án đúng: ${escapeHtml(correctOpt)}</p>
          ${item.q.explanation ? `<p class="text-[11px] text-slate-400 leading-relaxed">💡 ${escapeHtml(item.q.explanation)}</p>` : ''}
        `;
        card.querySelector('.mark-done-btn').addEventListener('click', () => {
          removeWrongQuestion(item.key);
          renderWrongBookList();
        });
        box.appendChild(card);
      });
    }

    function startWrongReviewQuiz(dueOnly = false) {
      if (!requireLoginPrompt('🔒 Vui lòng đăng nhập để luyện Sổ tay câu hay sai!')) return;
      const bank = getWrongBank();
      const chapterFiltered = activeWbFilter === 'all' ? bank : bank.filter(it => it.chapter === activeWbFilter);
      const filtered = dueOnly
        ? chapterFiltered.filter(it => !getWrongReviewDueAt(it) || getWrongReviewDueAt(it) <= Date.now())
        : chapterFiltered;
      if (!filtered.length) {
        document.getElementById('wrongBookModal').classList.remove('hidden');
        renderWrongBookList();
        return;
      }
      document.getElementById('wrongBookModal').classList.add('hidden');
      isWrongReviewMode = true;
      isDueWrongReviewMode = dueOnly;
      fixedInReviewSession = 0;
      activeQuestions = shuffleArray(filtered).map(it => ({
        ...it.q,
        _wrongKey: it.key,
        _origPart: PARTS.find(p => p.id === it.partId) || { id: it.partId, chapter: it.chapter, chapterLabel: it.chapterLabel, title: it.partTitle }
      }));
      currentIndex = 0;
      score = 0;
      lives = MAX_LIVES;
      quizStartMs = Date.now();
      playerName = currentUser.fullName || currentUser.username;
      document.getElementById('quizPartBadge').textContent = `📕 Ôn Tập Sổ Tay Câu Sai (${activeQuestions.length} câu)`;
      document.getElementById('qTotalText').textContent = activeQuestions.length;
      showScreen('quizScreen');
      loadQuestion();
    }

    document.getElementById('openWrongBookBtn').addEventListener('click', () => {
      if (!requireLoginPrompt('🔒 Vui lòng đăng nhập để mở Sổ tay câu hay sai của riêng bạn!')) return;
      activeWbFilter = 'all';
      renderWrongBookTabs();
      renderWrongBookList();
      document.getElementById('wrongBookModal').classList.remove('hidden');
    });
    document.getElementById('closeWrongBookBtn').addEventListener('click', () => {
      document.getElementById('wrongBookModal').classList.add('hidden');
    });
    document.getElementById('practiceWrongBtn').addEventListener('click', startWrongReviewQuiz);
    document.getElementById('practiceDueWrongBtn').addEventListener('click', () => startWrongReviewQuiz(true));
    document.getElementById('clearAllWrongBtn').addEventListener('click', () => {
      setWrongBank([]);
      renderWrongBookList();
    });

    // =========================================================================
    // 16. REAL-TIME DEVICE NOTIFICATIONS FOR NEW TEACHER ASSIGNMENTS
    // =========================================================================
    const SEEN_ASSIGN_KEY = 'vl11_seen_assign_ids_v1';
    let assignPollInitialized = false;

    function getSeenAssignIds() {
      try { return JSON.parse(localStorage.getItem(SEEN_ASSIGN_KEY) || '[]'); }
      catch (e) { return []; }
    }

    function saveSeenAssignIds(ids) {
      try { localStorage.setItem(SEEN_ASSIGN_KEY, JSON.stringify(ids.slice(-100))); } catch (e) {}
    }

    function playNotifChime() {
      playTone(659.25, 0.12, 'sine', 0.14);
      setTimeout(() => playTone(880, 0.18, 'sine', 0.14), 120);
      setTimeout(() => playTone(1046.5, 0.24, 'sine', 0.12), 260);
    }

    const NOTIF_FALLBACK_ACK_KEY = 'vl11_notif_fallback_ack_v1';

    function isNotificationSatisfied() {
      if (typeof Notification === 'undefined') {
        try { return localStorage.getItem(NOTIF_FALLBACK_ACK_KEY) === '1'; } catch (e) { return true; }
      }
      return Notification.permission === 'granted';
    }

    function requireNotificationPermission() {
      if (isNotificationSatisfied()) return true;
      const modal = document.getElementById('notifRequiredModal');
      const deniedHint = document.getElementById('notifDeniedHint');
      const btn = document.getElementById('modalEnableNotifBtn');
      if (typeof Notification !== 'undefined' && Notification.permission === 'denied') {
        deniedHint.classList.remove('hidden');
        btn.textContent = '🔄 Tôi đã bật lại trong Cài đặt (Kiểm tra lại)';
      } else if (typeof Notification === 'undefined') {
        deniedHint.classList.add('hidden');
        btn.textContent = '✅ Xác nhận nhận thông báo qua Web & Gmail';
      } else {
        deniedHint.classList.add('hidden');
        btn.textContent = '🔔 Cho phép bật thông báo ngay';
      }
      modal.classList.remove('hidden');
      return false;
    }

    async function requestNotifPermissionFlow() {
      if (typeof Notification === 'undefined') {
        try { localStorage.setItem(NOTIF_FALLBACK_ACK_KEY, '1'); } catch (e) {}
        document.getElementById('notifRequiredModal').classList.add('hidden');
        updateNotifBtnUI();
        return true;
      }
      if (Notification.permission === 'granted') {
        document.getElementById('notifRequiredModal').classList.add('hidden');
        updateNotifBtnUI();
        return true;
      }
      try {
        const perm = await Notification.requestPermission();
        updateNotifBtnUI();
        if (perm === 'granted') {
          document.getElementById('notifRequiredModal').classList.add('hidden');
          triggerAssignmentAlert({
            id: '',
            type: 'quiz',
            title: 'Đã bật thông báo thành công! Bây giờ bạn có thể vào làm bài.',
            deadline: ''
          });
          return true;
        } else {
          requireNotificationPermission();
          return false;
        }
      } catch (e) {
        return false;
      }
    }

    function updateNotifBtnUI() {
      const btn = document.getElementById('notifToggleBtn');
      const gate = document.getElementById('notifGateBanner');
      const sub = document.getElementById('notifGateSubtext');
      const satisfied = isNotificationSatisfied();

      if (gate) {
        gate.classList.toggle('hidden', !currentUser || satisfied);
        if (sub && typeof Notification !== 'undefined' && Notification.permission === 'denied') {
          sub.innerHTML = '⚠️ Bạn đang <strong>Chặn thông báo</strong>. Hãy bấm biểu tượng ổ khóa 🔒 cạnh thanh địa chỉ → Thông báo → <strong>Cho phép</strong> rồi F5 lại.';
        }
      }
      if (!btn) return;
      if (typeof Notification === 'undefined') {
        btn.textContent = satisfied ? '🔔 Đã bật TB (Web)' : '🔔 Bật thông báo (Bắt buộc)';
        return;
      }
      if (Notification.permission === 'granted') {
        btn.textContent = '🔔 Đã bật thông báo';
        btn.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/35 transition';
      } else if (Notification.permission === 'denied') {
        btn.textContent = '🔕 Bị chặn (Cần bật)';
        btn.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-400/35 transition';
      } else {
        btn.textContent = '🔔 Bật thông báo';
      }
    }

    function triggerAssignmentAlert(assign) {
      const typeTxt = (assign.type === 'pdf' || assign.type === 'homework') ? '📄 Bài tập PDF' : '⚡ Bài tập Quiz';
      const metaTxt = `${typeTxt}${assign.deadline ? ' • Hạn: ' + formatAssignDeadline(assign.deadline) : ''}`;

      // 1. In-page floating toast + chime
      playNotifChime();
      document.getElementById('assignToastTitle').textContent = assign.title || 'Bài tập mới';
      document.getElementById('assignToastMeta').textContent = metaTxt;
      document.getElementById('assignToast').classList.remove('hidden');

      // 2. Native OS / Device Notification (Desktop & Mobile Browser)
      try {
        if (typeof Notification !== 'undefined' && Notification.permission === 'granted') {
          const n = new Notification('📢 Vật Lý 11: Giáo viên vừa giao bài mới!', {
            body: `${assign.title} (${metaTxt})`,
            tag: assign.id || 'vl11_assign'
          });
          n.onclick = () => {
            window.focus();
            showScreen('startScreen');
            const box = document.getElementById('teacherAssignmentsBox');
            if (box) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
            n.close();
          };
        }
      } catch (e) {}
    }

    function checkNewAssignmentsAndNotify(items) {
      const seen = getSeenAssignIds();
      const ids = items.map(a => a.id).filter(Boolean);
      if (!assignPollInitialized && seen.length === 0) {
        // First time ever on this device: mark existing ones as seen without spamming old ones
        assignPollInitialized = true;
        saveSeenAssignIds(ids);
        return;
      }
      assignPollInitialized = true;
      const fresh = items.filter(a => a.id && !seen.includes(a.id));
      if (fresh.length > 0) {
        triggerAssignmentAlert(fresh[0]);
        saveSeenAssignIds(Array.from(new Set([...seen, ...ids])));
      }
    }

    document.getElementById('notifToggleBtn').addEventListener('click', async () => {
      if (typeof Notification === 'undefined') {
        document.getElementById('assignToastTitle').textContent = 'Thông báo trên web đã sẵn sàng!';
        document.getElementById('assignToastMeta').textContent = 'Trình duyệt này không hỗ trợ thông báo ngoài màn hình, nhưng sẽ báo chuông & popup ngay trên web.';
        document.getElementById('assignToast').classList.remove('hidden');
        return;
      }
      if (Notification.permission === 'granted') {
        triggerAssignmentAlert({
          id: '',
          type: 'quiz',
          title: 'Thông báo về máy đang hoạt động bình thường!',
          deadline: ''
        });
        return;
      }
      try {
        const perm = await Notification.requestPermission();
        updateNotifBtnUI();
        if (perm === 'granted') {
          triggerAssignmentAlert({
            id: '',
            type: 'quiz',
            title: 'Đã bật thông báo thành công! Bạn sẽ nhận tin ngay khi giáo viên giao bài.',
            deadline: ''
          });
        }
      } catch (e) {}
    });

    document.getElementById('gateEnableNotifBtn').addEventListener('click', requestNotifPermissionFlow);
    document.getElementById('modalEnableNotifBtn').addEventListener('click', requestNotifPermissionFlow);
    document.getElementById('closeNotifModalBtn').addEventListener('click', () => {
      document.getElementById('notifRequiredModal').classList.add('hidden');
    });

    document.getElementById('closeAssignToastBtn').addEventListener('click', () => {
      document.getElementById('assignToast').classList.add('hidden');
    });
    document.getElementById('goAssignToastBtn').addEventListener('click', () => {
      document.getElementById('assignToast').classList.add('hidden');
      stopTimer();
      showScreen('startScreen');
      const box = document.getElementById('teacherAssignmentsBox');
      if (box) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
    });

    updateNotifBtnUI();
    // Auto-check for newly assigned homework every 30 seconds
    setInterval(() => {
      if (currentUser) fetchTeacherAssignments();
    }, 30000);

    // Init: Restore auto-login session first!
    restoreSession();
    try {
      if (!currentUser) {
        const savedName = localStorage.getItem('vl11_player_name');
        if (savedName) document.getElementById('playerNameInput').value = savedName;
      }
    } catch (e) {}
    renderScientistStrip();
    renderChapterTabs();
    syncAuthUI();
    updateSelectedLeaderboard();
    fetchTeacherAssignments();

/* --- PWA Install & Service Worker --- */
(function initPwaAndDownloadApp() {
  let deferredPrompt = null;
  const isStandalone = window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  const fab = document.getElementById('pwa-install-fab');
  const headerBtn = document.getElementById('openDownloadAppBtn');
  const quickBtn = document.getElementById('pwa-quick-install-btn');

  if ('serviceWorker' in navigator && location.protocol.startsWith('http')) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    });
  }

  if (isStandalone) {
    if (fab) fab.style.display = 'none';
    if (headerBtn) headerBtn.style.display = 'none';
  } else {
    if (fab && location.protocol.startsWith('http')) fab.style.display = 'inline-flex';
  }

  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    if (quickBtn) quickBtn.style.display = 'block';
  });

  window.addEventListener('appinstalled', () => {
    deferredPrompt = null;
    if (fab) fab.style.display = 'none';
    if (headerBtn) headerBtn.style.display = 'none';
    if (quickBtn) quickBtn.style.display = 'none';
  });

  window.openDownloadAppModal = function() {
    const modal = document.getElementById('download-app-modal');
    if (modal) modal.style.display = 'flex';
  };

  window.closeDownloadAppModal = function() {
    const modal = document.getElementById('download-app-modal');
    if (modal) modal.style.display = 'none';
  };

  window.triggerNativePwaInstall = async function() {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    try { await deferredPrompt.userChoice; } catch (_) {}
    deferredPrompt = null;
    if (quickBtn) quickBtn.style.display = 'none';
    window.closeDownloadAppModal();
  };
})();
