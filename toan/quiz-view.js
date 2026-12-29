/* V37 • Quiz illustrations. The renderer only receives the stem and its topic.
   Diagram data supplied by the question author takes precedence. */
window.QuizView=(()=>{
 'use strict';
 const item=id=>document.getElementById(id);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)');
 const svg=(name)=>'<svg class="ic" aria-hidden="true"><use href="#i-'+name+'"/></svg>';
 const heart=on=>'<svg width="24" height="23" viewBox="0 0 26 25" aria-hidden="true" class="'+(on?'q-alive':'q-lost')+'"><path d="M13 23S1.7 16 1.7 9A6.2 6.2 0 0 1 13 5a6.2 6.2 0 0 1 11.3 4C24.3 16 13 23 13 23Z" fill="currentColor" stroke-width="1.65" stroke="#472346"/><path d="M5.7 9c0-1.5.7-2.4 2-2.9" stroke="white" stroke-width="2.4" stroke-linecap="round"/></svg>';
 const PI=Math.PI,TAU=2*PI,{sin,cos,abs,sqrt}=Math,clamp=(n,a=0,b=1)=>Math.min(b,Math.max(a,n));
 const letters='ABCDEF';
 const pink='#ff7597',sun='#ffda61',teal='#4ae5d8',ice='#8ad8ff',lilac='#b69dff',white='#f6f6ff',grey='#8394bf',night='#101c38',blue='#6574ff';
 const palettes={gold:['#fffade','#ffd04d','#eb7732','#a13b47'],red:['#fff1e7','#ff867d','#ef4266','#942681'],mint:['#e8fffe','#56f2de','#12b5c5','#18539c'],purple:['#faf1ff','#b19cff','#6756ec','#382789'],sky:['#f6ffff','#68d9ff','#3570ef','#4830a4'],metal:['#ffffff','#c4ddf0','#789ac6','#384668']};

 function scene(part,q){
   const e=MathBook.find(t=>t.id===q.ref);
   return e&&Array.isArray(q.options)&&Array.isArray(q.model)&&e.qs.some(x=>x.question===q.question&&JSON.stringify(x.model)===JSON.stringify(q.model))?{key:e.kind,title:e.name,data:q.model,id:e.id,stem:q.question,result:q.options[q.correct]}:null
 }
 function paint(g,S,u,solved=false){
   if(!S)return;
   const k=S.key,[a,b,c,d,e]=S.data,has=(...t)=>t.includes(k),f=(1-cos(u*TAU))/2;
   const col='#48e6d2',y='#ffda63',p='#ff729e',w='#dfe7ff',l='#aa98ff',grid='#7485b0',bg='#121d3e';
   g.setTransform(g.canvas.width/520,0,0,g.canvas.height/284,0,0);g.clearRect(0,0,520,284);g.lineCap='round';g.lineJoin='round';
   function path(pts,border=col,fill='',width=3,dash=[]){g.beginPath();for(const [x,v] of pts)g.lineTo(x,v);if(fill){g.closePath();g.fillStyle=fill;g.fill()}if(border){g.strokeStyle=border;g.lineWidth=width;g.setLineDash(dash);g.stroke();g.setLineDash([])}}
   const seg=(x,b,X,B,color=grid,width=2,dash=[])=>path([[x,b],[X,B]],color,null,width,dash);
   const seq=(N,h)=>Array.from({length:N+1},(_,i)=>h(i/N));
   const txt=(s,x,b,co=w,size=19)=>{g.fillStyle=co;g.textAlign='center';g.textBaseline='middle';g.font='750 '+size+'px "Be Vietnam Pro", sans-serif';g.fillText(String(s),x,b,420)};
   const dot=(x,b,C=y,r=6)=>{g.beginPath();g.arc(x,b,r,0,TAU);g.fillStyle=C;g.fill()};
   function ring(x,b,r,z=col,fill='',h=r){path(seq(96,j=>[x+r*cos(TAU*j),b+h*sin(TAU*j)]),z,fill)}
   function arrow(x,b,X,B,C){seg(x,b,X,B,C,3);const t=Math.atan2(B-b,X-x);path([-.5,.5].map(j=>[X-12*cos(t+j),B-12*sin(t+j)]).concat([[X,B]]),C,C)}
   const id=S.id||'';
   function tokens(left,right,op='=',label=''){
      const v=7*f;
      for(let i of [0,1]){
        let x=136+i*248,h=137+(i?1:-1)*v;
        ring(x,h,92,i?l:col,'#223055',53);
        txt(i?right:left,x,h,w,Math.min(26,160/Math.max(1,String(i?right:left).length)))
      }
      txt(op,260,137,y,33);if(label)txt(label,260,239,l,17)
   }
   if(id==='toan7_c1p1'){
     tokens('−'+a+' / '+c,S.data[3]+' / '+c,':','Đổi phép chia thành phép nhân với nghịch đảo')
   }else if(k==='power'&&id==='toan6_c1p1'){
     const first=S.stem.startsWith('Tính');
     if(first){
       const step=370/b;
       for(let i=0;i<b;i++){
         const x=260+(i-(b-1)/2)*step;
         if(i)txt('×',x-step/2,142,l,21);
         const hot=i===Math.min(b-1,Math.floor(u*b));
         ring(x,142,Math.min(40,step/3),hot?y:col,'#273665');
         txt(a,x,142,hot?y:w,27)
       }
       txt(b+' thừa số bằng '+a,260,226,l)
     }else{
       const op=S.stem.includes('·')?'×':':',j=S.stem.match(/(?:·|:)\s*\d+\^\{(\d+)\}/)?.[1];
       tokens(a+'^'+b+' '+op+' '+a+'^'+j,a+'ⁿ','=','Cùng cơ số '+a)
     }
   }else if(id==='toan8_c1p1'){
     tokens('x^'+a+' · x^'+b,'x^('+a+' + '+b+')','=','Phần biến của tích')
   }else if(id==='toan9_c2p2'){
     tokens('√('+2*a*a+')','√('+2*b*b+')','+','Tách thừa số chính phương')
   }else if(id==='toan11_c4p1'){
     const t=Math.pow(a,b);tokens('log'+String(a).replace(/\d/g,x=>'₀₁₂₃₄₅₆₇₈₉'[x])+' '+t+' = x',a+'ˣ = '+t,'⇔','Định nghĩa lôgarit')
   }else if(k==='balance'){
     if(id==='toan7_c4p1')tokens('x / '+a,b+' / '+c,'=','Tỉ lệ thức');
     else if(id==='toan8_c2p2')tokens(a+'² − '+b+'²','('+a+' − '+b+')('+a+' + '+b+')');
     else{tokens(a+'x + '+b,c);seg(74,200,446,200,col,4);path([[227,241],[260,200],[293,241]],l,'#aa98ff55')}
   }else if(id==='toan8_c2p1'){
     const op=S.stem.includes('−')?'−':'+';
     tokens('('+a+'x '+op+' '+b+')²','('+a+'x)² '+op+' … + '+b+'²','=','Xác định hạng tử chứa x')
   }else if(id==='toan8_c1p2'){
     const X=285,Y=153;
     path([[110,60],[410,60],[410,244],[110,244],[110,60]],col,'#48e6d229');
     seg(X,60,X,244,l,3);seg(110,Y,410,Y,l,3);
     txt('x',192,37);txt(a,349,37);txt('x',83,105);txt(b,83,203);
     for(const [i,t] of ['x²',a+'x',b+'x',a+' × '+b].entries())if(i<=u*4)txt(t,i%2?348:195,i<2?107:201,y)
   }else if(k==='angle'&&c===1){
     const rad=a*PI/180,dx=sin(rad),dy=-cos(rad);
     for(const t of [-56,56]){
       const x=260+dy*t,Y=142+dx*t;
       seg(50,Y,470,Y,col,3);
       path(seq(30,v=>[x+35*cos(rad*v),Y-35*sin(rad*v)]),p);
       txt(t<0?a+'°':'?',x+66*cos(rad*.5),Y-66*sin(rad*.5),w,17)
     }
     const length=Math.min(125/dx,213/(abs(dy)||1));
     seg(260+dy*length,142+dx*length,260-dy*length,142-dx*length,l,3);dot(260-dy*(2*f-1)*length,142-dx*(2*f-1)*length)
   }else if(k==='angle'&&c===2){
     const dx=135*cos(a*PI/180),dy=135*sin(a*PI/180),x=167-dx/2,y0=142+dy/2;
     const pts=[[x,y0],[x+186,y0],[x+186+dx,y0-dy],[x+dx,y0-dy]];
     path([...pts,pts[0]],col,'#48e6d229');
     pts.forEach(([X,Y],j)=>txt('ABCD'[j],X,Y+(j>1?-20:20)));
     txt(a+'°',x-28,y0-12,y);dot(x+186*f,y0)
   }else if(has('func','area','sin','system','tangent')){
    const inv=d==='inv',limit=d==='limit',exp=d==='exp',sinus=k==='sin',system=k==='system',area=k==='area';
    const point=typeof d==='number'?d:0;
    const fn=x=>inv?c/x:limit?(a*x+b)/(c*x+1):exp?a**x:sinus?a*(c?sin(b*x):cos(b*x)):system?a-x:a*x*x+b*x+c;
    const second=x=>x-b,center=a?-b/(2*a):0;
    let left=-5,right=5;
    if(inv||limit){left=0;right=10}
    else if(sinus){left=-TAU/b;right=-left}
    else if(exp){left=-1;right=2}
    else if(system){left=-1;right=a+1}
    else if(area){left=-.3;right=point*1.1}
    else if(a){const margin=Math.max(2,sqrt(abs(center*center-c/a))*1.25);left=Math.min(center-margin,-1,point-1);right=Math.max(center+margin,1,point+1)}
    else if(b){left=Math.min(-2,-c/b-2,point-2);right=Math.max(3,-c/b+2,point+2)}
    const xx=t=>left+t*(right-left),samples=seq(160,j=>fn(xx(j))).filter(Number.isFinite);
    let min=Math.min(0,...samples),max=Math.max(0,...samples);
    if(inv)max=c*1.2;
    if(system){min=Math.min(min,second(left));max=Math.max(max,second(right))}
    const X=x=>55+(x-left)*410/(right-left),Y=v=>221-(v-min)*178/(max-min||1);
    for(let i=0;i<9;i++)seg(55+51*i,30,55+51*i,238,'#ffffff16',1);
    for(let i=0;i<6;i++)seg(44,43+35*i,465,43+35*i,'#ffffff16',1);
    arrow(36,Y(0),482,Y(0),grid);arrow(X(0),239,X(0),19,grid);txt('x',491,Y(0)+8);txt('y',X(0)-16,21);
    g.save();g.beginPath();g.rect(42,21,428,217);g.clip();
    const loc=j=>[X(xx(j)),Y(fn(xx(j)))];
    if(area)path([[X(0),Y(0)],...seq(72,t=>[X(point*f*t),Y(fn(point*f*t))]),[X(point*f),Y(0)]],null,'#9079ff77');
    if(system)path(seq(120,t=>[X(xx(t)),Y(second(xx(t)))]),p);
    path(seq(240,t=>loc(inv?.001+.999*t:t)),col,'',3.5);
    const t0=solved&&typeof d==='number'?d:area?point*f:xx(inv?.1+.9*f:f);
    if(k==='tangent'){const slope=2*a*t0+b;path([left,right].map(x=>[X(x),Y(fn(t0)+slope*(x-t0))]),p)}
    seg(X(t0),Y(0),X(t0),Y(fn(t0)),y,2,[5,6]);dot(X(t0),Y(fn(t0)));g.restore();
    if(area){txt('0',X(0),250);txt(point,X(point),250)}
    if(sinus&&solved)txt('2π / '+b,406,257,l,17);
   }else if(has('tri','angles','similar','rect')){
     let A=[122,221],B=[397,221],C=[122,55];
     if(k==='angles'){
       const i=a*PI/180,j=b*PI/180;
       const t=b?sin(j)/sin(i+j):c/d,x=t*cos(i),h=t*sin(i),sz=Math.min(314/Math.max(1,x),176/h);
       A=[260-sz*Math.max(1,x)/2,224];B=[A[0]+sz,224];C=[A[0]+sz*x,224-sz*h];
       txt(a+'°',A[0]-23,240,y);if(b)txt(b+'°',B[0]+19,240,y)
     }
     if(has('rect','tri')){
       const sx=Math.min(316/a,174/b),width=Math.max(48,sx*a),height=Math.max(25,sx*b);
       A=[260-width/2,142+height/2];B=[260+width/2,A[1]];C=[A[0],142-height/2];
       txt(a,260,A[1]+21);txt(b,A[0]-26,142);
       if(c)txt(c,C[0]+width*c/a/2,C[1]-20);
     }
     let P=[A,B,...(k==='rect'||k==='tri'&&c?[[k==='rect'?B[0]:A[0]+(B[0]-A[0])*c/a,C[1]]]:[]),C,A];
     if(k==='similar'){
       A=[211,38];B=[76,235];C=[443,235];P=[A,B,C,A];
       const pt=X=>A.map((z,j)=>z+(X[j]-z)/c),M=pt(B),N=pt(C);
       path([M,N],p);[A,B,C,M,N].forEach(([x,v],j)=>txt((d?'SABMN':'ABCMN')[j],x+(j===3?-16:j===4?16:0),v+(j===0?-17:j<3?21:0)))
     }
     path(P,col,'#57d4f42b');
     const z=u*(P.length-1),j=Math.min(P.length-2,Math.floor(z));dot(...P[j].map((x,i)=>x+(z-j)*(P[j+1][i]-x)));
   }else if(has('circle','fraction','angle','sphere')){
     const angle=k==='circle'?Math.min(b,360):k==='angle'?a:has('sphere')?360:360*Math.min(a/c,1);
     if(k==='angle'){
       let x=b===90?171:259,yy=217;
       for(let h of [0,b,a])seg(x,yy,x+165*cos(h*PI/180),yy-165*sin(h*PI/180),h===a?y:col,4);
       path(seq(32,t=>[x+65*cos(t*angle*PI/180),yy-65*sin(t*angle*PI/180)]),p);
       txt(a+'°',x+102*cos(angle*PI/360),yy-102*sin(angle*PI/360),w);
       dot(x+165*f*cos(a*PI/180),yy-165*f*sin(a*PI/180));
     }else{
       ring(260,139,100,l,'#7671ff29');const arc=t=>[260+100*cos(t*angle*PI/180),139-100*sin(t*angle*PI/180)];
       if(k==='sphere'){ring(260,139,100,col,'',26);ring(260,139,6+86*abs(cos(TAU*u)),p,'',100)}
       else path([[260,139],...seq(96,arc)],col,'#1ad8c456');
       if(k==='fraction'&&b)path([[260,139],...seq(72,t=>arc(1+t*b/a))],p,'#ff639066');
       if(k==='circle'&&!a)path([arc(0),[160,139],arc(1)],y);
       dot(...arc(f));dot(260,139,w,4);
       if(k==='circle'&&a&&b<360)txt('r = '+a,422,140);
       if(k==='fraction')txt(a+' / '+c,421,140)
     }
   }else if(has('bars','series','chance')){
     const bars=has('series')?seq(c-1,j=>d?a*b**Math.round(j*(c-1)):a+b*Math.round(j*(c-1))):S.data;
     const m=Math.max(...bars),step=382/bars.length;seg(55,233,467,233);
     bars.forEach((n,i)=>{const x=69+step*(i+.5),h=164*n/m;
       const co=[col,l,p,y][i%4];g.fillStyle=co+'88';g.fillRect(x-step*.29,232-h,step*.58,h);seg(x-step*.29,232-h,x+step*.29,232-h,co,4);
       if(!has('series')||!i||solved)txt(n,x,214-h,w,17);
       if(has('series'))txt('u'+(i+1),x,253,grid,15);
       if(i===Math.min(bars.length-1,Math.floor(u*bars.length)))dot(x,232-h,y,5)
     })
   }else if(has('box','pyramid','cylinder','plane')){
     if(has('cylinder')){
       const h=c?105:0;ring(260,210,112,col,'#62edc428',32);
       if(c)ring(260,65,112,l,'#a485ff33',32);
       for(let j of [-1,1])seg(260+112*j,210,260+h*j,65,l,3);
       seg(260,65,260,210,y,2,[6,6]);txt(b,236,140);txt(a,320,230);seg(260,210,372,210,col);dot(260+112*cos(u*TAU),210+32*sin(u*TAU))
     }else{
       const pos=(x,z,h=0)=>[260+85*(x*cos(u*TAU)-z*sin(u*TAU)),200+32*(x*sin(u*TAU)+z*cos(u*TAU))-h];
       const base=c===1&&k==='pyramid'?[[-1,-1],[1,-1],[-1,1]]:[[-1,-1],[1,-1],[1,1],[-1,1]],pts=base.map(j=>pos(...j)),top=base.map(j=>pos(...j,123)),tip=c===1&&k==='pyramid'?top[0]:[260,35];
       path(pts,col,'#48e6d233');
       if(k==='box')path(top,l,'#ad87ff4a');
       if(k!=='plane')pts.forEach((v,j)=>path([v,k==='box'?top[j]:tip],l));
       if(k==='pyramid'){path([tip,c?pts[0]:[260,200]],y);dot(...tip)}
       if(k==='plane')arrow(260,200,317,34,y);
       if(k==='box')txt(a+' × '+b+' × '+c,260,266);
     }
   }else if(has('vector','vector3')){
     const xy=(x,m,z=0)=>[200+scale*(x-.58*z),149-scale*(m-.4*z)];
     const scale=96/Math.max(1,...S.data.map(abs));arrow(56,149,464,149,grid);arrow(200,248,200,28,grid);
     if(k==='vector3')arrow(344,49,61,245,grid);
     const vec=(arr,C)=>{const [x,b]=xy(...arr);arrow(200,149,x,b,C);dot(200+(x-200)*f,149+(b-149)*f,C)};
     vec(k==='vector'?[a,b]:[a,b,c],col);if(d!=null)vec(k==='vector'?[c,d]:S.data.slice(3),p)
   }else if(k==='venn'){
     ring(198,142,106,col,'#3ae6b42b');ring(322,142,106,l,'#9877ff44');
     txt('A',113,49,col);txt('B',407,49,l);txt(a??'·',153,142);txt(c,365,142);txt(b,260,142,y,20+6*f)
   }else if(k==='tree'){
     for(const j of [-1,1]){const Y=142+63*j;path([[74,142],[232,Y],[425,Y-37]],col);path([[232,Y],[425,Y+37]],l);dot(232,Y,y);txt('½',144,Y-14);txt((j<0?a:b)+'/20',316,Y-39);dot(232+193*f,Y-37*f,p)}
   }else if(has('line','segment')){
     const z=k==='segment'?0:a,L=Math.min(z,z+b,0),H=Math.max(z,z+b,a+b,1),X=x=>58+398*(x-L)/(H-L);
     seg(38,146,482,146,grid);const vals=k==='segment'?[0,a,a+b]:[z,z+b];
     vals.forEach((v,j)=>{seg(X(v),136,X(v),156,col,3);txt(k==='segment'?'AMB'[j]:j&&!solved?'?':v,X(v),j%2?183:112)});
     const x=X(z+(k==='segment'?a+b:b)*f);seg(X(z),146,x,146,l,5);dot(x,146)
   }else if(k==='dots'){
     for(let j=0;j<2;j++){const n=j?b:a;txt(n,69,98+91*j);
       const cols=Math.max(12,Math.ceil(n/4)),step=361/cols;for(let i=0;i<n;i++)dot(110+i%cols*step,74+Math.floor(i/cols)*17+91*j,i/n<=f?j?l:col:grid,Math.min(6,step*.34))}
   }else{
     tokens(a,b,'·',S.title)
   }
 }
 let records=[],raf=0,last=0,now=.11,rate=1,moving=!reduce.matches,revealed=false,active=null,seen=true;
 const panel=item('quizScreen'),body=item('qBody'),view=item('labVisualCard'),canvas=item('expCanvas'),g=canvas.getContext('2d');
 function caption(){
   const b=item('qPlay'),label=moving?'Dừng hình':'Chạy hình';
   b.innerHTML=svg(moving?'pause':'play');b.title=label;b.setAttribute('aria-label',label);
   item('qSpeed').textContent=(rate+'').replace('.',',')+'×';
   item('qSpeed').setAttribute('aria-label','Tốc độ hình minh họa '+rate+' lần')
 }
 function reDraw(){
   if(!active||active.key==='graph')return;
   paint(g,active,now,revealed);
   const f=Math.round(1000*now);
   item('qSeek').value=f;item('qSeek').style.setProperty('--fill',f/10+'%')
 }
 function tick(ms){
   if(!last)last=ms;
   const dt=ms-last;
   if(dt>=33){now=(now+Math.min(dt,100)*rate/5600)%1;last=ms;reDraw()}
   raf=requestAnimationFrame(tick)
 }
 function play(){
   cancelAnimationFrame(raf);last=0;
   if(!moving||!active||active.key==='graph'||!seen||document.hidden||!item('wrongAiModal').classList.contains('hidden')||body.classList.contains('q-fold'))return;
   raf=requestAnimationFrame(tick)
 }
 function stop(){active=null;play()}
 if(window.IntersectionObserver)new IntersectionObserver(([e])=>{seen=e.isIntersecting;play()}).observe(view);
 document.addEventListener('visibilitychange',play);
 reduce.addEventListener?.('change',()=>{moving=!reduce.matches;caption();play()});
 item('qPlay').onclick=()=>{moving=!moving;caption();play()};
 item('qRewind').onclick=()=>{now=0;reDraw()};
 item('qSeek').oninput=e=>{now=+e.target.value/1000;moving=false;reDraw();caption();play()};
 item('qSpeed').onclick=()=>{rate=rate===1?.5:rate===.5?.25:1;caption()};
 function size(on){
   body.classList.toggle('q-large',on);
   const frame=item('graphCard');
   if(active?.key==='graph'){
     if(!on)frame.scrollLeft=0;
     item('qGraphHint').textContent=on&&frame.scrollWidth>frame.clientWidth+1?'Vuốt ngang để xem toàn bộ đồ thị':'Hình trong đề bài'
   }
   const label=on?'Thu nhỏ':'Phóng to';
   const btn=item('qZoom');btn.innerHTML=svg(on?'minimize':'maximize');btn.setAttribute('aria-label',label+' minh họa');btn.title=label
 }
 item('qZoom').onclick=()=>{size(!body.classList.contains('q-large'));view.scrollIntoView({block:'nearest'})};
 const fold=document.createElement('button');
 fold.className='q-foldBtn';fold.type='button';item('qScene').prepend(fold);
 function folded(on){
   body.classList.toggle('q-fold',on);fold.textContent=on?'Mở hình minh họa':'Ẩn hình';fold.setAttribute('aria-expanded',String(!on));play()
 }
 fold.onclick=()=>folded(!body.classList.contains('q-fold'));
 matchMedia('(max-width:800px)').addEventListener?.('change',()=>{folded(false);size(false)});
 function sound(){const b=item('qMute');b.innerHTML=svg(isMuted?'volume-off':'volume-2');b.title=isMuted?'Bật âm thanh':'Tắt âm thanh';b.setAttribute('aria-label',b.title)}
 item('qMute').onclick=()=>{item('muteBtn').click();sound()};
 item('qPick').onclick=()=>item('homeNavBtn').click();
 function reset(){
   records=[];item('qRecap').replaceChildren();sound();
   item('qSteps').innerHTML=activeQuestions.map(()=>'<i></i>').join('');
   item('qSteps').style.setProperty('--n',activeQuestions.length)
 }
 function moves(el,frames,ms=240){
   if(reduce.matches||!el.animate)return;
   el.animate(frames,{duration:ms,easing:'ease-out'})
 }
 function load(part,q,review,diff){
   stop();revealed=false;now=.11;
   const s=active=scene(part,q),isGraph=s.key==='graph';
   const badge=item('diffTimeBadge');
   item('questionText').classList.toggle('q-long',q.question.length>115);
   badge.dataset.d=review?'free':'easy';
   badge.textContent=review?'Không đếm ngược':isWrongReviewMode?'Ôn lại':'Luyện tập';
   panel.classList.remove('q-done','q-right','q-alert');
   const p=getSelectedPart();
   item('quizPartBadge').textContent=isWrongReviewMode?'Ôn câu hay sai':p.demo?p.title:'Lớp '+p.grade+'   /   '+lessonTitle(p.title);
   item('qSteps').childNodes.forEach((e,j)=>e.className=j===currentIndex?'here':records[j]?(records[j].ok?'hit':'miss'):'');
   item('expLabel').textContent=isGraph?s.title:'Minh họa · '+s.title;
   canvas.setAttribute('aria-label','Minh họa '+s.title.toLowerCase()+' · '+(q.topic||''));
   view.classList.toggle('q-plot',isGraph);item('expCanvasWrap').hidden=isGraph;
   item('qFact').hidden=true;item('qFact').replaceChildren();
   size(false);folded(false);caption();reDraw();play();
   TexView.hydrate(item('questionText'));TexView.hydrate(item('optionsContainer'));
   item('questionText').focus({preventScroll:true});
   moves(body,[{opacity:.45,transform:'translateY(5px)'},{opacity:1,transform:'none'}],210)
 }
 function answer(q,pick){
   revealed=true;item('expLabel').textContent=active.title;
   const ok=q.correct===pick;
   const lesson=MathBook.find(t=>t.id===active.id);
   if(lesson){item('qFact').hidden=false;item('qFact').innerHTML='<details open><summary>Ghi nhớ '+svg('chevron-down')+'</summary><p>'+escapeHtml(lesson.rule)+'</p></details>'}
   const {pool,...still}=active;records.push({ok,q,pick,s:still});
   panel.classList.add('q-done');panel.classList.toggle('q-right',ok);
   item('qSteps').children[currentIndex].className=ok?'hit':'miss';
   const title=item('feedbackTitle');
   title.textContent=title.textContent.replace(/^[🎉✅❌⏰ ]+/u,'');
   if(!ok)title.textContent=pick<0?'Hết giờ · Đáp án '+letters[q.correct]:'Chưa đúng · Đáp án '+letters[q.correct];
   TexView.hydrate(item('feedbackExplain'));
   const btn=item('nextBtn');btn.innerHTML=escapeHtml(btn.textContent)+svg('chevron-right');
   reDraw();play();
   moves(ok?item('scoreText'):item('livesDisplay'),[{transform:'scale(1)'},{transform:'scale(1.22)'},{transform:'scale(1)'}]);
   moves(item('feedbackBox'),[{transform:'translateY(8px)',opacity:0},{transform:'translateY(0)',opacity:1}]);
   if(!wrongAiLockActive)revealFeedback()
 }
 function revealFeedback(){
   requestAnimationFrame(()=>{
     if(!revealed||panel.classList.contains('hidden'))return;
     const el=document.querySelector('#feedbackBox .q-verdict');
     if(el.getBoundingClientRect().bottom>innerHeight)el.scrollIntoView({block:'nearest'})
   })
 }
 function review(){
   folded(false);
   view.scrollIntoView({block:'center'});
   item('nextBtn').focus({preventScroll:true})
 }
 function recap(){
   stop();const el=item('qRecap');el.replaceChildren();
   if(!records.length)return;
   const h=document.createElement('h3');h.textContent='Xem lại từng câu';el.append(h);
   const list=document.createElement('div');list.className='q-history';el.append(list);
   const area=document.createElement('div');area.className='q-detail';el.append(area);
   function inspect(i){
     const {q,ok,pick,s}=records[i];
     Array.from(list.children).forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
     area.innerHTML='<b>'+escapeHtml(q.question)+'</b><div class="q-read">'+(!ok?'<span>'+(pick<0?'Hết giờ':'Đã chọn '+letters[pick]+'. '+escapeHtml(q.options[pick]))+'</span>':'')+'<strong>Đáp án '+letters[q.correct]+'. '+escapeHtml(q.options[q.correct])+'</strong></div><p>'+escapeHtml(q.explanation||'')+'</p>';
     TexView.hydrate(area);
     if(s.key==='graph'){
       renderQuestionGraph(q.graph);const d=document.createElement('canvas');d.width=1120;d.height=410;d.getContext('2d').drawImage(item('questionGraphCanvas'),0,0);area.firstChild.after(d)
     }else attachReplay(area,s)
   }
   records.forEach(({ok},i)=>{
     const b=document.createElement('button');b.textContent=(i+1)+(ok?' ✓':' ×');b.className=ok?'good':'bad';
     b.setAttribute('aria-label','Câu '+(i+1)+(ok?' đúng':' sai'));b.onclick=()=>inspect(i);list.append(b)
   });
   inspect(Math.max(0,records.findIndex(v=>!v.ok)))
 }
 function attachReplay(parent,s){
   const d=document.createElement('details');d.className='q-replay';
   d.innerHTML='<summary>'+svg('activity')+' Xem minh họa'+svg('chevron-down')+'</summary><canvas width="1040" height="568"></canvas><input type="range" aria-label="Tua minh họa" min="0" max="1000" value="110">';
   parent.append(d);
   const slider=d.querySelector('input'),g=d.querySelector('canvas').getContext('2d');
   const draw=()=>paint(g,s,+slider.value/1000,true);
   slider.oninput=draw;d.ontoggle=()=>{if(d.open)draw()}
 }
 function paper(dialog,q,i,graded){
   const main=dialog.querySelector('.tq-main');
   if(dialog.dataset.n!==String(i))moves(main,[{opacity:.6,transform:'translateY(4px)'},{opacity:1,transform:'none'}]);
   dialog.dataset.n=i;dialog.classList.toggle('q-graded',graded);
   for(const b of main.querySelectorAll('.tq-choice')){
     b.dataset.letter=letters[+b.dataset.pick]||String(+b.dataset.pick+1);
      const text=document.createElement('span');text.className='tq-label';
      text.append(...b.childNodes);b.append(text);
     if(graded)b.classList.toggle('q-correct',+b.dataset.pick===q.correct)
   }
   if(graded&&!q.figure){
     const s=scene({},q,true);if(s&&s.key!=='graph')attachReplay(main,s)
   }
 }
 return {paint,scene,reset,load,answer,recap,stop,review,heart,sound,paper,clearPaper:dialog=>dialog.remove()}
})();
