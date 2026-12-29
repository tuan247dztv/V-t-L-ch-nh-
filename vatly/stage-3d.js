/* Interactive perspective models. All coordinates are in world units.
   Pre-lit sphere textures and depth-sorted tube segments keep the renderer
   independent of GPU support, external libraries and network access. */
(() => {
  const canvas=ui('hero3dCanvas'), ctx=canvas.getContext('2d');
  const stage=ui('hero3dStage'), choice=ui('modelChoice'), zoom=ui('zoomModel');
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const touch=matchMedia('(pointer: coarse)');
  const {sin,cos,PI,sqrt,hypot}=Math, TAU=2*PI;
  const colors={
    pink:['#ffbfd0','#ff527e','#de155d','#870745'],
    red:['#ffc5b5','#ff6048','#ee321b','#9f0516'],
    blue:['#b4efff','#4097ff','#2957ed','#172697'],
    violet:['#decaff','#a787ff','#784ded','#4020ae'],
    gold:['#fffa99','#ffcf33','#ff9d06','#be5000'],
    mint:['#adfff8','#39e8ca','#00baac','#046684'],
    metal:['#fbffff','#becbe4','#7586aa','#384961']
  };
  const textures={};
  function texture(name){
    if(textures[name])return textures[name];
    const el=document.createElement('canvas');el.width=el.height=256;
    const c=el.getContext('2d'),paint=colors[name];
    c.beginPath();c.arc(128,128,127,0,TAU);c.clip();
    const g=c.createRadialGradient(77,58,5,128,128,129);
    [0,.47,.78,.93,1].forEach((v,i)=>g.addColorStop(v,[...paint,paint[2]][i]));
    c.fillStyle=g;c.fillRect(0,0,256,256);
    const bounce=c.createRadialGradient(166,246,1,166,246,94);
    bounce.addColorStop(0,'#fff5ff9a');bounce.addColorStop(1,'#ffadfd00');
    c.fillStyle=bounce;c.fillRect(0,0,256,256);
    c.save();c.translate(78,53);c.rotate(-.65);c.scale(1,.5);
    const glint=c.createRadialGradient(0,0,8,0,0,38);
    glint.addColorStop(0,'#ffffffed');glint.addColorStop(.56,'#ffffff99');glint.addColorStop(1,'#ffffff00');
    c.fillStyle=glint;c.fillRect(-40,-40,80,80);c.restore();
    c.beginPath();c.arc(128,128,118,3.2,4.84);
    c.lineWidth=4;c.strokeStyle='#ffffff70';c.stroke();
    c.beginPath();c.arc(128,128,119,.28,1.42);
    c.strokeStyle='#ffe6fc61';c.lineWidth=3;c.stroke();
    return textures[name]=el;
  }
  const meta={
    atom:['Vật lý hạt nhân','Mô hình nguyên tử','E = mc²','E = Δm·c²','Các hạt đỏ và xanh trong hạt nhân tượng trưng cho proton và neutron. Những đường tròn là quỹ đạo minh họa theo mô hình cổ điển.'],
    solar:['Thiên văn học','Hệ Mặt Trời','F = ma','F = G·m₁m₂/r²','So sánh tốc độ chuyển động của các hành tinh ở những khoảng cách khác nhau đến Mặt Trời. Kích thước và khoảng cách đã được thu gọn để dễ quan sát.'],
    spring:['Cơ học','Con lắc lò xo','F = −kx','x = A cos(ωt + φ)    ·    T = 2π√(m/k)','Khi vật đi qua vị trí cân bằng, tốc độ đạt cực đại. Tại hai biên, vật đổi chiều chuyển động.'],
    wave:['Sóng cơ','Giao thoa sóng','v = λf','v = λ·f','Hai nguồn cùng pha phát sóng tạo ra những vùng dao động mạnh xen kẽ với những vùng dao động yếu. Hãy xoay mặt sóng để quan sát.'],
    dipole:['Điện trường','Điện trường của hai điện tích trái dấu','F = qE','F = k·|q₁q₂|/r²','Các chấm sáng cho biết chiều đường sức từ điện tích dương sang điện tích âm.'],
    gas:['Vật lý nhiệt','Chuyển động nhiệt của phân tử khí','pV = nRT','pV = nRT','Các phân tử khí chuyển động theo nhiều hướng. Va chạm của chúng với thành bình tạo ra áp suất.']
  };
  let W=0,H=0,scale=1,scene='atom',t=0,pitch=0,yaw=0,autoX=0,autoY=0;
  let paused=motion.matches,dragging=null,visible=true,frame=0,previous=0,hoverX=0,hoverY=0;
  let cy,sy,cx,sx,primitives=[];
  const order=Array.from(choice.options,o=>o.value);
  function project([x,y,z]){
    const q=cy*x+sy*z, r=cy*z-sy*x, h=cx*y-sx*r, d=sx*y+cx*r;
    const k=scale*1500/(1500-d);
    return {x:W/2+q*k,y:H/2+h*k,z:d,k};
  }
  function sphere(pt,r,color,label=''){
    const v=project(pt);
    primitives.push({kind:1,z:v.z+r*.72,v,r:r*v.k,color,label});
  }
  function line(pts,color,width,flat=false){
    const path=pts.map(project);
    // Split curved paths into short spans for front/back occlusion.
    const span=flat?5:(scene==='spring'?12:25);
    for(let i=1;i<path.length;i+=span){
      const end=Math.min(i+span-1,path.length-1),mid=path[(end+i-1)>>1];
      primitives.push({kind:0,path,start:i-1,end,z:mid.z,color,width:width*mid.k,flat});
    }
  }
  const pathOf=(n,f)=>Array.from({length:n+1},(_,i)=>f(i/n));
  function drawPrimitive(p){
    if(p.kind===1){
      const {v,r,color,label}=p;
      ctx.drawImage(texture(color),v.x-r,v.y-r,r*2,r*2);
      if(label){
        ctx.font='bold '+Math.round(r*1.4)+'px sans-serif';ctx.textAlign='center';ctx.textBaseline='middle';
        ctx.fillStyle='white';ctx.fillText(label,v.x,v.y);
      }
      return;
    }
    const {path,start,end,width,color,flat}=p;
    const draw=(dx,dy,w,c)=>{
      if(w<.08)return;
      ctx.beginPath();ctx.moveTo(path[start].x+dx,path[start].y+dy);
      for(let j=start+1;j<=end;j++)ctx.lineTo(path[j].x+dx,path[j].y+dy);
      ctx.lineWidth=w;ctx.strokeStyle=c;ctx.stroke();
    };
    if(flat){draw(0,0,width,color);return}
    if(p.flush)ctx.lineCap="butt";
    const a=colors[color];
    draw(0,0,width,a[3]);draw(-width*.035,-width*.065,width*.92,a[2]);
    draw(-width*.065,-width*.15,width*.68,a[1]);draw(-width*.1,-width*.24,width*.37,a[0]);
    draw(-width*.112,-width*.31,width*.12,'#ffffffac');
    if(p.flush)ctx.lineCap='round';
  }
  function atom(){
    const orbitColors=['violet','blue','pink'];
    const electrons=['gold','mint','gold'];
    for(let j=0;j<3;j++){
      const az=j*PI/3-.24+.06*sin(t*.54),inc=1.17+.035*sin(t*.43+j);
      function orbit(angle){
        const x=188*cos(angle),y=188*sin(angle)*cos(inc);
        return [x*cos(az)-y*sin(az),x*sin(az)+y*cos(az),188*sin(angle)*sin(inc)];
      }
      // The projected depth on a circular orbit is A cos θ + B sin θ.
      // Split at the two exact zeroes to shade continuous arcs without seams.
      const A=project(orbit(0)).z,B=project(orbit(PI/2)).z;
      const zero=Math.atan2(-A,B), depth=hypot(A,B);
      const path=pathOf(144,u=>project(orbit(zero+TAU*u)));
      const ring={kind:0,path,color:orbitColors[j],width:11.8*scale};
      primitives.push({...ring,start:0,end:144,z:-depth*.65});
      primitives.push({...ring,start:0,end:72,z:depth*.65,flush:true});
      const v=project(orbit(t*(.72+.06*j)+[.36,3.1,5.94][j]));
      primitives.push({kind:1,z:v.z< -20?-depth*.65+1:depth*.65+1,v,r:21*v.k,color:electrons[j]});
    }
    // Interlocking nucleons on two staggered rings with a central pair.
    for(let i=0;i<8;i++){
      let a=i*PI/2+(i>=4?PI/4:0)+t*.22;
      const x=41*cos(a), y=41*sin(a), z=i>=4?23:-23;
      sphere([x,.84*y-.54*z,.54*y+.84*z],29.4,i%2?'red':'blue');
    }
    sphere([0,-23,37],29.4,'red');sphere([0,23,-37],29.4,'blue');
  }
  function solar(){
    sphere([0,0,0],40,'gold');
    [75,109,152,189].forEach((r,i)=>{
      const orbit=a=>[r*cos(a),r*sin(a)*.5,r*sin(a)*.866];
      line(pathOf(105,u=>orbit(u*TAU)),'#8795c2',2,true);
      sphere(orbit(t*1.45*(75/r)**1.5+i*1.62),[9,14,18,12][i],['metal','pink','blue','red'][i]);
    });
  }
  function spring(){
    const y=98+42*sin(t*2.9);
    line([[-77,-160,0],[77,-160,0]],'metal',18);
    line(pathOf(216,u=>[45*sin(u*TAU*9),-155+(y+128)*u,45*cos(u*TAU*9)]),'violet',10);
    line(pathOf(80,u=>[98*cos(TAU*u),98,98*sin(TAU*u)]),'#b79941',2,true);
    sphere([0,y,0],40,'red');
  }
  // Precompute stationary phases. Only the common time term changes per frame.
  let field;
  function wave(){
    const sample=(x,z)=>{
      const a=.078*hypot(x-62,z),b=.078*hypot(x+62,z);
      return {point:[x,0,z],s:19*(sin(a)+sin(b)),c:19*(cos(a)+cos(b))};
    };
    if(!field){
      field=[];
      for(let i=0;i<=26;i++){
        field.push(pathOf(45,u=>sample(300*u-150,10*(i-13))));
        field.push(pathOf(45,u=>sample(11*(i-13),260*u-130)));
      }
    }
    const sn=sin(3*t),cs=cos(3*t);
    const move=p=>{p.point[1]=p.s*cs-p.c*sn;return p.point};
    field.forEach((row,i)=>line(row.map(move),i%2?'#2699d7':'#7555ee',i%2?1.75:2.6,true));
    sphere(move(sample(-62,0)),8,'pink');sphere(move(sample(62,0)),8,'pink');
  }
  function dipole(){
    sphere([-135,0,0],38,'red','+');sphere([135,0,0],38,'blue','−');
    for(let j=0;j<9;j++){
      const a=j*TAU/9;
      const path=u=>[-135*cos(PI*u),135*sin(PI*u)*cos(a),135*sin(PI*u)*sin(a)];
      line(pathOf(50,path),'violet',4);
      sphere(path((t*.29+j*.37)%1),8,'gold');
    }
  }
  function gas(){
    for(const i of [-1,1])for(const j of [-1,1]){
      line([[-124,i*100,j*100],[124,i*100,j*100]],'violet',4);
      line([[124*i,-100,j*100],[124*i,100,j*100]],'violet',4);
      line([[124*i,j*100,-100],[124*i,j*100,100]],'violet',4);
    }
    const reflect=x=>Math.abs((x%4)-2)-1;
    for(let i=1;i<=28;i++){
      const at=(n,s)=>reflect(i*n+t*(1+.47*sin(i*s)));
      sphere([114*at(1.618,3),90*at(2.248,5),90*at(.278,8)],10,['mint','gold','blue','pink'][i%4]);
    }
  }
  const scenes={atom,solar,spring,wave,dipole,gas};
  function paint(){
    if(!W||!H)return;
    ctx.clearRect(0,0,W,H);
    autoX={atom:.058*sin(t*.47),spring:.2,wave:.53,gas:.33,solar:.14,dipole:.15}[scene];
    autoY={atom:.087*cos(t*.44),spring:.25,wave:.37,gas:.52,solar:.12,dipole:.1}[scene]+(scene==='gas'?t*.17:0);
    cy=cos(yaw+autoY+hoverX);sy=sin(yaw+autoY+hoverX);cx=cos(pitch+autoX+hoverY);sx=sin(pitch+autoX+hoverY);
    primitives.length=0;
    scenes[scene]();
    primitives.sort((a,b)=>a.z-b.z).forEach(drawPrimitive);
  }
  const live=()=>visible&&!paused&&!document.hidden&&!document.body.classList.contains('modalOpen');
  function tick(now){
    frame=0;
    if(!live())return;
    const step=touch.matches||scene==='wave'?1000/30:1000/60;
    if(!previous||now-previous>=step-.8){
      if(previous)t+=Math.min(now-previous,85)*.001;
      previous=now;paint();
    }
    frame=requestAnimationFrame(tick);
  }
  function sync(){
    if(frame)cancelAnimationFrame(frame);
    previous=frame=0;
    if(live())frame=requestAnimationFrame(tick);
  }
  function size(){
    W=canvas.clientWidth;H=canvas.clientHeight;
    if(!W||!H)return;
    const ratio=Math.min(devicePixelRatio||1,touch.matches?1.6:2,Math.sqrt(2100000/(W*H)));
    canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);
    ctx.setTransform(ratio,0,0,ratio,0,0);ctx.lineCap='round';ctx.lineJoin='round';
    scale=Math.min(W/463,H/410);paint();
  }
  function pause(v){
    paused=v;
    const b=ui('modelPause');
    b.innerHTML=ico(v?'play':'pause');
    b.title=v?'Phát chuyển động':'Tạm dừng chuyển động';
    b.setAttribute('aria-label',b.title);
    sync();
  }
  window.setHero3dScene=key=>{
    if(!scenes[key])return;
    scene=choice.value=key;pitch=yaw=t=hoverX=hoverY=0;
    ['hero3dChapterBadge','hero3dTitle','formulaDoodle','hero3dFormulaBadge','hero3dDesc'].forEach((id,i)=>ui(id).textContent=meta[key][i]);
    canvas.setAttribute('aria-label',meta[key][1]+'. Kéo hoặc dùng các phím mũi tên để xoay.');
    paint();
  };
  const go=delta=>setHero3dScene(order[(order.indexOf(scene)+delta+order.length)%order.length]);
  ui('modelNext').onclick=()=>go(1);ui('modelPrev').onclick=()=>go(-1);
  choice.onchange=()=>setHero3dScene(choice.value);
  ui('modelPause').onclick=()=>pause(!paused);
  ui('showModels').onclick=()=>{
    ui("modelHome").style.height=stage.offsetHeight+"px";
    zoom.append(stage);zoom.showModal();size();
  };
  ui('closeStage').onclick=()=>zoom.close();
  zoom.onclose=()=>{ui('modelHome').append(stage);ui('modelHome').style.height='';size();ui('showModels').focus({preventScroll:true})};
  zoom.onclick=e=>{if(e.target===zoom&&!zoom.matches(':hover'))zoom.close()};
  canvas.onpointerdown=e=>{
    dragging=[e.clientX,e.clientY];canvas.setPointerCapture(e.pointerId);canvas.style.cursor='grabbing';
  };
  canvas.onpointermove=e=>{
    if(dragging){
      yaw+=(e.clientX-dragging[0])*.009;pitch-=(e.clientY-dragging[1])*.009;
      dragging=[e.clientX,e.clientY];if(paused)paint();
    }else if(!paused&&e.pointerType==='mouse'){
      hoverX=(e.offsetX/W-.5)*.21;hoverY=(e.offsetY/H-.5)*.21;
    }
  };
  canvas.onlostpointercapture=canvas.onpointercancel=()=>{dragging=null;canvas.style.cursor='grab'};
  canvas.onpointerleave=()=>{hoverX=hoverY=0};
  canvas.onkeydown=e=>{
    if(e.key===' '){pause(!paused);e.preventDefault();return}
    if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
    e.preventDefault();
    if(e.key==='ArrowLeft'||e.key==='ArrowRight')yaw+=e.key==='ArrowLeft'?-.16:.16;
    else pitch+=e.key==='ArrowUp'?.16:-.16;
    paint();
  };
  // Preserve the topic-to-model link of the original lesson browser.
  document.addEventListener('click',e=>{
    const btn=e.target.closest('#gradeTabs button,#chapterTabs button,.part-card');
    if(!btn)return;
    const label=btn.textContent.toLowerCase();
    if(btn.closest('#gradeTabs')||label.includes('tất cả'))return setHero3dScene(({6:'solar',7:'wave',8:'gas',9:'dipole',10:'spring',11:'spring',12:'atom'})[selectedGrade]);
    const key=/thiên văn|mặt trời/.test(label)?'solar':/hạt nhân|phóng xạ/.test(label)?'atom':/nhiệt|áp suất|khí lí/.test(label)?'gas':/sóng|âm thanh|quang|ánh sáng|thấu kính/.test(label)?'wave':/điện|từ trường|nam châm|ôm/.test(label)?'dipole':'spring';
    setHero3dScene(key);
  });
  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(canvas);
  new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',sync);
  motion.addEventListener('change',()=>pause(motion.matches));
  setHero3dScene('atom');size();pause(paused);
})();

// Delegate subtle tilt only to the lesson under the pointer.
if(matchMedia('(hover:hover)').matches){
  const reduceMotion=matchMedia('(prefers-reduced-motion:reduce)');
  let pending=0;
  document.addEventListener('pointermove',event=>{
    const card=event.target.closest('.part-card');
    if(!card || reduceMotion.matches || pending)return;
    pending=requestAnimationFrame(()=>{
      pending=0;
      const rect=card.getBoundingClientRect();
      card.style.setProperty('--rx',((.5-(event.clientY-rect.top)/rect.height)*4).toFixed(2)+'deg');
      card.style.setProperty('--ry',(((event.clientX-rect.left)/rect.width-.5)*2.5).toFixed(2)+'deg');
    });
  }, {passive:true});
}
