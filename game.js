'use strict';
const Duel=(()=>{
 const web=typeof module==='object'?require('./web-data.js'):WebPool;
 const math=typeof module==='object'?require('./math-data.js'):MathPool;
 const shuffle=x=>{x=x.slice();for(let i=x.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[x[j],x[i]]=[x[i],x[j]]}return x};
 const num=v=>String(+v.toFixed(5)).replace('.',',');
 const physics={
 vl605:(a,b)=>['Hai đầu bút trùng các vạch '+b+' cm và '+(a+b)+' cm. Bút dài bao nhiêu cm?',a,'Lấy số chỉ cuối trừ số chỉ đầu.'],
 vl643:(a,b)=>['Một thùng hàng có khối lượng '+a+' kg. Lấy g ≈ 10 N/kg. Trọng lượng của thùng là bao nhiêu N?',10*a,'P = mg.'],
 vl708:(a,b)=>['Một bạn đạp xe '+a*b+' m trong '+a+' s. Tốc độ trung bình bằng bao nhiêu m/s?',b,'v = s/t.'],
 vl813:(a,b)=>['Khối kim loại có khối lượng '+(a*b)+' g, thể tích '+a+' cm³. Tính khối lượng riêng (g/cm³).',b,'D = m/V.'],
 vl815:(a,b)=>['Lực ép vuông góc '+(100*a*b)+' N trên diện tích '+b+' m² gây áp suất bao nhiêu Pa?',100*a,'p = F/S.'],
 vl904:(a,b)=>['Một máy thực hiện công '+a*b+' kJ trong '+b+' s. Công suất trung bình bằng bao nhiêu kW?',a,'P = A/t.'],
 vl911:(a,b)=>['Đặt hiệu điện thế '+a*b+' V vào điện trở '+a+' Ω. Tính cường độ dòng điện (A).',b,'I = U/R.'],
 vl1010:(a,b)=>['Thả vật từ độ cao '+(5*a*a)+' m, g = 10 m/s². Bỏ qua sức cản. Vật chạm đất sau mấy giây?',a,'h = gt²/2, suy ra t = √(2h/g).'],
 vl1025:(a,b)=>['Vật khối lượng '+2*b+' kg chuyển động với tốc độ '+a+' m/s. Động năng bằng bao nhiêu J?',b*a*a,'Wđ = mv²/2.'],
 vl1102:(a,b)=>['Vật thực hiện '+a*b+' dao động toàn phần trong '+a+' giây. Tần số bằng bao nhiêu Hz?',b,'f = N/t.'],
 vl1108:(a,b)=>['Sóng có tần số '+a+' Hz, tốc độ '+a*b+' m/s. Bước sóng dài bao nhiêu m?',b,'λ = v/f.'],
 vl1204:(a,b)=>['Cần bao nhiêu kJ để tăng nhiệt độ '+a+' kg nước thêm '+b+' °C? Cho c = 4 200 J/(kg·K), bỏ qua hao phí.',4.2*a*b,'Q = mcΔT, chia 1 000 để đổi J ra kJ.']
 };
 function numeric([q,x,e]){
   let v=[x];for(let y of [x*2,x/2,x*1.5,x+1,x+3])if(!v.some(z=>num(z)===num(y))&&v.length<4)v.push(y);
   return [q,v.map(num),0,e+' Kết quả là '+num(x)+'.']
 }
 function young(){
  const theory=[
   ['Trong thí nghiệm Young, hai khe đóng vai trò gì?','Hai nguồn sáng kết hợp','Hai thấu kính hội tụ','Hai kính lọc màu','Hai gương phẳng','Hai khe nhận ánh sáng từ cùng một nguồn và có độ lệch pha ổn định.'],
   ['Hai khe cùng pha. Tại vân sáng trung tâm, hiệu đường đi bằng bao nhiêu?','0','λ/2','λ/4','3λ/2','Tâm màn cách đều hai khe.'],
   ['Với hai nguồn cùng pha, hiệu đường đi tại vân tối gần tâm nhất có độ lớn nào?','λ/2','λ','2λ','0','Điều kiện vân tối là độ lệch nửa nguyên lần bước sóng.'],
   ['Giữ nguyên D và a. Thay ánh sáng đỏ bằng ánh sáng tím thì khoảng vân thế nào?','Giảm','Tăng','Không đổi','Bằng 0','Bước sóng tím nhỏ hơn bước sóng đỏ, i tỉ lệ với λ.'],
   ['Đại lượng nào được gọi là khoảng vân?','Khoảng cách hai vân sáng liên tiếp','Bề rộng hai khe','Khoảng cách từ hai khe tới màn','Khoảng cách giữa một vân sáng và vân tối sát nó','Hai vân sáng liên tiếp cách nhau i.'],
   ['Trong gần đúng góc nhỏ, khoảng vân i được tính theo công thức nào?','λD/a','λa/D','aD/λ','a/(λD)','D là khoảng cách đến màn, a là khoảng cách hai khe.'],
   ['Nếu che kín một trong hai khe thì điều gì xảy ra?','Mất hệ vân giao thoa hai khe','Khoảng vân tăng gấp đôi','Màn tối hoàn toàn','Số vân sáng tăng gấp đôi','Thiếu một trong hai chùm sáng kết hợp, còn lại ánh sáng qua một khe.'],
   ['Nhúng toàn bộ hệ Young vào nước có chiết suất n > 1, giữ nguyên hình học. Khoảng vân thay đổi thế nào so với trong chân không?','Giảm n lần','Tăng n lần','Không đổi','Giảm n² lần','Bước sóng trong nước bằng λ₀/n.'],
   ['Với ánh sáng trắng và hai khe cùng pha, vân sáng chính giữa có màu gì?','Trắng','Đỏ','Tím','Vàng','Tại tâm, mọi thành phần bước sóng đều cho cực đại.'],
   ['Để có vân ổn định, hai chùm sáng cùng phương phân cực phải thỏa điều kiện nào?','Cùng tần số và hiệu pha không đổi','Chỉ cần cùng cường độ','Có hai tần số khác nhau','Pha biến thiên ngẫu nhiên độc lập','Hai chùm phải kết hợp.'],
  ].map(([q,a,b,c,d,e])=>[q,[a,b,c,d],0,e]);
  const calc=Array.from({length:10},(_,j)=>{
   const k=2+Math.floor(Math.random()*5),w=450+50*Math.floor(Math.random()*5),d=1+Math.floor(Math.random()*3),a=[.5,1,2][Math.floor(Math.random()*3)],i=w*d/(1000*a),p='Trong thí nghiệm Young, ';
   return numeric([
    [p+'λ = '+w+' nm, D = '+d+' m, a = '+num(a)+' mm. Khoảng vân bằng bao nhiêu mm?',i,'i = λD/a.'],
    [p+'i = '+num(i)+' mm. Vân sáng bậc '+k+' cách tâm bao nhiêu mm?',i*k,'x = ki.'],
    [p+'i = '+num(i)+' mm. Vân tối thứ '+k+' tính từ tâm cách tâm bao nhiêu mm?',i*(k-.5),'x = (k − 0,5)i.'],
    [p+'khoảng cách giữa '+(k+1)+' vân sáng liên tiếp (từ vân đầu đến vân cuối) là '+num(k*i)+' mm. Tính i (mm).',i,'Có '+k+' khoảng vân.'],
    [p+'i = '+num(i)+' mm. Tăng D lên '+k+' lần, giữ các yếu tố khác. Tính i mới (mm).',i*k,'i tỉ lệ thuận với D.'],
    [p+'i = '+num(k*i)+' mm. Tăng khoảng cách hai khe lên '+k+' lần, giữ các yếu tố khác. Tính i mới (mm).',i,'i tỉ lệ nghịch với a.'],
    [p+'i = '+num(i)+' mm. Khoảng cách giữa hai vân sáng bậc '+k+' ở hai phía của tâm bằng bao nhiêu mm?',2*k*i,'Khoảng cách bằng 2ki.'],
    [p+'i = '+num(i)+' mm, a = '+num(a)+' mm, D = '+d+' m. Bước sóng bằng bao nhiêu nm?',w,'λ = ia/D, chú ý đổi đơn vị.'],
    [p+'λ = '+w+' nm. Hiệu đường đi tại vân sáng bậc '+k+' có độ lớn bao nhiêu nm?',k*w,'Δd = kλ.'],
    [p+'i = '+num(i)+' mm, λ = '+w+' nm, D = '+d+' m. Khoảng cách hai khe bằng bao nhiêu mm?',a,'a = λD/i.']
   ][j])
  });
  return [...theory,...calc]
 }
 function deck(pool,count=20){
  if(!Array.isArray(pool)||pool.length<count)throw Error('Chưa đủ câu cho bài này.');
  return shuffle(pool).slice(0,count).map(([q,options,c,e,graph])=>{const map=shuffle(options.map((v,i)=>i));return {q,o:map.map(i=>options[i]),c:map.indexOf(c),e,graph}})
 }
 function bank(k){
  if(k==='young')return deck(young().concat(web.site_sas_p2));
  if(Object.hasOwn(web,k)&&!Object.hasOwn(physics,k))return deck(web[k],web[k].length);
  if(Object.hasOwn(math,k))return deck(math[k]);
  if(!Object.hasOwn(physics,k))throw Error('Bài này cần AI. Hãy chọn bài có bộ câu hỏi sẵn.');
  const pool=[];for(let a=2;a<=24;a++)for(let b=2;b<=9;b++)pool.push(numeric(physics[k](a,b)));
  return shuffle([...deck([...new Map(shuffle(pool).map(t=>[t[0],t])).values()]),...deck(web[k],web[k].length)])
 }
 const HP=370;
 const has=k=>Object.hasOwn(web,k)||k==='young'||Object.hasOwn(physics,k)||Object.hasOwn(math,k);
 const norm=q=>q.normalize('NFC').toLowerCase().replace(/[\s$?.,;:!]+/g,'');
 function player(name,skin){return {name,skin,streak:0,hits:0,level:1,hp:HP,total:0}}
 // The front of the queue is the live question. The absolute round keeps growing.
 function supply(r,items,origin){
  const prev=new Set([...r.history,...r.deck].map(v=>norm(v.q)));
  const fresh=[],again=[];
  for(const x of items){
   const k=norm(x.q);
   (prev.has(k)?again:fresh).push({...x,origin});prev.add(k)
  }
  if(origin==='ai'&&!fresh.length)return false;
  r.deck.push(...fresh);
  if(origin!=='ai'&&fresh.length<4){
   const recent=new Set([...r.history.slice(-Math.min(5,Math.max(1,items.length-1))),...r.deck].map(v=>norm(v.q)));
   r.deck.push(...again.filter(x=>!recent.has(norm(x.q))))
  }
  return fresh.length>0
 }
 function reserve(r){
  if(has(r.lesson)){
   const batch=bank(r.lesson);
   supply(r,batch,r.source==='smart'?'smart':'bank');
   if(!r.deck.length)r.deck.push(...batch.filter(t=>norm(t.q)!==norm(r.history.at(-1)?.q)).map(t=>({...t,origin:'bank'})));
  }
  else {
   const pool=r.history.map(({q,o,c,e})=>[q,o,c,e]);
   if(pool.length)supply(r,deck(pool,pool.length),'review')
  }
 }
 function needs(r,now){
  return r.source==='ai'&&['ask','reveal','loading'].includes(r.phase)&&
   r.deck.length<=4&&!r.players.some(p=>p.hp===0)&&!(r.lease?.until>now)&&!(r.retry>now)
 }
 // Train a two-class multinomial Naive Bayes model on the current match.
 // Only rank remaining questions of this lesson. No pupil data is persisted.
 function rankNext(r){
  if(!r.history.length||r.deck.length<2)return;
  const features=q=>{
    const terms=(q.q+' '+q.e).toLowerCase().match(/[\p{L}]{2,}|[=λπω²³Δ√]/gu)||[];
    const set=new Set(terms);
    for(let i=1;i<terms.length;i++)set.add(terms[i-1]+' '+terms[i]);
    return [...set]
  };
  const total=[0,0],vocab=new Set(),counts=[new Map(),new Map()];
  for(const row of r.history){
   const errors=r.bot?row.picks[0]!==row.c:row.picks.some(x=>x!==row.c);
   const cl=Number(errors);
   for(const w of features(row)){
    vocab.add(w);counts[cl].set(w,(counts[cl].get(w)||0)+1);total[cl]++
   }
  }
  if(!total[1])return;
  const score=q=>{
   let value=0;
   for(const term of features(q)){
    if(!vocab.has(term))continue;
    const prob=i=>((counts[i].get(term)||0)+1)/(total[i]+vocab.size);
    value+=Math.log(prob(1)/prob(0))
   }
   return value
  };
  const scores=r.deck.map(score);
  const i=scores.indexOf(Math.max(...scores));
  if(i>0)r.deck.unshift(...r.deck.splice(i,1))
 }


 function ask(r,now){
  if(!r.deck.length&&(r.source!=='ai'||r.retry>now))reserve(r);
  if(!r.deck.length){r.phase='loading';r.until=0;return}
  if(r.source==='smart')rankNext(r);
  r.phase='ask';r.until=now+40000;
  if(r.bot)r.botAt=now+1200+Math.floor(Math.random()*2200)
 }
 function tick(r,now){
  if(r.phase==='loading'){ask(r,now);return}
  if(r.phase==='ask'&&r.bot&&r.picks[1]===null&&now>=r.botAt){
   const c=r.deck[0].c;r.picks[1]=Math.random()<.65?c:(c+1+Math.floor(Math.random()*3))%4
  }
  if(r.phase==='ask'&&(r.picks.every(x=>x!==null)||now>=r.until)){
   const q=r.deck[0];
   const damage=r.players.map((p,i)=>{
    if(r.picks[i]!==q.c){p.streak=0;return 0}
    p.hits++;p.streak++;
    if(p.streak%5===0)p.level++;
    return Math.min(5+5*p.level,r.players[1-i].hp)
   });
   r.players.forEach((p,i)=>{p.hp-=damage[1-i];p.total+=damage[i]});
   r.history.push({...q,picks:[...r.picks],n:r.round+1});
   if(r.history.length>100)r.history.shift();
   r.damage=damage;r.phase='reveal';r.until=now+5500;
  }else if(r.phase==='reveal'&&now>=r.until){
   if(r.players.some(p=>p.hp===0)){r.phase='end';r.until=0}
   else{r.deck.shift();r.round++;r.picks=[null,null];ask(r,now)}
  }
 }
 function start(r,now){r.history=[];r.round=0;r.picks=[null,null];ask(r,now)}
 function view(r,me,now){
  const q=r.deck[0],open=r.phase==='reveal'||r.phase==='end';
  return {code:r.code,lesson:r.lesson,source:r.source,bot:!!r.bot,players:r.players.map(p=>({...p})),phase:r.phase,me,now,until:r.until,round:r.round,
   needsBatch:needs(r,now),origin:q?.origin||r.source,provider:r.provider,
   question:q&&['ask','reveal'].includes(r.phase)?(open?q:{q:q.q,o:q.o,graph:q.graph}):undefined,
   ready:r.picks?.map(x=>x!==null),picks:r.picks?.map((x,i)=>open||i===me?x:null),damage:open?r.damage:null,
   review:r.phase==='end'?r.history.map(({picks,...x})=>({...x,pick:picks[me]})):undefined}
 }
 return {HP,bank,deck,start,tick,view,player,has,supply,needs,norm}
})();
if(typeof module!=='undefined')module.exports=Duel;
