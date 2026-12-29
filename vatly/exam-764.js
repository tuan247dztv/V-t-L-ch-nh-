/* =========================================================================
   Vật Lý 11 (CT GDPT 2018) — Đề Thi & Ngân Hàng 3 Dạng Thức (QĐ 764/QĐ-BGDĐT)
   Phase 3: 18 câu MCQ (4,5đ) + 4 câu Đúng/Sai 4 ý (4,0đ) + 6 câu Trả lời ngắn (1,5đ)
   Tổng điểm: 10,0 điểm • Tự chuẩn hóa dấu phẩy/chấm • Lời giải chuẩn SGK mới
   ========================================================================= */

(function initExam764Module() {
  const EXAM_764_MCQ = [
    // --- Chương 1: Dao động (5 câu) ---
    {
      id: 'm1',
      chapter: 'Ch.1 • Dao động',
      question: 'Một vật dao động điều hòa với phương trình x = 6cos(4πt + π/3) (cm). Tần số góc và chu kì dao động của vật là:',
      options: ['4π rad/s và 0,5 s', '4 rad/s và 2 s', '2π rad/s và 1 s', '6 rad/s và 0,5 s'],
      correct: 0,
      explanation: 'Từ x = A·cos(ωt + φ₀) có ω = 4π rad/s ⇒ T = 2π/ω = 2π/(4π) = 0,5 s.'
    },
    {
      id: 'm2',
      chapter: 'Ch.1 • Dao động',
      question: 'Trong dao động điều hòa, vectơ gia tốc a và vectơ li độ x luôn có mối liên hệ:',
      options: ['Cùng chiều nhau và tỉ lệ thuận', 'Ngược chiều nhau, a = −ω²x', 'Vuông pha với nhau', 'Gia tốc sớm pha π/2 so với li độ'],
      correct: 1,
      explanation: 'Hệ thức a = −ω²x chứng tỏ gia tốc luôn ngược pha với li độ và luôn hướng về vị trí cân bằng.'
    },
    {
      id: 'm3',
      chapter: 'Ch.1 • Dao động',
      question: 'Đồ thị li độ – thời gian (x − t) của một vật dao động điều hòa có dạng là đường hình sin. Tại thời điểm vật đi qua vị trí cân bằng (x = 0) thì:',
      options: ['Tốc độ bằng 0, gia tốc cực đại', 'Tốc độ cực đại, độ lớn gia tốc bằng 0', 'Động năng bằng thế năng', 'Thế năng đạt cực đại'],
      correct: 1,
      explanation: 'Tại x = 0: |v| = v_max = ωA, động năng cực đại, thế năng bằng 0 và a = −ω²x = 0.'
    },
    {
      id: 'm4',
      chapter: 'Ch.1 • Dao động',
      question: 'Bộ giảm xóc trên xe máy hoạt động dựa trên ứng dụng của hiện tượng:',
      options: ['Dao động cộng hưởng', 'Dao động cưỡng bức', 'Dao động tắt dần', 'Dao động duy trì'],
      correct: 2,
      explanation: 'Bộ giảm xóc tạo lực cản làm dao động của khung xe tắt nhanh sau khi đi qua chỗ xóc, giúp xe êm ái.'
    },
    {
      id: 'm5',
      chapter: 'Ch.1 • Dao động',
      question: 'Một con lắc lò xo gồm vật nặng m = 0,2 kg và lò xo có độ cứng k = 80 N/m. Tần số góc dao động riêng ω của con lắc là:',
      options: ['10 rad/s', '20 rad/s', '40 rad/s', '4 rad/s'],
      correct: 1,
      explanation: 'ω = √(k/m) = √(80/0,2) = √400 = 20 rad/s.'
    },
    // --- Chương 2: Sóng (5 câu) ---
    {
      id: 'm6',
      chapter: 'Ch.2 • Sóng',
      question: 'Một sóng cơ truyền trong môi trường với tần số f = 20 Hz và bước sóng λ = 1,5 m. Tốc độ truyền sóng là:',
      options: ['13,3 m/s', '30 m/s', '15 m/s', '60 m/s'],
      correct: 1,
      explanation: 'Áp dụng v = λ·f = 1,5 × 20 = 30 m/s.'
    },
    {
      id: 'm7',
      chapter: 'Ch.2 • Sóng',
      question: 'Trong hiện tượng sóng dừng trên sợi dây đàn hồi, khoảng cách giữa hai nút sóng liên tiếp bằng:',
      options: ['Một bước sóng λ', 'Một phần tư bước sóng λ/4', 'Nửa bước sóng λ/2', 'Hai bước sóng 2λ'],
      correct: 2,
      explanation: 'Mỗi bó sóng dài đúng λ/2, do đó khoảng cách giữa hai nút liên tiếp (hoặc hai bụng liên tiếp) là λ/2.'
    },
    {
      id: 'm8',
      chapter: 'Ch.2 • Sóng',
      question: 'Trong thí nghiệm giao thoa ánh sáng hai khe Young với bước sóng λ, khoảng cách hai khe a và khoảng cách tới màn D, khoảng vân i được tính bằng:',
      options: ['i = λa / D', 'i = aD / λ', 'i = λD / a', 'i = 2λD / a'],
      correct: 2,
      explanation: 'Khoảng vân i (khoảng cách giữa hai vân sáng hoặc hai vân tối liên tiếp) là i = λD / a.'
    },
    {
      id: 'm9',
      chapter: 'Ch.2 • Sóng',
      question: 'Sóng nào sau đây là sóng điện từ có bước sóng dài nhất trong chân không?',
      options: ['Tia X', 'Tia tử ngoại', 'Ánh sáng nhìn thấy', 'Sóng vô tuyến'],
      correct: 3,
      explanation: 'Trong thang sóng điện từ, sóng vô tuyến có bước sóng dài nhất (từ vài mm đến hàng km) và tần số nhỏ nhất.'
    },
    {
      id: 'm10',
      chapter: 'Ch.2 • Sóng',
      question: 'Trong thí nghiệm đo tốc độ truyền âm bằng ống cộng hưởng khí, hai vị trí mực nước cộng hưởng liên tiếp cách nhau ΔL = 25 cm khi âm thoa có tần số f = 680 Hz. Tốc độ truyền âm trong không khí là:',
      options: ['170 m/s', '340 m/s', '680 m/s', '330 m/s'],
      correct: 1,
      explanation: 'ΔL = λ/2 ⇒ λ = 2 × 0,25 = 0,5 m ⇒ v = λ·f = 0,5 × 680 = 340 m/s.'
    },
    // --- Chương 3: Điện trường (4 câu) ---
    {
      id: 'm11',
      chapter: 'Ch.3 • Điện trường',
      question: 'Độ lớn lực tương tác tĩnh điện Coulomb giữa hai điện tích điểm q₁, q₂ đặt cách nhau r trong chân không:',
      options: ['Tỉ lệ thuận với r', 'Tỉ lệ nghịch với r', 'Tỉ lệ nghịch với bình phương khoảng cách r²', 'Không phụ thuộc vào r'],
      correct: 2,
      explanation: 'Theo định luật Coulomb: F = k·|q₁q₂| / r², nên F tỉ lệ nghịch với r².'
    },
    {
      id: 'm12',
      chapter: 'Ch.3 • Điện trường',
      question: 'Cường độ điện trường đều giữa hai bản kim loại phẳng song song tích điện trái dấu, cách nhau d = 2 cm có hiệu điện thế U = 100 V là:',
      options: ['50 V/m', '500 V/m', '5 000 V/m', '200 V/m'],
      correct: 2,
      explanation: 'Đổi d = 0,02 m ⇒ E = U / d = 100 / 0,02 = 5 000 V/m.'
    },
    {
      id: 'm13',
      chapter: 'Ch.3 • Điện trường',
      question: 'Một tụ điện có điện dung C = 20 μF được tích điện dưới hiệu điện thế U = 10 V. Điện tích Q của tụ là:',
      options: ['2 μC', '200 μC', '2 000 μC', '0,5 μC'],
      correct: 1,
      explanation: 'Q = C·U = 20 × 10 = 200 μC (2·10⁻⁴ C).'
    },
    {
      id: 'm14',
      chapter: 'Ch.3 • Điện trường',
      question: 'Thế năng điện của một điện tích q đặt tại điểm có điện thế V trong điện trường được xác định bằng:',
      options: ['W = q / V', 'W = q·V', 'W = V / q', 'W = q²·V'],
      correct: 1,
      explanation: 'Công thức liên hệ điện thế và thế năng điện: W_M = q·V_M (đơn vị Jun).'
    },
    // --- Chương 4: Dòng điện & Mạch điện (4 câu) ---
    {
      id: 'm15',
      chapter: 'Ch.4 • Dòng điện',
      question: 'Một dòng điện không đổi chạy qua dây dẫn trong 5 s chuyển qua tiết diện thẳng một điện lượng q = 10 C. Cường độ dòng điện là:',
      options: ['0,5 A', '2 A', '50 A', '5 A'],
      correct: 1,
      explanation: 'Cường độ dòng điện không đổi: I = q / t = 10 / 5 = 2 A.'
    },
    {
      id: 'm16',
      chapter: 'Ch.4 • Dòng điện',
      question: 'Đại lượng đặc trưng cho khả năng thực hiện công của nguồn điện khi dịch chuyển một đơn vị điện tích dương qua nguồn gọi là:',
      options: ['Điện trở trong r', 'Hiệu điện thế mạch ngoài U', 'Suất điện động E của nguồn', 'Công suất tiêu thụ P'],
      correct: 2,
      explanation: 'Suất điện động của nguồn E = A_nguồn / q (đơn vị Vôn, V).'
    },
    {
      id: 'm17',
      chapter: 'Ch.4 • Dòng điện',
      question: 'Một mạch điện kín gồm nguồn có E = 12 V, điện trở trong r = 1 Ω nối với điện trở ngoài R = 5 Ω. Cường độ dòng điện chạy trong mạch là:',
      options: ['2,4 A', '2 A', '12 A', '0,5 A'],
      correct: 1,
      explanation: 'Theo định luật Ôm toàn mạch: I = E / (R + r) = 12 / (5 + 1) = 2 A.'
    },
    {
      id: 'm18',
      chapter: 'Ch.4 • Dòng điện',
      question: 'Mắc biến trở R vào nguồn điện (E, r). Công suất tỏa nhiệt trên biến trở R đạt giá trị cực đại khi:',
      options: ['R = 0', 'R = r / 2', 'R = r', 'R = 2r'],
      correct: 2,
      explanation: 'Theo bất đẳng thức Cauchy, P_R = E²R / (R + r)² đạt cực đại P_max = E²/(4r) khi R = r.'
    }
  ];

  // Phần II: 4 câu Đúng/Sai × 4 ý (chấm 0,1 / 0,25 / 0,5 / 1,0 điểm mỗi câu)
  const EXAM_764_TF = [
    {
      id: 'tf1',
      chapter: 'Ch.1 • Dao động',
      stem: 'Một con lắc lò xo nằm ngang gồm vật m = 0,25 kg gắn vào lò xo có độ cứng k = 100 N/m dao động điều hòa với biên độ A = 4 cm. Bỏ qua mọi ma sát.',
      statements: [
        { key: 'a', text: 'Tần số góc dao động của con lắc là ω = 20 rad/s.', answer: true },
        { key: 'b', text: 'Tốc độ cực đại của vật khi đi qua vị trí cân bằng là 8 m/s.', answer: false },
        { key: 'c', text: 'Cơ năng dao động của con lắc là W = 0,08 J.', answer: true },
        { key: 'd', text: 'Nếu tăng biên độ A lên gấp đôi (8 cm) thì chu kì T tăng gấp đôi.', answer: false }
      ],
      explanation: 'a) Đúng: ω = √(100/0,25) = 20 rad/s. b) Sai: v_max = ωA = 20 × 0,04 = 0,8 m/s (không phải 8 m/s). c) Đúng: W = ½kA² = 0,5 × 100 × 0,04² = 0,08 J. d) Sai: Chu kì T = 2π√(m/k) không phụ thuộc vào biên độ A.'
    },
    {
      id: 'tf2',
      chapter: 'Ch.2 • Sóng',
      stem: 'Trong thí nghiệm giao thoa ánh sáng hai khe Young với nguồn đơn sắc có bước sóng λ = 0,5 μm, khoảng cách hai khe a = 1 mm, khoảng cách từ màn đến hai khe D = 2 m.',
      statements: [
        { key: 'a', text: 'Khoảng vân thu được trên màn quan sát là i = 1 mm.', answer: true },
        { key: 'b', text: 'Tại vị trí cách vân sáng trung tâm 3 mm là vân sáng bậc 3.', answer: true },
        { key: 'c', text: 'Nếu dịch màn ra xa hai khe (tăng D) thì các vân giao thoa xít lại gần nhau hơn.', answer: false },
        { key: 'd', text: 'Tại vị trí cách vân trung tâm 2,5 mm là vân tối thứ 3.', answer: true }
      ],
      explanation: 'a) Đúng: i = λD/a = (0,5 × 2)/1 = 1 mm. b) Đúng: x = 3 mm = 3i ⇒ vân sáng bậc 3. c) Sai: D tăng thì i = λD/a tăng (vân dãn rộng ra). d) Đúng: x = 2,5i = (2 + 0,5)i ⇒ vân tối thứ 3.'
    },
    {
      id: 'tf3',
      chapter: 'Ch.3 • Điện trường',
      stem: 'Một tụ điện phẳng không khí có điện dung C = 5 μF được nối vào nguồn điện có hiệu điện thế không đổi U = 20 V để nạp đầy điện.',
      statements: [
        { key: 'a', text: 'Điện tích tối đa tích trữ trên mỗi bản tụ là Q = 100 μC.', answer: true },
        { key: 'b', text: 'Năng lượng điện trường tích trữ trong tụ là W = 1 mJ.', answer: true },
        { key: 'c', text: 'Giữa hai bản tụ có điện trường đều hướng từ bản âm sang bản dương.', answer: false },
        { key: 'd', text: 'Khi giữ nguyên U và giảm khoảng cách d giữa hai bản thì năng lượng của tụ tăng.', answer: true }
      ],
      explanation: 'a) Đúng: Q = CU = 5 × 20 = 100 μC. b) Đúng: W = ½CU² = 0,5 × 5·10⁻⁶ × 400 = 10⁻³ J = 1 mJ. c) Sai: Đường sức điện trường luôn hướng từ bản dương (+) sang bản âm (−). d) Đúng: d giảm ⇒ C tăng ⇒ W = ½CU² tăng.'
    },
    {
      id: 'tf4',
      chapter: 'Ch.4 • Dòng điện',
      stem: 'Một nguồn điện có suất điện động E = 9 V và điện trở trong r = 1 Ω được mắc kín với một điện trở ngoài R = 8 Ω tạo thành mạch điện kín.',
      statements: [
        { key: 'a', text: 'Cường độ dòng điện chạy trong mạch kín là I = 1 A.', answer: true },
        { key: 'b', text: 'Hiệu điện thế mạch ngoài giữa hai cực nguồn là U = 9 V.', answer: false },
        { key: 'c', text: 'Công suất tiêu thụ của điện trở ngoài R là P = 8 W.', answer: true },
        { key: 'd', text: 'Hiệu suất của nguồn điện trong trường hợp này là khoảng 88,9%.', answer: true }
      ],
      explanation: 'a) Đúng: I = E/(R + r) = 9/(8 + 1) = 1 A. b) Sai: U = E − Ir = 9 − 1×1 = 8 V. c) Đúng: P = I²R = 1² × 8 = 8 W. d) Đúng: H = U/E = 8/9 ≈ 88,9%.'
    }
  ];

  // Phần III: 6 câu Trả lời ngắn (0,25 đ/câu = 1,5 đ), tự chuẩn hóa dấu phẩy/chấm
  const EXAM_764_SHORT = [
    {
      id: 's1',
      chapter: 'Ch.1 • Dao động',
      question: 'Một vật dao động điều hòa thực hiện được 20 dao động toàn phần trong 10 giây. Chu kì dao động T của vật bằng bao nhiêu giây?',
      answer: 0.5,
      tolerance: 0.01,
      unit: 's',
      explanation: 'T = Δt / N = 10 / 20 = 0,5 s.'
    },
    {
      id: 's2',
      chapter: 'Ch.1 • Dao động',
      question: 'Một vật dao động điều hòa có biên độ A = 5 cm và tốc độ cực đại v_max = 20 cm/s. Tần số góc ω bằng bao nhiêu rad/s?',
      answer: 4,
      tolerance: 0.05,
      unit: 'rad/s',
      explanation: 'v_max = ωA ⇒ ω = v_max / A = 20 / 5 = 4 rad/s.'
    },
    {
      id: 's3',
      chapter: 'Ch.2 • Sóng',
      question: 'Trên một sợi dây dài L = 1,2 m hai đầu cố định đang có sóng dừng với 3 bó sóng (k = 3). Bước sóng λ trên dây bằng bao nhiêu mét?',
      answer: 0.8,
      tolerance: 0.01,
      unit: 'm',
      explanation: 'L = k·(λ/2) ⇒ λ = 2L / k = (2 × 1,2) / 3 = 0,8 m.'
    },
    {
      id: 's4',
      chapter: 'Ch.2 • Sóng',
      question: 'Trong giao thoa khe Young, λ = 0,6 μm, a = 1 mm, D = 1,5 m. Khoảng vân i trên màn bằng bao nhiêu milimét (mm)?',
      answer: 0.9,
      tolerance: 0.01,
      unit: 'mm',
      explanation: 'i = λD / a = (0,6 × 1,5) / 1 = 0,9 mm.'
    },
    {
      id: 's5',
      chapter: 'Ch.3 • Điện trường',
      question: 'Một điện tích q = 2·10⁻⁶ C đặt trong điện trường đều E = 5000 V/m. Độ lớn lực điện F tác dụng lên điện tích bằng bao nhiêu Niutơn (N)?',
      answer: 0.01,
      tolerance: 0.001,
      unit: 'N',
      explanation: 'F = |q|·E = 2·10⁻⁶ × 5000 = 0,01 N.'
    },
    {
      id: 's6',
      chapter: 'Ch.4 • Dòng điện',
      question: 'Nguồn điện có E = 6 V, r = 0,5 Ω nối kín với biến trở R. Công suất tiêu thụ cực đại trên biến trở R (khi R = r) bằng bao nhiêu Oát (W)?',
      answer: 18,
      tolerance: 0.1,
      unit: 'W',
      explanation: 'P_max = E² / (4r) = 36 / (4 × 0,5) = 18 W.'
    }
  ];

  // Thang điểm Đúng/Sai chuẩn Quyết định 764/QĐ-BGDĐT
  function scoreTrueFalse(correctCount) {
    if (correctCount === 4) return 1.0;
    if (correctCount === 3) return 0.5;
    if (correctCount === 2) return 0.25;
    if (correctCount === 1) return 0.1;
    return 0;
  }

  // Chuẩn hóa số nhập vào: chấp nhận dấu phẩy hoặc chấm, bỏ khoảng trắng
  function parseShortNumber(raw) {
    if (raw === null || raw === undefined) return NaN;
    const cleaned = String(raw).trim().replace(/\s+/g, '').replace(',', '.');
    if (!cleaned) return NaN;
    const match = cleaned.match(/^[+-]?\d*(?:\.\d+)?/);
    return match && match[0] !== '' ? Number(match[0]) : NaN;
  }

  // Expose helper for testing/integration
  window.EXAM_764_DATA = { mcq: EXAM_764_MCQ, tf: EXAM_764_TF, short: EXAM_764_SHORT };
  window.scoreTrueFalse764 = scoreTrueFalse;
  window.parseShortNumber764 = parseShortNumber;

  // --- UI State ---
  let mcqAnswers = {};
  let tfAnswers = {}; // { tf1: { a: true, b: false, ... } }
  let shortAnswers = {};
  let graded = false;
  let activeFilter = 'all';

  function esc(s) {
    return typeof window.escapeHtmlSafe === 'function' ? window.escapeHtmlSafe(s) : String(s ?? '');
  }

  function ensureModal() {
    let modal = document.getElementById('exam764Modal');
    if (modal) return modal;

    modal = document.createElement('div');
    modal.id = 'exam764Modal';
    modal.className = 'hidden fixed inset-0 z-50 bg-slate-950/90 flex items-center justify-center p-2 sm:p-4';
    modal.innerHTML = `
      <div class="glass-card rounded-3xl w-full max-w-4xl max-h-[92vh] flex flex-col p-4 sm:p-6 pop-in border border-emerald-400/35">
        <div class="flex items-start justify-between gap-2 pb-3 mb-3 border-b border-slate-800 shrink-0">
          <div>
            <h3 class="text-base sm:text-lg font-black text-white">📝 Đề Chuẩn Bộ GD&amp;ĐT (QĐ 764) — Vật Lý 11</h3>
            <p class="text-xs text-slate-400">Phần I: 18 câu (4,5đ) • Phần II: 4 câu Đúng/Sai (4,0đ) • Phần III: 6 câu Trả lời ngắn (1,5đ)</p>
          </div>
          <button type="button" id="closeExam764Btn" class="w-9 h-9 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold shrink-0">✕</button>
        </div>

        <div id="exam764Tabs" class="flex flex-wrap gap-1.5 mb-3 shrink-0"></div>
        <div id="exam764ScoreBanner" class="hidden mb-3 rounded-2xl p-3.5 border border-emerald-400/40 bg-emerald-950/40 shrink-0"></div>
        <div id="exam764Body" class="flex-1 overflow-y-auto pr-1 space-y-4"></div>

        <div class="pt-3 mt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2 shrink-0">
          <button type="button" id="resetExam764Btn" class="px-4 py-2.5 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700">↺ Làm lại</button>
          <button type="button" id="gradeExam764Btn" class="px-5 py-2.5 rounded-xl text-xs sm:text-sm font-black bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg">✓ Chấm điểm đề thi (10đ)</button>
        </div>
      </div>
    `;
    document.body.appendChild(modal);

    document.getElementById('closeExam764Btn').addEventListener('click', () => modal.classList.add('hidden'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.classList.add('hidden'); });
    document.getElementById('resetExam764Btn').addEventListener('click', () => {
      mcqAnswers = {}; tfAnswers = {}; shortAnswers = {}; graded = false;
      document.getElementById('exam764ScoreBanner').classList.add('hidden');
      renderAll();
      if (typeof showToast === 'function') showToast('Đã làm mới bài thi QĐ 764.', 'info');
    });
    document.getElementById('gradeExam764Btn').addEventListener('click', gradeExam);
    return modal;
  }

  function renderTabs() {
    const el = document.getElementById('exam764Tabs');
    const items = [
      { id: 'all', label: 'Tất cả (28 câu)' },
      { id: 'mcq', label: 'Phần I: 4 lựa chọn (4,5đ)' },
      { id: 'tf', label: 'Phần II: Đúng/Sai (4,0đ)' },
      { id: 'short', label: 'Phần III: Trả lời ngắn (1,5đ)' }
    ];
    el.innerHTML = items.map(it => {
      const active = activeFilter === it.id;
      return `<button type="button" data-tab="${it.id}" class="px-3 py-1.5 rounded-lg text-xs font-bold border transition ${
        active ? 'bg-emerald-600 text-white border-emerald-400' : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:bg-slate-700'
      }">${it.label}</button>`;
    }).join('');
    el.querySelectorAll('button').forEach(btn => {
      btn.addEventListener('click', () => {
        activeFilter = btn.dataset.tab;
        renderAll();
      });
    });
  }

  function renderAll() {
    renderTabs();
    const body = document.getElementById('exam764Body');
    const chunks = [];

    if (activeFilter === 'all' || activeFilter === 'mcq') {
      chunks.push(`<div class="text-xs font-black uppercase tracking-wide text-sky-300 pt-1">Phần I • Trắc nghiệm nhiều lựa chọn (0,25 điểm / câu)</div>`);
      EXAM_764_MCQ.forEach((q, idx) => {
        const picked = mcqAnswers[q.id];
        const letters = ['A', 'B', 'C', 'D'];
        const optsHtml = q.options.map((opt, oi) => {
          let cls = 'bg-slate-900/70 border-slate-700 text-slate-200 hover:border-sky-400';
          if (graded) {
            if (oi === q.correct) cls = 'bg-emerald-900/60 border-emerald-400 text-emerald-100';
            else if (picked === oi) cls = 'bg-rose-900/60 border-rose-400 text-rose-100';
          } else if (picked === oi) {
            cls = 'bg-sky-900/60 border-sky-400 text-sky-100';
          }
          return `<button type="button" data-mcq="${q.id}" data-oi="${oi}" class="text-left w-full px-3 py-2.5 min-h-[44px] rounded-xl border text-xs sm:text-sm font-medium transition ${cls}">
            <span class="font-black mr-1.5">${letters[oi]}.</span>${esc(opt)}
          </button>`;
        }).join('');
        const expHtml = graded ? `<div class="mt-2.5 p-2.5 rounded-xl bg-slate-950/80 border border-slate-700 text-xs text-slate-300"><b class="text-emerald-300">Đáp án ${letters[q.correct]}:</b> ${esc(q.explanation)}</div>` : '';
        chunks.push(`
          <div class="rounded-2xl bg-slate-900/80 border border-slate-800 p-3.5 sm:p-4">
            <div class="text-[11px] font-bold text-sky-400 mb-1">Câu ${idx + 1} • ${esc(q.chapter)}</div>
            <p class="text-xs sm:text-sm font-semibold text-white mb-2.5 leading-relaxed">${esc(q.question)}</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">${optsHtml}</div>
            ${expHtml}
          </div>
        `);
      });
    }

    if (activeFilter === 'all' || activeFilter === 'tf') {
      chunks.push(`<div class="text-xs font-black uppercase tracking-wide text-amber-300 pt-2">Phần II • Trắc nghiệm Đúng/Sai (1 ý: 0,1đ • 2 ý: 0,25đ • 3 ý: 0,5đ • 4 ý: 1,0đ)</div>`);
      EXAM_764_TF.forEach((q, idx) => {
        const cur = tfAnswers[q.id] || {};
        let cCount = 0;
        const rowsHtml = q.statements.map(st => {
          const val = cur[st.key];
          if (graded && val === st.answer) cCount++;
          const btnCls = (targetVal) => {
            if (graded) {
              if (st.answer === targetVal) return 'bg-emerald-600 text-white border-emerald-400';
              if (val === targetVal && val !== st.answer) return 'bg-rose-600 text-white border-rose-400';
              return 'bg-slate-800 text-slate-400 border-slate-700 opacity-60';
            }
            return val === targetVal
              ? 'bg-sky-600 text-white border-sky-400'
              : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700';
          };
          return `
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-950/65 border border-slate-800">
              <div class="text-xs sm:text-sm text-slate-200 leading-relaxed"><b class="text-amber-300">${st.key})</b> ${esc(st.text)}</div>
              <div class="flex gap-1.5 shrink-0">
                <button type="button" data-tf="${q.id}" data-key="${st.key}" data-val="true" class="px-3.5 py-2 min-h-[40px] rounded-lg border text-xs font-bold ${btnCls(true)}">Đúng</button>
                <button type="button" data-tf="${q.id}" data-key="${st.key}" data-val="false" class="px-3.5 py-2 min-h-[40px] rounded-lg border text-xs font-bold ${btnCls(false)}">Sai</button>
              </div>
            </div>`;
        }).join('');
        const ptsBadge = graded ? `<span class="ml-2 px-2 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[11px] font-bold">Đúng ${cCount}/4 ý → +${scoreTrueFalse(cCount).toFixed(2).replace('.', ',')}đ</span>` : '';
        const expHtml = graded ? `<div class="mt-2.5 p-2.5 rounded-xl bg-slate-950/80 border border-slate-700 text-xs text-slate-300 leading-relaxed"><b class="text-amber-300">Giải thích:</b> ${esc(q.explanation)}</div>` : '';
        chunks.push(`
          <div class="rounded-2xl bg-slate-900/80 border border-slate-800 p-3.5 sm:p-4">
            <div class="text-[11px] font-bold text-amber-400 mb-1">Câu ${idx + 1} (Phần II) • ${esc(q.chapter)} ${ptsBadge}</div>
            <p class="text-xs sm:text-sm font-semibold text-white mb-2.5 leading-relaxed">${esc(q.stem)}</p>
            <div class="space-y-2">${rowsHtml}</div>
            ${expHtml}
          </div>
        `);
      });
    }

    if (activeFilter === 'all' || activeFilter === 'short') {
      chunks.push(`<div class="text-xs font-black uppercase tracking-wide text-violet-300 pt-2">Phần III • Trả lời ngắn (0,25 điểm / câu • hỗ trợ dấu phẩy &amp; dấu chấm)</div>`);
      EXAM_764_SHORT.forEach((q, idx) => {
        const val = shortAnswers[q.id] ?? '';
        const parsed = parseShortNumber(val);
        const ok = graded && !Number.isNaN(parsed) && Math.abs(parsed - q.answer) <= q.tolerance;
        const borderCls = !graded ? 'border-slate-700 focus:border-violet-400' : (ok ? 'border-emerald-400 bg-emerald-950/40' : 'border-rose-400 bg-rose-950/40');
        const expHtml = graded ? `<div class="mt-2.5 p-2.5 rounded-xl bg-slate-950/80 border border-slate-700 text-xs text-slate-300"><b class="${ok ? 'text-emerald-300' : 'text-rose-300'}">${ok ? '✓ Chính xác' : '✕ Chưa đúng'} — Đáp án: ${String(q.answer).replace('.', ',')} ${esc(q.unit)}.</b> ${esc(q.explanation)}</div>` : '';
        chunks.push(`
          <div class="rounded-2xl bg-slate-900/80 border border-slate-800 p-3.5 sm:p-4">
            <div class="text-[11px] font-bold text-violet-400 mb-1">Câu ${idx + 1} (Phần III) • ${esc(q.chapter)}</div>
            <p class="text-xs sm:text-sm font-semibold text-white mb-2.5 leading-relaxed">${esc(q.question)}</p>
            <div class="flex items-center gap-2">
              <input type="text" inputmode="decimal" data-short="${q.id}" value="${esc(val)}" ${graded ? 'disabled' : ''} placeholder="Nhập kết quả (vd: 0,5)" class="w-48 px-3 py-2.5 rounded-xl bg-slate-950 border text-sm text-white outline-none ${borderCls}" />
              <span class="text-xs font-bold text-slate-400">${esc(q.unit)}</span>
            </div>
            ${expHtml}
          </div>
        `);
      });
    }

    body.innerHTML = chunks.join('');

    // Bind events cleanly
    body.querySelectorAll('[data-mcq]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (graded) return;
        mcqAnswers[btn.dataset.mcq] = Number(btn.dataset.oi);
        renderAll();
      });
    });
    body.querySelectorAll('[data-tf]').forEach(btn => {
      btn.addEventListener('click', () => {
        if (graded) return;
        const id = btn.dataset.tf;
        tfAnswers[id] = tfAnswers[id] || {};
        tfAnswers[id][btn.dataset.key] = btn.dataset.val === 'true';
        renderAll();
      });
    });
    body.querySelectorAll('[data-short]').forEach(inp => {
      inp.addEventListener('input', () => {
        shortAnswers[inp.dataset.short] = inp.value;
      });
    });
  }

  function gradeExam() {
    graded = true;
    let p1 = 0, p2 = 0, p3 = 0;
    EXAM_764_MCQ.forEach(q => { if (mcqAnswers[q.id] === q.correct) p1 += 0.25; });
    EXAM_764_TF.forEach(q => {
      const cur = tfAnswers[q.id] || {};
      const cnt = q.statements.reduce((s, st) => s + (cur[st.key] === st.answer ? 1 : 0), 0);
      p2 += scoreTrueFalse(cnt);
    });
    EXAM_764_SHORT.forEach(q => {
      const num = parseShortNumber(shortAnswers[q.id]);
      if (!Number.isNaN(num) && Math.abs(num - q.answer) <= q.tolerance) p3 += 0.25;
    });
    const total = p1 + p2 + p3;
    const fmt = (n) => n.toFixed(2).replace(/\.00$/, '').replace('.', ',');

    const banner = document.getElementById('exam764ScoreBanner');
    banner.classList.remove('hidden');
    banner.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <div class="text-sm sm:text-base font-black text-emerald-300">🎯 Tổng điểm: ${fmt(total)} / 10 điểm</div>
        <div class="text-xs font-semibold text-slate-200">Phần I: ${fmt(p1)}/4,5 • Phần II: ${fmt(p2)}/4,0 • Phần III: ${fmt(p3)}/1,5</div>
      </div>
    `;
    renderAll();
    document.getElementById('exam764Body').scrollTop = 0;
    if (typeof showToast === 'function') showToast(`Đã chấm xong: ${fmt(total)}/10 điểm`, 'success');
  }

  function openExam764() {
    const modal = ensureModal();
    modal.classList.remove('hidden');
    renderAll();
  }

  window.openExam764 = openExam764;
  document.addEventListener('DOMContentLoaded', () => {
    const btn = document.getElementById('openExam764Btn');
    if (btn) btn.addEventListener('click', openExam764);
  });
})();
