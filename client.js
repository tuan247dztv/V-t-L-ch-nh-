(()=>{
'use strict';
const $=id=>document.getElementById(id),esc=x=>String(x??'').replace(/[&<>"']/g,s=>'&#'+s.charCodeAt(0)+';');
const cache='tt_arena_v5',file=location.protocol==='file:'||window.STANDALONE,standalone=file&&window.parent===window;
let stage,skin=0,mode='bot',config={online:false,ai:false},local=null,auth=null,s=null,deadline=0,layout='',epoch=0,busy=false,pollTimer,errTimer;
function note(msg=''){
 clearTimeout(errTimer);$('error').hidden=!msg;$('error').textContent=msg;
 if(msg)errTimer=setTimeout(()=>note(),6500)
}
try{stage=Stage($('world'))}catch{
 $('zoom').hidden=$('world').hidden=$('drag').hidden=true;$('noGL').hidden=false;
 let lineup=[];
 const drawPortraits=levels=>{
  $('noGL').innerHTML=lineup.map((i,j)=>`<div><img src="${Portraits[i][formId(levels[j])]}" alt="${Heroes[i][0]} · ${Forms[i][formId(levels[j])]}"></div>`).join('')
 };
 stage={set(list){lineup=list;drawPortraits(list.map(()=>1))},forms:drawPortraits,fire(d,l){drawPortraits(l)}};
 $('drag').hidden=false;$('drag').textContent='Chế độ 2D'

}
let form=0,zoomed=false,shelf='Luyện tập';
function preview(k,animate=true){
 form=k;
 $('formTitle').textContent=Forms[skin][form];
 $('formTitle').style.color=energy(skin,form);
 $('forms').innerHTML=Forms[skin].map((f,i)=>`<button type="button" style="--tint:${energy(skin,i)}" aria-pressed="${form===i}" title="${f}"><small>Cấp ${i+1}</small>${['Thường','Super Saiyan','Blue',skin?'Bản ngã':'Vô cực'][i]}</button>`).join('');
 Array.from($('forms').children).forEach((b,j)=>b.onclick=()=>preview(j));
 stage.forms?.([form+1],animate)
}
$('zoom').onclick=()=>{zoomed=!zoomed;stage.zoom?.(zoomed);$('zoom').textContent=zoomed?'Toàn thân':'Cận cảnh'};
function choose(i){
 skin=(i+2)%2;stage.set([skin]);stage.zoom?.(zoomed);preview(form,false);$('heroNum').textContent='CHIẾN BINH 0'+(skin+1)+' / 02';
 $('heroName').textContent=Heroes[skin][0];
 $('roster').innerHTML=Heroes.map((h,j)=>`<button style="--skin:${h[4]}" aria-pressed="${skin===j}">${h[0]}</button>`).join('');
 Array.from($('roster').children).forEach((b,j)=>b.onclick=()=>choose(j))
}
$('prev').onclick=()=>choose(skin-1);$('next').onclick=()=>choose(skin+1);
let practicePin='',subject='',grade='',lesson='',preferred='',page=1,filling=0;
const fold=x=>x.toLowerCase().normalize('NFD').replace(/\p{M}/gu,'').replaceAll('đ','d');
function lessons(){
 const query=fold($('filter').value.trim());
 const ai=$('source').value==='ai';
 const choices=subject==='Vật lý'?['Luyện tập','SGK','Ôn kỳ']:['Luyện tập','Ôn kỳ'];
 if(!choices.includes(shelf))shelf=choices[0];
 $('shelves').innerHTML=choices.map(t=>`<button type="button" aria-pressed="${!query&&shelf===t}">${t}</button>`).join('');
 Array.from($('shelves').children).forEach(b=>b.onclick=()=>{shelf=b.textContent;$('filter').value='';lessons()});
 $('lessonList').replaceChildren();
 let n=0;
 for(const [key,[sub,g,t,context,group]] of Object.entries(Catalog)){
  if(sub!==subject||g!==grade||(!query&&shelf!==group)||(!ai&&!Duel.has(key))||!fold(t).includes(query))continue;
  const el=document.createElement('button');el.type='button';el.dataset.key=key;
  el.innerHTML=`<span>${esc(t)}${query?`<small> · ${group}</small>`:""}</span><b>→</b>`;
  el.disabled=busy||(!config.online&&mode==='create');
  el.onclick=()=>{lesson=key;$('form').requestSubmit()};
  $('lessonList').append(el);n++
 }
 if(!n)$('lessonList').textContent='Không có bài phù hợp. Thử từ khóa khác.';
 $('lessonList').scrollTop=0
}
function renderPicker(){
 const join=mode==='join',ai=$('source').value==='ai',room=mode==='create',offline=mode!=='bot'&&!config.online;
 const unavailable=ai&&!config.ai;
 $('connectAI').hidden=join||!unavailable;
 $('reason').textContent=file?'Gemini cần kết nối máy chủ':'Gemini chưa được kích hoạt';
 $('instructions').textContent=file?'Tệp xem thử không gọi Gemini. Hãy mở bản đã triển khai hoặc chọn AI ôn điểm yếu để luyện ngay.':config.setup==='pin'?'Máy chủ đã có khóa. Hãy thêm ARENA_AI_PIN trong Vercel rồi triển khai lại.':config.setup==='key'?'Giáo viên cần thêm GEMINI_API_KEY và ARENA_AI_PIN trong Vercel rồi triển khai lại.':'Không kết nối được API. Kiểm tra triển khai máy chủ rồi thử lại.';
 $('recheck').hidden=file;
 const need=!join&&page===3&&ai&&config.needsPin;
 $('settings').hidden=!(join||page===3);
 $('topic').hidden=join;$('go').hidden=!join;$('go').disabled=busy||offline;
 $('nickname').required=!$('settings').hidden;
 $('roomLabel').hidden=!join;$('code').required=join;
 $('teacher').hidden=!need;$('pin').required=need;
 $('lessonsPane').hidden=join||unavailable;$('sourceRow').hidden=join;
 $('subjects').hidden=page!==1;$('gradesPane').hidden=page!==2;
 $('pickSubject').querySelector('span').textContent=subject||'Môn học';
 $('pickGrade').querySelector('span').textContent=grade?'Lớp '+grade:'Khối lớp';
 $('pickGrade').disabled=!subject;
 Array.from(document.querySelector('.steps').children).forEach((el,i)=>el.classList.toggle('current',i+1===page));
 $('suggest').textContent=preferred?'Bạn đang học lớp '+preferred+' trên trang chủ.':'Chọn từ lớp 6 đến lớp 12.';
 for(const el of $('classList').children)el.classList.toggle('recommended',el.value===preferred);
 $('lessonTitle').textContent=room?'Chọn bài để tạo phòng':'Chọn bài để vào trận';
 $('hint').textContent=offline?(file?'Bản xem thử chỉ hỗ trợ đấu với máy.':'Chưa kết nối máy chủ phòng đấu.'):join||page!==3?'':unavailable?'':ai?config.provider+' sẽ soạn câu hỏi khi bạn chọn bài.':$('source').value==='smart'?'AI ưu tiên dạng câu bạn vừa làm sai, lấy từ kho trên web.':'Tìm kiếm trên tất cả các mục của lớp này.';
 if(!join&&page===3)lessons()
}
$('useSmart').onclick=()=>{$('source').value='smart';renderPicker()};
$('recheck').onclick=async()=>{
 $('recheck').disabled=true;
 try{config=await api({op:'status'});display(mode);if(!config.ai){$('source').value='ai';renderPicker()}else note('Đã kết nối máy chủ. Hãy chọn bài.')}
 catch{note('Chưa kết nối được máy chủ.')}
 finally{$('recheck').disabled=false}
};
function step(n){
 if(busy)return;
 page=n;shelf='Luyện tập';lesson='';$('filter').value='';note();
 if(page===1)subject='';if(page<=2)grade='';
 renderPicker();
 if(matchMedia('(max-width:760px)').matches)$('setup').scrollIntoView({block:'start'})
}
$('pickSubject').onclick=()=>step(1);$('pickGrade').onclick=()=>step(2);
$('grade').onchange=()=>{preferred=$('grade').value;renderPicker()};
for(const btn of $('subjects').querySelectorAll('button'))btn.onclick=()=>{subject=btn.value;step(2)};
for(let n=6;n<=12;n++){
 const b=document.createElement('button');b.type='button';b.value=n;b.innerHTML=`Lớp <b>${n}</b>`;
 b.onclick=()=>{grade=b.value;step(3)};$('classList').append(b)
}
$('source').onchange=()=>{lesson='';$('filter').value='';renderPicker()};
$('filter').oninput=()=>{lesson='';lessons()};
function display(m){
 mode=m;note();
 for(const el of $('modes').children)el.setAttribute('aria-pressed',el.dataset.mode===mode);
 $('aiOpt').disabled=false;$('aiOpt').textContent=config.provider||'Gemini';
 $('source').value=config.ai?'ai':'bank';lesson='';
 $('go').textContent='Vào phòng →';renderPicker()
}
for(const el of $('modes').children)el.onclick=()=>{if(!busy)display(el.dataset.mode)};
function requestBatch(snap){
 if(!snap.needsBatch||filling)return;
 if(local&&local.source==='ai'){
  const current=local,job=epoch+1;
  filling=job;
  api({op:'train',source:'ai',lesson:current.lesson,index:current.round+current.deck.length,pin:practicePin})
   .then(({batch})=>{
    if(current===local&&!Duel.supply(current,batch,'ai'))current.retry=Date.now()+60000
   })
   .catch(()=>{if(current===local)current.retry=Date.now()+60000})
   .finally(()=>{if(filling===job)filling=0});
  return
 }
 if(!auth)return;
 const id=epoch+1;filling=id;
 api({op:'refill',...auth}).catch(()=>{}).finally(()=>{if(filling===id)filling=0})
}

function saveAuth(data){auth=data;try{if(data)sessionStorage.setItem(cache,JSON.stringify(data));else sessionStorage.removeItem(cache)}catch{}}
async function api(b){
 const resp=await fetch('/api/arena',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b),signal:AbortSignal.timeout((b.source==='ai'||b.op==='refill')?100000:11000)});
 if(!resp.headers.get('Content-Type')?.includes('application/json'))throw Error('Máy chủ chưa hỗ trợ đấu online.');
 const value=await resp.json();
 if(!resp.ok||value.error){const err=Error(value.error||'Không thể kết nối.');err.stop=resp.status===400;throw err}
 return value
}
function lobby(){
 epoch++;filling=0;practicePin='';clearTimeout(pollTimer);saveAuth(null);s=null;local=null;busy=false;layout='';
 $('app').classList.remove('play');$('match').hidden=$('exit').hidden=$('hud').hidden=true;
 $('setup').hidden=$('selector').hidden=$('heroMenu').hidden=false;$('blows').replaceChildren();
 $('back').hidden=standalone;choose(skin);display(mode);window.scrollTo(0,0)
}
function leave(){
 if(s&&!['end','closed','wait'].includes(s.phase)&&!confirm('Bạn muốn kết thúc trận đấu và về sảnh?'))return;
 if(auth)api({op:'quit',...auth}).catch(()=>{});lobby()
}
$('exit').onclick=leave;
function fight(snap){
 $('app').classList.add('play');$('setup').hidden=$('selector').hidden=$('heroMenu').hidden=$('back').hidden=true;
 $('match').hidden=$('exit').hidden=false;
 stage.set(snap.players.map(p=>p.skin));window.scrollTo(0,0)
}
function outcome(){
 const [a,b]=s.players.map(x=>x.hp);
 const won=a===b?'Hai bạn hòa nhau!':s.players[a>b?0:1].name+' chiến thắng!';
 $('match').innerHTML=`<div class="center"><h2>${esc(won)}</h2>
 <div class="score">${s.players.map(p=>`<div style="--skin:${Heroes[p.skin][4]}">${esc(p.name)} · Cấp ${p.level}<b>${p.total} sát thương</b>Đúng ${p.hits}/${s.round+1} câu · Còn ${p.hp} HP</div>`).join('')}</div>
 <button class="primary" id="again">Về sảnh đấu</button></div>
 <details id="review"><summary>Xem lại ${s.review.length} câu${s.round+1>s.review.length?" gần nhất":""} và lời giải</summary>
 ${s.review.map(({q,o,c,e,pick,n,graph},j)=>`<details><summary><b class="${pick===c?'right':'wrong'}">${pick===c?'✓':'×'} ${n}.</b> ${esc(q)}</summary>
 ${graph?'<canvas class="reviewDiagram" width="1120" height="410"></canvas>':''}<p>${pick==null?'Bạn đã hết giờ.':'Bạn chọn '+esc(o[pick])+'.'}</p>
 <strong>Đáp án đúng · ${esc(o[c])}</strong>
 <p>${esc(e)}</p></details>`).join('')}</details>`;
 Array.from($('review').querySelectorAll('details')).forEach((el,i)=>{if(s.review[i].graph)renderQuestionGraph(s.review[i].graph,el,el.querySelector('canvas'))});
 $('review').addEventListener('toggle',()=>{if($('review')?.open)window.TexView?.hydrate($('review'))});
 $('again').onclick=lobby
}
function heads(){
 $('hud').hidden=false;
 const person=(p,i)=>`<div class="person" style="--skin:${Heroes[p.skin][4]}">
 <div class="stats"><strong>${s.me===i?'Bạn · ':''}${esc(p.name)}</strong><small>${p.hp} HP</small></div>
 <div class="life"><i style="width:${100*p.hp/Duel.HP}%"></i></div>
 <div class="meta"><b>Cấp ${p.level}</b><span>Chuỗi ${p.streak}</span><span>${5+5*p.level} sát thương</span></div><div class="formNow" style="color:${energy(p.skin,formId(p.level))}">${Heroes[p.skin][0]} · ${Forms[p.skin][formId(p.level)]}</div></div>`;
 $('hud').innerHTML=person(s.players[0],0)+`<div class="clock"><small>Câu ${s.round+1}</small><b id="seconds">—</b></div>`+person(s.players[1],1);clock()
}
function clock(){
 if(!s||!$('seconds'))return;
 const t=Math.max(0,Math.ceil((deadline-Date.now())/1000));
 $('seconds').textContent=s.phase==='ask'?t+'s':s.phase==='reveal'?'→ '+t:s.phase==='loading'?'…':'✓';
 $('seconds').style.color=s.phase==='ask'&&t<=8?'#ff8f99':''
}
setInterval(clock,200);
function paint(snap){
 if(!s||s.players.length!==snap.players.length){fight(snap);if(snap.players.length===2)stage.forms(snap.players.map(p=>p.level),false)}
 else if(snap.phase!=='reveal'&&snap.players.some((p,i)=>s.players[i].level!==p.level))stage.forms(snap.players.map(p=>p.level),false)
 const prev=s;s=snap;deadline=Date.now()+s.until-s.now;
 requestBatch(s);
 const key=[s.phase,s.round,s.ready,s.picks].join('/');
 if(key===layout)return;
 layout=key;
 const [subject,grade,title]=Catalog[s.lesson],match=$('match');
 $('exit').textContent=s.phase==='wait'?'Đóng phòng':s.phase==='end'||s.phase==='closed'?'Về sảnh':'Rời trận';
 if(s.phase==='closed'){
  match.innerHTML='<div class="center"><h2>Trận đấu đã dừng</h2><p>Một người chơi đã rời phòng.</p><button id="again">Về sảnh</button></div>';$('again').onclick=lobby;saveAuth(null);return
 }
 if(s.phase==='wait'){
  match.innerHTML=`<div class="center"><h2>Đang chờ đối thủ</h2><p>${esc(subject)} ${grade} · ${esc(title)}<br>Gửi mã này cho bạn cùng chơi. Trận đấu bắt đầu khi bạn ấy vào phòng.</p><code>${s.code}</code><button id="copy">Sao chép mã</button></div>`;
  $('copy').onclick=async()=>{try{await navigator.clipboard.writeText(s.code);$('copy').textContent='Đã sao chép'}catch{$('copy').textContent='Mã phòng '+s.code}};return
 }
 heads();
 if(s.phase==='end'){$('blows').replaceChildren();saveAuth(null);outcome();return}
 if(s.phase==='loading'){
   $('blows').replaceChildren();
   match.innerHTML='<div class="center"><h2>Đang chuẩn bị câu tiếp theo…</h2><p>Đồng hồ đã tạm dừng. Máu và chuỗi đúng của bạn được giữ nguyên.</p></div>';return
 }
 const q=s.question,me=s.me,mine=s.picks[me],reveal=s.phase==='reveal',locked=mine!==null||reveal;
 if(reveal){
  stage.fire(s.damage,s.players.map(p=>p.level));
  $('blows').innerHTML=s.players.map((p,i)=>`<span>${s.damage[1-i]?'−'+s.damage[1-i]:''}${prev?.players[i]?.level<p.level?'<small>↑ '+(p.level<=4?Forms[p.skin][formId(p.level)]:'Cấp '+p.level)+'</small>':''}</span>`).join('')
 }else $('blows').replaceChildren();
 const msg=reveal?`<strong class="${mine===q.c?'':'bad'}">${mine===q.c?'Đúng! +'+s.damage[me]+' sát thương.':(mine===null?'Hết giờ. ':'Chưa đúng. ')+'Đáp án '+'ABCD'[q.c]+'.'}</strong> ${esc(q.e)}`:
  locked?'Đã chốt đáp án. Đang chờ đối thủ…':s.ready[1-me]?'Đối thủ đã trả lời. Đến lượt bạn!':'Chọn một đáp án để ra đòn.';
 match.innerHTML=`<div class="bar"><span>${esc(subject)} ${grade} · ${esc(title)}</span><span>${(s.bot?'Đấu với máy':'Phòng '+s.code)+' · '+(s.source==='smart'?'AI ôn điểm yếu':s.origin==='ai'?s.provider:s.origin==='review'?'Ôn lại':s.source==='ai'?'Kho dự phòng' :'Kho trên web')}</span></div>
 <h3>${esc(q.q)}</h3>${q.graph?'<div id="graphCard"><canvas id="questionGraphCanvas" aria-label="Đồ thị sóng" width="1120" height="410"></canvas></div>':''}<div class="options ${q.o.some(v=>v.length>22)?'long':''}">
 ${q.o.map((v,i)=>`<button ${locked?'disabled':''} class="${reveal&&i===q.c?'yes':mine===i?reveal?'no':'picked':''}"><b>${'ABCD'[i]}</b><span>${esc(v)}</span><small>${[mine===i?'Bạn':'',reveal&&s.picks[1-me]===i?'Đối thủ':''].filter(Boolean).join(' + ')}</small></button>`).join('')}</div>
 <div class="feedback" aria-live="polite"><div>${msg}</div>${reveal&&local?'<button id="skip">'+(s.players.some(p=>!p.hp)?'Kết quả':'Câu tiếp')+' →</button>':''}</div>`;
 if(q.graph)renderQuestionGraph(q.graph);
 window.TexView?.hydrate(match);
 if(!locked)match.querySelectorAll('.options button').forEach((b,i)=>b.onclick=()=>answer(i));
 if($('skip'))$('skip').onclick=()=>{local.until=0;updateBot()};
 if(s.phase==='ask'&&prev?.round!==s.round)window.scrollTo(0,0)
}
function updateBot(pick){
 const now=Date.now(),r=local;if(!r)return;
 if(r.phase==='ask'&&now<r.until){
  if(r.picks[0]===null&&Number.isInteger(pick))r.picks[0]=pick;
 }
 Duel.tick(r,now);
 paint(Duel.view(r,0,now));clearTimeout(pollTimer);
 if(r.phase!=='end')pollTimer=setTimeout(updateBot,180);else practicePin=''
}
let turn=0;
async function sync(action={op:'poll'}){
 if(!auth)return;
 clearTimeout(pollTimer);
 const n=++turn,serial=epoch;
 try{
  const snap=await api({...action,...auth});
  if(n!==turn||serial!==epoch)return;
  note();paint(snap)
 }catch(e){
  if(n!==turn||serial!==epoch)return;
  if(e.stop){lobby();note(e.message);return}
  if(!s){lobby();note('Không thể khôi phục trận đấu.');return}
  layout='';note('Mất kết nối. Đang thử lại…')
 }
 if(auth)pollTimer=setTimeout(()=>sync(),s?.phase==='wait'?1600:1100)
}
function answer(pick){
 if(!s||s.phase!=='ask'||s.picks[s.me]!==null)return;
 if(local)return updateBot(pick);
 document.querySelectorAll('.options button').forEach((b,i)=>{b.disabled=true;if(i===pick)b.classList.add('picked')});
 sync({op:'answer',round:s.round,pick})
}
$('form').onsubmit=async ev=>{
 ev.preventDefault();if(busy||(!config.online&&mode!=='bot'))return;
 if(mode!=='join'&&(!lesson||page!==3))return note('Chọn một bài trong danh sách để bắt đầu.');
 const name=$('nickname').value.trim(),source=$('source').value;
 if(!/^[\p{L}\p{M}\p{N} ._-]{1,18}$/u.test(name))return note('Dùng chữ, số, dấu cách, gạch hoặc dấu chấm cho biệt danh.');
 busy=true;note();$('form').inert=true;$('modes').inert=$('visual').inert=true;

 try{
  if(mode==='bot'&&(source!=='ai'||!config.online)){
   let deck;
   if(source==='ai'){
    $('hint').textContent=config.provider+' đang soạn câu hỏi…';
    $('setup').classList.add('pending');
    const pack=await api({op:'train',source,lesson,index:0,pin:$('pin').value});
    deck=pack.batch;practicePin=$('pin').value;$('pin').value='';
   }else deck=Duel.bank(lesson);
   const bot=1-skin;
   local={code:'bot',lesson,source,bot:true,provider:config.provider,deck,players:[Duel.player(name,skin),Duel.player(Heroes[bot][0],bot)]};
   Duel.start(local,Date.now());updateBot()
  }else{
   $('hint').textContent=mode!=='join'&&source==='ai'?config.provider+' đang soạn câu hỏi về '+Catalog[lesson][2]+'…':'Đang kết nối…';
   $('setup').classList.add('pending');
   const snap=await api(mode==='join'?{op:'join',name,skin,code:$('code').value.trim()}:{op:'create',name,skin,lesson,source,pin:$('pin').value,bot:mode==='bot'});
   $('pin').value='';saveAuth({code:snap.code,token:snap.token});paint(snap);pollTimer=setTimeout(()=>sync(),1050)
  }
 }catch(e){
  if(local){local=null;clearTimeout(pollTimer)}
  renderPicker();note(e.name==='TimeoutError'?'Máy chủ phản hồi chậm. Hãy thử lại.':e.message||'Không mở được trận đấu.')
 }finally{
  busy=false;$('setup').classList.remove('pending');$('form').inert=$('modes').inert=$('visual').inert=false;
  if(!s){renderPicker();lesson=''}
 }
};

async function init(){
 if(standalone){$('back').hidden=document.querySelector('.classic').hidden=true}
 choose(0);display('bot');
 if(!file)try{config=await api({op:'status'})}catch{}
 $('signal').textContent=config.ai?config.provider+(config.online?' · Online':' · Đấu với máy'):config.online?'Online · 1 đấu 1':file?'Xem thử':'Đấu với máy';
 $('signal').classList.toggle('live',config.online);
 if((config.online||config.ai)&&!s&&!busy){
  display(mode);
  if(config.online)try{auth=JSON.parse(sessionStorage.getItem(cache));if(auth){busy=true;await sync();busy=false}}catch{}
 }
}
init()
})();
