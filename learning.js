(()=>{
'use strict';
const $=id=>document.getElementById(id),modal=$('learnModal'),body=$('learnBody'),grade=$('learnGrade'),query=$('learnQuery'),tools=$('learnModes');
const esc=TexView.esc,math=f=>TexView.render('$\\displaystyle '+f+'$'),fs=window.VLFormulas,books=VLSeries;
const starts=[0,3,6,7,11,13,15,21,23,27,33,39,49,57,69,79,86,90,95,100,112,122,134,146,152,160,167];
const chapters=[1,1,2,1,2,3,1,2,3,1,2,3,1,1,2,3,3,4,4,1,2,3,4,1,2,3,4];
const symbols={'Ω':'omega','ω':'omega','φ':'phi','π':'pi','λ':'lambda','α':'alpha','θ':'theta','Φ':'phi','μ':'mu','ρ':'rho','Δ':'delta','²':'2','³':'3','√':'sqrt'};
const norm=s=>cleanText(String(s).replace(/[ΩωφπλαθΦμρΔ²³√]/g,c=>symbols[c])).replace(/[\\{}_^$]/g,'').replace(/\s+/g,' ');
fs.forEach((f,i)=>{
 const k=starts.findLastIndex(n=>n<=i);
 Object.assign(f,{i,k,ch:(f.grade===11?'':'g'+f.grade+'_')+'ch'+chapters[k],key:norm([f.name,f.tex,f.topic,f.note].join(' '))});
});
const colors=['#6547d9','#007b73','#bc4930','#275bd0','#993589','#946116'];
const route=[
 ['Quan sát và đo lường','Làm thế nào để mô tả một hiện tượng bằng số?','Bắt đầu với phép đo chiều dài, thời gian và lực. Từ những quan sát gần gũi, tìm dấu hiệu của chuyển động, biến đổi năng lượng và chuyển động trên bầu trời.'],
 ['Từ chuyển động đến sóng','Tại sao thấy tia chớp trước khi nghe sấm?','So sánh tốc độ, dõi theo âm thanh truyền trong vật chất và đường đi của ánh sáng. Dùng hình vẽ để mô tả những hướng không nhìn thấy trực tiếp.'],
 ['Lực trong đời sống','Vì sao một chiếc kích nhỏ có thể nâng ô tô?','Xét cách lực phân bố trên bề mặt và khả năng làm quay vật. Mở rộng sang sự truyền năng lượng trong mạch điện và trao đổi nhiệt.'],
 ['Theo dấu năng lượng','Điện năng đã trở thành những dạng năng lượng nào?','Từ cơ năng đến điện năng, thử theo dõi một hệ qua từng giai đoạn. Trong quang học, dựng đường đi của tia sáng qua hai môi trường.'],
 ['Ngôn ngữ của cơ học','Khi nào nên dùng lực, năng lượng hay động lượng?','Đồ thị mô tả chuyển động. Hợp lực giải thích gia tốc. Các định luật bảo toàn nối trạng thái đầu và cuối ngay cả khi khó biết lực thay đổi thế nào.'],
 ['Dao động, sóng và điện','Vì sao truyền sóng được mà không cần mang vật chất đi xa?','Theo dõi một điểm dao động rồi quan sát nhiều điểm liên tiếp. Khi học về điện, phân biệt điện trường tại một điểm với dòng điện qua một tiết diện.'],
 ['Vật chất và trường','Chuyển động vi mô giải thích thế giới quanh ta ra sao?','Dùng mô hình phân tử để giải thích nhiệt độ và áp suất. Tìm hiểu cách từ trường biến thiên tạo suất điện động, rồi xét năng lượng ở thang hạt nhân.']
];
let mode='overview',page=0,dispose,key,state,active=-1,scale=1,list=false,stars=false,opened=new Set();
const ok=g=>!grade.value||grade.value===String(g),matches=s=>norm(s).includes(norm(query.value));
const btn=(act,txt,cls='')=>'<button class="'+cls+'" data-go="'+act+'">'+txt+'</button>';
const gradeLab=g=>+g<8?'6-7':String(g);
function save(){try{localStorage.setItem(key,JSON.stringify(state));return true}catch{return false}}
function load(){
 key='vl_books_27:'+JSON.stringify(currentUser?.username??null);
 let data;try{data=JSON.parse(localStorage.getItem(key))}catch{}
 state={notes:{},marks:{},done:{},stars:{},last:{},...data};
}
grade.add(new Option('Tất cả',''));
for(const g of GRADE_META)grade.add(new Option(g.label,g.id));
function wide(v){
 modal.classList.toggle('maxBook',v);$('learnWide').innerHTML=ico(v?'minimize':'maximize');
 $('learnWide').title=v?'Thu nhỏ':'Mở rộng';$('learnWide').setAttribute('aria-label',$('learnWide').title);
}
$('learnWide').onclick=()=>wide(!modal.classList.contains('maxBook'));
function stop(){dispose?.();dispose=null}
$('closeLearn').onclick=()=>{stop();modal.classList.add('hidden');modal.classList.remove('readFocus');wide(false)};
function open(tab,g=selectedGrade,chapter){
 const fresh=modal.classList.contains('hidden');
 if(fresh){load();modal.classList.remove('hidden');list=innerWidth<740}
 modal.classList.remove('mapOnly');sheet=false;mode=tab;query.value='';stars=false;
 grade.options[0].disabled=['book','studio'].includes(tab);
 grade.value=tab==='overview'&&fresh?'':['book','studio'].includes(tab)&&!g?(selectedGrade||'11'):g;
 if(tab==='book'){
   const last=state.last[grade.value];page=books.findIndex(x=>ok(x.grade)&&x.code===last);
   if(page<0)page=books.findIndex(x=>ok(x.grade));
 }
 if(tab==='map'){
   active=fs.findIndex(f=>ok(f.grade)&&(!chapter||chapter===f.ch));
   if(active<0)active=fs.findIndex(f=>ok(f.grade));
   opened=new Set(chapter?[fs[active]?.k]:[]);scale=1;
 }
 for(const b of $('learnTabs').children)b.setAttribute('aria-pressed',b.dataset.learn===mode);
 query.placeholder={studio:'',book:'Tên bài, số bài, công thức…',overview:'Tìm lớp, chương, chủ đề…',map:'Tìm công thức, ký hiệu…',library:'Tìm mô phỏng, hiện tượng…'}[mode];
 body.className='learn-'+mode;render();
}
for(const b of document.querySelectorAll('[data-learn]'))b.onclick=()=>{if(b.id==='labTo3d'){
 const g=document.querySelector('#vlabGradeTabs [aria-pressed=true]')?.dataset.grade;
 $('closeLabBtn').click();open('studio',g==='6-7'?(+selectedGrade===7?7:6):+g||selectedGrade||11);return
 }open(b.dataset.learn,modal.classList.contains('hidden')||(!grade.value&&b.dataset.learn==='map')?selectedGrade:grade.value)};
$('hbMap').onclick=()=>{closeHandbook();open('map',activeHbGrade,activeHbChapter)};
grade.onchange=()=>open(mode,grade.value);
query.oninput=()=>{
 if(mode==='map')opened=new Set(query.value?filtered().map(f=>f.k):[]);
 render();
};
function render(){
 stop();tools.innerHTML='';body.innerHTML='';body.scrollTop=0;
 ({overview,book,map,library,studio})[mode]();
}
function studio(){
   if(!window.VLStudio){body.textContent='Thiếu tệp studio.js. Hãy kiểm tra bản cập nhật.';return}
   dispose=VLStudio(body,+grade.value,state,save,tools);
 }
 function empty(){body.innerHTML='<div class="learnEmpty">Không có kết quả phù hợp. '+btn('reset','Xóa bộ lọc')+'</div>'}

let topics=false;
const themes=[
 ['Đo lường, lực và chuyển động','Vì sao hai lần đo có thể khác nhau?','Chọn đơn vị và dụng cụ trước khi đo. So sánh các lần đo để ước lượng sai số. Với lực, ngoài độ lớn còn phải xác định phương, chiều và điểm đặt.','scale press wrench error atwood'],
 ['Năng lượng và công','Điều gì thay đổi, điều gì được bảo toàn?','Khi kéo vật lên cao, ta truyền năng lượng bằng cách thực hiện công. Khi vật trượt xuống, thế năng có thể chuyển thành động năng và một phần làm nóng các bề mặt tiếp xúc.','race track fall impact orbit'],
 ['Dao động và sóng','Một dao động có thể truyền đi xa thế nào?','Một vật dao động có thể làm các phần tử lân cận dao động theo. Sóng cơ truyền năng lượng trong môi trường. Khi hai sóng gặp nhau, li độ của chúng cộng lại.','echo phase pendulum beats'],
 ['Ánh sáng và bầu trời','Vì sao ta thấy những hình dạng khác nhau của Mặt Trăng?','Ta chỉ nhìn thấy phần được Mặt Trời chiếu sáng hướng về Trái Đất. Theo dõi đường đi của ánh sáng cũng giúp giải thích ảnh trong gương và cách ánh sáng truyền trong sợi quang.','moon mirror tir'],
 ['Nhiệt và cấu tạo chất','Cấp thêm nhiệt có luôn làm tăng nhiệt độ?','Nhiệt độ liên quan đến chuyển động nhiệt của các phân tử. Năng lượng cung cấp cũng có thể làm thay đổi trạng thái liên kết, chẳng hạn khi nước đá tan ở nhiệt độ không đổi.','mix heat calor gas'],
 ['Điện và từ','Từ đâu có dòng điện trong máy phát?','Từ thông biến thiên tạo ra suất điện động cảm ứng. Khi mạch kín, dòng điện có thể truyền năng lượng đến các thiết bị và làm nóng dây dẫn.','wire meter plates joule flux transform ac'],
 ['Vật lý hạt nhân','Vì sao khối lượng hạt nhân nhỏ hơn tổng khối lượng các hạt riêng lẻ?','Khi các nuclôn liên kết tạo hạt nhân, hệ giải phóng năng lượng. Phần khối lượng giảm tương ứng với năng lượng cần để tách hạt nhân thành các nuclôn tự do.','binding']
];
function thematic(){
 return themes.map(([title,ask,why,codes],i)=>{
   const items=books.filter(x=>x.topic===i&&ok(x.grade));
   if(!items.length||!matches([title,ask,why,...items.map(x=>x.title+' '+x.grade)].join(' ')))return '';
   return `<details class="learnRoute" style="--tone:${colors[i%6]}" ${grade.value||!i||query.value?'open':''}>
    <summary><b>${i+1}</b><div><small>${items.length} bài tương tác</small><h4>${title}</h4></div><span></span>${ico('chevron-down')}</summary>
    <div class="routeText"><h5>${ask}</h5><p>${why}</p>
    <div class="routeUnits">${items.map(x=>btn('lesson:'+x.code,'Lớp '+x.grade+' · '+x.title+' ›')).join('')}</div></div></details>`;
 }).join('');
}


function overview(){
 tools.innerHTML=btn('topics',topics?'Theo lớp':'Theo chủ đề',topics?'sel':'')+btn('constants',ico('atom')+' Hằng số vật lý');
 const rows=topics?thematic():route.map(([title,ask,why],i)=>{
   const g=String(i+6),items=books.filter(x=>x.grade===g),ch=CHAPTERS.filter(x=>x.grade===g&&x.id!=='all');
   if(!ok(g)||!matches(['Lớp '+g,title,why,ask,...items.map(x=>x.title),...ch.map(x=>x.shortLabel)].join(' ')))return '';
   const done=items.filter(x=>state.done[x.code]).length;
   return `<details class="learnRoute" style="--tone:${colors[i%6]}" ${grade.value||g===selectedGrade||query.value?'open':''}>
    <summary><b>${g}</b><div><small>${i<4?'Khoa học tự nhiên':'Vật lý'} ${g}</small><h4>${title}</h4></div>
    <span>${done}/${items.length} bài đã học</span>${ico('chevron-down')}</summary>
    <div class="routeText"><h5>${ask}</h5><p>${why}</p>
    <div class="routeUnits">${ch.map(x=>btn('unit:'+x.id,esc(chapterName(x))+' ›')).join('')}</div>
    <div class="routeLinks">${btn('read:'+g,'Đọc sách','learnPrimary')}${btn('graph:'+g,'Sơ đồ công thức')}${btn('labs:'+g,'Mô phỏng')}${btn('practice:'+g+':all','Luyện tập')}</div></div></details>`;
 }).join('');
 if(!rows)return empty();
 const g=grade.value||selectedGrade;
 body.innerHTML=`<div class="road"><div class="roadIntro"><div class="routeBadge">${ico('orbit')} Lớp 6 – 12</div>
 <h2>Vật lý từ <br><em>gần đến xa.</em></h2><p>Bảy lớp học, từ phép đo đầu tiên đến thế giới hạt nhân. ${topics?'Chọn một chủ đề để theo dõi kiến thức qua các lớp.':'Chọn một lớp để xem các chương và bắt đầu học.'}</p>
 <div class="roadStats"><b>${books.length}<small>Bài học</small></b><b>${fs.length}<small>Công thức</small></b><b>${VLAB_EXPS.length}<small>Mô phỏng</small></b></div>
 ${btn('read:'+g,(state.last[g]?'Đọc tiếp':'Bắt đầu')+' lớp '+g+' →','learnPrimary')}
 </div><div class="roadList">${rows}</div></div>`;
}


const rangeOf=x=>x.edition.members;
const unitHeading=u=>u.title==='Mở đầu'?u.title:'Chương '+u.title;
const linked=x=>x.relatedFormulas.map(i=>fs[i]).filter(Boolean);
const gradeItems=x=>books.filter(m=>x.grade===m.grade);
const progressLabel=x=>gradeItems(x).filter(y=>state.done[y.code]).length+' / '+gradeItems(x).length+' bài đã học';
const symbol=(n,heading)=>`<h3 class="readTitle"><span>${n}</span>${heading}</h3>`;
function connections(x){
 if(!linked(x).length)return '';
 return `<details class="readLinks"><summary>${ico('notebook-pen')} Bảng công thức liên quan <em>${linked(x).length}</em>${ico('chevron-down')}</summary>
 <dl>${linked(x).map(f=>`<div><dt>${esc(f.name)}</dt><dd><div>${math(f.tex)}</div>${esc(f.note||'')}</dd></div>`).join('')}</dl></details>`
}
function paperIntro(x){
 return `<section class="folioPart readStart" style="--accent:${['#7251ec','#0d88b5','#146eeb','#9550df','#ec6b35','#088385','#d64575'][x.topic]}">
 <div class="sky">
 <div class="skyText"><div class="readKicker"><b>Bài ${x.ref.padStart(2,'0')}</b><span>${esc(x.unit)}</span></div>
 <h2>${esc(x.title)}</h2>
 <p>${esc(x.story[0])}</p>
 <button class="seeStudy" data-jump="1">${ico('play')} ${x.legacy?'Mở mô phỏng':StudyGraphs.specs[x.key]?'Khảo sát đồ thị':'Xem minh họa'}</button></div>
 <div id="skyMount"><canvas width="760" height="444" role="img" aria-label="Minh họa định tính · ${esc(x.title)}" title="Kéo ngang để xem từng thời điểm"></canvas><button></button></div>
 </div>
 <div class="readCopy">
 ${symbol('I','Kiến thức trọng tâm')}
 <p>${TexView.render(x.body)}</p>
 <div class="readLaw"><div class="ruleText">${eq(x)}</div><div><h4>${x.tex?'Cách áp dụng':'Điều cần nhớ'}</h4><p>${TexView.render(x.why)}</p></div></div>
 ${connections(x)}
 </div></section>`
}
function walkthrough(x){
 const [question,...steps]=x.story;
 return `<section class="folioPart walk">
 ${symbol('II','Giải thích hiện tượng')}
 <h4>${esc(question)}</h4>
 <ol>${steps.map((text,n)=>`<li><span>${n+1}</span><p>${TexView.render(text)}</p></li>`).join('')}</ol>
 </section>`;
}
function revision(x){
 const {members,bank}=x.edition;
 return `<section class="folioPart recallUnit">
 ${symbol('III','Ôn tập theo chương')}
 <h4>${esc(unitHeading(x.edition))}</h4>
 <details class="readOutline"><summary>Ý chính của ${members.length} bài</summary>${members.map(y=>`<div>${btn('lesson:'+y.code,'Bài '+y.ref+' · '+esc(y.title)+' ↗')}<p>${TexView.render(y.body)}</p><div>${eq(y)}</div></div>`).join('')}</details>
 <div class="reviewLaunch"><div><b>${bank.length?'Luyện lý thuyết':'Tự nhớ lại'}</b><small>${bank.length?bank.length+' câu từ kho ôn tập · Có giải thích':'Ôn lại ý chính và câu hỏi vận dụng'}</small></div>
 <button id="reviewRun" class="learnPrimary">${ico('play')} Bắt đầu</button></div>
 <div id="reviewPanel" hidden></div></section>`
}
function mountReview(x){
 const run=$('reviewRun'),zone=$('reviewPanel'),bank=x.edition.bank,tex=TexView.render;
 let deck=[],n=0,miss=[];
 const note=()=>{zone.querySelector('h5')?.focus({preventScroll:true});zone.scrollIntoView({block:'nearest'})};
 function show(){
   if(n===deck.length){
    zone.innerHTML=`<h5 tabindex="-1">Đúng ${deck.length-miss.length} / ${deck.length} câu</h5><p>${miss.length?'Xem lại các câu cần củng cố.':'Em đã hoàn thành lượt ôn tập.'}</p>${miss.length?'<button id="reviewMiss">Làm lại '+miss.length+' câu sai</button>':''}`;
    if(miss.length)$('reviewMiss').onclick=()=>{deck=miss;miss=[];n=0;show()};note();return
   }
   const q=deck[n];
   zone.innerHTML=`<small>Câu ${n+1} / ${deck.length} · ${esc(q.topic)}</small><h5 tabindex="-1">${tex(q.question)}</h5>
    <div class="unitChoices">${q.options.map((ans,j)=>`<button><b>${'ABCD'[j]}</b>${tex(ans)}</button>`).join('')}</div>
    <div role="status" id="unitExplain"></div><button id="reviewNext" class="learnPrimary" style="display:none">${n===deck.length-1?'Xem kết quả':'Câu tiếp theo →'}</button>`;
   const choices=[...zone.querySelectorAll('.unitChoices button')];
   choices.forEach((button,j)=>button.onclick=()=>{
     const ok=j===q.correct;
     if(!ok){miss.push(q);button.classList.add('revNo')}
     choices[q.correct].classList.add('revYes');
     choices.forEach(b=>b.disabled=true);
     $('unitExplain').innerHTML=`<b>${ok?'Chính xác!':'Đáp án đúng là '+('ABCD'[q.correct])+'.'}</b> ${tex(q.explanation)}`;
     $('reviewNext').style.display='inline-flex';
     $('reviewNext').scrollIntoView({block:'nearest'})
   });
   $('reviewNext').onclick=()=>{n++;show()};note()
 }
 run.onclick=()=>{
   run.textContent='Làm lại';zone.hidden=false;
   if(!bank.length){
    zone.innerHTML=x.edition.members.map(y=>`<details><summary>${tex(y.question)}</summary><p>${tex(y.solution)}</p></details><details><summary>${esc(y.story[0])}</summary>${y.story.slice(1).map(s=>'<p>'+tex(s)+'</p>').join('')}</details>`).join('');
    note();return;
   }
   deck=bank.slice();miss=[];n=0;show()
 };
}
function mountRecord(x){
 const chart=StudyGraphs.specs[x.key];if(!chart)return;
 const wrap=body.querySelector('.graphLesson');
 const [ind,,,,,out]=chart;
 wrap.insertAdjacentHTML('beforeend',`<div class="labRecord"><div><button id="pinGraph">+ Ghi số liệu</button> <button id="clearGraph" disabled>Xóa bảng</button><small id="pinMessage" role="status">Chọn tối đa 6 điểm để so sánh</small></div>
 <table hidden><thead><tr><th>Lần</th><th>${esc(ind)}</th><th>${esc(out)}</th></tr></thead><tbody></tbody></table></div>`);
 const rows=wrap.querySelector('tbody'),table=wrap.querySelector('table'),log=new Set();
 $('pinGraph').onclick=()=>{
   const value=$('knIn').textContent,measurement=$('knOut').textContent;
   if(log.has(value)){$('pinMessage').textContent='Điểm này đã ghi. Thử một giá trị khác.';return}
   log.add(value);table.hidden=false;$('clearGraph').disabled=false;
   const r=rows.insertRow();[log.size,value,measurement].forEach(v=>r.insertCell().textContent=v);
   $('pinGraph').disabled=log.size>=6;
   $('pinMessage').textContent=log.size>=6?'Đã đủ 6 điểm. Xóa bảng để đo lại.':'Đã ghi '+log.size+' / 6 điểm trong bài đang mở'
 };
 $('clearGraph').onclick=()=>{log.clear();rows.replaceChildren();table.hidden=true;$('pinGraph').disabled=false;$('clearGraph').disabled=true;$('pinMessage').textContent='Chọn tối đa 6 điểm để so sánh'}
}


let sheet=false;
const eq=x=>x.tex?math(x.tex):esc(x.law.slice(1));
function bookItems(){
 const byNumber=query.value.trim().match(/^(?:b[aà]i\s*)?0*(\d+)$/i);
 return books.filter(x=>ok(x.grade)&&(!stars||state.marks[x.code])&&(byNumber?+x.ref===+byNumber[1]:matches([x.title,x.unit,x.edition.title,...x.story,...linked(x).flatMap(f=>[f.tex,f.name]),x.body,x.law,x.why,x.question,x.solution,...(StudyPairs.pairs[x.key]||[]),x.ask,x.legacy?.title,"Bài "+x.ref].join(" "))));
}
function book(direction=0){
 const items=bookItems();
 tools.innerHTML=btn('sheet',sheet?'Đọc sách':'Tra nhanh',sheet?'sel':'')+btn('marks',stars?'★ Đã đánh dấu':'☆ Đã đánh dấu',stars?'sel':'');
 tools.lastElementChild.setAttribute('aria-label','Lọc bài đã đánh dấu');
 if(!items.length)return empty();
 if(sheet){
   body.innerHTML=`<article class="knSheet"><h2>Tra nhanh · Lớp ${grade.value}</h2>
    <p>${items.length} bài · Chọn một dòng để mở bài học.</p>
    ${items.map((t,n)=>`${items[n-1]?.unit!==t.unit?'<h3>'+esc(unitHeading(t.edition))+'</h3>':''}<button data-index="${books.indexOf(t)}"><small>${t.ref}</small><b>${esc(t.title)}</b><span>${eq(t)}</span>${ico('chevron-right')}</button>`).join('')}</article>`;
   for(const b of body.querySelectorAll('[data-index]'))b.onclick=()=>{page=+b.dataset.index;sheet=false;render()};
   return;
 }
 if(!items.includes(books[page]))page=books.indexOf(items[0]);
 const x=books[page],i=items.indexOf(x),z=x.legacy,chart=!!StudyGraphs.specs[x.key],extra=VLAB_EXPS.find(t=>t.id===x.related);
 const tex=t=>TexView.render(t);
 state.last[x.grade]=x.code;save();
 const options=items.map(y=>'<option value="'+books.indexOf(y)+'" '+(x===y?'selected':'')+'>Bài '+y.ref+' · '+esc(y.title)+'</option>').join('');
 const toc=items.map((y,n)=>`${items[n-1]?.unit!==y.unit?'<h5>'+esc(unitHeading(y.edition))+'</h5>':''}<button data-page="${books.indexOf(y)}" aria-current="${x===y?'page':'false'}"><span>${state.done[y.code]?'✓':y.ref.padStart(2,'0')}</span>${esc(y.title)}</button>`).join('');
 const markers=['Kiến thức',...(z?['Mô phỏng']:chart?['Đồ thị']:['Minh họa']),'Giải thích','Vận dụng','Ôn chương','Ghi chú'];

 const nav=`<div class="folioNav"><button id="printLesson" title="In bài học" aria-label="In bài học"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 8V3h12v5M6 17H3V8h18v9h-3M6 14h12v7H6zM16 11h2"/></svg></button><span>${i+1} / ${items.length}</span>
 <button data-go="prev" aria-label="Bài trước" ${i?'':'disabled'}>${ico('chevron-left')}</button>
 <button data-go="next" aria-label="Bài tiếp" ${i===items.length-1?'disabled':''}>${ico('chevron-right')}</button>
 ${btn('mark',state.marks[x.code]?'★':'☆',state.marks[x.code]?'sel':'')}</div>`;
 body.innerHTML=`<aside class="folioShelf">
 <div class="folioName">${ico('book-open')} Mục lục <small>${x.grade<10?'KHTN':'Vật lý'} ${x.grade}</small></div>
 <div class="readStats"><span id="readCount">${progressLabel(x)}</span></div>
 <div class="folioToc">${toc}</div>
 <div class="folioBottom">${btn('chapterMap:'+x.chapter,ico('orbit')+' Sơ đồ công thức')}${btn('unit:'+x.chapter,ico('book-open')+' Cẩm nang')}</div>
 </aside>
 <div class="folioMain">
 <header class="folioTop">
 <select id="learnPicker" aria-label="Mục lục">${options}</select>
 <button id="shelfToggle" aria-label="Ẩn hoặc hiện mục lục" title="Ẩn hoặc hiện mục lục">${ico("menu")}</button><div class="folioJump">${markers.map((l,n)=>`<button data-section="${n}">${l}</button>`).join('')}</div>${nav}
 <i></i></header>
 <div class="folioScroller" tabindex="0">
 <article class="folioPaper ${direction?'turn':''}">
 ${paperIntro(x)}
 ${z?`<section class="folioPart folioStage ${x.code==='phase'?'isPhase':''}">
 <div class="folioCaption"><div><b>${ico('flask-conical')} Mô phỏng</b><h3>${x.code==='phase'?'Con lắc lò xo và đường tròn pha':esc(z.title)}</h3></div>
 <button data-go="lab:${x.id}" title="Mở phòng thí nghiệm" aria-label="Mở phòng thí nghiệm">${ico('maximize')}</button></div>
 <p class="folioHint">${x.tryIt}</p>
 <div class="folioVisual"><canvas id="readCanvas" width="1040" height="540" aria-label="${esc(x.title)}"></canvas>${x.code==="phase"?"":'<canvas id="folioChart" width="960" height="810" aria-label="Đồ thị quan hệ giữa các đại lượng"></canvas>'}</div>
 ${x.code==='phase'?'<div class="phaseRow"><div id="phaseLaw"></div><div id="phaseSteps" aria-label="Chọn thời điểm">'+['0','T/4','T/2','3T/4','T'].map((v,i)=>'<button data-tick="'+(i*250)+'">'+v+'</button>').join('')+'</div></div>':''}
 <div class="folioOutputs"><div class="bookMeters" id="readData"></div><div id="readControl"></div></div>
 </section>`:chart?StudyGraphs.html(x):StudyPairs.html(x)}
 ${extra?btn('lab:'+extra.id,ico('flask-conical')+'Mở thí nghiệm · '+esc(extra.label.replace(/^[^a-zA-Z0-9À-ỹ]+/u,''))+' ↗','linkLab'):''}
 ${walkthrough(x)}
 <section class="folioPart folioProblem">
 <h3><span>?</span> Câu hỏi vận dụng</h3><p>${tex(x.question)}</p>
 ${x.numeric?' <form id="knForm"><input aria-label="Kết quả" placeholder="Nhập kết quả bằng số" type="text" inputmode="text" maxlength="32" autocomplete="off" required><button class="learnPrimary">Kiểm tra</button></form>':
 '<div class="folioChoices">'+x.answers.map((a,j)=>`<button data-kn="${j}"><b>${'ABC'[j]}</b>${tex(a)}</button>`).join('')+'</div>'}
 <div id="knFeedback" role="status"></div>
 <details><summary>Xem lời giải</summary><p>${tex(x.solution)}</p></details>
 ${z?`<details class="extraExercise"><summary>Thử thêm · ${esc(z.title)}</summary><p>${tex(z.q)}</p>
 ${x.code==='phase'?'<small>Chọn li độ tại thời điểm đã cho.</small>':''}
 <div class="folioChoices">${z.choices.map((a,j)=>`<button data-choice="${j}"><b>${'ABC'[j]}</b>${tex(a)}</button>`).join('')}</div>
 <div id="folioResult" role="status"></div>
 <details><summary>Xem lời giải chi tiết</summary><ol>${z.steps.map(v=>'<li>'+tex(v)+'</li>').join('')}</ol></details></details>`:''}
 </section>
 ${revision(x)}
 <section class="folioPart folioNotes">
 ${z?`<details><summary>Đọc thêm về mô hình</summary><p>${tex(z.body)}</p><div class="bookMath">${math(z.tex)}</div><p>${tex(z.why)}</p><p>${esc(z.example)}</p></details>`:''}

 <details id="folioNoteBox"><summary>Ghi chú của mình</summary><textarea id="bookNote" maxlength="3000" placeholder="Ghi lại điều em vừa quan sát…" aria-label="Ghi chú cá nhân"></textarea><small id="noteInfo">Lưu trong trình duyệt này</small></details>
 <div class="routeLinks">${btn('studio:'+x.grade,'Thực hành 3D · 8 bài')}${btn('chapterMap:'+x.chapter,'Sơ đồ công thức')}${btn('unit:'+x.chapter,'Cẩm nang')}${btn('practice:'+x.grade+':'+x.chapter,'Luyện tập')}</div>
 <div class="knSource">Bài học tự biên soạn theo chủ đề Kết nối tri thức · Hình minh họa không theo tỉ lệ. <a href="https://truonghocsoquocgia.nxbgd.vn/" target="_blank" rel="noopener noreferrer">Tra cứu sách của NXB Giáo dục Việt Nam ↗</a></div>
 <div class="bookBottom">${btn('done',state.done[x.code]?'✓ Đã học xong':'Đánh dấu đã học',state.done[x.code]?'sel':'learnPrimary')}${i<items.length-1?btn('next','Bài tiếp →'):''}</div>
 </section></article></div></div>`;
 const pane=body.querySelector('.folioScroller'),jump=[...body.querySelectorAll('[data-section]')],parts=[...body.querySelectorAll('.folioPart')];
 const progress=body.querySelector('.folioTop i');
 const stopCover=Frontispiece.mount(x);
 const law=body.querySelector('.ruleText');
 if(law.scrollWidth>law.clientWidth+2||x.tex.length>47)law.parentElement.classList.add('wideLaw');
 
 mountReview(x);mountRecord(x);
 const shelf=$('shelfToggle');
 shelf.setAttribute('aria-expanded',innerWidth>1100&&!modal.classList.contains('readFocus'));
 if(innerWidth<=1100){shelf.title='Các phần của bài';shelf.setAttribute('aria-label',shelf.title)}
 shelf.onclick=()=>{if(innerWidth<=1100){const open=body.querySelector('.folioTop').classList.toggle('jumpSmall');shelf.setAttribute('aria-expanded',open);return} modal.classList.toggle('readFocus');$('shelfToggle').setAttribute('aria-expanded',!modal.classList.contains('readFocus'))};
 $('printLesson').onclick=()=>window.print();
 body.querySelector('[data-jump]').onclick=()=>jump[1].click();

 const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
 for(const b of body.querySelectorAll('[data-page]'))b.onclick=()=>goPage(+b.dataset.page);
 const here=body.querySelector('[aria-current=page]');
 function alignToc(){here.parentElement.scrollTop=Math.max(0,here.offsetTop-here.parentElement.clientHeight/2)}
 alignToc();$('shelfToggle').addEventListener('click',alignToc);
 jump.forEach((b,n)=>b.onclick=()=>{
 if(innerWidth<=1100){body.querySelector('.folioTop').classList.remove('jumpSmall');shelf.setAttribute('aria-expanded','false')}
   if(n===parts.length-1)$('folioNoteBox').open=true;
 if(n===parts.length-2)$('folioNoteBox').open=false;
 if(n>=parts.length-2){part=n;jump.forEach((el,j)=>el.setAttribute('aria-current',j===n?'location':'false'))}
 
   pane.scrollTo({top:n===0?0:pane.scrollTop+parts[n].getBoundingClientRect().top-pane.getBoundingClientRect().top-9,behavior:reduce?'instant':'smooth'})
 });
 let part=-1;
 pane.onscroll=()=>{
   const range=pane.scrollHeight-pane.clientHeight,p=range?pane.scrollTop/range:0;
   progress.style.transform='scaleX('+p+')';
   const n=p>.995?($('folioNoteBox').open?parts.length-1:parts.length-2):Math.max(0,parts.findLastIndex(el=>el.getBoundingClientRect().top<=pane.getBoundingClientRect().top+60));
   if(part!==n){part=n;jump.forEach((el,j)=>el.setAttribute('aria-current',j===n?'location':'false'))}
 };
 pane.onscroll();
 const reveal=new IntersectionObserver(entries=>entries.forEach(e=>{
  if(e.isIntersecting){e.target.classList.add('seen');reveal.unobserve(e.target)}
 }),{root:pane});
 parts.forEach(p=>reveal.observe(p));

 const respond=right=>{
   $('knFeedback').classList.toggle('solved',right);
   $('knFeedback').textContent=right?'✓ Chính xác!':x.numeric?'Chưa đúng. Kiểm tra đơn vị và dấu của kết quả nhé.':'Chưa đúng. Thử đối chiếu với phần ghi nhớ phía trên.';
 };
 if(x.numeric){
   const form=$('knForm'),input=form.querySelector('input');
   input.oninput=()=>{$('knFeedback').classList.remove('solved');$('knFeedback').textContent=''};
   form.onsubmit=e=>{
     e.preventDefault();
     const raw=input.value.trim().replace(/−/g,'-').replace(/\s/g,'').replace(',','.').replace(/%$/,'');
     if(!/^[+-]?(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw)){
       $('knFeedback').textContent='Nhập số theo đơn vị trong đề, ví dụ 2,5.';return;
     }
     respond(Math.abs(Number(raw)-Number(x.answers[0].replace(',','.')))<1e-7);
   };
 }else for(const b of body.querySelectorAll('[data-kn]'))b.onclick=()=>{
    const right=Number(b.dataset.kn)===x.correct;
    body.querySelectorAll('[data-kn]').forEach(v=>v.removeAttribute('aria-pressed'));
    b.setAttribute('aria-pressed','true');b.classList.toggle('right',right);respond(right)
 };

 for(const b of body.querySelectorAll('[data-choice]'))b.onclick=()=>{
   const correct=+b.dataset.choice===x.answer;
   body.querySelectorAll('[data-choice]').forEach(t=>t.removeAttribute('aria-pressed'));
   b.setAttribute('aria-pressed','true');b.classList.toggle('right',correct);
   if(!correct)$('folioResult').textContent='Chưa đúng. Xem lại công thức hoặc mở lời giải bên dưới.';
   if(correct)$('folioResult').innerHTML='✓ Chính xác! '+tex(x.steps.at(-1));
 };
 $('learnPicker').onchange=e=>goPage(+e.target.value);
 body.querySelector('[data-go=mark]').setAttribute('aria-label','Đánh dấu trang');
 const field=$('bookNote');field.value=state.notes[x.code]||'';
 field.oninput=()=>{state.notes[x.code]=field.value;$('noteInfo').textContent=save()?'Đã lưu trên trình duyệt này':'Bộ nhớ đầy, chưa lưu được'};
 let unmount;
 if(z){unmount=LessonLab.mount(z,$('readCanvas'),$('readControl'),$('readData'));
 const controls=$("readControl"),knobs=document.createElement("section");knobs.className="knobs";knobs.append(...controls.querySelectorAll("label"));controls.append(knobs);
 }else if(chart)unmount=StudyGraphs.mount(x,Workbench.mount(x));else StudyPairs.mount(x);
 dispose=()=>{stopCover();unmount?.();reveal.disconnect()};

}
function goPage(i){
 if(!books[i])return;
 const dir=Math.sign(i-page);stop();page=i;book(dir);body.scrollTop=0;
}
function library(){
 const items=VLAB_EXPS.filter(x=>(!grade.value||(x.lesson?ok(x.lesson.grade):getVlabFlatIdsForGrade(gradeLab(grade.value)).includes(x.id)))&&matches(x.title+' '+x.label+' '+x.desc+' '+(x.lesson?.body||'')));
 tools.textContent=items.length+' mô phỏng';
 if(!items.length)return empty();
 body.innerHTML='<div class="learnShelf">'+items.map((x,i)=>{
   const grades=x.lesson?x.lesson.grade:VLAB_GRADE_GROUPS.filter(g=>g.id!=='all'&&getVlabFlatIdsForGrade(g.id).includes(x.id)).map(g=>g.id).join(', ');
   return `<button data-go="lab:${x.id}"><span style="--tone:${colors[i%6]}">${ico(x.lesson?'book-open':'flask-conical')}</span><div><small>Lớp ${grades}${x.lesson?' · SGK tương tác':''}</small><strong>${esc(x.title)}</strong><p>${esc(x.desc)}</p></div>${ico('chevron-right')}</button>`;
 }).join('')+'</div>';
}

function filtered(){return fs.filter(f=>ok(f.grade)&&(!stars||state.stars[f.i])&&(!query.value||f.key.includes(norm(query.value))))}
function map(){
 const rows=filtered(),ks=[...new Set(rows.map(f=>f.k))];
 tools.innerHTML=btn('list',list?'Sơ đồ':'Danh sách')+btn('favorites',stars?'★ Đã lưu':'☆ Đã lưu',stars?'sel':'');
 if(!rows.length)return empty();
 if(!rows.some(f=>f.i===active)){active=rows[0].i;if(query.value||stars)opened.add(fs[active].k)}
 body.innerHTML=`<div class="graphArea"><div class="graphBar"><small>${rows.length} công thức</small>${list?'':btn('fold',ks.every(k=>opened.has(k))?'Thu gọn':'Mở hết')+btn('minus','−')+'<output id="graphScale"></output>'+btn('plus','+')+btn('center','Căn giữa')+btn('expandMap',modal.classList.contains('mapOnly')?'Chi tiết':'Mở rộng')}</div>
 <div id="graphView" class="${list?'graphList':''}"></div></div><aside id="graphInfo"></aside>`;
 const view=$('graphView');
 const node=f=>`<button class="mapNode" aria-pressed="${f.i===active}" data-go="f:${f.i}"><small>${esc(f.name)}</small><span>${math(f.tex)}</span></button>`;
 if(list){
   view.innerHTML=ks.map(k=>{
     const f=fs[starts[k]];
     return '<h4>Lớp '+f.grade+' · '+esc(f.topic)+'</h4>'+rows.filter(x=>x.k===k).map(node).join('');
   }).join('');
 }else{
   const overview=!grade.value&&!query.value&&!stars&&!opened.size;
   const branch=overview?[...new Set(rows.map(f=>f.grade))].map(n=>({k:n,rows:rows.filter(f=>f.grade===n)})):ks.map(k=>({k,rows:rows.filter(f=>f.k===k)}));
   const sides=[[],[]],sizes=[0,0],tw=208,lw=350,gap=48;
   for(const [j,g] of branch.entries()){
     g.open=!overview&&opened.has(g.k);
     g.side=branch.length===1?1:j%2;
     g.size=g.open?g.rows.length*109+6:93;
     sides[g.side].push(g);sizes[g.side]+=g.size;
   }
   let html='',paths='';
   const link=(x,y,X,Y,col)=>'<path d="M'+x+' '+y+' C'+(x+X)/2+' '+y+','+(x+X)/2+' '+Y+','+X+' '+Y+'" fill="none" stroke="'+col+'" stroke-width="2.5"/>';
   let height=Math.max(...sizes)+44,cy=height/2;
   const span=s=>s.length?tw+105+(s.some(g=>g.open)?gap+lw:0):0;
   let cx=span(sides[0])+82,width=cx+82+span(sides[1]);
   const labels=['Đo lường & lực','Tốc độ & sóng','Áp suất & điện','Quang học & điện','Cơ học','Dao động & điện','Nhiệt & từ trường'];
   sides.forEach((side,i)=>{
     let y=(height-sizes[i])/2;
     const d=i?1:-1,edge=cx+d*164;
     for(const g of side){
       const f=g.rows[0],col=colors[g.k%colors.length],target=overview?'level:':'branch:';
       g.y=y+g.size/2;
       html+=`<button class="mapTopic" data-go="${target}${g.k}" ${overview?'':'aria-expanded="'+g.open+'"'} style="background:${col};width:${tw}px;left:${edge-(i?0:tw)}px;top:${g.y-36}px"><small>Lớp ${f.grade} · ${g.rows.length} mục ${overview?'›':g.open?'−':'+'}</small>${esc(overview?labels[g.k-6]:f.topic)}</button>`;
       paths+=link(cx+d*56,cy,edge,g.y,col);
       if(g.open)g.rows.forEach((f,j)=>{
          const ny=y+j*109+54,l=edge+d*(tw+gap);
          html+='<div class="mapLeaf" style="left:'+(l-(i?0:lw))+'px;width:'+lw+'px;top:'+(ny-49)+'px;--tone:'+col+'">'+node(f)+'</div>';
          paths+=link(edge+d*tw,g.y,l,ny,col);
       });
       y+=g.size;
     }
   });

   const chosen=branch.filter(g=>g.open);
   const solo=chosen.length===1?chosen[0]:null;
   let hub=`<div class="mapRoot" style="left:${cx-62}px;top:${cy-38}px">${ico('atom')}Vật lý ${esc(grade.value)}</div>`;
   if(solo){
     const g=solo,f=g.rows[0],col=colors[g.k%6];
     html='';paths='';width=1160;height=Math.ceil(g.rows.length/2)*108+32;cy=height/2;
     hub=`<button class="mapTopic" data-go="branch:${g.k}" aria-expanded="true" style="background:${col};width:200px;left:480px;top:${cy-36}px"><small>Lớp ${f.grade} · ${g.rows.length} mục −</small>${esc(f.topic)}</button>`;
     for(let i=0;i<2;i++){
       const leaves=g.rows.filter((_,j)=>j%2===i);
       leaves.forEach((f,j)=>{
          const y=cy+(j-(leaves.length-1)/2)*108;
          html+='<div class="mapLeaf" style="left:'+(i?772:16)+'px;width:372px;top:'+(y-49)+'px;--tone:'+col+'">'+node(f)+'</div>';
          paths+=link(i?678:482,cy,i?772:388,y,col);
       });
     }
     view.parentNode.querySelector('.graphBar small').innerHTML=btn('branch:'+g.k,'‹ Chủ đề');
   }else if(grade.value&&!query.value&&!stars&&!opened.size){
     view.parentNode.querySelector('.graphBar small').innerHTML=btn('level:','‹ Các lớp');
   }
   view.innerHTML=`<div id="mapSpace"><div id="mapTree" style="width:${width}px;height:${height}px">
    <svg width="${width}" height="${height}" aria-hidden="true">${paths}</svg>${hub}${html}</div></div>`;
   const space=$('mapSpace'),tree=$('mapTree');
   function zoom(val,x=view.clientWidth/2,y=view.clientHeight/2,center=false){
     const old=scale;
     scale=Math.max(.34,Math.min(1.7,val));$('graphScale').textContent=Math.round(scale*100)+'%';
     const padX=Math.max(0,(view.clientWidth-width*scale)/2),padY=Math.max(0,(view.clientHeight-height*scale)/2);
     tree.style.transform='translate('+padX+'px,'+padY+'px) scale('+scale+')';
     space.style.width=width*scale+'px';space.style.height=height*scale+'px';
     if(center){
       view.scrollTop=cy*scale-view.clientHeight/2;
       view.scrollLeft=Math.max(0,(width*scale-view.clientWidth)/2);
     }else{
       view.scrollLeft=(view.scrollLeft+x)*scale/old-x;view.scrollTop=(view.scrollTop+y)*scale/old-y;
     }
   }
   const center=()=>{
     zoom(Math.min(solo?1.23:1.42,view.clientWidth/width,Math.max(1,(view.clientHeight-6)/height)),undefined,undefined,true);
     if(solo){
       const j=solo.rows.findIndex(f=>f.i===active);
       if(j>=0){
        const n=Math.ceil((solo.rows.length-j%2)/2),y=cy+(Math.floor(j/2)-(n-1)/2)*108;
        if(y*scale-50*scale<view.scrollTop)view.scrollTop=(y-62)*scale;
        if(y*scale+50*scale>view.scrollTop+view.clientHeight)view.scrollTop=(y+62)*scale-view.clientHeight;
       }
     }else if(opened.size){
       const selected=branch.find(g=>g.k===fs[active].k);
       if(selected&&selected.open){
         const j=selected.rows.findIndex(f=>f.i===active);
         const pos=selected.y-selected.size/2+54+Math.max(j,0)*109;
         view.scrollTop=pos*scale-view.clientHeight/2;
         if(width*scale>view.clientWidth+1)view.scrollLeft=selected.side?width*scale-view.clientWidth:0;
       }
     }
   };
   body.querySelector('[data-go=center]').onclick=center;
   body.querySelector('[data-go=plus]').onclick=()=>zoom(scale+.12);
   body.querySelector('[data-go=minus]').onclick=()=>zoom(scale-.12);
   view.onwheel=e=>{
     if(!e.ctrlKey&&!e.metaKey)return;
     e.preventDefault();const r=view.getBoundingClientRect();
     zoom(scale+(e.deltaY>0?-.08:.08),e.clientX-r.left,e.clientY-r.top);
   };
   let drag;
   view.onpointerdown=e=>{if(e.button===0&&e.pointerType==='mouse')drag=[e.clientX,e.clientY,view.scrollLeft,view.scrollTop]};
   view.onpointermove=e=>{
     if(!drag)return;
     const dx=e.clientX-drag[0],dy=e.clientY-drag[1];
     if(Math.hypot(dx,dy)>5){view.setPointerCapture(e.pointerId);view.scrollLeft=drag[2]-dx;view.scrollTop=drag[3]-dy}
   };
   view.onpointerup=view.onpointercancel=()=>drag=null;
   view.onpointerleave=e=>{if(!view.hasPointerCapture(e.pointerId))drag=null};
   const ro=new ResizeObserver(center);ro.observe(view);dispose=()=>ro.disconnect();
   center();
 }
 detail(active);
 if(list) view.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest'});
}
function detail(id){
 const f=fs[id];if(!f)return;active=id;
 for(const el of body.querySelectorAll('.mapNode'))el.setAttribute('aria-pressed',el.dataset.go==='f:'+id);
 const candidates=books.filter(v=>v.chapter===f.ch);
 const related=candidates.find(v=>v.relatedFormulas.includes(f.i))||candidates.find(x=>x.tex===f.tex)||candidates.find(x=>matchesTitle(x,f))||candidates.find(v=>v.unit!=='Mở đầu')||candidates[0];
 $('graphInfo').innerHTML=`<small>Lớp ${f.grade} · ${esc(f.topic)}</small><h3>${esc(f.name)}</h3>
 <div class="bookMath">${math(f.tex)}</div><p>${esc(f.note)}</p>
 <div class="routeLinks">${btn('copy','Chép LaTeX')}${btn('star',state.stars[id]?'★ Đã lưu':'☆ Lưu')}</div>
 <div class="mapRelated"><small>Khám phá cùng chương</small>${related?btn('lesson:'+related.code,ico('book-open')+related.title+' ›'):''}
 ${btn('unit:'+f.ch,'Mở cẩm nang ›')}${btn('practice:'+f.grade+':'+f.ch,'Luyện tập ›')}</div>`;
 $('graphInfo').scrollTop=0;
}
function matchesTitle(x,f){return norm(x.title).split(' ').some(w=>w.length>3&&norm(f.name).includes(w))}
function openLab(id){
 const g=grade.value&&getVlabFlatIdsForGrade(gradeLab(grade.value)).includes(id)?gradeLab(grade.value):'all';
 lab.classList.remove('hidden');selectLab(id,g);
}
modal.addEventListener('click',async e=>{
 const b=e.target.closest('[data-go]');if(!b)return;
 const [a,k,id]=b.dataset.go.split(':');
 switch(a){
 case 'sheet':sheet=!sheet;render();break;
 case 'topics':topics=!topics;render();break;
 case 'reset':query.value='';stars=false;opened=new Set([fs[active]?.k]);render();break;
 case 'mark':case 'done':{
  const x=books[page],key=a==='mark'?'marks':'done';state[key][x.code]=!state[key][x.code];
  if(!save()){b.textContent='Chưa lưu được';break}
  if(a==='done'){
    const badge=body.querySelector('[aria-current=page] span');
    $('readCount').textContent=progressLabel(x);
    badge.textContent=state.done[x.code]?'✓':x.ref.padStart(2,'0');
  }
  if(a==='mark'&&stars)render();
  else{b.classList.toggle('sel',state[key][x.code]);b.classList.toggle('learnPrimary',a==='done'&&!state.done[x.code]);b.textContent=a==='mark'?(state.marks[x.code]?'★':'☆'):(state.done[x.code]?'✓ Đã học xong':'Đánh dấu đã học')}
  break;
 }
 case 'prev':case 'next':{
   const items=bookItems(),x=items[items.indexOf(books[page])+(a==='next'?1:-1)];
   if(x)goPage(books.indexOf(x));break;
 }
 case 'marks':case 'favorites':stars=!stars;opened=new Set(filtered().map(f=>f.k));render();break;
 case 'read':case 'graph':case 'labs':open(a==='read'?'book':a==='graph'?'map':'library',k);break;
 case 'studio':open('studio',k);break;
 case 'chapterMap':open('map',grade.value,k);break;
 case 'lesson':{const x=books.find(v=>v.code===k);state.last[x.grade]=k;open('book',x.grade);break}
 case 'unit':case 'constants':openHandbook(k||'const',CHAPTERS.find(t=>t.id===k)?.grade||grade.value||selectedGrade);break;
 case 'lab':openLab(k);break;
 case 'practice':
  if(!$('quizScreen').classList.contains('hidden')&&!confirm('Rời bài đang làm để luyện tập chương này?'))return;
  $('closeLearn').click();stopTimer();chooseUnit(k,id);showScreen('startScreen');$('practice').scrollIntoView();break;
 case 'level':open('map',k);break;
 case 'branch':
   if(opened.has(+k))opened.delete(+k);else{opened.add(+k);active=filtered().find(f=>f.k===+k).i}
   render();break;
 case 'expandMap':{
 const wide=modal.classList.toggle('mapOnly');
 b.textContent=wide?'Chi tiết':'Mở rộng';break}
 case 'fold':{const ks=filtered().map(f=>f.k);opened=new Set(ks.every(n=>opened.has(n))?[]:ks);render();break}
 case 'list':list=!list;if(grade.value||stars||query.value)opened.add(fs[active]?.k);render();break;
 case 'f':modal.classList.remove('mapOnly');if(body.querySelector('[data-go=expandMap]'))body.querySelector('[data-go=expandMap]').textContent='Mở rộng';detail(+k);break;
 case 'star':state.stars[active]=!state.stars[active];if(!save()){b.textContent='Chưa lưu được';break}if(stars)render();else detail(active);break;
 case 'copy':{
  const str='$'+fs[active].tex+'$';try{await navigator.clipboard.writeText(str);b.textContent='Đã chép ✓'}catch{prompt('Sao chép mã công thức',str)}break;
 }
 }
});
modal.addEventListener('keydown',e=>{
 if(mode!=='book'||sheet||e.target.closest('input,select,textarea')||e.altKey||e.ctrlKey)return;
 if(['ArrowLeft','ArrowRight'].includes(e.key)){
   e.preventDefault();body.querySelector('[data-go='+(e.key==='ArrowLeft'?'prev':'next')+']')?.click();
 }
});
const onTop=()=>!modal.classList.contains('hidden');
$('hbPracticeChapterBtn').addEventListener('click',()=>{if(onTop()&&hbModal.classList.contains('hidden'))$('closeLearn').click()});
})();

