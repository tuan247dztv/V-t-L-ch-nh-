const MATH_PAGE=true;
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


async function subjectPost(url,opts){
 const p=JSON.parse(opts.body);
 if(p.action==='create_assignment' && MATH_PAGE)opts={...opts,body:JSON.stringify(CourseScope.encode(p))};
 const response=await fetch(url,opts);
 return response;
}
function gradeOf(r){
 const m=[r.chapter,r.chapterLabel,r.partTitle,r.partId,r.quizId].join(' ').match(/(?:lớp\s*|toán\s*|toan|\bg)(1[0-2]|[6-9])(?!\d)/i);
 if(m)return m[1];
 return String(r.className||'').trim().match(/^(?:lớp\s*)?(1[0-2]|[6-9])(?!\d)/i)?.[1]||(!MATH_PAGE&&/^(?:ch|chương\s*)[1-4]/i.test(r.chapter)?'11':'other')
}
function splitOverview(data){
 for(const key of ['history','assignments','homework'])data[key]=CourseScope.rows(data[key],MATH_PAGE);
 const users=new Map();
 for(const row of data.history){
   const key=row.username||row.email||[row.name,row.className].join('/');
   if(!users.has(key))users.set(key,{name:row.name,username:row.username,email:row.email,className:row.className,totalAttempts:0,high:0,sum:0,won:0,lastTime:row.time});
   const u=users.get(key),pct=Math.min(100,Math.max(0,parseFloat(row.pct) || Math.round(100*(Number(row.score)||0)/(Number(row.total)||1))));
   u.totalAttempts++;u.high=Math.max(u.high,pct);u.sum+=pct;if(pct>=80)u.won++;
 }
 data.progress=Array.from(users.values()).map(u=>({...u,overallPct:Math.round(u.sum/u.totalAttempts),masteredText:'TB',ch1:u.high+'%',ch2:String(u.totalAttempts),ch3:String(u.won),ch4:String(u.totalAttempts-u.won)}));
 return data;
}
document.querySelectorAll('.course-switch a').forEach(link=>link.addEventListener('click',e=>{
 if(link.hasAttribute('aria-current'))return e.preventDefault();
 if(((document.querySelector('#txCode')?.value||'').trim() || examBankDraftQs.length || document.querySelector('#assignTitle')?.value || generatedAiExam)
   && !confirm('Đổi môn sẽ đóng bản nháp đang mở. Bạn đã lưu đề và muốn tiếp tục?'))e.preventDefault();
}));

    const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbx2R2LCJ2LxGD5_eWS6jY-vxzJta42QbPDDzIVwMz4IrhDM4UAZSL-YCOsQeKCJajx9zA/exec";
    const ADMIN_PASS_KEY = "vl11_admin_pass_v1";
    const ADMIN_SESSION_KEY = "vl11_admin_session_v1";

    let state = {
      accountCount: 0,
      accounts: [],
      progress: [],
      history: [],
      homework: [],
      assignments: []
    };
    let chapterChartInstance = null;

    function escapeHtml(str) {
      return String(str ?? "").replace(/[&<>"']/g, c => ({
        "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
      }[c]));
    }

    let cachedAdminPass = null;

    function getAdminPass(){return cachedAdminPass}
    function saveAdminPassLocal(np){cachedAdminPass=np}
    async function syncAdminPassFromCloud() {
      try {
        const res = await fetch(`${GOOGLE_SCRIPT_URL}?action=get_admin_pass&t=${Date.now()}`);
        const data = await res.json();
        if (data && data.ok && data.pass) {
          saveAdminPassLocal(String(data.pass));
        }
      } catch (e) {}
    }

    function setAdminSession(ok) {
      try {
        if(!ok)sessionStorage.removeItem(ADMIN_SESSION_KEY);
        if (ok) localStorage.setItem(ADMIN_SESSION_KEY, "1");
        else localStorage.removeItem(ADMIN_SESSION_KEY);
      } catch (e) {}
    }

    function checkAdminSession() {
      try { return sessionStorage.getItem(ADMIN_SESSION_KEY)==="1"||localStorage.getItem(ADMIN_SESSION_KEY) === "1"; } catch (e) { return false; }
    }

    function showAdminApp() {
      document.getElementById('adminLoginScreen').classList.add('hidden');
      document.getElementById('adminApp').classList.remove('hidden');
      fetchAdminOverview();
    }

    function switchTab(tabName) {
      if(tabName==='overview')requestAnimationFrame(renderChapterChart);
      window.scrollTo(0,0);
      const b=document.querySelector('.nav-tab[data-tab="'+tabName+'"]');
      if(b)b.parentElement.scrollLeft=b.offsetLeft-b.parentElement.offsetLeft-15;
      ['overview','scan','assignments','aiexam','exambank','homework','history'].forEach(t => {
        document.getElementById(`tab-${t}`).classList.toggle('hidden', t !== tabName);
      });
      document.querySelectorAll('.nav-tab').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
      });
    }

    async function fetchAdminOverview() {
      const meta = document.getElementById('syncMetaText');
      meta.textContent = "⏳ Đang đồng bộ dữ liệu từ Google Sheets...";
      try {
        const res = await fetch(`${GOOGLE_SCRIPT_URL}?action=admin_overview&t=${Date.now()}`);
        const data = await res.json();
        if (data && data.ok) {
          splitOverview(data);
          state = {
            accountCount: data.accountCount || 0,
            accounts: Array.isArray(data.accounts) ? data.accounts : [],
            progress: Array.isArray(data.progress) ? data.progress : [],
            history: Array.isArray(data.history) ? data.history : [],
            homework: Array.isArray(data.homework) ? data.homework : [],
            assignments: Array.isArray(data.assignments) ? data.assignments : []
          };
          meta.textContent = `✅ Đã đồng bộ trực tiếp Google Sheets lúc ${new Date().toLocaleTimeString('vi-VN')}`;
          renderAll();
          return;
        }
      } catch (e) {}
      meta.textContent = "⚠️ Chưa lấy được dữ liệu (hãy cập nhật bản Code.gs mới nhất hoặc bấm 'Xem thử dữ liệu mẫu').";
      renderAll();
    }

    function loadSampleDemoData(){
      state=splitOverview({accountCount:3,accounts:[],history:[6,9,11].map((n,i)=>({subject:MATH_PAGE?'math':'physics',name:'Học sinh '+(i+1),className:n+'A',time:'Hôm nay',chapter:'Lớp '+n,partTitle:MATH_PAGE?['Lũy thừa','Căn bậc hai','Lượng giác'][i]:['Đo lường','Điện học','Sóng'][i],score:i+7,total:10,pct:70+i*10,passed:i?'Đạt':'Chưa đạt',duration:145}))});
      document.getElementById('syncMetaText').textContent='Dữ liệu minh họa · Bấm đồng bộ để quay lại lớp học.';
      renderAll();
    }
    function renderAll() {
      renderKPIs();
      renderChapterChart();
      renderProgressTable();
      renderStudentPicker();
      renderAssignmentsList();
      renderHomeworkAdmin();
      renderHistoryTable();
    }

    function renderKPIs() {
      const totalSt = state.progress.length;
      const totalAtt = state.progress.reduce((s, x) => s + Number(x.totalAttempts || 0), 0);
      const avgPct = totalSt ? Math.round(state.progress.reduce((s, x) => s + Number(x.overallPct || 0), 0) / totalSt) : 0;
      const hwTotal = state.homework.length;
      const hwPending = state.homework.filter(h => !h.grade).length;
      const openAssign = state.assignments.filter(a => a.status === "Đang mở").length;

      document.getElementById('kpiStudents').textContent = totalSt;
      document.getElementById('kpiAccounts').textContent = `${state.accountCount} tài khoản đã tạo`;
      document.getElementById('kpiAttempts').textContent = totalAtt;
      document.getElementById('kpiHomework').textContent = hwTotal;
      document.getElementById('kpiHomeworkUnchecked').textContent = `${hwPending} bài chưa chấm`;
      document.getElementById('kpiAvgProgress').textContent = `${avgPct}%`;
      document.getElementById('kpiAssignmentsCount').textContent = `${openAssign} nhiệm vụ đang mở`;
      document.getElementById('hwPendingBadge').textContent = hwPending;
    }

    function parseAttempts(str) {
      const m = String(str || "").match(/(\d+)\s*lần/);
      return m ? Number(m[1]) : 0;
    }

    function renderChapterChart() {
      const grades=['6','7','8','9','10','11','12','other'];
      const sums=grades.map(g=>state.history.filter(r=>gradeOf(r)===g).length);
      const ctx = document.getElementById('chapterChart').getContext('2d');
      if (chapterChartInstance) chapterChartInstance.destroy();
      chapterChartInstance = new Chart(ctx, {
        type: 'bar',
        data: {
          labels: grades.map(g=>g==='other'?'Khác':'Lớp '+g),
          datasets: [{
            label: 'Tổng lượt làm của lớp',
            data: sums,
            backgroundColor: ['#34d399', '#38bdf8', '#fbbf24', '#a78bfa'],
            borderRadius: 10
          }]
        },
        options: {
          responsive: true,
          maintainAspectRatio: false,
          plugins: { legend: { display: false } },
          scales: {
            y: { beginAtZero: true, ticks: { color: document.body.classList.contains('light-theme') ? '#475569' : '#94a3b8', precision: 0 }, grid: { color: document.body.classList.contains('light-theme') ? 'rgba(148,163,184,0.28)' : 'rgba(148,163,184,0.12)' } },
            x: { ticks: { color: document.body.classList.contains('light-theme') ? '#0f172a' : '#e2e8f0', font: { weight: 'bold' } }, grid: { display: false } }
          }
        }
      });
    }

    function renderProgressTable() {
      const q = (document.getElementById('studentSearchInput').value || '').trim().toLowerCase();
      const gf = document.getElementById('studentGradeFilter')?.value || 'all';
      const rows = state.progress.filter(r => {
        if (gf !== 'all') {
          const cls = String(r.className || '').toLowerCase();
          if (!cls.startsWith(gf) && !cls.includes('lớp ' + gf) && !cls.includes('khối ' + gf)) return false;
        }
        return !q || (`${r.name} ${r.className} ${r.email} ${r.username}`).toLowerCase().includes(q);
      });
      const box = document.getElementById('studentProgressTable');
      if (!rows.length) {
        box.innerHTML = `<p class="text-xs text-slate-400 text-center py-6">Chưa có dữ liệu học sinh nào trên Google Sheet.</p>`;
        return;
      }
      box.innerHTML = `
        <table class="w-full text-left text-xs">
          <thead>
            <tr class="text-slate-400 border-b border-slate-800">
              <th class="py-2.5 pr-3">Học sinh</th>
              <th class="py-2.5 pr-3">Lớp</th>
              <th class="py-2.5 pr-3">Điểm trung bình</th>
              <th class="py-2.5 pr-3">Cao nhất</th>
              <th class="py-2.5 pr-3">Số lượt</th>
              <th class="py-2.5 pr-3">Đạt ≥ 80%</th>
              <th class="py-2.5 pr-3">Dưới 80%</th>
              <th class="py-2.5 text-right">Cập nhật</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => `
              <tr class="border-b border-slate-800/60 hover:bg-slate-800/35">
                <td class="py-2.5 pr-3">
                  <div class="font-bold text-white">${escapeHtml(r.name)}</div>
                  <div class="text-[10px] text-slate-400">${escapeHtml(r.email || r.username)}</div>
                </td>
                <td class="py-2.5 pr-3"><span class="px-2 py-0.5 rounded bg-sky-500/15 text-sky-300 font-bold">${escapeHtml(r.className)}</span></td>
                <td class="py-2.5 pr-3 min-w-[130px]">
                  <div class="flex justify-between text-[11px] mb-1">
                    <span class="font-bold text-emerald-400">${escapeHtml(r.masteredText)}</span>
                    <span class="text-slate-300 font-bold">${r.overallPct}%</span>
                  </div>
                  <div class="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div class="h-full bg-gradient-to-r from-sky-400 to-emerald-400" style="width:${Math.min(100, r.overallPct)}%"></div>
                  </div>
                </td>
                <td class="py-2.5 pr-3 text-slate-300">${escapeHtml(r.ch1)}</td>
                <td class="py-2.5 pr-3 text-slate-300">${escapeHtml(r.ch2)}</td>
                <td class="py-2.5 pr-3 text-slate-300">${escapeHtml(r.ch3)}</td>
                <td class="py-2.5 pr-3 text-slate-300">${escapeHtml(r.ch4)}</td>
                <td class="py-2.5 text-right text-slate-400 whitespace-nowrap">${escapeHtml(r.lastTime)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    }

    function renderAssignmentsList() {
      const box = document.getElementById('assignmentsListContainer');
      if (!state.assignments.length) {
        box.innerHTML = `<p class="text-xs text-slate-400 text-center py-5">Chưa có bài tập hoặc bài kiểm tra nào được giao.</p>`;
        return;
      }
      box.innerHTML = '';
      state.assignments.forEach(a => {
        const typeLabel = a.type === 'quiz' || a.type === 'test' ? '⚡ Quiz online' : '📄 Gửi file PDF';
        const isOpen = a.status === 'Đang mở';
        const card = document.createElement('div');
        card.className = 'rounded-2xl bg-slate-900/90 border border-slate-800 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3';
        card.innerHTML = `
          <div>
            <div class="flex flex-wrap items-center gap-1.5 mb-1">
              <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-500/20 text-indigo-300">${typeLabel}</span>
              <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-500/15 text-sky-300">Lớp: ${escapeHtml(a.className)}</span>
              <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/15 text-amber-300">👤 ${a.targetStudents && a.targetStudents !== 'ALL' ? escapeHtml(a.targetStudents) : 'Tất cả HS'}</span>
              <span class="px-2 py-0.5 rounded-md text-[10px] font-bold ${isOpen ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-700 text-slate-400'}">${escapeHtml(a.status)}</span>
            </div>
            <div class="text-sm font-extrabold text-white">${escapeHtml(a.title)}</div>
            <div class="text-xs text-slate-400 mt-0.5">${escapeHtml(a.chapter)} ${a.deadline ? '• Hạn nộp: ' + escapeHtml(formatDeadlineStr(a.deadline)) : ''}</div>
            ${a.description ? `<p class="text-xs text-slate-300 mt-1">${escapeHtml(a.description)}</p>` : ''}
            ${a.pdfUrl ? `<a href="${escapeHtml(a.pdfUrl)}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-1 mt-1.5 px-2.5 py-1 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-400/30 text-[11px] font-bold">📄 Xem đề PDF: ${escapeHtml(a.pdfName || 'File đề bài')} ↗</a>` : (a.pdfName ? `<span class="inline-flex items-center gap-1 mt-1.5 px-2.5 py-1 rounded-lg bg-sky-500/15 text-sky-300 text-[11px] font-bold">📄 Đang đồng bộ PDF: ${escapeHtml(a.pdfName)}</span>` : '')}
          </div>
          <div class="flex items-center gap-2 shrink-0">
            <button type="button" class="toggle-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700">
              ${isOpen ? '🔒 Đóng bài' : '🔓 Mở lại'}
            </button>
            <button type="button" class="del-btn px-3 py-1.5 rounded-lg text-xs font-bold bg-rose-500/15 hover:bg-rose-500/30 text-rose-300 border border-rose-500/30">
              Xóa
            </button>
          </div>
        `;
        card.querySelector('.toggle-btn').addEventListener('click', async () => {
          a.status = isOpen ? 'Đã đóng' : 'Đang mở';
          renderAssignmentsList();
          try {
            await subjectPost(GOOGLE_SCRIPT_URL, {
              method: 'POST', mode: 'no-cors',
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              body: JSON.stringify({ action: 'toggle_assignment', id: a.id })
            });
          } catch (e) {}
        });
        card.querySelector('.del-btn').addEventListener('click', async () => {
          state.assignments = state.assignments.filter(x => x.id !== a.id);
          renderAssignmentsList();
          renderKPIs();
          try {
            await subjectPost(GOOGLE_SCRIPT_URL, {
              method: 'POST', mode: 'no-cors',
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              body: JSON.stringify({ action: 'delete_assignment', id: a.id })
            });
          } catch (e) {}
        });
        box.appendChild(card);
      });
    }

    function renderHomeworkAdmin() {
      const q = (document.getElementById('hwFilterInput').value || '').trim().toLowerCase();
      const stFilter = document.getElementById('hwStatusFilter').value;
      const box = document.getElementById('adminHwContainer');

      const filtered = state.homework.filter(it => {
        if (stFilter === 'pending' && it.grade) return false;
        if (stFilter === 'graded' && !it.grade) return false;
        if (!q) return true;
        return (`${it.name} ${it.className} ${it.chapter} ${it.note}`).toLowerCase().includes(q);
      });

      if (!filtered.length) {
        box.innerHTML = `<p class="text-xs text-slate-400 text-center py-6">Chưa có bài tập chụp ảnh nào phù hợp bộ lọc.</p>`;
        return;
      }

      box.innerHTML = '';
      filtered.forEach(it => {
        const card = document.createElement('div');
        card.className = 'rounded-2xl bg-slate-900/90 border border-slate-800 p-4';
        card.innerHTML = `
          <div class="flex flex-wrap items-center justify-between gap-2 mb-2">
            <div>
              <span class="text-sm font-extrabold text-white">${escapeHtml(it.name)}</span>
              <span class="ml-1.5 px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px] font-bold">${escapeHtml(it.className)}</span>
              <span class="ml-1 px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 text-[10px] font-bold">${escapeHtml(it.chapter)}</span>
              ${it.grade ? `<span class="ml-1 px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-bold">✅ Điểm: ${escapeHtml(it.grade)}</span>` : `<span class="ml-1 px-2 py-0.5 rounded bg-rose-500/15 text-rose-300 text-[10px] font-bold">Chưa chấm</span>`}
            </div>
            <span class="text-[11px] text-slate-400">${escapeHtml(it.time)}</span>
          </div>
          ${it.note ? `<p class="text-xs text-slate-300 mb-3">📝 ${escapeHtml(it.note)}</p>` : ''}
          <div class="img-row flex flex-wrap gap-2.5 mb-3"></div>
          <div class="flex flex-wrap items-center gap-2 pt-3 border-t border-slate-800">
            <input type="text" class="grade-input w-24 px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-amber-300 font-bold text-xs" placeholder="Điểm (VD: 9)" value="${escapeHtml(it.grade || '')}" />
            <input type="text" class="comment-input flex-1 min-w-[180px] px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-700 text-white text-xs" placeholder="Nhận xét của giáo viên..." value="${escapeHtml(it.comment || '')}" />
            <button type="button" class="save-grade-btn px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs transition">
              💾 Lưu điểm
            </button>
            <span class="save-msg text-[11px] text-emerald-400 font-semibold hidden">Đã lưu!</span>
          </div>
        `;

        const imgRow = card.querySelector('.img-row');
        (it.images || []).forEach((im, idx) => {
          const thumb = im.thumbUrl || im.viewUrl;
          const wrap = document.createElement('div');
          wrap.className = 'flex flex-col items-center gap-1';
          if (thumb) {
            const imgEl = document.createElement('img');
            imgEl.src = thumb;
            imgEl.className = 'w-24 h-24 rounded-xl object-cover border border-slate-700 cursor-pointer hover:border-sky-400 transition';
            imgEl.addEventListener('click', () => {
              document.getElementById('lightboxImg').src = thumb;
              document.getElementById('lightboxModal').classList.remove('hidden');
            });
            wrap.appendChild(imgEl);
          }
          if (im.viewUrl) {
            const a = document.createElement('a');
            a.href = im.viewUrl; a.target = '_blank'; a.rel = 'noopener noreferrer';
            a.className = 'text-[10px] font-bold text-sky-300 hover:underline';
            a.textContent = `Mở Drive #${idx + 1} ↗`;
            wrap.appendChild(a);
          }
          imgRow.appendChild(wrap);
        });

        card.querySelector('.save-grade-btn').addEventListener('click', async () => {
          const gVal = card.querySelector('.grade-input').value.trim();
          const cVal = card.querySelector('.comment-input').value.trim();
          it.grade = gVal;
          it.comment = cVal;
          const msg = card.querySelector('.save-msg');
          msg.classList.remove('hidden');
          try {
            await subjectPost(GOOGLE_SCRIPT_URL, {
              method: 'POST', mode: 'no-cors',
              headers: { 'Content-Type': 'text/plain;charset=utf-8' },
              body: JSON.stringify({ action: 'grade_homework', id: it.id, rowIndex: it.rowIndex, grade: gVal, comment: cVal })
            });
          } catch (e) {}
          renderKPIs();
        });
        box.appendChild(card);
      });
    }

    let activeHistChapter = 'all';

    let activeHistGrade = 'all';

    function matchHistGrade(r,g){return g==='all'||gradeOf(r)===g}
    function matchHistChapter(r,c){return matchHistGrade(r,activeHistGrade)&&(c==='all'||String(r.chapter||r.chapterLabel||'')===c)}
    function renderHistChapterTabs() {
      const gEl = document.getElementById('histGradeTabs');
      if (gEl) {
        gEl.innerHTML = '';
        const gTabs = [
          ['all', 'Tất cả khối'],
          ['6', 'Lớp 6'], ['7', 'Lớp 7'], ['8', 'Lớp 8'],
          ['9', 'Lớp 9'], ['10', 'Lớp 10'], ['11', 'Lớp 11'], ['12', 'Lớp 12'],
          ['other', 'Khác']
        ];
        gTabs.forEach(([id, lbl]) => {
          const cnt = state.history.filter(r => matchHistGrade(r, id)).length;
          const b = document.createElement('button');
          b.type = 'button';
          b.className = activeHistGrade === id
            ? 'px-3 py-1.5 rounded-xl text-xs font-extrabold bg-[#0f766e] text-white shadow transition'
            : 'px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-slate-300 border border-slate-700 hover:border-sky-400/50 transition';
          b.textContent = `${lbl} (${cnt})`;
          b.addEventListener('click', () => {
            activeHistGrade = id;
            activeHistChapter = 'all';
            renderHistoryTable();
          });
          gEl.appendChild(b);
        });
      }

      const el = document.getElementById('histChapterTabs');
      if (!el) return;
      el.innerHTML = '';
      const chTabs=[['all','Tất cả chương']];
      if(activeHistGrade!=='all')for(const r of state.history.filter(r=>matchHistGrade(r,activeHistGrade))){
        const c=String(r.chapter||r.chapterLabel||'');
        if(c&&!chTabs.some(x=>x[0]===c))chTabs.push([c,c]);
      }
      chTabs.forEach(([id, lbl]) => {
        const cnt = state.history.filter(r => matchHistChapter(r, id)).length;
        const b = document.createElement('button');
        b.type = 'button';
        b.className = activeHistChapter === id
          ? 'px-3 py-1 rounded-full text-xs font-extrabold bg-sky-500 text-white shadow transition'
          : 'px-3 py-1 rounded-full text-xs font-bold bg-slate-900 text-slate-300 border border-slate-700 hover:border-sky-400/50 transition';
        b.textContent = `${lbl} (${cnt})`;
        b.addEventListener('click', () => {
          activeHistChapter = id;
          renderHistoryTable();
        });
        el.appendChild(b);
      });
    }

    function renderHistoryTable() {
      renderHistChapterTabs();
      const q = (document.getElementById('histSearchInput').value || '').trim().toLowerCase();
      const rows = state.history.filter(r => matchHistChapter(r, activeHistChapter) && (!q || (`${r.name} ${r.className} ${r.chapter} ${r.partTitle}`).toLowerCase().includes(q)));
      const box = document.getElementById('adminHistoryTable');
      if (!rows.length) {
        box.innerHTML = `<p class="text-xs text-slate-400 text-center py-6">Chưa có nhật ký làm bài nào.</p>`;
        return;
      }
      box.innerHTML = `
        <table class="w-full text-left text-xs">
          <thead>
            <tr class="text-slate-400 border-b border-slate-800">
              <th class="py-2 pr-3">Thời gian</th>
              <th class="py-2 pr-3">Học sinh</th>
              <th class="py-2 pr-3">Lớp</th>
              <th class="py-2 pr-3">Chuyên đề</th>
              <th class="py-2 pr-3 text-right">Điểm</th>
              <th class="py-2 pr-3 text-right">Kết quả</th>
              <th class="py-2 text-right">Thời lượng</th>
            </tr>
          </thead>
          <tbody>
            ${rows.map(r => `
              <tr class="border-b border-slate-800/60 text-slate-200">
                <td class="py-2 pr-3 text-slate-400 whitespace-nowrap">${escapeHtml(r.time)}</td>
                <td class="py-2 pr-3 font-bold text-white">${escapeHtml(r.name)}</td>
                <td class="py-2 pr-3">${escapeHtml(r.className)}</td>
                <td class="py-2 pr-3">${escapeHtml(r.chapter)} • ${escapeHtml(r.partTitle)}</td>
                <td class="py-2 pr-3 text-right font-bold text-emerald-400">${r.score}/${r.total} (${r.pct}%)</td>
                <td class="py-2 pr-3 text-right"><span class="px-2 py-0.5 rounded text-[10px] font-bold ${r.passed === 'Đạt' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-amber-500/15 text-amber-300'}">${escapeHtml(r.passed)}</span></td>
                <td class="py-2 text-right text-sky-300">${Number(r.duration || 0).toFixed(1)}s</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      `;
    }

    // EVENTS
    document.getElementById('adminLoginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const u = document.getElementById('adminUserInput').value.trim().toLowerCase();
      const p = document.getElementById('adminPassInput').value.trim();
      const err = document.getElementById('adminLoginErr');
      const submitBtn = e.target.querySelector('button[type="submit"]');
      const label=submitBtn?.innerHTML;
      if (u === 'admin' && p) {
        cachedAdminPass=null;
        if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = '⏳ Đang kiểm tra...'; }
        await syncAdminPassFromCloud();
        if (submitBtn) { submitBtn.disabled = false; submitBtn.innerHTML=label; }
      }
      if (u === 'admin' && p && p === getAdminPass()) {
        cachedAdminPass=null;document.getElementById('adminPassInput').value='';
        err.classList.add('hidden');
        setAdminSession(document.getElementById('adminRememberCb').checked);try{sessionStorage.setItem(ADMIN_SESSION_KEY,'1')}catch{}
        showAdminApp();
      } else {
        err.textContent=u==='admin'&&p&&!cachedAdminPass?'Chưa xác thực được với máy chủ. Vui lòng kiểm tra kết nối Apps Script.':'Sai tài khoản hoặc mật khẩu quản trị.';
        cachedAdminPass=null;
        err.classList.remove('hidden');
      }
    });

    document.getElementById('adminLogoutBtn').addEventListener('click', () => {
      setAdminSession(false);
      document.getElementById('adminPassInput').value='';
      document.getElementById('adminApp').classList.add('hidden');
      document.getElementById('adminLoginScreen').classList.remove('hidden');
    });

    document.querySelectorAll('.nav-tab').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    document.getElementById('refreshAllBtn').addEventListener('click', fetchAdminOverview);
    document.getElementById('demoDataBtn').addEventListener('click', loadSampleDemoData);
    document.getElementById('studentSearchInput').addEventListener('input', renderProgressTable);
    document.getElementById('hwFilterInput').addEventListener('input', renderHomeworkAdmin);
    document.getElementById('hwStatusFilter').addEventListener('change', renderHomeworkAdmin);
    document.getElementById('histSearchInput').addEventListener('input', renderHistoryTable);
    document.getElementById('closeLightboxBtn').addEventListener('click', () => {
      document.getElementById('lightboxModal').classList.add('hidden');
    });

    document.getElementById('changePassBtn').addEventListener('click', () => {
      document.getElementById('passChangeMsg').classList.add('hidden');
      document.getElementById('passModal').classList.remove('hidden');
    });
    document.getElementById('closePassModalBtn').addEventListener('click', () => {
      document.getElementById('passModal').classList.add('hidden');
    });
    document.getElementById('changePassForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const np = document.getElementById('newAdminPass').value.trim();
      const m = document.getElementById('passChangeMsg');
      const submitBtn = e.target.querySelector('button[type="submit"]');
      if (np.length < 4) {
        m.textContent = '⚠️ Mật khẩu mới cần ít nhất 4 ký tự.';
        m.className = 'text-xs font-bold text-rose-400';
        m.classList.remove('hidden');
        return;
      }
      cachedAdminPass=null;
      if (submitBtn) { submitBtn.disabled = true; submitBtn.textContent = '⏳ Đang lưu lên Google Sheets...'; }
      try {
        await subjectPost(GOOGLE_SCRIPT_URL, {
          method: 'POST',
          mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({ action: 'set_admin_pass', newPass: np })
        });
      } catch (ex) {}
      if (submitBtn) { submitBtn.disabled = false; submitBtn.textContent = 'Lưu mật khẩu mới'; }
      await syncAdminPassFromCloud();
      const stored=cachedAdminPass===np;cachedAdminPass=null;
      if(!stored){m.textContent='Máy chủ chưa xác nhận thay đổi. Hãy đồng bộ lại trước khi đăng xuất.';m.className='bad';m.classList.remove('hidden');return}
      m.textContent='Đã cập nhật mật khẩu. Vui lòng đăng nhập lại.';
      m.className = 'text-xs font-bold text-emerald-400';
      m.classList.remove('hidden');
      document.getElementById('newAdminPass').value = '';
      setTimeout(() => {
        document.getElementById('passModal').classList.add('hidden');
        setAdminSession(false);
        document.getElementById('adminPassInput').value = '';
        document.getElementById('adminPassInput').value='';
      document.getElementById('adminApp').classList.add('hidden');
        document.getElementById('adminLoginScreen').classList.remove('hidden');
      }, 1300);
    });

    let selectedAssignPdf = null;

    function formatDeadlineStr(val) {
      if (!val) return '';
      const str = String(val).trim();
      if (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(str)) {
        const [dPart, tPart] = str.split('T');
        const [y, m, d] = dPart.split('-');
        return `${d}/${m}/${y} ${tPart.slice(0, 5)}`;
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

    function syncAssignTypeFields() {
      const mode = document.getElementById('assignType').value;
      const isPdf = mode === 'pdf';
      document.getElementById('assignPdfSection').classList.toggle('hidden', !isPdf);
      document.getElementById('assignQuizFieldWrap').classList.toggle('hidden', isPdf);
      document.getElementById('assignDeadlineWrap').className = isPdf ? 'sm:col-span-2' : '';
    }
    document.getElementById('assignType').addEventListener('change', syncAssignTypeFields);

    document.querySelectorAll('input[name="assignTargetMode"]').forEach(radio => {
      radio.addEventListener('change', () => {
        const isSpec = document.querySelector('input[name="assignTargetMode"]:checked').value === 'specific';
        document.getElementById('specificStudentsPanel').classList.toggle('hidden', !isSpec);
      });
    });

    function renderStudentPicker() {
      const box = document.getElementById('studentPickerCheckboxes');
      if (!box) return;
      // Merge registered accounts + progress rows uniquely
      const map = new Map();
      (state.accounts || []).forEach(a => {
        const k = (a.username || a.fullName || '').toLowerCase();
        if (k) map.set(k, { username: a.username, name: a.fullName || a.username, className: a.className || '' });
      });
      (state.progress || []).forEach(p => {
        const k = (p.username || p.name || '').toLowerCase();
        if (k && !map.has(k)) map.set(k, { username: p.username || p.name, name: p.name, className: p.className || '' });
      });
      const list = Array.from(map.values());
      if (!list.length) {
        const emptyMsg = `<span class="text-[11px] text-slate-400">Chưa có danh sách tài khoản trên Sheet (hãy bấm "Đồng bộ dữ liệu" hoặc nhập tên ở ô dưới).</span>`;
        box.innerHTML = emptyMsg;
        const ebEmpty = document.getElementById('ebStudentPickerCheckboxes');
        if (ebEmpty) ebEmpty.innerHTML = emptyMsg;
        return;
      }
      box.innerHTML = list.map(st => `
        <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-700 hover:border-sky-400 text-xs cursor-pointer">
          <input type="checkbox" class="student-pick-cb accent-sky-500" value="${escapeHtml(st.username || st.name)}" data-name="${escapeHtml(st.name)}" />
          <span class="font-bold text-white">${escapeHtml(st.name)}</span>
          ${st.className ? `<span class="text-[10px] text-sky-300">(${escapeHtml(st.className)})</span>` : ''}
        </label>
      `).join('');
      const aiBox = document.getElementById('aiStudentPickerCheckboxes');
      if (aiBox) {
        aiBox.innerHTML = list.map(st => `
          <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 hover:border-emerald-400 text-xs cursor-pointer">
            <input type="checkbox" class="ai-student-pick-cb accent-emerald-500" value="${escapeHtml(st.username || st.name)}" />
            <span class="font-bold text-white">${escapeHtml(st.name)}</span>
            ${st.className ? `<span class="text-[10px] text-sky-300">(${escapeHtml(st.className)})</span>` : ''}
          </label>
        `).join('');
      }
      const ebBox = document.getElementById('ebStudentPickerCheckboxes');
      if (ebBox) {
        ebBox.innerHTML = list.map(st => `
          <label class="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700 hover:border-emerald-400 text-xs cursor-pointer">
            <input type="checkbox" class="eb-student-pick-cb accent-emerald-500" value="${escapeHtml(st.username || st.name)}" />
            <span class="font-bold text-white">${escapeHtml(st.name)}</span>
            ${st.className ? `<span class="text-[10px] text-sky-300">(${escapeHtml(st.className)})</span>` : ''}
          </label>
        `).join('');
      }
    }
    document.querySelectorAll('input[name="aiTargetMode"]').forEach(r => {
      r.addEventListener('change', () => {
        const isSpec = document.querySelector('input[name="aiTargetMode"]:checked').value === 'specific';
        document.getElementById('aiSpecificStudentsPanel').classList.toggle('hidden', !isSpec);
        renderStudentPicker();
      });
    });
    document.querySelectorAll('input[name="ebTargetMode"]').forEach(r => {
      r.addEventListener('change', () => {
        const isSpec = document.querySelector('input[name="ebTargetMode"]:checked').value === 'specific';
        document.getElementById('ebSpecificStudentsPanel').classList.toggle('hidden', !isSpec);
        renderStudentPicker();
      });
    });
    syncAssignTypeFields();

    function readFileAsDataUrl(file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(reader.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
      });
    }

    document.getElementById('assignPdfInput').addEventListener('change', (e) => {
      const file = e.target.files && e.target.files[0];
      const msg = document.getElementById('assignStatusMsg');
      if (!file) return;
      if (file.size > 8 * 1024 * 1024) {
        msg.className = 'text-xs font-semibold text-rose-400';
        msg.textContent = '❌ File PDF vượt quá 8 MB. Hãy nén nhẹ hơn hoặc dán link Google Drive ở ô bên dưới.';
        e.target.value = '';
        return;
      }
      selectedAssignPdf = file;
      const kb = (file.size / 1024).toFixed(0);
      document.getElementById('assignPdfName').textContent = `📄 ${file.name} (${kb} KB)`;
      document.getElementById('assignPdfChip').classList.remove('hidden');
      msg.textContent = '';
    });

    document.getElementById('clearAssignPdfBtn').addEventListener('click', () => {
      selectedAssignPdf = null;
      document.getElementById('assignPdfInput').value = '';
      document.getElementById('assignPdfChip').classList.add('hidden');
    });

    document.getElementById('assignmentForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const type = document.getElementById('assignType').value;
      const title = document.getElementById('assignTitle').value.trim();
      const className = document.getElementById('assignClass').value.trim() || 'Tất cả';
      const isPdfMode = (type === 'pdf');
      const [rawPartId, rawChapter] = document.getElementById('assignPartSelect').value.split('|');
      const partId = isPdfMode ? '' : rawPartId;
      const chapter = isPdfMode ? 'Bài tập PDF' : rawChapter;
      const deadline = document.getElementById('assignDeadline').value;
      const description = document.getElementById('assignDesc').value.trim();
      const manualPdfUrl = isPdfMode ? document.getElementById('assignPdfUrlInput').value.trim() : '';
      const btn = document.getElementById('assignSubmitBtn');
      const msg = document.getElementById('assignStatusMsg');

      // Validate PDF when in PDF mode
      if (isPdfMode && !selectedAssignPdf && !manualPdfUrl) {
        msg.className = 'text-xs font-semibold text-rose-400';
        msg.textContent = '❌ Bạn đang chọn "Chỉ gửi file PDF" — hãy chọn file PDF hoặc dán link Drive trước khi đăng!';
        return;
      }

      // Collect target students
      const targetMode = document.querySelector('input[name="assignTargetMode"]:checked').value;
      let targetStudents = 'ALL';
      if (targetMode === 'specific') {
        const picked = Array.from(document.querySelectorAll('.student-pick-cb:checked')).map(cb => cb.value);
        const manual = (document.getElementById('assignManualStudents').value || '').split(',').map(x => x.trim()).filter(Boolean);
        const allTargets = Array.from(new Set([...picked, ...manual]));
        if (!allTargets.length) {
          msg.className = 'text-xs font-semibold text-rose-400';
          msg.textContent = '❌ Vui lòng tích chọn ít nhất 1 học sinh (hoặc chuyển lại sang "Tất cả học sinh").';
          return;
        }
        targetStudents = allTargets.join(', ');
      }

      btn.disabled = true;
      btn.textContent = (isPdfMode && selectedAssignPdf) ? '⏳ Đang tải file PDF lên Google Drive...' : '⏳ Đang gửi...';
      msg.className = 'text-xs font-semibold text-sky-300';
      msg.textContent = (isPdfMode && selectedAssignPdf) ? 'Đang mã hóa và tải PDF đề bài lên Drive...' : 'Đang gửi nhiệm vụ...';

      let pdfBase64 = '';
      let pdfName = '';
      if (isPdfMode && selectedAssignPdf) {
        try {
          pdfBase64 = await readFileAsDataUrl(selectedAssignPdf);
          pdfName = selectedAssignPdf.name;
        } catch (err) {}
      }

      const newItem = {
        id: 'TOAN_NV_' + Date.now(),
        createdAt: new Date().toLocaleString('vi-VN'),
        type, title, className, chapter, partId, deadline: formatDeadlineStr(deadline), description,
        pdfUrl: isPdfMode ? manualPdfUrl : '',
        pdfName: isPdfMode ? (pdfName || (manualPdfUrl ? 'Đề bài PDF' : '')) : '',
        targetStudents,
        status: 'Đang mở'
      };
      state.assignments.unshift(newItem);
      renderAssignmentsList();
      renderKPIs();

      try {
        await subjectPost(GOOGLE_SCRIPT_URL, {
          method: 'POST', mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify({
            action: 'create_assignment',
            ...newItem,
            pdfBase64
          })
        });
        const confirmed=await checkAssignmentSent(newItem).catch(()=>false);
        if(!confirmed){
          state.assignments=state.assignments.filter(item=>item.id!==newItem.id);
          renderAssignmentsList();renderKPIs();
          msg.className='text-xs font-semibold text-amber-400';
          msg.textContent='Chưa xác nhận được bài trên máy chủ. Hãy đồng bộ lại trước khi gửi lần nữa.';return;
        }
        msg.className='text-xs font-semibold text-emerald-400';
        msg.textContent=selectedAssignPdf?'Đã xác nhận bài tập. Bấm đồng bộ để xem tệp.':'Đã xác nhận bài giao trên hệ thống.';
        document.getElementById('assignmentForm').reset();
        document.getElementById('assignGradeFilter').dispatchEvent(new Event('change'));
        syncAssignTypeFields();
        document.getElementById('assignClass').value = 'Tất cả';
        selectedAssignPdf = null;
        document.getElementById('assignPdfChip').classList.add('hidden');
      } catch (err) {
        msg.className = 'text-xs font-semibold text-amber-300';
        state.assignments=state.assignments.filter(item=>item.id!==newItem.id);renderAssignmentsList();renderKPIs();
        msg.textContent = '⚠️ Lỗi mạng khi gửi lên Sheet.';
      } finally {
        btn.disabled = false;
        btn.textContent = '🚀 Đăng giao bài ngay';
      }
    });

    document.getElementById('exportCsvBtn').addEventListener('click', () => {
      const headers = ['HoTen', 'TaiKhoan', 'Lop', 'Email', 'TongLuot', 'TienDo', 'PhanTram', 'CaoNhat','SoLuot','Dat80','Duoi80', 'CapNhat'];
      const lines = [headers.join(',')];
      state.progress.forEach(r => {
        const vals = [r.name, r.username, r.className, r.email, r.totalAttempts, r.masteredText, r.overallPct + '%', r.ch1, r.ch2, r.ch3, r.ch4, r.lastTime]
          .map(v => '"' + String(v ?? '').replace(/"/g, '""') + '"');
        lines.push(vals.join(','));
      });
      const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url; a.download = 'bao_cao_toan.csv';
      document.body.appendChild(a); a.click(); document.body.removeChild(a);
      URL.revokeObjectURL(url);
    });

    function applyAdminTheme(mode) {
      const isLight = mode !== 'dark';
      document.body.classList.toggle('light-theme', isLight);
      const b = document.getElementById('adminThemeBtn');
      if (b) b.textContent = isLight ? 'Nền tối' : 'Nền sáng';
      try { localStorage.setItem('vl11_admin_theme', isLight ? 'light' : 'dark'); } catch (e) {}
      if (chapterChartInstance) renderChapterChart();
    }
    document.getElementById('adminThemeBtn').addEventListener('click', () => {
      applyAdminTheme(document.body.classList.contains('light-theme') ? 'dark' : 'light');
    });
    try { applyAdminTheme(localStorage.getItem('vl11_admin_theme') || 'light'); } catch (e) { applyAdminTheme('light'); }

    // =========================================================================
    // AI EXAM GENERATOR (GEMINI VIA APPS SCRIPT + SMART 4-CHAPTER BANK FALLBACK)
    // =========================================================================
    const EXAM_LETTERS = ['A','B','C','D','E','F'];
    let generatedAiExam = null; // { title, scopeLabel, diff, questions: [...] }

    function shuffleArr(arr) {
      const c = [...arr];
      for (let i = c.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [c[i], c[j]] = [c[j], c[i]];
      }
      return c;
    }


    function getGradeMcqPool(gradeLabel){
      return PARTS.filter(p=>gradeLabel==='all'||gradeLabel==='Lớp '+p.grade).flatMap(p=>p.questions.map(q=>({...q,type:'mcq'})))
    }
    function buildSmartBankExam(grade,count,diff,note){
      const norm=v=>v.normalize('NFD').replace(/\p{M}/gu,'').toLowerCase().replaceAll('đ','d');
      const terms=norm(note).split(/[;,]+/).map(x=>x.trim()).filter(Boolean);
      const ranked=shuffleArr(getGradeMcqPool(grade)).map(q=>({q,rank:terms.some(t=>norm(q.topic+' '+q.question).includes(t))?1:0}));
      if(terms.length&&!ranked.some(r=>r.rank))return [];
      ranked.sort((a,b)=>b.rank-a.rank);
      if(diff==='Theo chủ đề')return ranked.filter(x=>x.rank).slice(0,count).map(x=>x.q);
      return ranked.slice(0,count).map(x=>x.q);
    }
    function buildStandard3PartQuestions(grade,m,t,s){
      const pool=shuffleArr(getGradeMcqPool(grade));
      if(m+4*t+s>pool.length)return [];
      const numeric=pool.filter(q=>/^-?\d+([.,]\d+)?$/.test(q.options[q.correct])).slice(0,s);
      if(numeric.length!==s)return [];
      const rest=pool.filter(q=>!numeric.includes(q)),out=rest.splice(0,m);
      for(let j=0;j<t;j++){
        const group=rest.splice(0,4),answers=shuffleArr([true,false,Math.random()<.5,Math.random()<.5]);
        const statements=group.map((q,k)=>q.question+' — Kết quả đề xuất là '+q.options[answers[k]?q.correct:(q.correct+1)%4]+'.');
        out.push({type:'tf',question:'Kiểm tra từng kết quả sau. Chọn đúng hoặc sai cho mỗi ý.',statements,answers,explanation:group.map((q,i)=>'abcd'[i]+') '+q.explanation).join(' ')})
      }
      return out.concat(numeric.map(q=>({type:'short',question:q.question,answer:q.options[q.correct],explanation:q.explanation})))
    }

    function renderQuestionPreviewHtml(q, i, includeAns = true) {
      if (q.type === 'tf' && Array.isArray(q.statements)) {
        return `
          <div class="rounded-2xl bg-slate-900/75 border border-slate-800 p-4 space-y-2">
            <div class="flex items-start justify-between gap-2">
              <span class="text-xs sm:text-sm font-bold text-white"><span class="text-sky-400">Câu ${i + 1} (Đúng/Sai):</span> ${escapeHtml(q.question)}</span>
              <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-sky-500/15 text-sky-300 shrink-0">Đ/S ${q.statements.length} ý</span>
            </div>
            <div class="space-y-1 text-xs">
              ${q.statements.map((st, si) => {
                const ans = q.answers && q.answers[si];
                return `<div class="px-2.5 py-1.5 rounded-lg border border-slate-800 bg-slate-950/70 flex justify-between gap-2">
                  <span>${q.number?String.fromCharCode(97+si)+") ":""}${escapeHtml(st)}</span>
                  ${includeAns ? `<strong class="${ans ? 'text-emerald-400' : 'text-rose-400'}">${ans ? 'Đúng' : 'Sai'}</strong>` : ''}
                </div>`;
              }).join('')}
            </div>
            ${q.explanation ? `<div class="text-[11px] text-slate-400 pt-1">💡 <em>${escapeHtml(q.explanation)}</em></div>` : ''}
          </div>
        `;
      }
      if (q.type === 'short') {
        return `
          <div class="rounded-2xl bg-slate-900/75 border border-slate-800 p-4 space-y-2">
            <div class="flex items-start justify-between gap-2">
              <span class="text-xs sm:text-sm font-bold text-white"><span class="text-violet-400">Câu ${i + 1} (Trả lời ngắn):</span> ${escapeHtml(q.question)}</span>
              <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-violet-500/15 text-violet-300 shrink-0">Nhập đáp án</span>
            </div>
            ${includeAns ? `<div class="text-xs font-extrabold text-emerald-400">✅ Đáp án: ${escapeHtml(q.answer)}${q.unit ? ' ' + escapeHtml(q.unit) : ''}</div>` : ''}
            ${q.explanation ? `<div class="text-[11px] text-slate-400 pt-1">💡 <em>${escapeHtml(q.explanation)}</em></div>` : ''}
          </div>
        `;
      }
      return `
        <div class="rounded-2xl bg-slate-900/75 border border-slate-800 p-4 space-y-2">
          <div class="flex items-start justify-between gap-2">
            <span class="text-xs sm:text-sm font-bold text-white"><span class="text-sky-400">Câu ${i + 1}:</span> ${escapeHtml(q.question)}</span>
            <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-slate-800 text-slate-300 shrink-0">${escapeHtml(q.topic || 'Toán học')}</span>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
            ${(q.options || []).map((opt, oi) => `
              <div class="px-2.5 py-1.5 rounded-lg border ${oi === q.correct ? 'bg-emerald-500/15 border-emerald-400/50 text-emerald-200 font-bold' : 'bg-slate-950/70 border-slate-800 text-slate-300'}">
                <span class="font-extrabold mr-1">${EXAM_LETTERS[oi]}.</span> ${escapeHtml(opt)}
              </div>
            `).join('')}
          </div>
          ${q.explanation ? `<div class="text-[11px] text-slate-400 pt-1">💡 <em>${escapeHtml(q.explanation)}</em></div>` : ''}
        </div>
      `;
    }

    function renderAiExamPreview() {
      const card = document.getElementById('aiExamResultCard');
      const box = document.getElementById('aiExamQuestionsList');
      const titleInput = document.getElementById('aiAssignTitleInput');
      if (!generatedAiExam || !generatedAiExam.questions.length) {
        card.classList.add('hidden');
        return;
      }
      card.classList.remove('hidden');
      document.getElementById('aiExamPreviewTitle').textContent = generatedAiExam.title;
      document.getElementById('aiExamPreviewMeta').textContent = `${generatedAiExam.questions.length} câu hỏi • Cách trộn: ${generatedAiExam.diff}`;
      titleInput.value = generatedAiExam.title;
      if (typeof renderStudentPicker === 'function') renderStudentPicker();
      if(box){box.innerHTML=generatedAiExam.questions.map((q,i)=>renderQuestionPreviewHtml(q,i,true)).join('');TexView.hydrate(box)}
    }

    function printAiExam(includeAnswers) {
      if (!generatedAiExam || !generatedAiExam.questions.length) return;
      const win = window.open('', '_blank', 'width=900,height=750');
      if (!win) { showEbNotice('⚠️ Trình duyệt đang chặn popup! Vui lòng cho phép mở cửa sổ in PDF.', true); return; }
      const qs = generatedAiExam.questions;
      const mcqs = qs.filter(q => !q.type || q.type === 'mcq');
      const tfs = qs.filter(q => q.type === 'tf' && Array.isArray(q.statements));
      const shorts = qs.filter(q => q.type === 'short');
      const hasMultiParts = (tfs.length > 0 || shorts.length > 0);

      function renderPrintItem(q, num) {
        if (q.type === 'tf' && Array.isArray(q.statements)) {
          return `<div style="margin-bottom:13px; page-break-inside:avoid;">
            <div style="font-weight:bold; margin-bottom:4px;">Câu ${num}: ${escapeHtml(q.question)}${imageTag(q)}</div>
            <div style="margin-left:14px;">
              ${q.statements.map((st, si) => `<div>${q.number?String.fromCharCode(97+si)+") ":""}${escapeHtml(st)} ${includeAnswers ? `— <strong style="color:#047857;">${q.answers[si] ? 'ĐÚNG' : 'SAI'}</strong>` : ''}</div>`).join('')}
            </div>
            ${includeAnswers && q.explanation ? `<div style="margin-left:14px;margin-top:4px;font-size:12px;color:#334155;"><em>Giải thích: ${escapeHtml(q.explanation)}</em></div>` : ''}
          </div>`;
        }
        if (q.type === 'short') {
          return `<div style="margin-bottom:13px; page-break-inside:avoid;">
            <div style="font-weight:bold; margin-bottom:4px;">Câu ${num}: ${escapeHtml(q.question)}${imageTag(q)}</div>
            <div style="margin-left:14px;">${includeAnswers ? `<strong style="color:#047857;">Đáp án: ${escapeHtml(q.answer)} ${escapeHtml(q.unit)}</strong>` : 'Trả lời: _______________________'}</div>
            ${includeAnswers && q.explanation ? `<div style="margin-left:14px;margin-top:4px;font-size:12px;color:#334155;"><em>Giải thích: ${escapeHtml(q.explanation)}</em></div>` : ''}
          </div>`;
        }
        return `<div style="margin-bottom:12px; page-break-inside:avoid;">
          <div style="font-weight:bold; margin-bottom:4px;">Câu ${num}: ${escapeHtml(q.question)}${imageTag(q)}</div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:4px 16px; margin-left:14px;">
            ${(q.options || []).map((o, oi) => `<div style="${includeAnswers && oi === q.correct ? 'color:#047857;font-weight:bold;text-decoration:underline;' : ''}"><strong>${EXAM_LETTERS[oi]}.</strong> ${escapeHtml(o)}</div>`).join('')}
          </div>
          ${includeAnswers && q.explanation ? `<div style="margin-left:14px;margin-top:4px;font-size:12px;color:#334155;"><em>Giải thích: ${escapeHtml(q.explanation)}</em></div>` : ''}
        </div>`;
      }

      let bodyHtml = '';
      if(qs.some(q=>q.number)){
        bodyHtml=qs.map((q,i)=>(q.section&&q.section!==qs[i-1]?.section?'<h3>'+escapeHtml(q.section)+'</h3>':'')+renderPrintItem(q,escapeHtml(q.number||i+1))).join('');
      }else if (hasMultiParts) {
        if (mcqs.length) {
          bodyHtml += `<h3 style="margin:14px 0 8px;font-size:15px;border-bottom:1px solid #94a3b8;padding-bottom:3px;">PHẦN I. Câu trắc nghiệm nhiều phương án lựa chọn (${mcqs.length} câu — Thí sinh chọn 1 phương án A, B, C hoặc D)</h3>`;
          bodyHtml += mcqs.map((q, idx) => renderPrintItem(q, idx + 1)).join('');
        }
        if (tfs.length) {
          bodyHtml += `<h3 style="margin:16px 0 8px;font-size:15px;border-bottom:1px solid #94a3b8;padding-bottom:3px;">PHẦN II. Câu trắc nghiệm đúng sai (${tfs.length} câu — Trong mỗi ý a, b, c, d, thí sinh chọn Đúng hoặc Sai)</h3>`;
          bodyHtml += tfs.map((q, idx) => renderPrintItem(q, idx + 1)).join('');
        }
        if (shorts.length) {
          bodyHtml += `<h3 style="margin:16px 0 8px;font-size:15px;border-bottom:1px solid #94a3b8;padding-bottom:3px;">PHẦN III. Câu trắc nghiệm trả lời ngắn (${shorts.length} câu — Thí sinh điền kết quả ngắn gọn)</h3>`;
          bodyHtml += shorts.map((q, idx) => renderPrintItem(q, idx + 1)).join('');
        }
      } else {
        bodyHtml = qs.map((q, idx) => renderPrintItem(q, idx + 1)).join('');
      }
      win.document.write(`<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><title>${escapeHtml(generatedAiExam.title)}</title>
        <style>body{font-family:'Times New Roman',serif;padding:28px 36px;color:#0f172a;line-height:1.5;font-size:14px;} h1{text-align:center;font-size:20px;margin:0 0 6px;} .meta{text-align:center;font-size:13px;color:#475569;margin-bottom:20px;border-bottom:1px solid #cbd5e1;padding-bottom:10px;}</style>
        </head><body>
        <h1>${escapeHtml(generatedAiExam.title.toUpperCase())}</h1>
        <div class="meta">Môn: Toán học • Số câu: ${generatedAiExam.questions.length} câu • Họ tên học sinh: ________________________ Lớp: _______</div>
        ${bodyHtml}
        </body></html>`);
      win.document.close();
      const mathStyle=win.document.createElement('style');mathStyle.textContent=TexView.css;win.document.head.append(mathStyle);
      TexView.hydrate(win.document.body);
      win.document.body.getBoundingClientRect();
      Promise.all([win.document.fonts.ready,...Array.from(win.document.images,img=>img.decode().catch(()=>{}))]).then(()=>{if(!win.closed)win.print()});
    }

    document.getElementById('aiExamForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const scopeInput = document.getElementById('aiExamScope');
      const gradeVal = (document.getElementById('aiGradeFilter')?.value || '11');
      const rawTitle = (scopeInput?.value || '').trim();
      const scopeVal = rawTitle;
      const scopeLabel = rawTitle || (gradeVal === 'all' ? 'Đề kiểm tra Toán học tổng hợp' : `Đề kiểm tra Toán học Lớp ${gradeVal}`);
      const aiPromptScope = (gradeVal !== 'all' ? `Lớp ${gradeVal} - ` : '') + scopeLabel;
      const count = Number(document.getElementById('aiExamCount').value || 20);
      const diff = document.getElementById('aiExamDiff').value;
      const note = document.getElementById('aiExamNote').value.trim();
      const btn = document.getElementById('aiGenerateBtn');
      const st = document.getElementById('aiExamStatus');
      const badge = document.getElementById('aiExamSourceBadge');

      btn.disabled = true;
      document.getElementById('aiPushMsg').classList.add('hidden');
      const questions=buildSmartBankExam(gradeVal==='all'?'all':'Lớp '+gradeVal,count,diff,note);
      if(!questions.length){
        st.textContent='Chưa tìm thấy câu phù hợp. Thử đổi từ khóa hoặc khối lớp.';
        btn.disabled=false;generatedAiExam=null;renderAiExamPreview();return;
      }
      generatedAiExam = {
        title: rawTitle ? `${rawTitle} (${questions.length} câu)` : `${scopeLabel} (${questions.length} câu)`,
        scopeLabel: aiPromptScope,
        diff,
        questions
      };

      badge.textContent='Kho Toán';
      st.textContent='Đã trộn '+questions.length+' câu.'+(questions.length<count?' Không có thêm câu phù hợp.':'');
      renderAiExamPreview();
      btn.disabled = false;
      btn.textContent = '✨ Trộn đề ngay';
    });

    document.getElementById('aiPrintNoAnsBtn').addEventListener('click', () => printAiExam(false));
    document.getElementById('aiPrintWithAnsBtn').addEventListener('click', () => printAiExam(true));
    document.getElementById('aiCopyExamBtn').addEventListener('click', () => {
      if (!generatedAiExam) return;
      const txt = [
        generatedAiExam.title.toUpperCase(),
        '',
        ...generatedAiExam.questions.map((q, i) =>
          `Câu ${i + 1}: ${q.question}\n` +
          q.options.map((o, oi) => `  ${EXAM_LETTERS[oi]}. ${o}`).join('\n') +
          `\n  => Đáp án: ${EXAM_LETTERS[q.correct]} (${q.explanation || ''})\n`
        )
      ].join('\n');
      const done = () => {
        const b = document.getElementById('aiCopyExamBtn');
        b.textContent = '✅ Đã sao chép!';
        setTimeout(() => b.textContent = '📋 Sao chép đề', 1800);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(txt).then(done).catch(() => {});
      } else {
        const ta = document.createElement('textarea');
        ta.value = txt; document.body.appendChild(ta); ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
    });

    document.getElementById('aiPushToStudentsBtn').addEventListener('click', async () => {
      if (!generatedAiExam || !generatedAiExam.questions.length) return;
      const title = document.getElementById('aiAssignTitleInput').value.trim() || generatedAiExam.title;
      const className = document.getElementById('aiAssignClassInput').value.trim() || 'Tất cả';
      const rawDl = document.getElementById('aiAssignDeadlineInput').value;
      const btn = document.getElementById('aiPushToStudentsBtn');
      const msg = document.getElementById('aiPushMsg');

      const aiMode = document.querySelector('input[name="aiTargetMode"]:checked').value;
      let targetStudents = 'ALL';
      if (aiMode === 'specific') {
        const picked = Array.from(document.querySelectorAll('.ai-student-pick-cb:checked')).map(cb => cb.value);
        const manual = (document.getElementById('aiAssignTargetInput').value || '').split(',').map(x => x.trim()).filter(Boolean);
        const merged = Array.from(new Set([...picked, ...manual]));
        if (!merged.length) {
          msg.className = 'text-xs font-bold text-rose-400';
          msg.textContent = '❌ Vui lòng tích chọn ít nhất 1 học sinh nhận đề Toán (hoặc chọn "Tất cả học sinh").';
          msg.classList.remove('hidden');
          return;
        }
        targetStudents = merged.join(', ');
      }

      btn.disabled = true;
      btn.textContent = '⏳ Đang gửi đề...';

      const payload = {
        action: 'create_assignment',
        id: 'TOAN_NV_' + Date.now(),
        type: 'quiz',
        title,
        className,
        chapter: generatedAiExam.scopeLabel,
        partId: 'ai_custom',
        deadline: formatDeadlineStr(rawDl),
        description: `Đề Toán gồm ${generatedAiExam.questions.length} câu • Cách trộn: ${generatedAiExam.diff}`,
        targetStudents,
        customQuestionsJson: JSON.stringify(generatedAiExam.questions)
      };

      try {
        await subjectPost(GOOGLE_SCRIPT_URL, {
          method: 'POST', mode: 'no-cors',
          headers: { 'Content-Type': 'text/plain;charset=utf-8' },
          body: JSON.stringify(payload)
        });
        if(!await checkAssignmentSent(payload).catch(()=>false)){
          msg.textContent='Chưa xác nhận được đề trên máy chủ. Hãy đồng bộ trước khi gửi lại.';msg.className='text-xs font-bold text-amber-400';return
        }
        state.assignments.unshift({ ...payload, createdAt: new Date().toLocaleString('vi-VN'), status: 'Đang mở' });
        renderAssignmentsList();
        renderKPIs();
        msg.textContent = `✅ Đã giao "${title}" (${generatedAiExam.questions.length} câu) lên Web Học Sinh! Các em bấm "▶ Làm Quiz ngay" sẽ vào đúng bộ đề này.`;
        msg.classList.remove('hidden');
      } catch (e) {
        msg.textContent = '⚠️ Lỗi mạng khi gửi đề lên Sheet.';
        msg.classList.remove('hidden');
      } finally {
        btn.disabled = false;
        btn.textContent = '🚀 Giao đề này cho Học Sinh làm Quiz';
      }
    });

    // Init

  
    // =========================================================================
    // KHO ĐỀ CỦA GIÁO VIÊN (TRỌN BỘ KHO 6–12 + ĐÚNG/SAI + TRẢ LỜI NGẮN)
    // =========================================================================
    const EXAM_BANK_KEY='toan_teacher_exam_bank_v1';
    let examBankDraftQs = [];
    let activePreviewBankExam = null;

    function buildFullBuiltinExamBank(){
      return PARTS.map(p=>({id:'builtin_'+p.id,title:'Lớp '+p.grade+' • '+p.title,grade:'Lớp '+p.grade,createdAt:'Toán học',isBuiltin:true,questions:p.questions.map(q=>({...q,type:'mcq'}))}))
    }
    function loadExamBank() {
      try {
        const raw = localStorage.getItem(EXAM_BANK_KEY);
        if (!raw) {
          const seeded = buildFullBuiltinExamBank();
          localStorage.setItem(EXAM_BANK_KEY, JSON.stringify(seeded));
          return seeded;
        }
        const arr = JSON.parse(raw);
        return Array.isArray(arr) ? arr : buildFullBuiltinExamBank();
      } catch (e) {
        return buildFullBuiltinExamBank();
      }
    }

    function saveExamBank(arr) {
      localStorage.setItem(EXAM_BANK_KEY, JSON.stringify(arr));
      renderExamBankList();
    }

    function parseBulkQuestionsText(raw) {
      const text = String(raw || '').replace(/\r\n/g, '\n').trim();
      if (!text) return [];
      const blocks = text.split(/(?=^(?:Câu\s*\d+|\d+[\.\)])\s*[:\.]?)/gmi).map(b => b.trim()).filter(Boolean);
      const parsed = [];
      const letterMap = { A: 0, B: 1, C: 2, D: 3 };
      const tfMap = { a: 0, b: 1, c: 2, d: 3 };

      blocks.forEach(block => {
        const lines = block.split('\n').map(l => l.trim()).filter(Boolean);
        if (lines.length < 2) return;
        let qLines = [];
        const mcqOpts = ['', '', '', ''];
        const tfStmts = ['', '', '', ''];
        const tfAns = [true, true, true, true];
        let mcqCorrect = 0;
        let shortAns = '';
        let explanation = '';
        let mode = 'auto';

        lines.forEach(line => {
          const mMcq = line.match(/^([A-D])[\.\)\:]\s*(.+)$/);
          const mTf = line.match(/^([a-d])[\)\.]\s*(.+)$/);
          const mAns = line.match(/^(?:Đáp án|Dap an|ĐA|Answer)\s*[:\-]?\s*(.+)$/i);
          const mExp = line.match(/^(?:Giải thích|Giai thich|HD|Hướng dẫn)\s*[:\-]?\s*(.+)$/i);
          if (mExp) {
            explanation = mExp[1].trim();
          } else if (mAns) {
            const rawAns = mAns[1].trim();
            // Check True/False answer pattern like "Đ - S - Đ - S" or "Đ, S, Đ, S"
            const tfTokens = rawAns.match(/(?:Đúng|Sai|True|False|[ĐSTF])/gi);
            if (mode === 'tf' || (tfTokens && tfTokens.length >= 4)) {
              tfTokens.slice(0, 4).forEach((tok, idx) => {
                const up = tok.toUpperCase();
                tfAns[idx] = (up.startsWith('Đ') || up === 'T' || up === 'TRUE');
              });
            } else if (mode === 'mcq' && /^[A-D]$/i.test(rawAns)) {
              mcqCorrect = letterMap[rawAns.toUpperCase()] ?? 0;
            } else {
              shortAns = rawAns;
              if (/^[A-D]$/i.test(rawAns)) mcqCorrect = letterMap[rawAns.toUpperCase()] ?? 0;
            }
          } else if (mMcq) {
            mode = 'mcq';
            mcqOpts[letterMap[mMcq[1]]] = mMcq[2].trim();
          } else if (mTf) {
            mode = 'tf';
            tfStmts[tfMap[mTf[1]]] = mTf[1] + ') ' + mTf[2].trim();
          } else if (mode === 'auto') {
            qLines.push(line.replace(/^(?:Câu\s*\d+|\d+[\.\)])\s*[:\.]?\s*/i, ''));
          }
        });

        const questionText = qLines.join(' ').trim();
        if (!questionText) return;
        if (mode === 'tf' && tfStmts.every(s => s.length > 0)) {
          parsed.push({
            type: 'tf',
            topic: 'Đúng / Sai',
            question: questionText,
            statements: tfStmts,
            answers: tfAns,
            explanation: explanation || ''
          });
        } else if (mode === 'mcq' && mcqOpts.every(o => o.length > 0)) {
          parsed.push({
            type: 'mcq',
            topic: 'Trắc nghiệm',
            question: questionText,
            options: mcqOpts,
            correct: mcqCorrect,
            explanation: explanation || `Đáp án đúng là ${EXAM_LETTERS[mcqCorrect]}.`
          });
        } else if (shortAns) {
          parsed.push({
            type: 'short',
            topic: 'Trả lời ngắn',
            question: questionText,
            answer: shortAns,
            acceptedAnswers: [shortAns, shortAns.replace(/,/g, '.'), shortAns.replace(/\./g, ',')],
            unit: '',
            explanation: explanation || `Đáp án đúng là ${shortAns}.`
          });
        }
      });
      return parsed;
    }

    function updateDraftCounter() {
      const el = document.getElementById('ebDraftCount');
      if (el) el.textContent = String(examBankDraftQs.length);
    }

    function showEbNotice(text, isErr) {
      const st = document.getElementById('ebStatusMsg');
      if (!st) return;
      st.textContent = text;
      st.className = 'mt-2 text-xs font-bold ' + (isErr ? 'text-rose-400' : 'text-emerald-400');
      st.classList.remove('hidden');
      setTimeout(() => st.classList.add('hidden'), 3500);
    }

    function renderExamBankList() {
      const all = loadExamBank();
      const badge = document.getElementById('examBankCountBadge');
      if (badge) badge.textContent = String(all.length);

      const box = document.getElementById('ebListContainer');
      if (!box) return;
      const gFilter = (document.getElementById('ebFilterGrade')?.value || 'all');
      const kw = (document.getElementById('ebSearchInput')?.value || '').trim().toLowerCase();

      const filtered = all.filter(item => {
        if (gFilter !== 'all' && item.grade !== gFilter) return false;
        if (kw && !(item.title || '').toLowerCase().includes(kw)) return false;
        return true;
      });

      if (!filtered.length) {
        box.innerHTML = `<div class="rounded-2xl border border-dashed border-slate-700 p-6 text-center text-xs text-slate-400">Không tìm thấy đề khớp bộ lọc. Bấm <b>📥 Nạp đủ Kho chuẩn 6–12</b> hoặc thêm đề mới ở trên nhé!</div>`;
        return;
      }

      box.innerHTML = filtered.map(item => {
        const isPdfItem = item.kind === 'pdf';
        const qs = item.questions || [];
        const hasTf = qs.some(x => x.type === 'tf');
        const hasShort = qs.some(x => x.type === 'short');
        const tags = [
          `<span class="px-2 py-0.5 rounded-md text-[10px] font-extrabold bg-sky-500/20 text-sky-300 border border-sky-400/30">${escapeHtml(item.grade || 'Lớp 11')}</span>`,
          isPdfItem
            ? `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-rose-500/20 text-rose-300 border border-rose-400/35">📄 Đề PDF${item.pdfName ? ': ' + escapeHtml(item.pdfName) : ''}</span>`
            : `<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-500/15 text-emerald-300">${qs.length} câu</span>`
        ];
        if (hasTf) tags.push(`<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-500/15 text-amber-300">Đúng/Sai</span>`);
        if (hasShort) tags.push(`<span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-violet-500/15 text-violet-300">Trả lời ngắn</span>`);
        return `
        <div class="rounded-2xl bg-slate-900/80 border border-slate-800 p-4 flex flex-wrap items-center justify-between gap-3">
          <div>
            <div class="flex flex-wrap items-center gap-1.5 mb-1">
              ${tags.join('')}
              <span class="text-[11px] text-slate-400">${escapeHtml(item.createdAt || '')}</span>
            </div>
            <div class="text-sm font-extrabold text-white">${escapeHtml(item.title)}</div>
          </div>
          <div class="flex flex-wrap gap-2">
            <button type="button" onclick="openExamBankPreview(this.dataset.id)" data-id="${escapeHtml(item.id)}" class="px-3 py-1.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/35 text-sky-300 border border-sky-400/35 text-xs font-bold">
              👁️ Xem & Giao bài
            </button>
            ${item.imported?`<button onclick="downloadBankTex(this.dataset.id)" data-id="${escapeHtml(item.id)}">Tải .tex</button><button onclick="editSavedExam(this.dataset.id)" data-id="${escapeHtml(item.id)}">Chỉnh sửa</button>`:''}
            <button type="button" onclick="deleteExamBankItem(this.dataset.id)" data-id="${escapeHtml(item.id)}" class="px-3 py-1.5 rounded-xl bg-rose-500/15 hover:bg-rose-500/30 text-rose-300 border border-rose-400/30 text-xs font-bold">
              🗑️ Xóa
            </button>
          </div>
        </div>
      `;
      }).join('');
    }

    window.deleteExamBankItem = function(id) {
      if(!confirm('Xóa đề khỏi kho trên máy này?'))return;
      saveExamBank(loadExamBank().filter(x => x.id !== id));
      showEbNotice('🗑️ Đã xóa đề khỏi Kho Đề.', false);
    };

    const sessionPdfCache = {};

    window.openExamBankPreview = function(id) {
      const item = loadExamBank().find(x => x.id === id);
      if (!item) return;
      activePreviewBankExam = item;
      document.getElementById('tryPaper').hidden=item.kind==='pdf';
      document.getElementById('ebPushClass').value='';
      document.getElementById('ebPushDeadline').value='';
      document.querySelector('input[name="ebTargetMode"][value="all"]').checked=true;
      document.getElementById('ebPushStudents').value='';
      document.getElementById('ebSpecificStudentsPanel').classList.add('hidden');
      document.getElementById('ebPreviewTitle').textContent = item.title;
      document.getElementById('ebPushMsg').classList.add('hidden');

      if (item.kind === 'pdf') {
        const rawPdf=sessionPdfCache[item.id]||item.pdfBase64||''; const b64=/^data:application\/pdf;base64,[A-Za-z0-9+/=]+$/.test(rawPdf)?rawPdf:'';
        document.getElementById('ebPreviewMeta').textContent = `${item.grade} • Đề file PDF • ${item.createdAt}`;
        document.getElementById('ebPrintNoAnsBtn').classList.add('hidden');
        document.getElementById('ebPrintAnsBtn').classList.add('hidden');
        document.getElementById('ebPreviewBody').innerHTML = `
          <div class="rounded-2xl bg-slate-900/80 border border-rose-400/35 p-4 space-y-3">
            <div class="text-sm font-extrabold text-rose-300">📄 File đề PDF: ${escapeHtml(item.pdfName || item.title)}</div>
            ${/^https?:\/\//i.test(item.pdfUrl) ? `<div class="text-xs text-sky-300 break-all">🔗 Link Drive: <a href="${escapeHtml(item.pdfUrl)}" target="_blank" rel="noopener" class="underline font-bold">${escapeHtml(item.pdfUrl)}</a></div>` : ''}
            ${b64 ? `<iframe src="${b64}" class="w-full h-72 rounded-xl border border-slate-700 bg-white"></iframe>` : `<p class="text-xs text-slate-400">File PDF đã sẵn sàng giao cho học sinh qua Google Drive.</p>`}
          </div>
        `;
      } else {
        document.getElementById('ebPrintNoAnsBtn').classList.remove('hidden');
        document.getElementById('ebPrintAnsBtn').classList.remove('hidden');
        document.getElementById('ebPreviewMeta').textContent = `${item.grade} • ${item.questions.length} câu • ${item.createdAt}`;
        document.getElementById('ebPreviewBody').innerHTML = item.questions.map((q,i)=>(q.section&&q.section!==item.questions[i-1]?.section?'<h4>'+escapeHtml(q.section)+'</h4>':'')+renderQuestionPreviewHtml(q,i,true).replace('Câu '+(i+1),'Câu '+escapeHtml(q.number||i+1))+(!q.type||q.type==='mcq'?'<p style="font-weight:700;color:var(--green)">Đáp án '+EXAM_LETTERS[q.correct]+'</p>':'')+imageTag(q)).join('');
      }
      if(item.kind!=='pdf')TexView.hydrate(document.getElementById('ebPreviewBody'));
      renderStudentPicker();
      document.getElementById('ebPreviewModal').classList.remove('hidden');
    };

    function printCustomBankExam(exam, withAnswers) {
      if (!exam || !exam.questions || !exam.questions.length) return;
      const prev = generatedAiExam;
      generatedAiExam = { title: exam.title, scopeLabel: exam.grade, diff: 'Kho Đề Giáo Viên', questions: exam.questions };
      printAiExam(withAnswers);
      generatedAiExam = prev;
    }

    (function initExamBankUI() {
      const pdfModeBtn = document.getElementById('ebModePdfBtn');
      const pdfPanel = document.getElementById('ebPdfPanel');
      const stdPanel = document.getElementById('ebStdPanel');
      let selectedEbPdfFile = null;

      function hideAllEbPanels() {
        document.getElementById('ebBulkPanel')?.classList.add('hidden');
        document.getElementById('ebManualPanel')?.classList.add('hidden');
        stdPanel?.classList.add('hidden');
        pdfPanel?.classList.add('hidden');
      }

      if (pdfModeBtn && pdfPanel) {
        pdfModeBtn.addEventListener('click', () => {
          hideAllEbPanels();
          pdfPanel.classList.remove('hidden');
        });
      }
      document.getElementById('ebModeBulkBtn')?.addEventListener('click', () => { pdfPanel?.classList.add('hidden'); });
      document.getElementById('ebModeManualBtn')?.addEventListener('click', () => { pdfPanel?.classList.add('hidden'); });
      document.getElementById('ebModeStdBtn')?.addEventListener('click', () => { pdfPanel?.classList.add('hidden'); });

      function showEbPdfStatus(txt, isErr) {
        const el = document.getElementById('ebPdfStatusMsg');
        if (!el) return;
        el.textContent = txt;
        el.className = 'text-xs font-bold ' + (isErr ? 'text-rose-400' : 'text-emerald-400');
        el.classList.remove('hidden');
      }

      document.getElementById('ebPdfFileInput')?.addEventListener('change', (e) => {
        const f = e.target.files && e.target.files[0];
        if (!f) return;
        if (f.size > 8 * 1024 * 1024) {
          showEbPdfStatus('❌ File PDF vượt quá 8 MB. Hãy nén nhẹ hơn hoặc dán link Google Drive.', true);
          e.target.value = '';
          return;
        }
        selectedEbPdfFile = f;
        document.getElementById('ebPdfFileName').textContent = `📄 ${f.name} (${(f.size / 1024).toFixed(0)} KB)`;
        document.getElementById('ebPdfChip').classList.remove('hidden');
        if (!document.getElementById('ebTitleInput').value.trim()) {
          document.getElementById('ebTitleInput').value = f.name.replace(/\.pdf$/i, '');
        }
        document.getElementById('ebPdfStatusMsg').classList.add('hidden');
      });

      document.getElementById('ebClearPdfBtn')?.addEventListener('click', () => {
        selectedEbPdfFile = null;
        document.getElementById('ebPdfFileInput').value = '';
        document.getElementById('ebPdfChip').classList.add('hidden');
      });

      document.getElementById('ebSavePdfToBankBtn')?.addEventListener('click', async () => {
        const title = document.getElementById('ebTitleInput').value.trim();
        const grade = document.getElementById('ebGradeSelect').value;
        const manualUrl = document.getElementById('ebPdfUrlInput').value.trim();
        if (!title) { showEbPdfStatus('⚠️ Vui lòng nhập Tên đề ở ô phía trên trước khi lưu!', true); return; }
        if (!selectedEbPdfFile && !manualUrl) { showEbPdfStatus('⚠️ Hãy chọn file PDF hoặc dán link Drive!', true); return; }

        let b64 = '';
        if (selectedEbPdfFile) {
          try { b64 = await readFileAsDataUrl(selectedEbPdfFile); } catch (e) {}
        }
        const id = 'eb_pdf_' + Date.now();
        if (b64) sessionPdfCache[id] = b64;
        const persistB64 = (b64 && b64.length < 1800000) ? b64 : '';
        const bank = loadExamBank();
        bank.unshift({
          id,
          kind: 'pdf',
          title,
          grade,
          pdfName: selectedEbPdfFile ? selectedEbPdfFile.name : 'Đề bài PDF (Drive)',
          pdfUrl: manualUrl,
          pdfBase64: persistB64,
          createdAt: new Date().toLocaleDateString('vi-VN'),
          questions: []
        });
        saveExamBank(bank);
        showEbPdfStatus(`✅ Đã lưu đề PDF "${title}" vào Kho Đề!`, false);
      });

      document.getElementById('ebSendPdfNowBtn')?.addEventListener('click', async () => {
        const title = document.getElementById('ebTitleInput').value.trim();
        const grade = document.getElementById('ebGradeSelect').value;
        const manualUrl = document.getElementById('ebPdfUrlInput').value.trim();
        const className = document.getElementById('ebPdfClassInput').value.trim() || 'Tất cả';
        const targetRaw = document.getElementById('ebPdfStudentsInput').value.trim();
        const targetStudents = targetRaw ? targetRaw : 'ALL';
        const dl = document.getElementById('ebPdfDeadlineInput').value;
        const btn = document.getElementById('ebSendPdfNowBtn');

        if (!title) { showEbPdfStatus('⚠️ Vui lòng nhập Tên đề ở ô phía trên!', true); return; }
        if (!selectedEbPdfFile && !manualUrl) { showEbPdfStatus('⚠️ Hãy chọn file PDF hoặc dán link Drive trước khi gửi!', true); return; }

        btn.disabled = true;
        btn.textContent = '⏳ Đang tải PDF lên Drive...';
        showEbPdfStatus('⏳ Đang mã hóa & gửi đề PDF lên Google Drive...', false);

        let b64 = '';
        if (selectedEbPdfFile) {
          try { b64 = await readFileAsDataUrl(selectedEbPdfFile); } catch (e) {}
        }
        const pdfName = selectedEbPdfFile ? selectedEbPdfFile.name : (title + '.pdf');

        try {
          await subjectPost(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify({
              action: 'create_assignment',
              id: 'TOAN_NV_' + Date.now(),
              createdAt: new Date().toLocaleString('vi-VN'),
              type: 'pdf',
              title,
              className,
              chapter: `${grade} • Đề PDF Kho Đề`,
              partId: '',
              deadline: dl ? formatDeadlineStr(dl) : 'Không giới hạn',
              description: `Đề PDF từ Kho Đề (${pdfName}).`,
              pdfUrl: manualUrl,
              pdfName,
              pdfBase64: b64,
              targetStudents,
              status: 'Đang mở'
            })
          });
          showEbPdfStatus(`✅ Đã tải "${pdfName}" lên Drive & giao cho ${targetStudents === 'ALL' ? 'Lớp ' + className : targetStudents}!`, false);
        } catch (err) {
          showEbPdfStatus('❌ Lỗi kết nối Google Drive/Sheets, vui lòng thử lại.', true);
        } finally {
          btn.disabled = false;
          btn.textContent = '🚀 Tải PDF lên Drive & Giao học sinh ngay';
        }
      });

      const bulkBtn = document.getElementById('ebModeBulkBtn');
      const manBtn = document.getElementById('ebModeManualBtn');
      const bulkPanel = document.getElementById('ebBulkPanel');
      const manPanel = document.getElementById('ebManualPanel');

      if (bulkBtn && manBtn) {
        bulkBtn.addEventListener('click', () => {
          bulkPanel.classList.remove('hidden'); manPanel.classList.add('hidden');
          bulkBtn.className = 'px-3.5 py-1.5 rounded-xl text-xs font-extrabold bg-sky-500 text-slate-950 shadow';
          manBtn.className = 'px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-slate-300 border border-slate-700';
        });
        manBtn.addEventListener('click', () => {
          manPanel.classList.remove('hidden'); bulkPanel.classList.add('hidden');
          manBtn.className = 'px-3.5 py-1.5 rounded-xl text-xs font-extrabold bg-sky-500 text-slate-950 shadow';
          bulkBtn.className = 'px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-slate-300 border border-slate-700';
        });
      }

      // Switch Manual Creator between MCQ / TF / Short
      document.getElementById('ebManType')?.addEventListener('change', (e) => {
        const v = e.target.value;
        document.getElementById('ebManMcqWrap')?.classList.toggle('hidden', v !== 'mcq');
        document.getElementById('ebManTfWrap')?.classList.toggle('hidden', v !== 'tf');
        document.getElementById('ebManShortWrap')?.classList.toggle('hidden', v !== 'short');
      });

      document.getElementById('ebFillSampleBtn')?.addEventListener('click', () => {
        document.getElementById('ebBulkTextarea').value =
          'Câu 1: Số nào là nghiệm của 2x + 6 = 14?\nA. 2\nB. 4\nC. 6\nD. 7\nĐáp án: B\nGiải thích: 2x = 8 nên x = 4.\n\nCâu 2: Bình phương của 7 bằng bao nhiêu?\nA. 24\nB. 14\nC. 49\nD. 70\nĐáp án: C\nGiải thích: 7 × 7 = 49.';
      });

      document.getElementById('ebReadTxtInput')?.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          document.getElementById('ebBulkTextarea').value = String(reader.result || '');
          document.getElementById('ebBulkParseMsg').textContent = `Đã đọc file ${file.name}. Bấm "Tách câu hỏi vào danh sách"!`;
        };
        reader.readAsText(file, 'UTF-8');
      });

      document.getElementById('ebParseBulkBtn')?.addEventListener('click', () => {
        const raw = document.getElementById('ebBulkTextarea').value;
        const qs = parseBulkQuestionsText(raw);
        const msg = document.getElementById('ebBulkParseMsg');
        if (!qs.length) {
          msg.textContent = '⚠️ Chưa tách được câu nào. Kiểm tra lại định dạng Câu 1: ... + Đáp án: ...';
          return;
        }
        examBankDraftQs = examBankDraftQs.concat(qs);
        updateDraftCounter();
        msg.textContent = `✅ Đã tách thành công ${qs.length} câu hỏi (đủ cả Trắc nghiệm / Đúng-Sai / Trả lời ngắn)!`;
        document.getElementById('ebBulkTextarea').value = '';
      });

      document.getElementById('ebAddManualQBtn')?.addEventListener('click', () => {
        const qType = document.getElementById('ebManType')?.value || 'mcq';
        const q = document.getElementById('ebManQ').value.trim();
        const exp = document.getElementById('ebManExp').value.trim();
        if (!q) { showEbNotice('⚠️ Vui lòng nhập nội dung câu hỏi!', true); return; }

        if (qType === 'tf') {
          const stmts = [1,2,3,4].map(i => document.getElementById('ebManTf'+i).value.trim());
          if (stmts.some(s => !s)) { showEbNotice('⚠️ Vui lòng nhập đủ cả 4 ý a, b, c, d!', true); return; }
          const ans = [1,2,3,4].map(i => document.getElementById('ebManTf'+i+'Ans').value === 'true');
          examBankDraftQs.push({ type: 'tf', topic: 'Đúng / Sai', question: q, statements: stmts, answers: ans, explanation: exp });
          [1,2,3,4].forEach(i => document.getElementById('ebManTf'+i).value = '');
        } else if (qType === 'short') {
          const sa = document.getElementById('ebManShortAns').value.trim();
          const unit = document.getElementById('ebManShortUnit').value.trim();
          if (!sa) { showEbNotice('⚠️ Vui lòng nhập đáp án đúng!', true); return; }
          examBankDraftQs.push({ type: 'short', topic: 'Trả lời ngắn', question: q, answer: sa, acceptedAnswers: [sa, sa.replace(/,/g, '.'), sa.replace(/\./g, ',')], unit, explanation: exp });
          document.getElementById('ebManShortAns').value = '';
          document.getElementById('ebManShortUnit').value = '';
        } else {
          const opts = ['ebManA','ebManB','ebManC','ebManD'].map(id => document.getElementById(id).value.trim());
          if (opts.some(o => !o)) { showEbNotice('⚠️ Vui lòng nhập đầy đủ 4 đáp án A, B, C, D!', true); return; }
          const correct = Number(document.getElementById('ebManCorrect').value || 0);
          examBankDraftQs.push({ type: 'mcq', topic: 'Kho đề giáo viên', question: q, options: opts, correct, explanation: exp || `Đáp án đúng là ${EXAM_LETTERS[correct]}.` });
          ['ebManA','ebManB','ebManC','ebManD'].forEach(id => document.getElementById(id).value = '');
        }
        document.getElementById('ebManQ').value = '';
        document.getElementById('ebManExp').value = '';
        updateDraftCounter();
        showEbNotice('✅ Đã thêm câu hỏi vào đề đang soạn!', false);
      });

      document.getElementById('ebClearDraftBtn')?.addEventListener('click', () => {
        examBankDraftQs = [];
        updateDraftCounter();
      });

      document.getElementById('ebSeedBuiltinBtn')?.addEventListener('click', () => {
        const cur = loadExamBank();
        const customOnly = cur.filter(x => !x.isBuiltin);
        const full = [...customOnly, ...buildFullBuiltinExamBank()];
        saveExamBank(full);
        showEbNotice(`✅ Đã nạp đầy đủ ${full.length} bộ đề Toán (lớp 6–12) vào Kho Đề!`, false);
      });

      document.getElementById('ebSaveExamBtn')?.addEventListener('click', () => {
        const title = document.getElementById('ebTitleInput').value.trim();
        const grade = document.getElementById('ebGradeSelect').value;
        if (!examBankDraftQs.length && document.getElementById('ebBulkTextarea').value.trim()) {
          examBankDraftQs = parseBulkQuestionsText(document.getElementById('ebBulkTextarea').value);
        }
        if (!title) { showEbNotice('⚠️ Vui lòng nhập Tên đề trước khi lưu!', true); return; }
        if (!examBankDraftQs.length) { showEbNotice('⚠️ Đề chưa có câu hỏi nào! Hãy dán câu hỏi hoặc nhập thủ công trước.', true); return; }

        const bank = loadExamBank();
        bank.unshift({
          id: 'eb_' + Date.now(),
          title,
          grade,
          createdAt: new Date().toLocaleDateString('vi-VN'),
          questions: examBankDraftQs.slice()
        });
        saveExamBank(bank);
        examBankDraftQs = [];
        document.getElementById('ebTitleInput').value = '';
        document.getElementById('ebBulkTextarea').value = '';
        updateDraftCounter();
        showEbNotice(`✅ Đã lưu "${title}" vào Kho Đề thành công!`, false);
      });

      document.getElementById('aiSaveToBankBtn')?.addEventListener('click', () => {
        if (!generatedAiExam || !generatedAiExam.questions || !generatedAiExam.questions.length) return;
        const scope = String(generatedAiExam.scopeLabel || '');
        const mGrade = scope.match(/Lớp\s*\d+/i);
        const grade = mGrade ? mGrade[0] : 'Lớp 11';
        const bank = loadExamBank();
        bank.unshift({
          id: 'eb_ai_' + Date.now(),
          title: generatedAiExam.title,
          grade,
          createdAt: new Date().toLocaleDateString('vi-VN'),
          questions: generatedAiExam.questions.slice()
        });
        saveExamBank(bank);
        const b = document.getElementById('aiSaveToBankBtn');
        b.textContent = '✅ Đã lưu vào Kho Đề!';
        setTimeout(() => b.textContent = '💾 Lưu vào Kho Đề', 2200);
      });

      document.getElementById('ebFilterGrade')?.addEventListener('change', renderExamBankList);
      document.getElementById('ebSearchInput')?.addEventListener('input', renderExamBankList);
      document.getElementById('ebPrintNoAnsBtn')?.addEventListener('click', () => printCustomBankExam(activePreviewBankExam, false));
      document.getElementById('ebPrintAnsBtn')?.addEventListener('click', () => printCustomBankExam(activePreviewBankExam, true));

      document.getElementById('ebPushNowBtn')?.addEventListener('click', async () => {
        if (!activePreviewBankExam) return;
        const btn = document.getElementById('ebPushNowBtn');
        const msg = document.getElementById('ebPushMsg');
        const className = document.getElementById('ebPushClass').value.trim() || 'Tất cả';
        const ebMode = document.querySelector('input[name="ebTargetMode"]:checked')?.value || 'all';
        let targetStudents = 'Tất cả';
        if (ebMode === 'specific') {
          const picked = Array.from(document.querySelectorAll('.eb-student-pick-cb:checked')).map(cb => cb.value);
          const manual = (document.getElementById('ebPushStudents').value || '').split(',').map(x => x.trim()).filter(Boolean);
          const merged = Array.from(new Set([...picked, ...manual]));
          if (!merged.length) {
            msg.className = 'text-xs font-bold text-rose-400';
            msg.textContent = '❌ Vui lòng tích chọn ít nhất 1 học sinh nhận đề (hoặc chọn "Tất cả học sinh").';
            msg.classList.remove('hidden');
            return;
          }
          targetStudents = merged.join(', ');
        }
        if(!document.getElementById('ebPushClass').value.trim() && ebMode==='all'){
          msg.textContent='Nhập tên lớp hoặc gõ “Tất cả” để giao cho toàn trường.';msg.className='bad';return;
        }
        const rawDl = document.getElementById('ebPushDeadline').value;
        if(rawDl && new Date(rawDl)<=new Date()){msg.textContent='Hạn nộp đã qua.';msg.className='bad';return}
        if(!confirm('Giao “'+activePreviewBankExam.title+'” cho '+(ebMode==='specific'?targetStudents:'lớp '+className)+'?'))return;
        msg.className='text-sm';msg.textContent='Đang gửi đề…';
        const deadline = rawDl ? rawDl.replace('T', ' ') : 'Không giới hạn';

        btn.disabled = true;
        btn.textContent = '⏳ Đang giao đề...';
        try {
          const isPdfPush = activePreviewBankExam.kind === 'pdf';
          const pdfData = isPdfPush ? (sessionPdfCache[activePreviewBankExam.id] || activePreviewBankExam.pdfBase64 || '') : '';
          const payload = isPdfPush ? {
            action: 'create_assignment',
            id: 'TOAN_NV_' + Date.now(),
            createdAt: new Date().toLocaleString('vi-VN'),
            type: 'pdf',
            title: activePreviewBankExam.title,
            className,
            chapter: `${activePreviewBankExam.grade} • Đề PDF Kho Đề`,
            partId: '',
            deadline,
            description: `Đề PDF từ Kho Đề (${activePreviewBankExam.pdfName || 'Đề bài PDF'}).`,
            pdfUrl: activePreviewBankExam.pdfUrl || '',
            pdfName: activePreviewBankExam.pdfName || (activePreviewBankExam.title + '.pdf'),
            pdfBase64: pdfData,
            targetStudents: targetStudents === 'Tất cả' ? 'ALL' : targetStudents,
            status: 'Đang mở'
          } : {
            action: 'create_assignment',
            id: 'TOAN_NV_' + Date.now(),
            createdAt: new Date().toLocaleString('vi-VN'),
            type: 'quiz',
            title: activePreviewBankExam.title,
            className,
            targetStudents: targetStudents === 'Tất cả' ? 'ALL' : targetStudents,
            chapter: `${activePreviewBankExam.grade} • Kho Đề`,
            partId: 'ai_custom',
            deadline,
            description: `Đề gồm ${activePreviewBankExam.questions.length} câu từ Kho Đề giáo viên.`,
            customQuestionsJson: await packQuestions(activePreviewBankExam.questions),
            status: 'Đang mở'
          };
          await subjectPost(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload)
          });
          const confirmed=await checkAssignmentSent(payload).catch(()=>false);
          if(confirmed){msg.className='text-sm text-emerald-400';msg.textContent='Đã xác nhận đề trên hệ thống. Giao cho '+(ebMode==='specific'?targetStudents:className)+'.';fetchAdminOverview()}
          else{msg.className='text-sm bad';msg.textContent='Đã gửi yêu cầu nhưng chưa đọc lại được đầy đủ đề. Đồng bộ và kiểm tra trước khi gửi lại.'}
        } catch(err) {
          msg.className='text-sm bad';msg.textContent=err.message||'Không gửi được đề.';
        }
        btn.disabled = false;
        btn.textContent = 'Giao đề cho học sinh';
      });

      document.getElementById('ebExportJsonBtn')?.addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(loadExamBank().map(r=>({...r,subject:MATH_PAGE?'math':'physics'})), null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `KhoDe_Toan_6_12_${new Date().toISOString().slice(0,10)}.json`;
        a.click();
      });

      document.getElementById('ebImportJsonInput')?.addEventListener('change', (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          try {
            const imported = JSON.parse(String(reader.result || '[]'));
            if(!Array.isArray(imported)||imported.some(x=>!x||typeof x.id!=='string'||typeof x.title!=='string'||(x.kind!=='pdf'&&!Array.isArray(x.questions))))throw Error('Dữ liệu không hợp lệ');
            if (!Array.isArray(imported)) throw new Error('Invalid');
            if(imported.some(x=>x.subject&&x.subject!==(MATH_PAGE?'math':'physics'))){
              showEbNotice('Tệp sao lưu thuộc môn khác. Hãy chuyển môn rồi mở lại.',true);return;
            }
            if(MATH_PAGE && imported.some(x=>!x.subject)&&!confirm('Tệp chưa có nhãn môn. Nhập các đề này vào kho Toán?'))return;
            const merged=Array.from(new Map([...loadExamBank(),...imported].map(x=>[x.id,x])).values());
            saveExamBank(merged);
            showEbNotice(`✅ Đã khôi phục ${imported.length} đề vào Kho Đề!`, false);
          } catch (err) {
            showEbNotice('❌ File JSON không hợp lệ.', true);
          }
        };
        reader.readAsText(file, 'UTF-8');
      });

      renderExamBankList();
    })();

    

(function initAdmin3dTilt() {
  if (!window.matchMedia || !window.matchMedia('(hover: hover)').matches) return;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  document.addEventListener('pointermove', (e) => {
    const card = e.target.closest('#tab-overview .grid > .glass-card');
    if (!card) return;
    const r = card.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    card.style.transform = `translateY(-3px) perspective(900px) rotateX(${((0.5 - py) * 7).toFixed(2)}deg) rotateY(${((px - 0.5) * 7).toFixed(2)}deg)`;
  });
  document.addEventListener('pointerout', (e) => {
    const card = e.target.closest('#tab-overview .grid > .glass-card');
    if (card && !card.contains(e.relatedTarget)) card.style.transform = '';
  });
})();

    // =========================================================================
    // STANDARD GDPT 2018 3-PART EXAM ENGINE (MCQ + TRUE/FALSE + SHORT ANSWER)
    // =========================================================================
    // Wire Mode Switcher (Standard 3-Part vs Bulk vs Manual)
    (function wireStdModePanel() {
      const stdBtn = document.getElementById('ebModeStdBtn');
      const bulkBtn = document.getElementById('ebModeBulkBtn');
      const manBtn = document.getElementById('ebModeManualBtn');
      const stdPanel = document.getElementById('ebStdPanel');
      const bulkPanel = document.getElementById('ebBulkPanel');
      const manPanel = document.getElementById('ebManualPanel');

      function setMode(active) {
        if (stdPanel) stdPanel.classList.toggle('hidden', active !== 'std');
        if (bulkPanel) bulkPanel.classList.toggle('hidden', active !== 'bulk');
        if (manPanel) manPanel.classList.toggle('hidden', active !== 'man');
        if (stdBtn) stdBtn.className = active === 'std'
          ? 'px-3.5 py-1.5 rounded-xl text-xs font-extrabold bg-emerald-500 text-slate-950 shadow'
          : 'px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-400/45';
        if (bulkBtn) bulkBtn.className = active === 'bulk'
          ? 'px-3.5 py-1.5 rounded-xl text-xs font-extrabold bg-sky-500 text-slate-950 shadow'
          : 'px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-slate-300 border border-slate-700';
        if (manBtn) manBtn.className = active === 'man'
          ? 'px-3.5 py-1.5 rounded-xl text-xs font-extrabold bg-sky-500 text-slate-950 shadow'
          : 'px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-slate-300 border border-slate-700';
      }

      stdBtn?.addEventListener('click', () => setMode('std'));
      bulkBtn?.addEventListener('click', () => setMode('bulk'));
      manBtn?.addEventListener('click', () => setMode('man'));

      document.querySelectorAll('.eb-preset-btn').forEach(b => {
        b.addEventListener('click', () => {
          document.getElementById('ebStdMcqCount').value = b.dataset.mcq;
          document.getElementById('ebStdTfCount').value = b.dataset.tf;
          document.getElementById('ebStdShortCount').value = b.dataset.short;
          const g = document.getElementById('ebGradeSelect').value;
          const tIn = document.getElementById('ebTitleInput');
          if (tIn && !tIn.value.trim()) tIn.value = `${g} • ${b.dataset.label}`;
        });
      });

      document.getElementById('ebGenStdExamBtn')?.addEventListener('click', () => {
        const grade = document.getElementById('ebGradeSelect').value;
        const mN = Math.max(0, parseInt(document.getElementById('ebStdMcqCount').value || '0', 10));
        const tN = Math.max(0, parseInt(document.getElementById('ebStdTfCount').value || '0', 10));
        const sN = Math.max(0, parseInt(document.getElementById('ebStdShortCount').value || '0', 10));
        const generated = buildStandard3PartQuestions(grade, mN, tN, sN);
        if(!generated.length){document.getElementById('ebStdMsg').textContent='Chọn số câu phù hợp với ngân hàng của lớp.';return}
        examBankDraftQs = generated;
        if (typeof updateDraftCounter === 'function') updateDraftCounter();
        const tIn = document.getElementById('ebTitleInput');
        if (tIn && !tIn.value.trim()) {
          tIn.value = `${grade} • Đề luyện tập (${mN} TN + ${tN} Đ/S + ${sN} TLN)`;
        }
        const msgEl = document.getElementById('ebStdMsg');
        if (msgEl) {
          msgEl.textContent = `✅ Đã sinh ${generated.length} câu luyện tập (${mN} TN + ${tN} Đúng/Sai + ${sN} TLN) vào nháp! Bấm "💾 Lưu Đề Vào Kho" bên dưới để lưu.`;
        }
      });
    })();

  

(function initAdminGradeFilters() {
  document.getElementById('studentGradeFilter')?.addEventListener('change', () => {
    if (typeof renderProgressTable === 'function') renderProgressTable();
  });

  function setupOptgroupFilter(gradeSelectId, targetSelectId) {
    const gSel = document.getElementById(gradeSelectId);
    const tSel = document.getElementById(targetSelectId);
    if (!gSel || !tSel) return;
    const allGroups = Array.from(tSel.querySelectorAll('optgroup'));

    function applyFilter() {
      const g = gSel.value;
      let firstVisibleOpt = null;
      allGroups.forEach(og => {
        const lbl = og.getAttribute('label') || '';
        const isCommon = lbl.includes('Kiểm Tra Chung');
        const match = (g === 'all') || isCommon || lbl.includes('Lớp ' + g) || lbl.includes('Lý ' + g) || lbl.includes('KHTN ' + g);
        og.style.display = match ? '' : 'none';
        Array.from(og.querySelectorAll('option')).forEach(opt => {
          opt.disabled = !match;
          opt.hidden = !match;
          if (match && !firstVisibleOpt) firstVisibleOpt = opt;
        });
      });
      if (tSel.selectedOptions[0]?.disabled && firstVisibleOpt) {
        tSel.value = firstVisibleOpt.value;
      }
    }
    gSel.addEventListener('change', applyFilter);
    applyFilter();
  }

  setupOptgroupFilter('assignGradeFilter', 'assignPartSelect');
})();

// Keep a single assignment compatible with Google Sheets and the student client.
async function packQuestions(qs){
  const json=JSON.stringify(qs);
  if(json.length<=46000)return json;
  if(!window.CompressionStream||new Blob([json]).size>1800000)throw Error('Đề quá lớn. Hãy tách đề hoặc giảm hình.');
  const zip=new Blob([json]).stream().pipeThrough(new CompressionStream('gzip'));
  const bytes=new Uint8Array(await new Response(zip).arrayBuffer());
  if(bytes.length>34300)throw Error('Đề quá lớn để lưu vào ô dữ liệu. Hãy giảm hình hoặc chia nhỏ đề.');
  return JSON.stringify([{type:'packed-v1',data:btoa(Array.from(bytes,b=>String.fromCharCode(b)).join(''))}]);
}
async function checkAssignmentSent(payload){
  const r=await fetch(GOOGLE_SCRIPT_URL+'?action=list_assignments&t='+Date.now(),{signal:AbortSignal.timeout(14000)});
  const data=await r.json();
  const match=data.assignments?.find(x=>String(x.id)===payload.id);
  if(!match)return false;
  const recipient=v=>String(v||'').toLowerCase().replace(/\s/g,'').replace(/^tấtcả$/,'all');
  if(recipient(match.targetStudents||'ALL')!==recipient(payload.targetStudents)||recipient(match.className)!==recipient(payload.className))return false;
  if(payload.type==='pdf')return true;
  if(!payload.customQuestionsJson)return match.partId===payload.partId;
  const raw=match.customQuestionsJson;
  const decoded=await QuizPaper.unpack(raw);
  return JSON.stringify(decoded)===JSON.stringify(await QuizPaper.unpack(payload.customQuestionsJson));
}
function imageTag(q){
  return /^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(q.figure||'')?'<img alt="Hình minh họa" style="display:block;max-width:100%;max-height:245px;margin:8px auto" src="'+q.figure+'">':'';
}
function questionHeading(q,i){
  return (q.section?'<p style="font-weight:bold;margin:8px 0">'+escapeHtml(q.section)+'</p>':'')+'Câu '+escapeHtml(q.number||String(i+1))+'. ';
}
document.getElementById('eye').onclick=function(){
  const el=document.getElementById('adminPassInput');
  el.type=el.type==='password'?'text':'password';
  this.setAttribute('aria-label',el.type==='text'?'Ẩn mật khẩu':'Hiện mật khẩu');
};
document.addEventListener('click',event=>{
  const prefs=document.querySelector('.prefs');
  if(!event.target.closest('.prefs summary'))prefs.open=false;
});
document.getElementById('tryPaper').onclick=()=>{
  if(activePreviewBankExam)QuizPaper.open(activePreviewBankExam.title,activePreviewBankExam.questions);
};
document.getElementById('ebRestorePresetsBtn').onclick=()=>{
  const bank=loadExamBank(),ids=new Set(bank.map(v=>v.id));
  const missing=buildFullBuiltinExamBank().filter(v=>!ids.has(v.id));
  saveExamBank([...bank,...missing]);showEbNotice('Đã bổ sung '+missing.length+' đề còn thiếu.');
};
document.addEventListener('keydown',ev=>{
  if(ev.key!=='Escape'||document.querySelector('dialog[open]'))return;
  for(const id of ['lightboxModal','passModal','ebPreviewModal']){
    const m=document.getElementById(id);
    if(m&&!m.classList.contains('hidden')){m.classList.add('hidden');return}
  }
});

if(checkAdminSession())showAdminApp();

window.addEventListener('pageshow',e=>{if(e.persisted&&!checkAdminSession())location.reload()});
window.addEventListener('storage',e=>{if(e.key===ADMIN_SESSION_KEY&&e.newValue===null){sessionStorage.removeItem(ADMIN_SESSION_KEY);location.reload()}});
