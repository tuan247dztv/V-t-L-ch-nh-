(()=>{
const $=s=>document.getElementById(s),pop=$('pop'),box=$('panel'),day=Math.floor((Date.now()+7*3600000)/86400000);
function read(key,def={}){try{return JSON.parse(localStorage.getItem(key)||'null')??def}catch{return def}}
const who=read('tt_session').username||JSON.parse(sessionStorage.getItem('tt_session')||'{}').username;
const user=who&&read('tt_students')[who],key='tt_daily_'+(who?'u_'+who:'guest'),done=read(key);
const esc=v=>String(v??'').replace(/[<>&"']/g,c=>'&#'+c.charCodeAt(0)+';');
const hist=['toan','vl11'].map(n=>user?read(n+'_accounts_v1')[who]?.history||[]:[]);
const streak=()=>{let d=day-(!done[day]?1:0),n=0;while(done[d--])n++;return n};
let grade=localStorage.getItem('tt_grade')||String(user?.className||'').match(/1[012]|[6-9]/)?.[0]||'6';
function setGrade(n){
 grade=n;localStorage.setItem('tt_grade',grade);
 for(const b of $('grades').querySelectorAll('button'))b.setAttribute('aria-pressed',b.value===grade);
 const result=done[day]?.[grade];
 $('today').textContent=result!=null?'Lớp '+grade+' · Đã hoàn thành '+result+'/4 câu đúng':'4 câu Toán và Vật lý lớp '+grade+' · Tối đa 40 XP';
 $('streak').textContent=streak()+' ngày';
 document.querySelector('.join').firstChild.textContent=result!=null?'Làm lại ':'Thử sức '
}
for(let n=6;n<=12;n++){let b=document.createElement('button');b.value=n;b.innerHTML='Lớp <span>'+n+'</span>';b.onclick=()=>setGrade(b.value);$('grades').append(b)}
setGrade(grade);
function theme(){const on=document.documentElement.classList.contains('dark');$('night').innerHTML='<svg class="ic"><use href="#'+(on?'sun':'moon')+'"/></svg>'}
theme();$('night').onclick=()=>{localStorage.setItem('tt_theme',document.documentElement.classList.toggle('dark')?'dark':'light');theme()};
if(user){$('account').href='./hoso/';$('account').querySelector('span').textContent=(user.fullName||who).split(' ').pop()}
const profilePath=/\/hoso\//.test(window.PAGE||location.pathname);
if(profilePath){
  const home=document.querySelector('a.brand').getAttribute('href');
  $('account').href=user?home+'hoso/':home+'toan/?open=login';
}
function show(title,markup){$('popTitle').textContent=title;box.innerHTML=markup;if(!pop.open)pop.showModal();pop.scrollTop=0}
$('close').onclick=()=>pop.close();pop.onclose=()=>{if(profilePath)document.querySelector('a.brand').click()};

function radar(list){
 const groups=new Map();
 for(const h of list){
  const k=h.chapterLabel||h.chapter||h.partTitle;
  if(!k||!h.total)continue;
  if(!groups.has(k))groups.set(k,[]);
  groups.get(k).push(100*h.score/h.total)
 }
 const labels=[...groups.keys()].slice(0,6);
 if(labels.length<3)return '';
 const pct=labels.map(t=>Math.round(groups.get(t).reduce((a,b)=>a+b,0)/groups.get(t).length));
 const pt=(n,r)=>[120+r*Math.sin(n*2*Math.PI/labels.length),113-r*Math.cos(n*2*Math.PI/labels.length)];
 const shape=(r)=>labels.map((_,i)=>pt(i,r!==null?r:pct[i]*.83).join(',')).join(' ');
 return '<details><summary style="cursor:pointer;font-weight:700;margin-top:12px">Điểm theo chương</summary><svg viewBox="0 0 240 228" role="img" aria-label="Tỉ lệ đúng theo chương">'+
 [21,42,63,83].map(r=>'<polygon points="'+shape(r)+'" fill="none" stroke="currentColor" opacity=".3"/>').join('')+
 labels.map((t,i)=>'<path d="M120 113L'+pt(i,83).join(' ')+'" stroke="currentColor" opacity=".3"/><text x="'+pt(i,101)[0]+'" y="'+(pt(i,101)[1]+6)+'" fill="currentColor" text-anchor="middle" font-weight="bold">'+(i+1)+'</text>').join('')+
 '<polygon points="'+shape(null)+'" stroke="currentColor" stroke-width="2" fill="#9167eb73"/></svg>'+
 labels.map((t,i)=>'<p class="sm">'+(i+1)+'. '+esc(t)+' · <b>'+pct[i]+'%</b></p>').join('')+'</details>'
}

function profile(){
 const attempts=hist.flat().sort((a,b)=>b.date-a.date);
 const xp=10*Object.values(done).reduce((s,row)=>s+Math.max(0,...Object.values(row)),0)+attempts.reduce((s,h)=>s+5*(+h.score||0),0);
 let badges=[attempts.length?'Bước đầu':'',hist.every(h=>h.length)?'Song môn':'',attempts.some(h=>h.score===h.total)?'Điểm tuyệt đối':'',streak()>=3?'Bền bỉ':'',Object.keys(done).length?'Thử sức':''].filter(Boolean);
 show('Hồ sơ học tập',`<div class="rack"><h3>${esc(user?.fullName||who||'Khách')}</h3><strong>${xp} XP · Cấp ${1+Math.floor(xp/200)}</strong></div>
 <p>Chuỗi thử thách ${streak()} ngày · ${attempts.length} lượt làm bài</p>
 <p class="sm">${badges.length?'★ '+badges.join('　★ '):'Hoàn thành thử thách đầu tiên để nhận huy hiệu.'}</p>
 <div class="meters">${hist.map((list,i)=>{const a=list.slice(0,10).reverse();return `<div><b>${i?'Vật lý':'Toán học'} · ${list.length} lượt</b><svg viewBox="0 0 230 87" aria-label="Tỉ lệ đúng theo lượt"><path d="M0 84h230" stroke="currentColor"/>${a.map((h,j)=>{const r=Math.round(h.score*100/h.total)||0;return '<rect x="'+(4+j*23)+'" y="'+(84-.65*r)+'" width="15" height="'+(.65*r)+'" rx="3" fill="'+(i?'#388cef':'#8454ef')+'"/><text font-size="10" text-anchor="middle" x="'+(11+j*23)+'" y="'+(79-.65*r)+'" fill="currentColor">'+r+'</text>'}).join('')}</svg>${a.length?'Tỉ lệ đúng (%)':'Chưa có kết quả'}${radar(list)}</div>`}).join('')}</div>
 <h3>Hoạt động gần đây</h3>${attempts.slice(0,6).map(h=>'<div class="attempt rack"><b>'+(hist[0].includes(h)?'Toán':'Lý')+'</b><span>'+esc(h.partTitle)+'</span><b>'+esc(h.score)+'/'+esc(h.total)+'</b></div>').join('')}
 <p class="sm">Dữ liệu trên trình duyệt này. Mỗi câu đúng trong bài học được 5 XP. Thử thách tính kết quả tốt nhất mỗi ngày, tối đa 40 XP.</p>
 <div class="rack">${user?'<button id="out">Đăng xuất</button>':'<a class="solid" href="./toan/?open=login">Đăng nhập</a>'}<a href="./">Về trang chủ</a></div>`);
 if($('out'))$('out').onclick=()=>{sessionStorage.removeItem('tt_session');localStorage.removeItem('tt_session');document.querySelector('a.brand').click()}
}
if(profilePath)profile();
let resources;
function load(){
 if(window.QDATA)return Promise.resolve();
 return resources??=Promise.all(['./toan/vl-math.js','./daily.js'].map(url=>new Promise((yes,no)=>{const s=document.createElement('script');s.onload=yes;s.onerror=no;s.src=url;document.head.append(s)})))
}
async function play(duel){
 const title=(duel?'Đấu trường đôi':'Thử thách hôm nay')+' · Lớp '+grade;
 show(title,'Đang chuẩn bị câu hỏi…');
 try{await load()}catch{resources=null;show(title,'Chưa tải được câu hỏi. Hãy kiểm tra kết nối và thử lại.');return}
 if(!pop.open)return;
 let scores=[0,0],n=0;
 const start=duel?Math.floor(Math.random()*32):day%32,whoPlays=()=>duel?'Bạn '+(n%2+1):'';
 const next=()=>{
   let i=duel?Math.floor(n/2)%2:n%2;
   const pool=QDATA[i?'vatly':'toan'][grade],q=pool[(start+Math.floor(n/(duel?4:2))*2+(duel?n%2:0))%pool.length];
   show(title,`<div class="rack"><small>${whoPlays()} · ${i?'Vật lý':'Toán học'}</small><b>Câu ${n+1}/${duel?8:4}</b></div><h3>${esc(q.question)}</h3>${q.options.map((o,j)=>'<button class="choice"><b>'+'ABCD'[j]+'</b><span>'+esc(o)+'</span></button>').join('')}<div id="fb"></div>`);
   TexView.hydrate(box);
   const btns=box.querySelectorAll('.choice');
   btns.forEach((b,j)=>b.onclick=()=>{
     const ok=q.correct===j;if(ok)scores[duel?n%2:0]++;
     btns.forEach(v=>v.disabled=true);b.dataset.ok=ok;btns[q.correct].dataset.ok=true;n++;
     const end=n===(duel?8:4);
     if(end&&!duel){done[day]??={};done[day][grade]=Math.max(done[day][grade]||0,scores[0]);localStorage.setItem(key,JSON.stringify(done));setGrade(grade)}
     $('fb').innerHTML='<p><b>'+(ok?'Chính xác! ':'Xem lại nhé. ')+'</b>'+esc(q.explanation)+'</p><button class="solid" id="fwd">'+(end?'Xem kết quả':duel?'Đến lượt '+whoPlays():'Câu tiếp theo')+' →</button>';
     TexView.hydrate($('fb'));$('fwd').onclick=end?finish:next;$('fwd').scrollIntoView({block:'nearest'})
   });
 };
 const finish=()=>{show(title,'<h3>'+(duel?scores[0]===scores[1]?'Hai bạn hòa nhau!':'Bạn '+(scores[0]>scores[1]?1:2)+' chiến thắng!':'Đúng '+scores[0]+'/4 câu')+'</h3><p>'+(duel?'Bạn 1 · '+scores[0]+' điểm　 Bạn 2 · '+scores[1]+' điểm':'Thành tích tốt nhất hôm nay · '+10*Math.max(...Object.values(done[day]))+' XP')+'</p><div class="rack"><button id="again">Chơi lại</button><a href="./hoso/">Xem hồ sơ →</a></div>');$('again').onclick=()=>play(duel)};
 if(duel){show(title,'<h3>Hai người, một thiết bị</h3><p>Hai bạn lần lượt trả lời 4 câu mỗi người. Mỗi câu đúng được 1 điểm. Bạn 1 bắt đầu trước.</p><button class="solid" id="duo">Bắt đầu →</button>');$('duo').onclick=next}else next()
}

const entry=document.querySelector('[data-play="arena"]');
document.querySelector('[data-play="daily"]').onclick=()=>play(false);
const arena=document.createElement('dialog');
arena.id='arenaDialog';
arena.setAttribute('aria-label','Đấu trường 3D');
document.body.append(arena);
function closeArena(classic=false){
 arena.close();
 arena.replaceChildren();
 if(location.hash==='#dau-truong')history.replaceState(null,'',location.pathname+location.search);
 entry.focus({preventScroll:true});
 if(classic)play(true)
}
function openArena(){
 if(arena.open)return;
 const frame=document.createElement('iframe');
 frame.title='Đấu trường 3D';
 arena.append(frame);
 arena.showModal();
 const connect=()=>{
  const doc=frame.contentDocument;
  if(!doc?.getElementById('back'))return;
  const back=doc.getElementById('back');
  back.setAttribute('aria-label','Đóng đấu trường');
  back.onclick=e=>{e.preventDefault();closeArena()};
  doc.querySelector('.classic').onclick=e=>{e.preventDefault();closeArena(true)};
  const exit=doc.getElementById('exit');
  function dismiss(e){
   e.preventDefault();
   if(exit.hidden)closeArena();else exit.click()
  }
  doc.addEventListener('keydown',e=>{if(e.key==='Escape')dismiss(e)});
  arena.oncancel=dismiss;
  const select=doc.getElementById('grade');
  if(select&&exit.hidden){
   select.value=grade;
   select.dispatchEvent(new Event('change'));
  }
  frame.focus()
 };
 frame.onload=connect;
 arena.oncancel=e=>{e.preventDefault();closeArena()};
 if(window.ARENA_PREVIEW)frame.srcdoc=window.ARENA_PREVIEW;
 else frame.src=entry.dataset.url || (profilePath?'../arena/index.html':'./arena/index.html');
}
entry.onclick=()=>{
 if(!window.ARENA_PREVIEW&&location.protocol.startsWith('http'))history.replaceState(null,'','#dau-truong');
 openArena()
};
if(location.hash==='#dau-truong')openArena();
if(new URLSearchParams(location.search).get('mode')==='duel')play(true);
window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()})
})();
