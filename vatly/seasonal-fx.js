/* =========================================================================
   Vật Lý 11 / 6–12 — Seasonal Background Themes, Auto-Date Scheduler & FX
   Chủ đề (10 lựa chọn):
     • Tự động theo ngày (mặc định mở theo lịch lễ / mùa Việt Nam)
     • Noel (01/12–31/12)       • Tết Nguyên Đán (01/01–20/02)
     • Mùa Xuân / Sakura (21/02–24/04)
     • Mùa Hè / Biển Xanh (25/04–14/08)
     • Trung Thu / Đêm Trăng (15/08–30/09)
     • Halloween (01/10–02/11)  • Tri Ân 20/11 (03/11–30/11)
     • Ngân Hà / Vũ Trụ         • Mặc định (Vật Lý gốc)
   Hiệu ứng tương tác di chuột / chạm tay • Lưu localStorage • Nhẹ 60fps
   ========================================================================= */

(function initSeasonalThemes() {
  const STORAGE_KEY = 'vatly_seasonal_theme_v2';

  const THEMES = {
    auto: {
      id: 'auto',
      label: 'Tự động theo ngày',
      icon: '📅',
      dateRange: 'Theo lịch thực tế',
      desc: 'Tự đổi phông nền theo mùa & lễ hội Việt Nam',
      bgOverlay: 'none',
      accent: '#38bdf8',
      particles: false,
      isAuto: true
    },
    noel: {
      id: 'noel',
      label: 'Noel',
      icon: '❄️',
      dateRange: '01/12 – 31/12',
      desc: 'Cây thông, ông già Noel, tuyết rơi + vệt tuyết theo chuột',
      bgOverlay: 'radial-gradient(circle at 12% 15%, rgba(185, 28, 28, 0.24), transparent 44%), radial-gradient(circle at 88% 12%, rgba(14, 116, 144, 0.28), transparent 48%), linear-gradient(180deg, rgba(10, 25, 47, 0.50) 0%, rgba(15, 23, 42, 0.22) 100%)',
      accent: '#38bdf8',
      particles: true,
      mode: 'snow'
    },
    tet: {
      id: 'tet',
      label: 'Tết Nguyên Đán',
      icon: '🧧',
      dateRange: '01/01 – 20/02',
      desc: 'Hoa đào/mai, đèn lồng đỏ, bánh chưng + tia vàng lấp lánh',
      bgOverlay: 'radial-gradient(circle at 15% 15%, rgba(220, 38, 38, 0.28), transparent 48%), radial-gradient(circle at 85% 12%, rgba(245, 158, 11, 0.26), transparent 48%), linear-gradient(180deg, rgba(69, 10, 10, 0.44) 0%, rgba(120, 53, 15, 0.18) 100%)',
      accent: '#f59e0b',
      particles: true,
      mode: 'blossom'
    },
    sakura: {
      id: 'sakura',
      label: 'Mùa Xuân (Sakura)',
      icon: '🌸',
      dateRange: '21/02 – 24/04',
      desc: 'Cành hoa anh đào, cánh hoa hồng bay nhẹ trong gió xuân',
      bgOverlay: 'radial-gradient(circle at 18% 14%, rgba(244, 114, 182, 0.24), transparent 46%), radial-gradient(circle at 82% 18%, rgba(251, 207, 232, 0.22), transparent 45%), linear-gradient(180deg, rgba(80, 20, 52, 0.30) 0%, rgba(30, 27, 45, 0.14) 100%)',
      accent: '#f472b6',
      particles: true,
      mode: 'sakura'
    },
    summer: {
      id: 'summer',
      label: 'Mùa Hè (Biển Xanh)',
      icon: '☀️',
      dateRange: '25/04 – 14/08',
      desc: 'Nắng vàng, cây dừa, bong bóng biển lấp lánh tươi mát',
      bgOverlay: 'radial-gradient(circle at 82% 12%, rgba(250, 204, 21, 0.22), transparent 40%), radial-gradient(circle at 15% 85%, rgba(6, 182, 212, 0.24), transparent 48%), linear-gradient(180deg, rgba(12, 74, 110, 0.34) 0%, rgba(15, 23, 42, 0.14) 100%)',
      accent: '#22d3ee',
      particles: true,
      mode: 'bubbles'
    },
    midautumn: {
      id: 'midautumn',
      label: 'Trung Thu (Đêm Trăng)',
      icon: '🥮',
      dateRange: '15/08 – 30/09',
      desc: 'Trăng tròn, đèn ông sao, bánh trung thu + đom đóm vàng',
      bgOverlay: 'radial-gradient(circle at 80% 14%, rgba(253, 224, 71, 0.24), transparent 40%), radial-gradient(circle at 20% 25%, rgba(234, 88, 12, 0.18), transparent 48%), linear-gradient(180deg, rgba(30, 27, 75, 0.48) 0%, rgba(15, 23, 42, 0.20) 100%)',
      accent: '#facc15',
      particles: true,
      mode: 'fireflies'
    },
    halloween: {
      id: 'halloween',
      label: 'Halloween',
      icon: '🎃',
      dateRange: '01/10 – 02/11',
      desc: 'Bí ngô phát sáng, dơi, mạng nhện + tia lửa tím cam',
      bgOverlay: 'radial-gradient(circle at 16% 84%, rgba(234, 88, 12, 0.26), transparent 44%), radial-gradient(circle at 82% 16%, rgba(126, 34, 206, 0.28), transparent 46%), linear-gradient(180deg, rgba(24, 12, 40, 0.54) 0%, rgba(15, 23, 42, 0.28) 100%)',
      accent: '#fb923c',
      particles: true,
      mode: 'embers'
    },
    teachers: {
      id: 'teachers',
      label: 'Tri Ân 20/11',
      icon: '💐',
      dateRange: '03/11 – 30/11',
      desc: 'Bó hoa tươi, sách mở, tim bay & bụi vàng tri ân thầy cô',
      bgOverlay: 'radial-gradient(circle at 15% 15%, rgba(244, 63, 94, 0.22), transparent 46%), radial-gradient(circle at 85% 82%, rgba(251, 191, 36, 0.22), transparent 46%), linear-gradient(180deg, rgba(76, 15, 36, 0.34) 0%, rgba(30, 27, 45, 0.16) 100%)',
      accent: '#fb7185',
      particles: true,
      mode: 'hearts'
    },
    galaxy: {
      id: 'galaxy',
      label: 'Ngân Hà (Vũ Trụ)',
      icon: '✨',
      dateRange: 'Chọn bất cứ lúc nào',
      desc: 'Hành tinh, tên lửa, trăng lưỡi liềm + mưa sao băng',
      bgOverlay: 'radial-gradient(circle at 20% 20%, rgba(139, 92, 246, 0.28), transparent 50%), radial-gradient(circle at 80% 10%, rgba(56, 189, 248, 0.24), transparent 45%), linear-gradient(180deg, rgba(15, 10, 40, 0.54) 0%, rgba(2, 6, 23, 0.30) 100%)',
      accent: '#a78bfa',
      particles: true,
      mode: 'stars'
    },
    default: {
      id: 'default',
      label: 'Mặc định (Gốc)',
      icon: '⚛️',
      dateRange: 'Tắt hiệu ứng',
      desc: 'Phong cách Khoa học / Vật Lý gốc gọn nhẹ',
      bgOverlay: 'none',
      accent: '#0ea5e9',
      particles: false
    }
  };

  // --- Calendar auto-resolver (MM*100 + DD for crisp range checks) ---
  function resolveAutoTheme(month1to12, day1to31) {
    const mmdd = month1to12 * 100 + day1to31;
    if (mmdd >= 1201 && mmdd <= 1231) return 'noel';
    if (mmdd >= 101 && mmdd <= 220) return 'tet';
    if (mmdd >= 221 && mmdd <= 424) return 'sakura';
    if (mmdd >= 425 && mmdd <= 814) return 'summer';
    if (mmdd >= 815 && mmdd <= 930) return 'midautumn';
    if (mmdd >= 1001 && mmdd <= 1102) return 'halloween';
    if (mmdd >= 1103 && mmdd <= 1130) return 'teachers';
    return 'default';
  }

  function getTodayAutoThemeId() {
    const now = new Date();
    return resolveAutoTheme(now.getMonth() + 1, now.getDate());
  }

  function getEffectiveThemeId(choiceId) {
    if (choiceId === 'auto') return getTodayAutoThemeId();
    return THEMES[choiceId] ? choiceId : getTodayAutoThemeId();
  }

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
    `,
    sakura: `
      <div class="vl-decor-tl vl-sway">
        <svg width="130" height="110" viewBox="0 0 130 110" fill="none">
          <path d="M-4 18 Q48 26 110 6" stroke="#78350f" stroke-width="5" stroke-linecap="round"/>
          <path d="M36 22 Q56 48 82 54" stroke="#78350f" stroke-width="3" stroke-linecap="round"/>
          <circle cx="32" cy="18" r="10" fill="#fbcfe8"/><circle cx="32" cy="18" r="4" fill="#f472b6"/>
          <circle cx="66" cy="14" r="12" fill="#f9a8d4"/><circle cx="66" cy="14" r="4.5" fill="#ec4899"/>
          <circle cx="96" cy="10" r="9" fill="#fce7f3"/><circle cx="96" cy="10" r="3.5" fill="#f472b6"/>
          <circle cx="62" cy="44" r="10" fill="#fbcfe8"/><circle cx="62" cy="44" r="3.5" fill="#ec4899"/>
          <circle cx="84" cy="54" r="8" fill="#f9a8d4"/><circle cx="84" cy="54" r="3" fill="#db2777"/>
        </svg>
      </div>
      <div class="vl-decor-br vl-float">
        <svg width="105" height="95" viewBox="0 0 105 95" fill="none">
          <path d="M108 82 Q60 66 18 74" stroke="#78350f" stroke-width="4" stroke-linecap="round"/>
          <circle cx="52" cy="68" r="11" fill="#f9a8d4"/><circle cx="52" cy="68" r="4" fill="#db2777"/>
          <circle cx="28" cy="72" r="9" fill="#fbcfe8"/><circle cx="28" cy="72" r="3.5" fill="#ec4899"/>
          <circle cx="78" cy="58" r="10" fill="#fce7f3"/><circle cx="78" cy="58" r="3.5" fill="#f472b6"/>
        </svg>
      </div>`,
    summer: `
      <div class="vl-decor-tr vl-float">
        <svg width="110" height="110" viewBox="0 0 110 110" fill="none">
          <circle cx="64" cy="46" r="24" fill="#fde047" opacity="0.92"/>
          <circle cx="64" cy="46" r="32" stroke="#facc15" stroke-width="2" stroke-dasharray="6 6" opacity="0.7"/>
          <path d="M64 6 V16 M64 76 V86 M24 46 H34 M94 46 H104 M35 18 L42 25 M86 67 L93 74 M35 74 L42 67 M86 25 L93 18" stroke="#f59e0b" stroke-width="3" stroke-linecap="round"/>
        </svg>
      </div>
      <div class="vl-decor-bl vl-sway">
        <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
          <path d="M12 118 Q24 72 52 38" stroke="#78350f" stroke-width="9" stroke-linecap="round"/>
          <path d="M52 38 Q16 26 2 52" stroke="#16a34a" stroke-width="10" stroke-linecap="round"/>
          <path d="M52 38 Q72 10 108 26" stroke="#22c55e" stroke-width="10" stroke-linecap="round"/>
          <path d="M52 38 Q84 44 102 74" stroke="#15803d" stroke-width="9" stroke-linecap="round"/>
          <circle cx="52" cy="44" r="6" fill="#92400e"/>
          <circle cx="60" cy="48" r="5" fill="#78350f"/>
        </svg>
      </div>`,
    midautumn: `
      <div class="vl-decor-tr vl-float">
        <svg width="115" height="115" viewBox="0 0 115 115" fill="none">
          <circle cx="62" cy="52" r="34" fill="#fef08a" opacity="0.92"/>
          <circle cx="62" cy="52" r="42" stroke="#fde047" stroke-width="1.5" opacity="0.35"/>
          <circle cx="52" cy="42" r="5" fill="#eab308" opacity="0.35"/>
          <circle cx="72" cy="60" r="7" fill="#eab308" opacity="0.28"/>
          <circle cx="66" cy="36" r="3.5" fill="#eab308" opacity="0.25"/>
        </svg>
      </div>
      <div class="vl-decor-tl vl-sway">
        <svg width="95" height="125" viewBox="0 0 95 125" fill="none">
          <line x1="48" y1="0" x2="48" y2="28" stroke="#facc15" stroke-width="2"/>
          <polygon points="48,26 56,50 82,50 61,65 69,90 48,74 27,90 35,65 14,50 40,50" fill="#ef4444" stroke="#fde047" stroke-width="2.5"/>
          <circle cx="48" cy="59" r="9" fill="#fef08a" opacity="0.85"/>
          <line x1="48" y1="90" x2="48" y2="112" stroke="#facc15" stroke-width="2.5"/>
        </svg>
      </div>
      <div class="vl-decor-br vl-float">
        <svg width="95" height="90" viewBox="0 0 95 90" fill="none">
          <ellipse cx="48" cy="58" rx="30" ry="20" fill="#d97706" stroke="#fbbf24" stroke-width="2.5"/>
          <ellipse cx="48" cy="54" rx="22" ry="13" fill="#b45309" opacity="0.7"/>
          <text x="48" y="59" text-anchor="middle" fill="#fef08a" font-size="11" font-weight="bold">中秋</text>
        </svg>
      </div>`,
    halloween: `
      <div class="vl-decor-tl">
        <svg width="110" height="110" viewBox="0 0 110 110" fill="none">
          <path d="M0 0 L100 0 M0 0 L80 60 M0 0 L40 95 M0 0 L0 105" stroke="#cbd5e1" stroke-width="1.2" opacity="0.45"/>
          <path d="M25 0 Q20 18 0 22 M55 0 Q42 32 0 48 M85 0 Q64 50 0 78" stroke="#cbd5e1" stroke-width="1.1" opacity="0.4" fill="none"/>
        </svg>
      </div>
      <div class="vl-decor-tr vl-float">
        <svg width="105" height="80" viewBox="0 0 105 80" fill="none">
          <path d="M52 38 Q35 16 12 26 Q24 38 18 46 Q34 40 46 46 Z" fill="#1e1b4b"/>
          <path d="M52 38 Q70 16 93 26 Q81 38 87 46 Q71 40 59 46 Z" fill="#1e1b4b"/>
          <circle cx="52" cy="40" r="6" fill="#0f172a"/>
          <circle cx="50" cy="39" r="1.2" fill="#fb923c"/>
          <circle cx="54" cy="39" r="1.2" fill="#fb923c"/>
        </svg>
      </div>
      <div class="vl-decor-bl vl-sway">
        <svg width="105" height="100" viewBox="0 0 105 100" fill="none">
          <rect x="46" y="16" width="10" height="16" rx="3" fill="#15803d"/>
          <ellipse cx="35" cy="60" rx="22" ry="28" fill="#ea580c"/>
          <ellipse cx="67" cy="60" rx="22" ry="28" fill="#ea580c"/>
          <ellipse cx="51" cy="60" rx="20" ry="30" fill="#f97316"/>
          <polygon points="34,52 44,52 39,42" fill="#fef08a"/>
          <polygon points="58,52 68,52 63,42" fill="#fef08a"/>
          <path d="M32 68 L40 74 L46 68 L51 74 L56 68 L62 74 L70 68" stroke="#fef08a" stroke-width="3" fill="none" stroke-linecap="round"/>
        </svg>
      </div>`,
    teachers: `
      <div class="vl-decor-tl vl-sway">
        <svg width="115" height="115" viewBox="0 0 115 115" fill="none">
          <path d="M22 92 L58 26" stroke="#16a34a" stroke-width="4" stroke-linecap="round"/>
          <path d="M32 94 L82 40" stroke="#15803d" stroke-width="4" stroke-linecap="round"/>
          <circle cx="58" cy="26" r="14" fill="#fb7185"/><circle cx="58" cy="26" r="5" fill="#fde047"/>
          <circle cx="82" cy="40" r="12" fill="#f472b6"/><circle cx="82" cy="40" r="4.5" fill="#fef08a"/>
          <circle cx="42" cy="46" r="10" fill="#fda4af"/><circle cx="42" cy="46" r="3.5" fill="#fde047"/>
        </svg>
      </div>
      <div class="vl-decor-br vl-float">
        <svg width="115" height="90" viewBox="0 0 115 90" fill="none">
          <path d="M12 68 Q34 54 58 66 Q82 54 104 68 L104 34 Q82 22 58 34 Q34 22 12 34 Z" fill="#fef3c7" stroke="#d97706" stroke-width="2.5"/>
          <line x1="58" y1="34" x2="58" y2="66" stroke="#b45309" stroke-width="2"/>
          <path d="M58 14 L61 21 L68 21 L62 25 L64 32 L58 28 L52 32 L54 25 L48 21 L55 21 Z" fill="#facc15"/>
          <text x="58" y="83" text-anchor="middle" fill="#fde68a" font-size="11" font-weight="bold">20 / 11</text>
        </svg>
      </div>`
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

  let selectedChoiceId = localStorage.getItem(STORAGE_KEY) || 'auto';
  if (!THEMES[selectedChoiceId]) selectedChoiceId = 'auto';
  let activeThemeId = getEffectiveThemeId(selectedChoiceId);

  let bgLayer = null;
  let decorLayer = null;
  let canvas = null;
  let ctx = null;
  let rafId = null;
  let w = 0, h = 0;
  let flakes = [];
  let trails = [];

  function ensureLayers() {
    injectDecorStyles();
    if (!bgLayer) {
      bgLayer = document.createElement('div');
      bgLayer.id = 'vatlySeasonalBg';
      bgLayer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:0;transition:opacity 0.55s ease,background 0.65s ease;opacity:0;';
      document.body.prepend(bgLayer);
    }
    if (!decorLayer) {
      decorLayer = document.createElement('div');
      decorLayer.id = 'vatlySeasonalDecor';
      decorLayer.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:1;overflow:hidden;';
      document.body.appendChild(decorLayer);
    }
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.id = 'vatlySeasonalCanvas';
      canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:2;';
      document.body.appendChild(canvas);
      ctx = canvas.getContext('2d');
      resizeCanvas();
      window.addEventListener('resize', resizeCanvas);

      let lastSpawn = 0;
      const onPointerMove = (cx, cy) => {
        const theme = THEMES[activeThemeId];
        if (!theme || !theme.particles || !canPlay()) return;
        const now = performance.now();
        if (now - lastSpawn < 18) return;
        lastSpawn = now;
        spawnTrail(cx, cy, theme.mode);
      };
      window.addEventListener('pointermove', (e) => onPointerMove(e.clientX, e.clientY), { passive: true });
      window.addEventListener('touchmove', (e) => {
        const t = e.touches && e.touches[0];
        if (t) onPointerMove(t.clientX, t.clientY);
      }, { passive: true });
      window.addEventListener('click', (e) => {
        const theme = THEMES[activeThemeId];
        if (!theme || !theme.particles || !canPlay()) return;
        for (let i = 0; i < 8; i++) spawnTrail(e.clientX, e.clientY, theme.mode, true);
      }, { passive: true });
    }
  }

  function resizeCanvas() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function initFlakes(mode) {
    const count = w < 640 ? 15 : 36;
    flakes = [];
    for (let i = 0; i < count; i++) flakes.push(makeFlake(mode, true));
  }

  function makeFlake(mode, randomY = false) {
    if (mode === 'snow') {
      return {
        x: Math.random() * w, y: randomY ? Math.random() * h : -12,
        r: 1.5 + Math.random() * 3.8, vy: 0.7 + Math.random() * 1.9, vx: (Math.random() - 0.5) * 0.6,
        swing: Math.random() * Math.PI * 2, swingSpeed: 0.015 + Math.random() * 0.025,
        alpha: 0.55 + Math.random() * 0.45, shape: Math.random() > 0.78 ? 'star' : 'dot'
      };
    }
    if (mode === 'blossom') {
      const palette = ['#fb7185', '#f43f5e', '#facc15', '#fde047', '#fda4af'];
      return {
        x: Math.random() * w, y: randomY ? Math.random() * h : -16,
        r: 4 + Math.random() * 4.5, vy: 0.8 + Math.random() * 1.4, vx: 0.3 + Math.random() * 0.8,
        rot: Math.random() * Math.PI * 2, vrot: (Math.random() - 0.5) * 0.05,
        swing: Math.random() * Math.PI * 2, color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 0.72 + Math.random() * 0.28
      };
    }
    if (mode === 'sakura') {
      const palette = ['#fbcfe8', '#f9a8d4', '#f472b6', '#fce7f3', '#fda4af'];
      return {
        x: Math.random() * w, y: randomY ? Math.random() * h : -16,
        r: 4.5 + Math.random() * 4.5, vy: 0.65 + Math.random() * 1.15, vx: 0.45 + Math.random() * 0.9,
        rot: Math.random() * Math.PI * 2, vrot: (Math.random() - 0.5) * 0.045,
        swing: Math.random() * Math.PI * 2, color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 0.75 + Math.random() * 0.25
      };
    }
    if (mode === 'bubbles') {
      return {
        x: Math.random() * w, y: randomY ? Math.random() * h : h + 14,
        r: 3 + Math.random() * 9, vy: -(0.45 + Math.random() * 1.05), vx: (Math.random() - 0.5) * 0.4,
        swing: Math.random() * Math.PI * 2, swingSpeed: 0.015 + Math.random() * 0.02,
        alpha: 0.25 + Math.random() * 0.45, color: Math.random() > 0.35 ? '#7dd3fc' : '#fef08a'
      };
    }
    if (mode === 'fireflies') {
      return {
        x: Math.random() * w, y: randomY ? Math.random() * h : h + 10,
        r: 1.8 + Math.random() * 2.8, vy: -(0.2 + Math.random() * 0.6), vx: (Math.random() - 0.5) * 0.6,
        twinkle: Math.random() * Math.PI * 2, color: Math.random() > 0.3 ? '#fde047' : '#fb923c',
        alpha: 0.4 + Math.random() * 0.6
      };
    }
    if (mode === 'embers') {
      return {
        x: Math.random() * w, y: randomY ? Math.random() * h : h + 10,
        r: 2 + Math.random() * 3.5, vy: -(0.55 + Math.random() * 1.4), vx: (Math.random() - 0.5) * 0.7,
        swing: Math.random() * Math.PI * 2, color: Math.random() > 0.45 ? '#fb923c' : '#c084fc',
        alpha: 0.5 + Math.random() * 0.5
      };
    }
    if (mode === 'hearts') {
      const palette = ['#fb7185', '#f472b6', '#fde047', '#fda4af'];
      return {
        x: Math.random() * w, y: randomY ? Math.random() * h : -14,
        r: 4 + Math.random() * 4.5, vy: 0.6 + Math.random() * 1.1, vx: (Math.random() - 0.5) * 0.5,
        swing: Math.random() * Math.PI * 2, color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 0.65 + Math.random() * 0.35, isHeart: Math.random() > 0.4
      };
    }
    // stars / galaxy
    return {
      x: Math.random() * w, y: randomY ? Math.random() * h : Math.random() * h * 0.3,
      r: 0.9 + Math.random() * 2.1, vy: 0.15 + Math.random() * 0.4, vx: -0.15 + Math.random() * 0.3,
      twinkle: Math.random() * Math.PI * 2, color: Math.random() > 0.5 ? '#c4b5fd' : '#7dd3fc',
      alpha: 0.4 + Math.random() * 0.6, shooting: Math.random() > 0.965
    };
  }

  function spawnTrail(x, y, mode, burst = false) {
    if (trails.length > 140) trails.splice(0, 12);
    const speedMult = burst ? 2.4 : 1.0;
    const count = burst ? 1 : 2;
    const colorMap = {
      snow: () => '#e0f2fe',
      blossom: () => (Math.random() > 0.4 ? '#fde047' : '#fb7185'),
      sakura: () => (Math.random() > 0.4 ? '#f9a8d4' : '#ffffff'),
      bubbles: () => (Math.random() > 0.4 ? '#7dd3fc' : '#fde047'),
      fireflies: () => (Math.random() > 0.3 ? '#fde047' : '#fb923c'),
      embers: () => (Math.random() > 0.45 ? '#fb923c' : '#c084fc'),
      hearts: () => (Math.random() > 0.4 ? '#fb7185' : '#fde047'),
      stars: () => (Math.random() > 0.5 ? '#a78bfa' : '#38bdf8')
    };
    const pickColor = colorMap[mode] || colorMap.snow;
    for (let i = 0; i < count; i++) {
      trails.push({
        x: x + (Math.random() - 0.5) * 10,
        y: y + (Math.random() - 0.5) * 10,
        vx: (Math.random() - 0.5) * 1.4 * speedMult,
        vy: (mode === 'bubbles' || mode === 'embers' || mode === 'fireflies' ? -(0.6 + Math.random() * 1.6) : (0.6 + Math.random() * 1.8)) * (burst ? 0.9 : 1),
        r: mode === 'snow' ? 2.5 + Math.random() * 3.2 : 2.2 + Math.random() * 3,
        life: 1.0, decay: 0.018 + Math.random() * 0.016,
        color: pickColor(), mode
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

  function drawHeart(x, y, size, color, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, size * 0.35);
    ctx.bezierCurveTo(-size, -size * 0.35, -size * 0.5, -size, 0, -size * 0.3);
    ctx.bezierCurveTo(size * 0.5, -size, size, -size * 0.35, 0, size * 0.35);
    ctx.fill();
    ctx.restore();
  }

  const gentle=window.matchMedia('(prefers-reduced-motion: reduce)');
  let lastTick=0;
  function canPlay(){
    return !gentle.matches && !document.hidden && !document.body.classList.contains('modalOpen')
      && !document.getElementById('startScreen').classList.contains('hidden')
      && !document.getElementById('zoomModel').open;
  }
  function syncFX(){if(canPlay() && THEMES[activeThemeId].particles)startLoop();else stopLoop()}
  document.addEventListener('visibilitychange',syncFX);
  gentle.addEventListener('change',syncFX);
  const syncObserver=new MutationObserver(syncFX);
  for(const elem of [document.body,document.getElementById('startScreen'),document.getElementById('zoomModel')]){
    syncObserver.observe(elem,{attributes:true,attributeFilter:['class','open']});
  }
  function tick(now) {
    if(!canPlay()){stopLoop();return;}
    if(now-lastTick<32){rafId=requestAnimationFrame(tick);return}
    lastTick=now;
    const theme = THEMES[activeThemeId];
    if (!theme || !theme.particles || !ctx) { stopLoop(); return; }
    ctx.clearRect(0, 0, w, h);

    const mode = theme.mode;
    for (let i = 0; i < flakes.length; i++) {
      const f = flakes[i];
      if (mode === 'snow') {
        f.swing += f.swingSpeed;
        f.x += f.vx + Math.sin(f.swing) * 0.45;
        f.y += f.vy;
        if (f.y > h + 14) { flakes[i] = makeFlake('snow', false); continue; }
        if (f.x < -14) f.x = w + 10;
        if (f.x > w + 14) f.x = -10;
        if (f.shape === 'star') drawSnowflake(f.x, f.y, f.r, f.alpha);
        else {
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(240, 249, 255, ${f.alpha})`;
          ctx.fill();
        }
      } else if (mode === 'blossom' || mode === 'sakura') {
        f.swing += 0.02;
        f.x += f.vx + Math.sin(f.swing) * 0.6;
        f.y += f.vy;
        f.rot += f.vrot;
        if (f.y > h + 18 || f.x > w + 18) { flakes[i] = makeFlake(mode, false); continue; }
        drawPetal(f);
      } else if (mode === 'bubbles') {
        f.swing += f.swingSpeed;
        f.x += f.vx + Math.sin(f.swing) * 0.45;
        f.y += f.vy;
        if (f.y < -20) { flakes[i] = makeFlake('bubbles', false); continue; }
        ctx.save();
        ctx.globalAlpha = f.alpha;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.strokeStyle = f.color;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(f.x - f.r * 0.3, f.y - f.r * 0.3, f.r * 0.25, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.65)';
        ctx.fill();
        ctx.restore();
      } else if (mode === 'fireflies') {
        f.twinkle += 0.05;
        f.x += f.vx + Math.sin(f.twinkle * 0.5) * 0.35;
        f.y += f.vy;
        if (f.y < -15) { flakes[i] = makeFlake('fireflies', false); continue; }
        const a = f.alpha * (0.45 + 0.55 * Math.abs(Math.sin(f.twinkle)));
        ctx.save();
        ctx.globalAlpha = a;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r * 2.2, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(253,224,71,0.18)';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.color;
        ctx.fill();
        ctx.restore();
      } else if (mode === 'embers') {
        f.swing += 0.04;
        f.x += f.vx + Math.sin(f.swing) * 0.6;
        f.y += f.vy;
        if (f.y < -15) { flakes[i] = makeFlake('embers', false); continue; }
        ctx.save();
        ctx.globalAlpha = f.alpha;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fillStyle = f.color;
        ctx.fill();
        ctx.restore();
      } else if (mode === 'hearts') {
        f.swing += 0.025;
        f.x += f.vx + Math.sin(f.swing) * 0.5;
        f.y += f.vy;
        if (f.y > h + 18) { flakes[i] = makeFlake('hearts', false); continue; }
        if (f.isHeart) drawHeart(f.x, f.y, f.r, f.color, f.alpha);
        else {
          ctx.save();
          ctx.globalAlpha = f.alpha;
          ctx.fillStyle = f.color;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r * 0.55, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      } else {
        // stars / galaxy
        f.twinkle += 0.045;
        const a = f.alpha * (0.45 + 0.55 * Math.sin(f.twinkle));
        if (f.shooting) {
          f.x += 5.5;
          f.y += 3.2;
          ctx.save();
          ctx.strokeStyle = `rgba(186, 230, 253, ${a})`;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(f.x, f.y);
          ctx.lineTo(f.x - 24, f.y - 14);
          ctx.stroke();
          ctx.restore();
          if (f.x > w + 40 || f.y > h + 40) flakes[i] = makeFlake('stars', false);
        } else {
          f.x += f.vx;
          f.y += f.vy;
          if (f.y > h + 10) f.y = -5;
          if (f.x < -10) f.x = w + 5;
          if (f.x > w + 10) f.x = -5;
          ctx.beginPath();
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
          ctx.fillStyle = f.color;
          ctx.globalAlpha = Math.max(0.1, a);
          ctx.fill();
          ctx.globalAlpha = 1;
        }
      }
    }

    // Mouse / touch trails
    for (let i = trails.length - 1; i >= 0; i--) {
      const p = trails[i];
      p.x += p.vx;
      p.y += p.vy;
      p.life -= p.decay;
      if (p.life <= 0) { trails.splice(i, 1); continue; }
      ctx.save();
      ctx.globalAlpha = p.life;
      if (p.mode === 'snow') {
        drawSnowflake(p.x, p.y, p.r * 0.75 * p.life + 1, p.life);
      } else if (p.mode === 'hearts') {
        drawHeart(p.x, p.y, p.r * 0.9 * p.life + 1.5, p.color, p.life);
      } else {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r * p.life + 0.8, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.fill();
      }
      ctx.restore();
    }

    rafId = requestAnimationFrame(tick);
  }

  function startLoop() { if (!rafId) rafId = requestAnimationFrame(tick); }
  function stopLoop() {
    if (rafId) { cancelAnimationFrame(rafId); rafId = null; }
    if (ctx) ctx.clearRect(0, 0, w, h);
  }

  function applySeasonalTheme(choiceId, silent = false) {
    if (!THEMES[choiceId]) choiceId = 'auto';
    selectedChoiceId = choiceId;
    activeThemeId = getEffectiveThemeId(choiceId);
    localStorage.setItem(STORAGE_KEY, choiceId);
    ensureLayers();

    const t = THEMES[activeThemeId];
    document.body.dataset.seasonalTheme = activeThemeId;

    if (t.particles) {
      bgLayer.style.background = t.bgOverlay;
      bgLayer.style.opacity = '1';
      decorLayer.innerHTML = DECOR_HTML[activeThemeId] || '';
      initFlakes(t.mode);
      startLoop();
    } else {
      bgLayer.style.opacity = '0';
      decorLayer.innerHTML = '';
      trails = [];
      stopLoop();
    }

    const triggerBtn = document.getElementById('openSeasonalBtn');
    if (triggerBtn) {
      triggerBtn.title='Đổi phông nền · '+t.label+(choiceId==='auto'?' (Tự động)':'');
      triggerBtn.setAttribute('aria-label',triggerBtn.title);
    }

    if (!silent && typeof window.showToast === 'function') {
      const msg = choiceId === 'auto'
        ? `Tự động theo ngày · ${t.icon} ${t.label} (${t.dateRange})`
        : `Phông nền mới · ${t.icon} ${t.label}`;
      window.showToast(msg, 'success', 2600);
    }
  }

  function openSeasonalPicker() {
    let modal = document.getElementById('seasonalThemeModal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'seasonalThemeModal';
      modal.className = 'hidden fixed inset-0 z-[60] bg-slate-950/80 flex items-center justify-center p-4';
      modal.innerHTML = `
        <div class="glass-card rounded-3xl w-full max-w-lg max-h-[88vh] flex flex-col p-5 pop-in border border-sky-400/35">
          <div class="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-800 shrink-0">
            <div>
              <h3 class="text-base font-black text-white">Phông nền theo mùa</h3>
              <p class="text-xs text-slate-400">Chọn một phông yêu thích hoặc để hệ thống tự đổi theo ngày.</p>
            </div>
            <button type="button" id="closeSeasonalBtn" class="w-8 h-8 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold">✕</button>
          </div>
          <div id="seasonalOptions" class="grid grid-cols-1 sm:grid-cols-2 gap-2.5 overflow-y-auto pr-1"></div>
        </div>
      `;
      document.body.appendChild(modal);
      document.getElementById('closeSeasonalBtn').addEventListener('click', () => modal.classList.add('hidden'));
      modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });
    }

    const todayAuto = THEMES[getTodayAutoThemeId()];
    const list = document.getElementById('seasonalOptions');
    list.innerHTML = Object.values(THEMES).map(t => {
      const isSelected = selectedChoiceId === t.id;
      const isFullRow = t.id === 'auto' || t.id === 'default';
      const subLabel = t.id === 'auto'
        ? `Hôm nay → <b>${todayAuto.icon} ${todayAuto.label}</b> (${todayAuto.dateRange})`
        : t.dateRange;
      return `<button type="button" data-theme-id="${t.id}" class="${isFullRow ? 'sm:col-span-2' : ''} text-left flex items-start gap-2.5 p-3 rounded-2xl border transition ${
        isSelected
          ? 'bg-sky-900/50 border-sky-400 text-white shadow-lg'
          : 'bg-slate-900/80 border-slate-700 text-slate-200 hover:border-slate-500'
      }">
        <span class="text-2xl shrink-0 leading-none mt-0.5">${t.icon}</span>
        <div class="flex-1 min-w-0">
          <div class="text-xs sm:text-sm font-extrabold flex flex-wrap items-center gap-1.5">${t.label} ${isSelected ? '<span class="text-[10px] px-1.5 py-0.5 rounded bg-sky-500/30 text-sky-200">Đang dùng</span>' : ''}</div>
          <div class="text-[10.5px] font-bold text-amber-300/90 mt-0.5">${subLabel}</div>
          <div class="text-[11px] text-slate-400 mt-0.5 leading-snug">${t.desc}</div>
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

  window.applySeasonalTheme = applySeasonalTheme;
  window.openSeasonalPicker = openSeasonalPicker;
  window.resolveSeasonalAutoTheme = resolveAutoTheme;

  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('openSeasonalBtn').addEventListener('click',openSeasonalPicker);
    applySeasonalTheme(selectedChoiceId, true);
  });
})();
