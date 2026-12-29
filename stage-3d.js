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
   cube:['Hình học không gian','Hình lập phương','a² + b² = c²','V = a³     ·     S = 6a²     ·     d = a√3','Tám đỉnh được nối bởi mười hai cạnh bằng nhau. Xoay hình để nhìn đường chéo nối hai đỉnh đối diện.'],
   tetra:['Hình học không gian','Tứ diện đều','V = a³√2/12','S = a²√3     ·     V = a³√2/12','Bốn mặt đều là tam giác đều. Điểm giữa hình cách đều bốn đỉnh.'],
   pyramid:['Hình học không gian','Chóp đáy vuông','V = ⅓Sh','V = a²h/3','Đoạn nối đỉnh với tâm đáy là chiều cao. Thể tích bằng một phần ba hình hộp có cùng đáy và chiều cao.'],
   prism:['Hình học không gian','Lăng trụ đứng','V = Sh','V = S đáy × h','Hai đáy là hai tam giác bằng nhau và nằm trong hai mặt phẳng song song. Ba mặt bên là các hình chữ nhật.'],
   oct:['Hình học không gian','Bát diện đều','Đ − C + M = 2','6 đỉnh − 12 cạnh + 8 mặt = 2','Ghép hai hình chóp tứ giác đều bằng nhau theo đáy. Mỗi đỉnh là đầu mút của bốn cạnh.'],
   ball:['Hình học không gian','Mặt cầu','S = 4πr²','S = 4πr²    ·    V = 4πr³/3','Các điểm trên mặt cầu cách tâm cùng một khoảng r. Xoay các đường tròn lớn để nhìn mặt cắt qua tâm.']
  };

  let W=0,H=0,scale=1,scene='cube',t=0,pitch=0,yaw=0,autoX=0,autoY=0;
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
    if(p.kind===2){ctx.beginPath();p.path.forEach(a=>ctx.lineTo(a.x,a.y));ctx.closePath();
      const grad=ctx.createLinearGradient(0,0,W,H);grad.addColorStop(0,p.ink+'98');grad.addColorStop(1,p.ink+'24');ctx.fillStyle=grad;ctx.fill();return}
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
  function poly(points,edges,faces=[]){
    const inks=['violet','mint','pink','blue','gold'];
    faces.forEach((f,i)=>{
      const path=f.map(j=>project(points[j]));
      primitives.push({kind:2,path,z:path.reduce((v,p)=>v+p.z,0)/path.length,ink:colors[inks[i%5]][1]})
    });
    edges.forEach(([i,j,k])=>line([points[i],points[j]],inks[k],12));
    points.forEach((p,i)=>sphere(p,19,['gold','pink','mint','blue','violet','gold','pink','mint'][i]));
  }
  const scenes={
    cube(){
      const P=Array.from({length:8},(_,i)=>[1,2,4].map(n=>i&n?102:-102));
      poly(P,P.flatMap((_,i)=>[1,2,4].flatMap((j,k)=>i&j?[]:[[i,i+j,k]])),[[0,1,3,2],[4,5,7,6],[0,4,5,1],[2,6,7,3],[0,2,6,4],[1,3,7,5]]);
      for(let i=0;i<14;i++)line([P[0].map(x=>x+204*i/14),P[0].map(x=>x+204*(i+.51)/14)],'gold',4);
      sphere([0,0,0],11,'gold')
    },
    tetra(){poly([[94,-94,94],[-94,-94,-94],[94,94,-94],[-94,94,94]],[[0,1,0],[2,3,0],[1,2,1],[0,3,1],[0,2,2],[1,3,2]],[[0,1,2],[0,1,3],[0,2,3],[1,2,3]])},
    pyramid(){const p=[[0,-152,0],[-118,84,-118],[118,84,-118],[118,84,118],[-118,84,118]];
      poly(p,Array.from({length:4},(_,i)=>[[0,i+1,i%2],[i+1,(i+1)%4+1,2]]).flat(),[[0,1,2],[0,2,3],[0,3,4],[0,4,1],[1,2,3,4]]);
      line([p[0],[0,84,0]],'gold',4);sphere([0,84,0],9,'gold')},
    prism(){poly([-100,100].flatMap(y=>[0,1,2].map(j=>[124*cos(j*TAU/3),y,124*sin(j*TAU/3)])),[[0,1,0],[1,2,0],[0,2,0],[3,4,1],[4,5,1],[3,5,1],[0,3,2],[1,4,2],[2,5,2]],[[0,1,2],[3,4,5],[0,1,4,3],[1,2,5,4],[0,2,5,3]])},
    oct(){const p=[[0,-171,0],[0,171,0],[171,0,0],[0,0,171],[-171,0,0],[0,0,-171]],e=[],f=[];
      for(let j=2;j<6;j++){let n=j===5?2:j+1;e.push([0,j,0],[1,j,1],[j,n,2]);f.push([0,j,n],[1,j,n])}poly(p,e,f)},
    ball(){sphere([0,0,0],18,'gold');for(let j=0;j<8;j++){let a=j*PI/8;line(pathOf(120,f=>[156*cos(TAU*f)*cos(a),156*sin(TAU*f),156*cos(TAU*f)*sin(a)]),j%2?'blue':'violet',5)}
      line(pathOf(120,f=>[156*cos(TAU*f),0,156*sin(TAU*f)]),'pink',10);line([[0,0,0],[156,0,0]],'mint',6);sphere([156,0,0],15,'mint')}
  };

  function paint(){
    if(!W||!H)return;
    ctx.clearRect(0,0,W,H);
    autoX=.43+.12*sin(.43*t);autoY=.68+t*.26;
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
  document.querySelector('#gradeTabs').addEventListener('click',()=>setHero3dScene(({6:'cube',7:'prism',8:'pyramid',9:'ball',10:'tetra',11:'oct',12:'ball'})[selectedGrade]));
  new ResizeObserver(size).observe(canvas);
  new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()}).observe(canvas);
  new MutationObserver(sync).observe(document.body,{attributes:true,attributeFilter:['class']});
  document.addEventListener('visibilitychange',sync);
  motion.addEventListener('change',()=>pause(motion.matches));
  setHero3dScene('cube');size();pause(paused);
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
