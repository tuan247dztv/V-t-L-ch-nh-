// The current Sheets service persists the old fields. Also mark durable fields
// so a server dropping new columns can round-trip each subject without a migration.
const CourseScope=(()=>{
 const mark='[TOÁN] ',fields=['title','chapter','chapterLabel','partTitle','part','note'];
 function isMath(r){
   if(!r)return false;
   if(r.subject==='math'||r.subject==='toan')return true;
   if(r.subject==='physics')return false;
   return fields.some(f=>String(r[f]??'').trim().startsWith(mark.trim()))||
     ['partId','quizId','id','chapter'].some(f=>/^(?:toan(?:6|7|8|9|10|11|12)_|TOAN_|gv_TOAN_)/.test(String(r[f]??'')))
 }
 const untag=r=>{const x={...r};for(const f of fields)if(typeof x[f]==='string'&&x[f].startsWith(mark))x[f]=x[f].slice(mark.length);return x};
 const rows=(list,math)=>Array.isArray(list)?list.filter(x=>isMath(x)===math).map(untag):[];
 function encode(p){
   const out={...p,subject:'math'};
   const tag=f=>{if(typeof out[f]==='string'&&!out[f].startsWith(mark))out[f]=mark+out[f]};
   if(p.action==='create_assignment'){
     if(!String(p.id).startsWith('TOAN_'))out.id='TOAN_'+p.id;
     tag('title');tag('chapter');
   }else if(p.action==='upload_homework'){tag('chapter');tag('note')}
   else if(p.action==='record_attempt'){tag('partTitle');tag('chapterLabel')}
   return out
 }
 return {rows,encode,isMath}
})();

/* Core Application Logic — Vật Lý 11 / 6–12 (Phase 1 Extracted) */
    let currentBgTheme = 'all';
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

    function spawnCorrectBurst(box) {
      const cx = box.right-32;
      const cy = box.top+box.height/2;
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
    function stopExpAnim(){QuizView.stop()}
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
    const SESSION_KEY = 'tt_session';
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


    function saveSession(username,persist=true){
      const target=persist?localStorage:sessionStorage;
      localStorage.removeItem(SESSION_KEY);sessionStorage.removeItem(SESSION_KEY);
      if(!username)return;
      const {fullName,className,email}=currentUser;
      const identities=JSON.parse(localStorage.getItem('tt_students')||'{}');
      identities[username]={username,fullName,className,email};
      localStorage.setItem('tt_students',JSON.stringify(identities));
      target.setItem(SESSION_KEY,JSON.stringify({username,savedAt:Date.now()}))
    }
    function restoreSession(){
      try{
        const {username}=JSON.parse(localStorage.getItem(SESSION_KEY)||sessionStorage.getItem(SESSION_KEY)||'{}');
        const info=JSON.parse(localStorage.getItem('tt_students')||'{}')[username];
        if(!username||!info||info.username!==username)return;
        const users=loadAccounts();
        currentUser=users[username]={...info,createdAt:users[username]?.createdAt||Date.now(),history:users[username]?.history||[]};
        saveAccounts(users);
      }catch{}
    }
    window.addEventListener('storage',e=>{if(e.key===SESSION_KEY)location.reload()});
    window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});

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



    let selectedGrade = localStorage.getItem('tt_grade') || "6";
    if (!GRADE_META.some(g => g.id === selectedGrade)) selectedGrade = "11";
    let selectedChapterFilter = "all";

    let selectedPartId = PARTS.find(p=>p.grade===selectedGrade).id;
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
      return PARTS.find(p => p.id === selectedPartId) || semesterPapers.find(p=>p.id===selectedPartId) || PARTS[0];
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
      const stale=()=>targetId==='startLeaderboard'&&getSelectedPart().quizId!==quizId;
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
        if(stale())return;
        const merged = normalizeLeaderboard([...localRows, ...raw]);
        renderLeaderboardTable(targetId, merged);
        if (statusId) document.getElementById(statusId).textContent = "Đã đồng bộ trực tuyến";
      } catch (e) {
        if (!stale() && statusId) document.getElementById(statusId).textContent = "Đang dùng bảng xếp hạng cục bộ";
      }
    }

    async function submitScore(part, entry) {
      if(!currentUser)return;
      saveLocalLeaderboard(part.quizId, entry);
      const totalQ = entry.total || activeQuestions.length || part.questions.length || 20;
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
const ui = id => document.getElementById(id);
const ico = name => '<svg class="ic" aria-hidden="true"><use href="#i-'+name+'"/></svg>';
const cleanText = str => str.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/đ/g,'d').trim();
function lessonTitle(title){
  if(/^(Ôn lý thuyết|Tổng ôn học kỳ)/.test(title))return title;
  const keep = ['Ôm','Y-âng','Cu-lông','Newton','Archimedes','Boyle','Charles','Trái','Đất','Mặt','Trăng','Trời','KNTT','SGK','NĐLH','UV','SI','ĐL','Jun'];
  return title.replace(/[\p{L}\p{M}-]+/gu,(s,i)=> i===0 || keep.includes(s) || s.length===1 || /[a-z][A-Z]/.test(s) ? s : s.toLowerCase()).replace(/: (\p{Ll})/gu,s=>s.toUpperCase()).replace(/ & /g,' và ');
}
function renderScientistStrip(){
  ui('scientistStrip').innerHTML='';
  for(const [key,ch] of Object.entries({galileo:'ch1',young:'ch2',newton:'ch2',coulomb:'ch3',ohm:'ch4'})){
    const scientist=SCIENTISTS[key];
    const btn=document.createElement('button');
    btn.innerHTML='<img loading="lazy" alt="" src="'+scientist.img+'"><span>'+escapeHtml(scientist.name)+'<small>'+scientist.years+'</small></span>';
    btn.title='Lớp 11 · '+CHAPTERS.find(c=>c.id===ch).shortLabel;
    btn.onclick=()=>{ chooseUnit('11',ch); ui('practice').scrollIntoView(); };
    ui('scientistStrip').append(btn);
  }
}
let studyMode='chapters',periodIndex=0;
// Reuse existing questions so the home count and the mistake notebook stay accurate.
const semesterPapers=PARTS.filter(p=>p.period===1||p.period===3).map(end=>{
  const mid=PARTS.find(p=>p.grade===end.grade&&p.period===end.period-1);
  const title='Tổng ôn học kỳ '+(end.period===1?'I':'II');
  return {...end,id:end.id+'_all',quizId:end.quizId+'_all',title,fullTerm:true,
    subtitle:mid.subtitle+' · '+end.subtitle,
    questions:mid.questions.flatMap((q,i)=>[q,end.questions[i]])};
});
function choosePeriod(n,grade=selectedGrade,full=false){
  const part=(full?semesterPapers:PARTS).find(p=>p.grade===grade&&p.period===n);
  if(!part)return;
  studyMode='periods';periodIndex=n;
  selectedGrade=grade;selectedPartId=part.id;selectedChapterFilter='all';
  currentBgTheme=part.chapter;
  localStorage.setItem('tt_grade',grade);
  ui('findLesson').value='';
  renderChapterTabs();renderParts();updateSelectedLeaderboard();
}
function reviewOverview(){
  const p=getSelectedPart();
  const best=currentUser?getUserStats(currentUser).bestByPart[p.id]:null;
  const list=ui('periodList');
  list.replaceChildren();
  for(const unit of PARTS.filter(x=>x.grade===selectedGrade&&x.period!=null)){
    const button=document.createElement('button');
    button.type='button';button.setAttribute('aria-pressed',unit.period===p.period);
    button.innerHTML=`<small>0${unit.period+1}</small>${unit.periodName}${ico('chevron-right')}`;
    button.onclick=()=>choosePeriod(unit.period);
    list.append(button);
  }
  const titles=[...new Set(p.questions.map(q=>q.topic))];
  ui('periodDetails').innerHTML=`<div class="termHeading">
    <span>${ico('notebook-pen')}</span>
    <div><small>Lớp ${selectedGrade} · ${p.questions.length} câu lý thuyết</small>
    <h3>${escapeHtml(p.subtitle)}</h3></div></div>
    ${p.period%2===1?`<label class="wholeTermLabel"><input type="checkbox" id="wholeTerm" ${p.fullTerm?'checked':''}> Ôn cả học kỳ (32 câu)</label>`:''}
    <ul>${titles.map(t=>'<li>'+escapeHtml(t)+'</li>').join('')}</ul>
    <div class="termActions"><button class="btn filled" type="button" id="doPeriod">${ico('play')}Bắt đầu ôn</button>
    <button id="periodBook" type="button">${ico('book-open')}Cẩm nang</button>
    ${best?'<strong>Điểm cao nhất '+best.score+'/'+best.total+'</strong>':''}</div>
    <p>Mỗi câu có giải thích. Em có thể làm hết bài dù trả lời sai. Phạm vi ôn tập có thể thay đổi theo tiến độ của trường.</p>`;
  if(ui('wholeTerm'))ui('wholeTerm').onchange=e=>{
    choosePeriod(p.period,p.grade,e.target.checked);
    ui('wholeTerm').focus({preventScroll:true});
  };
  ui('doPeriod').onclick=()=>ui('startBtn').click();
  ui('periodBook').onclick=()=>openHandbook(p.chapter);
}
function showMode(mode){
  if(ui('startScreen').classList.contains('hidden'))ui('homeNavBtn').click();
  if(mode==='periods')choosePeriod(periodIndex);
  else chooseUnit(selectedGrade);
  ui('practice').scrollIntoView({block:'start',behavior:'instant'});
}
ui('periodNav').onclick=ui('periodMode').onclick=()=>showMode('periods');
ui('chapterMode').onclick=()=>showMode('chapters');
function syncStudyMode(){
  const term=studyMode==='periods';
  ui('periodPanel').hidden=!term;ui('chapterPanel').hidden=term;
  ui('findLesson').parentElement.hidden=term;
  ui('periodNav').classList.toggle('nav-current',term);
  ui('practiceNav').classList.toggle('nav-current',!term);
  ui('periodMode').setAttribute('aria-pressed',term);
  ui('chapterMode').setAttribute('aria-pressed',!term);
}

function chooseUnit(grade,chapter='all'){
  studyMode='chapters';
  selectedGrade=grade;
  localStorage.setItem('tt_grade',grade);
  selectedChapterFilter=chapter;
  ui('findLesson').value='';
  currentBgTheme=chapter;
  const first=PARTS.find(p=>p.grade===grade && (chapter==='all'||p.chapter===chapter));
  if(first && (getSelectedPart().fullTerm || getSelectedPart().grade!==grade || (chapter!=='all'&&getSelectedPart().chapter!==chapter))) selectedPartId=first.id;
  renderChapterTabs();
  renderParts();
  updateSelectedLeaderboard();
}
function renderGradeTabs(){
  ui('gradeTabs').replaceChildren();
  for(const g of GRADE_META){
    const btn=document.createElement('button');
    const count=PARTS.filter(p=>p.grade===g.id).reduce((s,p)=>s+p.questions.length,0);
    btn.title=g.label+' · '+count+' câu hỏi';
    btn.innerHTML='<span>Lớp</span> '+g.id;
    btn.setAttribute('aria-pressed',g.id===selectedGrade);
    btn.onclick=()=>studyMode==='periods'?choosePeriod(periodIndex,g.id,!!getSelectedPart().fullTerm):chooseUnit(g.id);
    ui('gradeTabs').append(btn);
  }
}
const chapterName = ch=>ch.shortLabel.replace(/^Ch\.(\d+)/,'Chương $1');
function renderChapterTabs(){
  renderGradeTabs();
  const list=ui('chapterTabs');
  list.replaceChildren();
  const items=[{id:'all',shortLabel:'Tất cả chương'},...CHAPTERS.filter(ch=>ch.grade===selectedGrade)];
  items.forEach((ch,i)=>{
    const b=document.createElement('button');
    const active=selectedChapterFilter===ch.id;
    b.setAttribute('aria-pressed',active);
    b.className='chapter-tab'+(active?' active':'');
    b.innerHTML=ico(i===0?'layout-grid':'book-open')+'<span>'+escapeHtml(chapterName(ch))+'</span>';
    b.onclick=()=>chooseUnit(selectedGrade,ch.id);
    list.append(b);
  });
}
function renderParts(){
  syncStudyMode();
  if(studyMode==='periods'){reviewOverview();return}
  const el=ui('chaptersContainer');
  const query=cleanText(ui('findLesson').value);
  const bests=currentUser?getUserStats(currentUser).bestByPart:{};
  el.replaceChildren();
  CHAPTERS.filter(ch=>ch.grade===selectedGrade).forEach((ch,index)=>{
    if(selectedChapterFilter!=='all'&&ch.id!==selectedChapterFilter)return;
    const parts=PARTS.filter(p=>p.chapter===ch.id && cleanText([p.title,p.subtitle,chapterName(ch),lessonTitle(p.title)].join(' ')).includes(query));
    if(!parts.length)return;
    const group=document.createElement('section');
    group.className='chapterGroup tone'+index;
    const topic=chapterName(ch);
    const icon=/nhiệt/i.test(topic)?'thermometer':/điện|từ trường/i.test(topic)?(ch.id==='ch4'?'circuit-board':'zap'):/sóng|âm thanh/i.test(topic)?'waves':/khí|hạt nhân/i.test(topic)?'atom':/thiên văn/i.test(topic)?'orbit':'activity';
    group.innerHTML='<div class="groupHead"><span class="subjectIcon">'+ico(icon)+'</span><h3>'+escapeHtml(topic)+'</h3><small>'+parts.length+' bài · '+parts.reduce((n,p)=>n+p.questions.length,0)+' câu hỏi</small></div>';
    const rows=document.createElement('div');
    rows.className='rows';
    for(const p of parts){
      const row=document.createElement('div');
      const active=p.id===selectedPartId;
      row.className='lessonRow'+(active?' chosen':'');
      const best=bests[p.id];
      const score=best?'<small class="best">'+(best.score/best.total>=.8?'Đạt':'Cao nhất')+' '+best.score+'/'+best.total+'</small>':'';
      const btn=document.createElement('button');
      btn.className='part-card'+(active?' active':'');
      btn.dataset.partId=p.id;
      btn.setAttribute('aria-pressed',active);
      btn.innerHTML=ico('file-text')+'<span class="info"><span class="lessonName">'+escapeHtml(lessonTitle(p.title))+'</span><span class="detail">'+escapeHtml(p.subtitle)+'</span></span><span class="count">'+p.questions.length+' câu'+score+'</span>';
      btn.onclick=()=>{
        selectedPartId=p.id;
        currentBgTheme=ch.id;
        el.querySelectorAll('.part-card.active').forEach(old=>{
          old.classList.remove('active');old.setAttribute('aria-pressed','false');old.parentElement.classList.remove('chosen');
        });
        btn.classList.add('active');btn.setAttribute('aria-pressed','true');row.classList.add('chosen');
        updateSelectedLeaderboard();
      };
      const start=document.createElement('button');
      start.className='goLesson';
      start.innerHTML=ico('play')+'<span>Làm bài</span>';
      start.setAttribute('aria-label','Làm bài '+lessonTitle(p.title));
      start.onclick=()=>{btn.click();ui('startBtn').click()};
      row.append(btn,start);
      rows.append(row);
    }
    group.append(rows);
    el.append(group);
  });
  if(!el.children.length){
    el.innerHTML='<div class="empty">'+ico('search')+'Không tìm thấy bài học phù hợp.<button class="compact">Xóa bộ lọc</button></div>';
    el.querySelector('button').onclick=()=>chooseUnit(selectedGrade);
  }
}
function updateSelectedLeaderboard(){
  const part=getSelectedPart();
  ui('lbSelectedTitle').textContent='Lớp '+part.grade+' · '+lessonTitle(part.title);
  fetchLeaderboard(part.quizId,'startLeaderboard','lbSyncStatus');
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
      if(id==='resultScreen') QuizView.recap();
      if(id==='quizScreen') QuizView.reset();
      if(id==='startScreen')ui('practice').scrollIntoView({behavior:'instant'}); else window.scrollTo({top:0,behavior:'instant'});
    }

    function renderLives() {
      const el = document.getElementById('livesDisplay');
      let html = '';
      for (let i = 0; i < MAX_LIVES; i++) {
        html += QuizView.heart(i<lives);
      }
      el.innerHTML = html;
      el.setAttribute('aria-label','Còn '+lives+' lượt sai');
    }

    function stopTimer() {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
      }
    }

    function startQuiz(shouldShuffle = false) {
      if(!currentUser)playerName='Luyện tập cá nhân';
      isWrongReviewMode = false;
      const part = getSelectedPart();
      currentBgTheme = part.chapter;
      activeQuestions = shouldShuffle ? shuffleArray(part.questions) : [...part.questions];
      currentIndex = 0;
      score = 0;
      lives = MAX_LIVES;
      quizStartMs = Date.now();
      document.getElementById('quizPartBadge').textContent = part.period!=null?`Lớp ${part.grade} · ${part.title}`:`${part.icon} ${part.chapterLabel} • ${part.title}`;
      document.getElementById('qTotalText').textContent = activeQuestions.length;
      showScreen('quizScreen');
      loadQuestion();
    }

    function loadQuestion() {
      stopTimer();window.scrollTo({top:0,behavior:'instant'});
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
      const review=part.period!=null&&!isWrongReviewMode;
      ui('livesDisplay').hidden=review;
      ui('timerText').parentElement.hidden=review;
      ui('timerBar').parentElement.hidden=review;

      const container = document.getElementById('optionsContainer');
      container.innerHTML = '';
      q.options.forEach((opt, idx) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className='option-btn';
        btn.innerHTML='<span class="q-letter">'+LETTERS[idx]+'</span><span class="q-answer">'+escapeHtml(opt)+'</span><span class="q-mark" aria-hidden="true"></span>';
        btn.addEventListener('click', () => handleAnswer(idx));
        container.appendChild(btn);
      });

      const diffInfo = getQuestionDifficultyAndTime(q);
      currentQuestionDuration = diffInfo.seconds;

      QuizView.load(q._origPart||part,q,review,diffInfo);
      ui('totalElapsedText').textContent=((Date.now()-quizStartMs)/1000).toFixed(1)+'s';
      if(review){
        timerInterval=setInterval(()=>ui('totalElapsedText').textContent=((Date.now()-quizStartMs)/1000).toFixed(1)+'s',500);
        return;
      }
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
      ui('quizScreen').classList.toggle('q-alert',timeLeft<=warnThreshold);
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
      const btnRect=buttons[selectedIdx]?.getBoundingClientRect();
      buttons.forEach((btn, idx) => {
        btn.disabled = true;
        if(idx===q.correct || idx===selectedIdx){
          const ok=idx===q.correct;
          btn.classList.add(ok?'q-yes':'q-no');
          btn.querySelector('.q-mark').textContent=ok?'✓':'×';
          btn.setAttribute('aria-label',btn.innerText+(ok?' · Đáp án đúng':' · Bạn chọn sai'));
        }else btn.classList.add('q-other');
      });

      const fb = document.getElementById('feedbackBox');
      const fbTitle = document.getElementById('feedbackTitle');
      const fbExplain = document.getElementById('feedbackExplain');
      fb.classList.remove('hidden', 'bg-emerald-500/10', 'border-emerald-500/30', 'bg-rose-500/10', 'border-rose-500/30');

      if (selectedIdx === q.correct) {
        score++;
        playCorrectSfx();
        if(!matchMedia('(prefers-reduced-motion: reduce)').matches)spawnCorrectBurst(btnRect);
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
        const review=getSelectedPart().period!=null&&!isWrongReviewMode;
        if(!review)lives--;
        renderLives();
        playWrongSfx();
        fb.classList.add('bg-rose-500/10', 'border-rose-500/30');
        fbTitle.className = 'font-extrabold text-sm mb-1 text-rose-300';
        fbTitle.textContent = review?'Chưa đúng. Xem giải thích bên dưới.':selectedIdx === -1 ? '⏰ Hết giờ! Mất 1 mạng' : '❌ Chưa đúng! Mất 1 mạng';
        saveWrongQuestion(isWrongReviewMode ? (q._origPart || getSelectedPart()) : getSelectedPart(), q, selectedIdx);
        if(!review){
          showAiWrongExplanation(q, selectedIdx);
          openWrongAiModal(q, selectedIdx);
        }
      }

      document.getElementById('scoreText').textContent = score;

      fbExplain.textContent = q.explanation || `Đáp án đúng là ${LETTERS[q.correct]}.`;

      if (lives <= 0) {
        document.getElementById('nextBtn').textContent = 'Xem kết quả';
      } else if (currentIndex >= activeQuestions.length - 1) {
        document.getElementById('nextBtn').textContent = 'Hoàn thành';
      } else {
        document.getElementById('nextBtn').textContent = 'Câu tiếp';
      }
      QuizView.answer(q,selectedIdx);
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
      ui('qWrongLabel').textContent=selectedIdx<0?'Hết giờ rồi!':'Chưa đúng rồi!';
      ui('qBackToQuestion').disabled=true;
      ui('qBackToQuestion').onclick=()=>{
        if(wrongAiLockActive)return;
        modal.classList.add('hidden');QuizView.review();
      };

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
      btn.textContent = `Đọc lời giải (${secsLeft}s)`;
      if (bar) bar.style.width = '100%';

      modal.classList.remove('hidden');
      modal.tabIndex=-1;modal.focus({preventScroll:true});
      modal.querySelector('.overflow-y-auto').scrollTop=0;
      wrongAiCountdownTimer = setInterval(() => {
        secsLeft--;
        if (bar) bar.style.width = `${Math.max(0, (secsLeft / 5) * 100)}%`;
        if (secsLeft > 0) {
          btn.textContent = `Đọc lời giải (${secsLeft}s)`;
        } else {
          clearInterval(wrongAiCountdownTimer);
          wrongAiCountdownTimer = null;
          wrongAiLockActive = false;
          if (mainNextBtn) mainNextBtn.disabled = false;
          btn.disabled = false;ui('qBackToQuestion').disabled=false;
          btn.className = 'w-full py-3 rounded-xl font-extrabold text-sm transition bg-gradient-to-r from-emerald-500 to-sky-500 hover:from-emerald-400 hover:to-sky-400 text-slate-950 shadow-lg cursor-pointer';
          btn.textContent = (lives <= 0) ? 'Xem kết quả' : ((currentIndex >= activeQuestions.length - 1) ? 'Hoàn thành' : 'Câu tiếp →');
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
            badge.textContent = 'Lời giải có sẵn';
            bodyEl.textContent=fallbackExplain;TexView.hydrate(bodyEl);
          }
        })
        .catch(() => {
          if (activeQuestions[currentIndex] !== reqQuestion) return;
          badge.textContent = 'Lời giải có sẵn';
          bodyEl.innerHTML = `<p><strong>📌 Giải thích chuẩn:</strong> ${escapeHtml(fallbackExplain)}</p><p class="text-xs text-amber-300">💡 Mẹo ghi nhớ: Hãy đọc kỹ công thức/định nghĩa ở trên để không nhầm lại câu này nhé.</p>`;
        });
    }

    function nextStep() {
      if (!answered || wrongAiLockActive) return;
      ui('wrongAiModal').classList.add('hidden');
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
      ui('resLives').previousElementSibling.textContent='Mạng còn';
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

      if(part.period!=null){
        ui('resultTitle').textContent='Hoàn thành lượt ôn lý thuyết';
        ui('resultSubtitle').textContent=`Lớp ${part.grade} · ${part.title} · Đúng ${score}/${activeQuestions.length} câu.`;
        ui('resLives').previousElementSibling.textContent='Cần ôn lại';
        ui('resLives').textContent=(activeQuestions.length-score)+' câu';
      }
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

      msg.textContent='Chưa gửi được mã xác thực. Hãy kiểm tra kết nối rồi thử lại.';
      btn.disabled=false;btn.textContent='Gửi mã';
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

      try {
        const url = `${GOOGLE_SCRIPT_URL}?action=login&username=${encodeURIComponent(uname)}&passHash=${encodeURIComponent(pwHash)}&t=${Date.now()}`;
        const res = await fetch(url);
        const data = await res.json();
        if (data && data.ok && data.user) {
          const u = data.user;
          accs[u.username] = {
            username: u.username,
            fullName: u.fullName,
            className: u.className || '',
            email: u.email || '',

            createdAt: Date.now(),
            history: Array.isArray(accs[u.username]?.history)?accs[u.username].history:[]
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
      const className = document.getElementById('regClassName').value.trim() || '';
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
        if (!otpViaServer) {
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

      
      document.getElementById('nameError').classList.add('hidden');
      playerName=currentUser?.fullName||currentUser?.username||'Luyện tập cá nhân';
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
      isMuted = !isMuted;QuizView.sound();
      ui('muteBtn').innerHTML=isMuted?ico('volume-off')+' Âm thanh đang tắt':ico('volume-2')+' Âm thanh đang bật';
    });

    document.addEventListener('keydown', (e) => {
      if (document.getElementById('quizScreen').classList.contains('hidden') || document.body.classList.contains('modalOpen') || document.activeElement?.closest('header')) return;
      if (!document.getElementById('authModal').classList.contains('hidden')) return;
      if (!document.getElementById('profileModal').classList.contains('hidden')) return;
      if (document.activeElement?.matches('input:not(#qSeek),textarea,[contenteditable]')) return;
      if(e.repeat||e.ctrlKey||e.metaKey||e.altKey||document.querySelector('dialog[open]'))return;
      if(!ui('wrongAiModal').classList.contains('hidden')){
        if((e.key==='Enter'||e.key===' ')&&!wrongAiLockActive&&e.target===ui('wrongAiModal')){
          e.preventDefault();ui('wrongAiContinueBtn').click()
        }
        return
      }
      if(e.target?.closest?.('button')&&!e.target.closest('.option-btn,#nextBtn')&&['Enter',' '].includes(e.key))return;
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
          hwCachedRemoteList=CourseScope.rows(data.items,false).filter(h=>currentUser&&(h.username?h.username===currentUser.username:h.name===currentUser.fullName&&h.className===currentUser.className));
          stEl.textContent = `✅ Đã đồng bộ ${hwCachedRemoteList.length} bài nộp từ Google Sheets / Drive.`;
          renderHomeworkSubmissions();
          return;
        }
      } catch (e) {}
      stEl.textContent = '⚠️ Hiển thị bài nộp lưu tạm trên máy (hãy cập nhật Code.gs mới để đồng bộ ảnh lên Google Drive).';
      renderHomeworkSubmissions();
    }

    document.getElementById('openHomeworkBtn').addEventListener('click', () => {
      if (!requireLoginPrompt('🔒 Vui lòng đăng nhập tài khoản để chụp ảnh nộp bài tập!')) return;
      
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

/* Shared by the teacher's preview and the student's assigned test. */
(() => {
  const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm=s=>String(s??'').normalize('NFC').trim().replace(/−/g,'-').replace(/(\d),(\d)/g,'$1.$2').replace(/\s+/g,' ');
  function matches(a,b){
    const x=norm(a),y=norm(b);
    if(!x||!y)return false;
    const numeric=/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i;
    if(numeric.test(x)&&numeric.test(y))return Number(x)===Number(y);
    return x===y;
  }
  function right(q,r){
    if(q.type==='short')return matches(r,q.answer);
    if(q.type==='tf')return q.statements.every((_,j)=>r?.[j]===q.answers[j]);
    return q.correct===r;
  }
  function complete(q,r){
    if(q.type==='short')return !!norm(r);
    if(q.type==='tf')return q.statements.every((_,j)=>typeof r?.[j]==='boolean');
    return Number.isInteger(r);
  }
  const type=q=>q.type==='tf'?'Đúng / Sai':q.type==='short'?'Trả lời ngắn':'Chọn đáp án';
  function valid(q){
    if(!q||!q.question)return false;
    if(q.type==='tf')return q.statements?.length>0&&q.statements.every((s,j)=>s&&typeof q.answers?.[j]==='boolean');
    if(q.type==='short')return !!norm(q.answer);
    return q.options?.length>=2&&Number.isInteger(q.correct)&&q.correct>=0&&q.correct<q.options.length;
  }
  async function unpack(raw){
    let qs=typeof raw==='string'?JSON.parse(raw):raw;
    if(qs?.[0]?.type==='packed-v1'){
      const bytes=Uint8Array.from(atob(qs[0].data),c=>c.charCodeAt(0));
      const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
      const reader=stream.getReader(),chunks=[];let size=0;
      for(;;){const {value,done}=await reader.read();if(done)break;size+=value.length;if(size>1800000){await reader.cancel();throw Error('Đề quá lớn.')}chunks.push(value)}
      qs=JSON.parse(await new Blob(chunks).text());
    }
    if(!Array.isArray(qs)||!qs.length||!qs.every(valid))throw Error('Không đủ dữ liệu để mở đề. Hãy báo giáo viên kiểm tra lại bản giao.');
    return qs;
  }
  function open(title,qs,onFinish){
    if(!qs.length||!qs.every(valid)){alert('Đề đang thiếu câu hoặc đáp án. Hãy rà soát lại.');return}
    const dialog=document.createElement('dialog');dialog.id='teacherQuiz';dialog.setAttribute('aria-label',title);
    const now=Date.now(),responses=qs.map(q=>q.type==='tf'?[]:null);
    let i=0,graded=false,score=0;
    document.body.append(dialog);
    dialog.innerHTML=`<style>
    #teacherQuiz{box-sizing:border-box;width:min(960px,96vw);max-width:96vw;max-height:94dvh;overflow:auto;overscroll-behavior:contain;padding:0;margin:auto;border:2px solid #22213e;background:#fff;color:#1b1a38;border-radius:20px;font:500 15px/1.55 "Be Vietnam Pro",sans-serif;color-scheme:light}
    #teacherQuiz::backdrop{background:#101128b8}body:has(#teacherQuiz[open]){overflow:hidden}
    #teacherQuiz *{box-sizing:border-box}#teacherQuiz button{font:inherit;cursor:pointer;border-radius:10px;background:white;border:1px solid #b9b7d0;color:#272447;padding:9px 14px;min-height:38px}
    #teacherQuiz button:disabled{opacity:.45;cursor:default}#teacherQuiz button:not(:disabled):hover{border-color:#6542cf;background:#f0ecff;color:#413182}
    #teacherQuiz .tq-head,#teacherQuiz .tq-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;border-bottom:1px solid #dddcea;background:#fff;padding:15px 20px}
    #teacherQuiz .tq-head strong{flex:1;overflow-wrap:anywhere}#teacherQuiz .tq-foot{border-top:1px solid #dddcea;border-bottom:none}
    #teacherQuiz .tq-map{display:flex;gap:6px;overflow-x:auto;max-height:128px;padding:12px 20px;background:#f6f6ff}
    #teacherQuiz .tq-map button{padding:5px;min-width:37px}
    #teacherQuiz .answered{background:#dcf9ed;color:#155744}
    #teacherQuiz .missed{background:#ffe7ec;color:#9b1d42}
    #teacherQuiz button.selected,#teacherQuiz .tq-finish{background:#6844dc;color:white;border-color:#5433c4;font-weight:700}
    #teacherQuiz .tq-map .selected{outline:2px solid #3c307d;outline-offset:1px}
    #teacherQuiz .tq-main{padding:20px;overflow-wrap:anywhere}#teacherQuiz .tq-main p{font-size:.89rem;color:#55537a;margin:0 0 14px}
    #teacherQuiz h3{font:700 1.08rem/1.6 "Be Vietnam Pro",sans-serif;white-space:pre-wrap;margin:8px 0 16px}
    #teacherQuiz .tq-choice{display:block;text-align:left;width:100%;margin:8px 0;padding:12px 14px;white-space:pre-wrap}
    #teacherQuiz .tq-tf{display:flex;align-items:center;gap:8px;border-top:1px solid #e5e3ee;padding:12px 0}
    #teacherQuiz .tq-tf>span{flex:1}#teacherQuiz .tq-tf button{padding:7px 9px}
    #teacherQuiz img{display:block;max-width:100%;max-height:320px;object-fit:contain;margin:auto auto 12px}
    #teacherQuiz input{padding:11px;border-radius:10px;border:1px solid #8c88af;background:#fff;color:#181533;width:65%}
    #teacherQuiz .tq-result{padding:13px;border-radius:10px;white-space:pre-wrap;margin-top:12px}
    #teacherQuiz .tq-tot{background:#ffdf75;color:#231e43;padding:10px 20px;font-weight:bold}
    @media(max-width:570px){#teacherQuiz{font-size:14px}#teacherQuiz .tq-tf{flex-wrap:wrap}#teacherQuiz .tq-tf>span{flex-basis:100%}#teacherQuiz .tq-head,#teacherQuiz .tq-main,#teacherQuiz .tq-foot{padding:13px}#teacherQuiz button{padding:8px}}
    </style>
    <div class="tq-head"><strong>${onFinish?'Đề được giao':'Làm thử'} · ${safe(title)}</strong><button id="tqClose">Đóng</button></div>
    <div class="tq-tot" hidden></div><div class="tq-map"></div><div class="tq-main"></div><div class="tq-foot"><button id="tqBack">‹ Trước</button><span id="tqCount"></span><button id="tqNext">Tiếp ›</button><button class="tq-finish">Nộp bài</button></div>`;
    const $=s=>dialog.querySelector(s);
    const close=()=>{if(graded||!responses.some((r,j)=>complete(qs[j],r))||confirm('Rời đề và bỏ các câu vừa làm?'))dialog.close()};
    dialog.oncancel=ev=>{ev.preventDefault();close()};dialog.onclose=()=>{QuizView.clearPaper(dialog)};$('#tqClose').onclick=close;
    function status(){
      const done=qs.filter((q,j)=>complete(q,responses[j])).length;
      $('#tqCount').textContent=done+' / '+qs.length+' câu';
      $('.tq-map').innerHTML=qs.map((q,j)=>`<button data-n="${j}" class="${j===i?'selected':graded?(right(q,responses[j])?'answered':'missed'):complete(q,responses[j])?'answered':''}">${j+1}</button>`).join('');
      const map=$('.tq-map'),active=map.children[i];map.scrollLeft=active.offsetLeft-map.offsetLeft-map.clientWidth/2;
    }
    function paint(){
      const q=qs[i],r=responses[i];
      const pick=(value,label,sel,j='')=>`<button class="${j===''?'tq-choice ':''}${sel?'selected':''}" aria-pressed="${sel}" ${graded?'disabled':''} data-pick="${value}" data-row="${j}">${safe(label)}</button>`;
      let controls,answer;
      if(q.type==='short'){
        controls=`<input autocomplete="off" aria-label="Trả lời ngắn" placeholder="Nhập đáp án" value="${safe(r)}" ${graded?'disabled':''}> ${safe(q.unit)}`;
        answer=q.answer+' '+(q.unit||'');
      }else if(q.type==='tf'){
        controls=q.statements.map((s,j)=>`<div class="tq-tf"><span>${String.fromCharCode(97+j)}) ${safe(s)}</span>${pick(1,'Đúng',r[j]===true,j)}${pick(0,'Sai',r[j]===false,j)}</div>`).join('');
        answer=q.answers.map((x,j)=>String.fromCharCode(97+j)+') '+(x?'Đúng':'Sai')).join(' · ');
      }else{
        controls=q.options.map((o,j)=>pick(j,o,r===j)).join('');
        answer=String.fromCharCode(65+q.correct)+'. '+q.options[q.correct];
      }
      const ok=right(q,r);
      $('.tq-main').innerHTML=`<p>${safe(q.section||type(q))}</p><h3>Câu ${safe(q.number||i+1)}. ${safe(q.question)}</h3>
      ${q.figure&&/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(q.figure)?'<img alt="Hình trong đề" src="'+q.figure+'">':''}
      ${controls}${graded?`<div class="tq-result ${ok?'answered':'missed'}"><b>${ok?'Đúng':'Chưa đúng'} · Đáp án ${safe(answer)}</b><br>${safe(q.explanation)}</div>`:''}`;
      TexView.hydrate($('.tq-main'));
      QuizView.paper(dialog,q,i,graded);
      $('#tqBack').disabled=!i;$('#tqNext').disabled=i===qs.length-1;
      status();
    }
    $('.tq-main').onclick=ev=>{
      const b=ev.target.closest('[data-pick]');if(!b||graded)return;
      if(b.dataset.row==='')responses[i]=+b.dataset.pick;else responses[i][+b.dataset.row]=!!Number(b.dataset.pick);
      const scroll=dialog.scrollTop;paint();dialog.scrollTop=scroll;
      $('.tq-main [data-pick="'+b.dataset.pick+'"][data-row="'+b.dataset.row+'"]')?.focus({preventScroll:true});
    };
    $('.tq-main').oninput=ev=>{if(!graded&&ev.target.tagName==='INPUT'){responses[i]=ev.target.value;status()}};
    const go=n=>{if(n>=0&&n<qs.length){i=n;paint();dialog.scrollTop=0}};
    $('.tq-map').onclick=ev=>{if(ev.target.dataset.n!=null)go(+ev.target.dataset.n)};
    $('#tqBack').onclick=()=>go(i-1);$('#tqNext').onclick=()=>go(i+1);
    $('.tq-finish').onclick=()=>{
      if(graded)return close();
      const missing=qs.filter((q,j)=>!complete(q,responses[j])).length;
      if(!confirm((missing?'Còn '+missing+' câu chưa hoàn tất. ':'')+'Nộp bài? Mỗi câu tính một điểm, câu đúng/sai cần đúng tất cả các ý.'))return;
      graded=true;score=qs.filter((q,j)=>right(q,responses[j])).length;
      $('.tq-tot').hidden=false;$('.tq-tot').textContent='Đúng '+score+'/'+qs.length+' câu · '+(score*10/qs.length).toFixed(2)+'/10'+(onFinish?'':' · Bản thử không gửi điểm');
      $('.tq-finish').textContent='Kết thúc';go(0);
      if(onFinish)onFinish(score,Number(((Date.now()-now)/1000).toFixed(1)));
    };
    dialog.showModal();paint();
  }
  window.QuizPaper={open,unpack,right};
})();

    function isTeacherQuiz(a) {
      const raw=a.customQuestionsJson;
      return a.partId==='ai_custom'||(Array.isArray(raw)?raw.length>0:typeof raw==='string'&&!/^(?:\s*|\s*\[\s*\]\s*|\s*null\s*)$/.test(raw));
    }

    function isAssignmentForCurrentUser(a) {
      const raw = String(a.targetStudents || 'ALL').trim();
      if (!raw || raw.toUpperCase() === 'ALL' || raw.toLowerCase() === 'tất cả') {
        
        if(!currentUser)return false;
        const normalize=x=>String(x||'').toLowerCase().replace(/^lớp\s*/,'').replace(/\s+/g,'');
        const group=normalize(a.className),studentClass=normalize(currentUser.className);
        if(!group || ['all','tấtcả','tatca','*'].includes(group))return true;
        return group.split(/[,;]+/).some(g=>g===studentClass||(/^(?:[6-9]|1[0-2])$/.test(g)&&studentClass.startsWith(g)));
      }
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
        const allItems=CourseScope.rows(data?.assignments,false).filter(a=>a.status!=='Đã đóng');
        const items = allItems.filter(isAssignmentForCurrentUser);
        ui('showAssignments').classList.toggle('hidden',!items.length);
        ui('assignLabel').textContent=items.length+' bài được giao';
        if (typeof checkNewAssignmentsAndNotify === 'function') checkNewAssignmentsAndNotify(items);
        if (!items.length) {
          box.classList.add('hidden');
          return;
        }
        box.classList.remove('hidden');
        listEl.innerHTML = '';
        items.forEach(a => {
          const isPdfOnly = (a.type === 'pdf' || a.type === 'homework');
          const badge = isPdfOnly ? '📄 Bài tập PDF' : isTeacherQuiz(a)?'Đề giáo viên giao':'Trắc nghiệm';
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
                : `<button type="button" class="do-assign-btn px-3.5 py-2 rounded-xl text-xs font-extrabold bg-sky-500 hover:bg-sky-400 text-slate-950 transition">Làm bài</button>`
              }
            </div>
          `;
          row.querySelector('.do-assign-btn').addEventListener('click', async () => {
            if (isPdfOnly) {
              document.getElementById('openHomeworkBtn').click();
              if (a.chapter && document.getElementById('hwChapter')) {
                const sel = document.getElementById('hwChapter');
                if (Array.from(sel.options).some(o => o.value === a.chapter)) sel.value = a.chapter;
              }
              document.getElementById('hwNote').value = a.title;
            } else {
              if(isTeacherQuiz(a)){
                if(!requireLoginPrompt('Đăng nhập để làm đề giáo viên giao.'))return;
                
                if(!a.customQuestionsJson){alert('Chưa nhận được nội dung đề. Hãy báo giáo viên đồng bộ lại.');return}
                let questions;
                try{questions=await QuizPaper.unpack(a.customQuestionsJson)}
                catch(err){alert('Không mở được đề. '+err.message);return}
                const id='gv_'+String(a.id||a.title);
                const part={id,quizId:id,title:a.title,chapter:'teacher',chapterLabel:a.chapter||'Đề giáo viên giao',questions};
                const who=currentUser.username;
                QuizPaper.open(a.title,questions,(points,duration)=>{
                  if(!currentUser||currentUser.username!==who)return;
                  const name=currentUser.fullName||who;
                  const total=questions.length;
                  recordUserAttempt(part,points,total,MAX_LIVES,duration);
                  submitScore(part,{name,score:points,total,lives:MAX_LIVES,duration,timestamp:Date.now()});
                });
                return;
              }
              if (a.partId && PARTS.some(p => p.id === a.partId)) {
                studyMode='chapters'; selectedPartId=a.partId; selectedGrade=getSelectedPart().grade; selectedChapterFilter='all';ui('findLesson').value=''; renderChapterTabs();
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

      badge.textContent = 'Lời giải có sẵn';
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
    // 13. Cẩm nang và công thức
    let activeHbGrade=selectedGrade, activeHbChapter, hbTopics=[];
    const hbModal=ui('handbookModal'), hbSearch=ui('hbSearchInput'), hbPicker=ui('hbPicker');
    const hbList=ui('hbChapterTabs'), hbBox=ui('hbContent');

    function renderHandbookTabs(){
      const grades=ui('hbGradeTabs');
      if(!grades.childElementCount)for(const g of GRADE_META){
        const b=document.createElement('button');
        b.type='button';
        b.dataset.grade=g.id;
        b.setAttribute('aria-label',g.label);
        b.innerHTML='<span>Lớp </span>'+escapeHtml(g.id);
        b.onclick=()=>openHandbook(null,g.id);
        grades.append(b);
      }
      for(const b of grades.children)b.setAttribute('aria-pressed',b.dataset.grade===activeHbGrade);
      hbTopics=CHAPTERS.filter(c=>c.grade===activeHbGrade&&c.id!=='all').map(c=>({
        id:c.id,name:c.shortLabel.replace(/^.*?:\s*/,''),label:chapterName(c)
      }));
      ui('hbCount').textContent=hbTopics.length;
      hbTopics.push({id:'const',name:'Hằng số vật lý',label:'Hằng số vật lý'});
      hbList.replaceChildren();
      hbPicker.replaceChildren();
      hbTopics.forEach(({id,name,label},i)=>{
        const b=document.createElement('button');
        b.type='button';
        b.setAttribute('aria-label',label);
        b.innerHTML=(id==='const'?ico('atom'):'<span>'+String(i+1).padStart(2,'0')+'</span>')+escapeHtml(name);
        b.onclick=()=>selectHbTopic(id);
        hbList.append(b);
        hbPicker.add(new Option(label,id));
      });
    }

    function selectHbTopic(id){
      activeHbChapter=hbTopics.find(t=>t.id===id)?.id||hbTopics[0].id;
      hbPicker.value=activeHbChapter;
      for(const [i,button] of [...hbList.children].entries())
        button.setAttribute('aria-pressed',hbTopics[i].id===activeHbChapter);
      hbSearch.value='';
      hbSearch.placeholder='Tìm kiếm…';
      renderHandbookContent();
      const current=hbList.children[hbPicker.selectedIndex];
      if(current.offsetTop<hbList.scrollTop||current.offsetTop+current.offsetHeight>hbList.scrollTop+hbList.clientHeight)
        hbList.scrollTop=current.offsetTop-5;
    }

    function renderHandbookContent(){
      const value=hbSearch.value.trim(),query=cleanText(value);
      const constants=activeHbChapter==='const';
      const current=hbTopics[hbPicker.selectedIndex];
      ui('hbTitle').textContent='Lớp '+activeHbGrade+' • '+(query?'Kết quả tìm kiếm':current.name);
      ui('hbPracticeChapterBtn').hidden=constants||!!query;
      hbBox.replaceChildren();
      hbBox.scrollTop=0;
      // Search across this grade even if the constants view is open.
      const matches=s=>!query||cleanText(String(s).replace(/<[^>]+>/g,'').replace(/&nbsp;/g,' ')).includes(query);
      for(const {id,label} of hbTopics){
        if(id==='const'||(!query&&id!==activeHbChapter))continue;
        const ch=HANDBOOK_DATA[id];
        for(const sec of ch?.sections||[]){
          const notes=sec.notes||[];
          const all=matches([ch.title,sec.name,...notes].join(' '));
          // Grade 11 supplies local formula markup. Other grades have plain text.
          const rows=[
            ...(sec.formulas||[]),
            ...(sec.items||[]).map(x=>({label:x.t,html:escapeHtml(x.f),hint:x.n}))
          ].filter(f=>all||matches([f.label,f.html,f.hint].join(' ')));
          if(!rows.length)continue;
          const section=document.createElement('section');
          section.className='hbPage';
          if(query){
            const go=document.createElement('button');
            go.className='hbGo';
            go.innerHTML=escapeHtml(label)+ico('chevron-right');
            go.onclick=()=>{selectHbTopic(id);hbBox.focus({preventScroll:true})};
            section.append(go);
          }
          section.insertAdjacentHTML('beforeend',`
            <dl class="${rows.some(f=>f.hint)?'hbExplained':'hbFormulas'}" aria-label="${escapeHtml(sec.name)}">
              ${rows.map(f=>`<div><dt>${escapeHtml(f.label)}</dt>
                <dd class="math-expr">${f.html}</dd>
                ${f.hint?'<dd class="hbHint">'+escapeHtml(f.hint)+'</dd>':''}</div>`).join('')}
            </dl>
            ${notes.length?`<div class="hbNotes"><h5>${ico('notebook-pen')}Ghi nhớ</h5>
              <ul>${notes.map(n=>'<li>'+n+'</li>').join('')}</ul></div>`:''}`);
          hbBox.append(section);
        }
      }
      if(constants||query)renderConstantsTable(query,matches);
      if(!hbBox.children.length){
        const empty=document.createElement('p');
        empty.className='hbEmpty';
        empty.setAttribute('role','status');
        empty.textContent=value?'Không tìm thấy “'+value+'” trong lớp '+activeHbGrade+'. Hãy thử từ khóa khác.':'Chương này chưa có ghi chú.';
        hbBox.append(empty);
      }
    }

    function renderConstantsTable(query,matches){
      const rows=PHYSICS_CONSTANTS.filter(c=>matches(['Hằng số vật lý',c.name,c.sym,c.val,c.unit,c.tag].join(' ')));
      if(!rows.length)return;
      const wrap=document.createElement('section');
      wrap.className='hbConstants';
      wrap.innerHTML=`${query?'<h5>Hằng số vật lý</h5>':''}
        <table aria-label="Hằng số vật lý thông dụng">
          <thead><tr><th>Đại lượng</th><th>Ký hiệu</th><th>Giá trị</th><th>Đơn vị</th><th>Chủ đề</th></tr></thead>
          <tbody>${rows.map(c=>`<tr>
            <th scope="row">${escapeHtml(c.name)}</th>
            <td>${escapeHtml(c.sym)}</td><td>${escapeHtml(c.val)}</td>
            <td>${escapeHtml(c.unit)}</td><td>${escapeHtml(c.tag)}</td>
          </tr>`).join('')}</tbody>
        </table>`;
      hbBox.append(wrap);
    }

    function openHandbook(chapter,grade=selectedGrade){
      activeHbGrade=grade;
      hbModal.classList.remove('hidden');
      renderHandbookTabs();
      selectHbTopic(chapter);
    }
    function expandHandbook(expanded){
      hbModal.classList.toggle('labWide',expanded);
      const btn=ui('hbExpand');
      btn.setAttribute('aria-pressed',expanded);
      btn.title=expanded?'Thu nhỏ':'Mở rộng';
      btn.setAttribute('aria-label',btn.title);
      btn.innerHTML=ico(expanded?'minimize':'maximize');
    }
    function closeHandbook(){
      hbModal.classList.add('hidden');
      expandHandbook(false);
    }
    ui('openHandbookBtn').onclick=()=>openHandbook(getSelectedPart().chapter);
    ui('closeHandbookBtn').onclick=closeHandbook;
    ui('hbExpand').onclick=()=>expandHandbook(!hbModal.classList.contains('labWide'));
    hbSearch.oninput=renderHandbookContent;
    hbPicker.onchange=()=>selectHbTopic(hbPicker.value);
    function stepHbTopic(offset){
      selectHbTopic(hbTopics[(hbPicker.selectedIndex+offset+hbTopics.length)%hbTopics.length].id);
    }
    ui('hbPrev').onclick=()=>stepHbTopic(-1);
    ui('hbNext').onclick=()=>stepHbTopic(1);
    ui('hbPracticeChapterBtn').onclick=()=>{
      if(activeHbChapter==='const')return;
      if(!ui('quizScreen').classList.contains('hidden')&&!confirm('Rời bài đang làm để chọn chương khác?'))return;
      closeHandbook();
      stopTimer();chooseUnit(activeHbGrade,activeHbChapter);showScreen('startScreen');
    };


    // =========================================================================
    // 14. INTERACTIVE VIRTUAL PHYSICS LAB
    // =========================================================================
/* VLab moved to ./experiments.js (Phase 2) */
    function applyTheme(mode) {
      const isLight = mode !== 'dark';
      document.body.classList.toggle('light-theme', isLight);
      const btn = document.getElementById('themeToggleBtn');
      if(btn){btn.innerHTML=ico(isLight?'moon':'sun')+(isLight?' Nền tối':' Nền sáng');btn.title=isLight?'Dùng giao diện tối':'Dùng giao diện sáng';btn.setAttribute('aria-label',btn.title)}
      try { localStorage.setItem('tt_theme', isLight ? 'light' : 'dark'); } catch (e) {}
    }
    document.getElementById('themeToggleBtn').addEventListener('click', () => {
      const next = document.body.classList.contains('light-theme') ? 'dark' : 'light';
      applyTheme(next);
    });
    try {
      const savedTheme = localStorage.getItem('tt_theme');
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
      if(part.fullTerm)part=PARTS.find(p=>p.period!=null&&p.questions.includes(q))||part;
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
            theory: !!q.theory,graph: q.graph || null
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
      badge.textContent = getWrongBank().length; badge.hidden=badge.textContent==='0';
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
      playerName=currentUser?.fullName||currentUser?.username||'Luyện tập cá nhân';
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
    document.getElementById('practiceWrongBtn').addEventListener('click', () => startWrongReviewQuiz(false));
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
      const satisfied = true;

      if (gate) {
        gate.classList.toggle('hidden', !currentUser || satisfied);
        if (sub && typeof Notification !== 'undefined' && Notification.permission === 'denied') {
          sub.innerHTML = '⚠️ Bạn đang <strong>Chặn thông báo</strong>. Hãy bấm biểu tượng ổ khóa 🔒 cạnh thanh địa chỉ → Thông báo → <strong>Cho phép</strong> rồi F5 lại.';
        }
      }
      if (!btn) return;
      if (typeof Notification === 'undefined') {
        btn.innerHTML=ico('bell')+(satisfied?' Đã bật thông báo':' Bật thông báo');
        return;
      }
      if (Notification.permission === 'granted') {
        btn.innerHTML=ico('bell')+' Đã bật thông báo';
        btn.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/35 transition';
      } else if (Notification.permission === 'denied') {
        btn.innerHTML=ico('bell')+' Thông báo bị chặn';
        btn.className = 'px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-500/20 text-rose-300 border border-rose-400/35 transition';
      } else {
        btn.innerHTML=ico('bell')+' Bật thông báo';
      }
    }

    function triggerAssignmentAlert(assign) {
      const typeTxt = (assign.type === 'pdf' || assign.type === 'homework') ? '📄 Bài tập PDF' : 'Trắc nghiệm';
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
            if(box){ui('assignmentDetails').hidden=false;ui('showAssignments').setAttribute('aria-expanded','true');box.scrollIntoView({ behavior: 'smooth', block: 'center' });}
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
      if(box){ui('assignmentDetails').hidden=false;ui('showAssignments').setAttribute('aria-expanded','true');box.scrollIntoView({ behavior: 'smooth', block: 'center' });}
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
