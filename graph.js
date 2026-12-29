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

    function renderQuestionGraph(graphCfg,card=document.getElementById('graphCard'),canvas=document.getElementById('questionGraphCanvas')){
      if (!graphCfg || !canvas) {
        if (card) card.classList.add('hidden');
        return;
      }
      card.classList.remove('hidden');

      const ctx = canvas.getContext('2d');
      const W = 560, H = 205;
      ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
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

      drawArrow(ctx, padL, midY, W - padR + 14, midY, '#c9d2ed', 1.5, 7);
      drawArrow(ctx, padL, H - padB + 6, padL, padT - 18, '#c9d2ed', 1.5, 7);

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
