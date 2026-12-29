(()=>{
 const {shell,open,close,work}=MathDesk;
 const $=ui,H=escapeHtml,topics={book:'Bài học',map:'Sơ đồ công thức',saved:'Đã lưu'};
 let grade,focus,mode,query='',saved=[];
 try{saved=JSON.parse(localStorage.getItem('toan_favs')||'[]');if(!Array.isArray(saved))saved=[]}catch{}
 const pinned=t=>saved.includes(t.id);
 function select(t){focus=t;grade=t.grade;draw()}
 function show(m='book',g=selectedGrade,ch=getSelectedPart().chapter){
   if(m==='plot')return open('plot');
   if(m==='overview')m='book';
   grade=g;mode=m;query='';
   focus=MathBook.find(t=>t.id===ch||t.grade===g&&t.chapter===ch)||MathBook.find(t=>t.grade===g);
   shell('Học liệu Toán',topics,m,m=>show(m,grade,focus.id));
   work.innerHTML=`<div class="bookTop"><select aria-label="Chọn lớp" id="mGrade">${GRADE_META.map(v=>'<option value="'+v.id+'">'+v.label+'</option>').join('')}</select><label>${ico('search')}<input id="mSearch" placeholder="Tìm bài, công thức…" type="search" aria-label="Tìm trong lớp"></label><button id="toolLink">${ico('calc')} Công cụ</button></div><div id="pages"></div>`;
   $('mGrade').value=grade;
   $('mGrade').onchange=e=>show(mode,e.target.value,'');
   $('toolLink').onclick=()=>open();
   $('mSearch').oninput=e=>{query=cleanText(e.target.value);draw()};
   draw()
 }
 function draw(){
   const all=MathBook.filter(t=>t.grade===grade),list=all.filter(t=>(mode!=='saved'||pinned(t))&&cleanText([t.name,t.tex,t.caption,t.rule].join(' ')).includes(query));
   const page=$('pages');page.className=mode;
   if(!list.length){page.innerHTML=`<div class="nocontent"><h3>${query?'Không tìm thấy kết quả':'Chưa lưu bài nào ở lớp '+grade}</h3><button id="mAll">Xem bài học</button></div>`;$('mAll').onclick=()=>show('book',grade);return}
   if(!list.includes(focus))focus=list[0];
   const t=focus,j=list.indexOf(t),map=mode==='map';
   const link=t=>`<button class="mRow" data-ch="${t.id}" aria-pressed="${t===focus}">${t.name} ${ico('chevron-right')}</button>`;
   const chapters=CHAPTERS.filter(ch=>list.some(t=>t.chapter===ch.id));
   const side=chapters.map((ch,j)=>`<section style="--tone:${['#654be6','#027b77','#be503c','#3557c5','#af3276','#6c40ad'][j]}"><strong>${ch.title}</strong>${list.filter(t=>t.chapter===ch.id).map(link).join('')}</section>`);
   const pr=$('pages').querySelector('aside')?.scrollTop||0;
   page.innerHTML=`<aside>${map?'<div class="branches"><div>'+side.filter((_,i)=>!(i%2)).join('')+'</div><span>π<small>Toán '+grade+'</small></span><div>'+side.filter((_,i)=>i%2).join('')+'</div></div>':side.join('')}</aside>
   <article><div class="hrow"><b class="crumb">Lớp ${grade} · ${t.caption}</b><div class="seq"><button id="mPrev" aria-label="Bài trước">‹</button><button id="mNext" aria-label="Bài tiếp">›</button></div></div>
   <h2>${t.name}</h2><p>${H(t.rule)}</p>
   <div class="mFormula">${t.tex.split('~').map(f=>'<div>$'+H(f)+'$</div>').join('')}</div>
   <div class="pills"><button id="mSave">${pinned(t)?'★ Đã lưu':'☆ Lưu bài'}</button><button id="mCopy">Chép LaTeX</button><button id="mStudy" class="prime">Luyện tập</button></div>
   <div id="worked"></div></article>`;
   page.querySelector('aside').scrollTop=pr;
   if(!map&&page.clientWidth>780){const b=page.querySelector('[aria-pressed=true]');b.scrollIntoView({block:'nearest'})}
   page.querySelectorAll('[data-ch]').forEach(b=>b.onclick=()=>{select(list.find(t=>t.id===b.dataset.ch));if(work.clientWidth<810)$('pages').querySelector('article').scrollIntoView({block:'start'})});
   $('mPrev').onclick=()=>select(list[(j+list.length-1)%list.length]);$('mNext').onclick=()=>select(list[(j+1)%list.length]);
   TexView.hydrate(page.querySelector('article'));
   $('mSave').onclick=()=>{saved=pinned(t)?saved.filter(s=>s!==t.id):[...saved,t.id];try{localStorage.setItem('toan_favs',JSON.stringify(saved))}catch{}draw()};
   $('mCopy').onclick=async()=>{const txt=t.tex.split('~').join('\n');try{await navigator.clipboard.writeText(txt);$('mCopy').textContent='Đã chép'}catch{prompt('Sao chép công thức LaTeX',txt)}};
   $('mStudy').onclick=()=>{
      if(!$('quizScreen').classList.contains('hidden')&&!confirm('Rời bài đang làm để luyện bài này?'))return;
      close();stopTimer();selectedPartId=t.id;chooseUnit(t.grade,t.chapter);startQuiz(false)
   };
   function example(n){
    const q=t.qs[n],target=$('worked'),s=QuizView.scene({},q);
    target.innerHTML=`<div class="hrow"><h3>Ví dụ ${n+1}</h3><button id="exNext">Đổi ví dụ ↻</button></div><p>${H(q.question)}</p>
    <div class="mIllustrate"><canvas width="1040" height="568" aria-label="Minh họa ${t.name}"></canvas><input type="range" aria-label="Di chuyển hình" min="0" max="1000" value="315"></div>
    <details><summary>Xem cách giải</summary><p>${H(q.explanation)}</p></details>`;
    const g=target.querySelector('canvas').getContext('2d'),slider=target.querySelector('input'),detail=target.querySelector('details');
    function paint(){QuizView.paint(g,s,+slider.value/1000,detail.open)}
    detail.ontoggle=slider.oninput=paint;paint();TexView.hydrate(target);
    $('exNext').onclick=()=>example((n+1)%t.qs.length)
   }
   example(12)
 }
 document.querySelectorAll('[data-learn]').forEach(b=>b.onclick=()=>show(b.dataset.learn));
 $('hbMap').onclick=()=>{closeHandbook();show('map',activeHbGrade,activeHbChapter)}
})();

