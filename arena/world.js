const Heroes=[
 ['Goku',0xff692a,0xffc543,0xffce54,'#ff995a'],
 ['Vegeta',0x3477ff,0x73deff,0x63ffff,'#76caff']
];
const Forms=[
 ['Dạng thường','Super Saiyan','Super Saiyan Blue','Bản năng vô cực'],
 ['Dạng thường','Super Saiyan','Super Saiyan Blue','Bản ngã tối thượng']
];
const formId=l=>Math.min(3,Math.max(0,l-1));
const energy=(s,k)=>[Heroes[s][4],'#ffdc45','#2be5ff',s?'#e16cff':'#d6edff'][k];
// Palette layers and facial features are defined in the original mesh coordinates.
const vsFighter=`
uniform float modelId, breath, thrust, guard, recoil, lead;
varying vec3 pos, norm, eyeDir;
mat2 rot(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
void main(){
 pos=position;
 vec3 p=position,n=normal;
 float side=sign(p.x),x=abs(p.x);
 float delta=modelId<0.5?0.0:(modelId<1.5?.069:.096);
 float trunk=smoothstep(-.18,.26,p.y);
 float shoulder=.408-delta;
 float separation=.224+clamp(.261-p.y,0.,.46)*.36;
 float arm=smoothstep(separation-.039,separation+.038,x)*(1.-smoothstep(shoulder-.03,shoulder+.114,p.y));
 arm*=smoothstep(-.38,-.29,p.y);
 float bend=arm*(1.-smoothstep(.1,.268,p.y+delta*.53));
 float fist=arm*(1.-smoothstep(-.13,-.01,p.y+delta));
 float leading=side*lead>0.?1.:0.;
 float attack=thrust*leading,ready=guard*(1.-attack);
 // Flex the hand and rotate the forearm around the elbow.
 vec3 elbow=vec3(side*.319,.167-delta*.72,.0);
 p.x-=side*.037*fist;
 p.z+=.058*fist;
 p.y+=.061*fist*fist;
 float a=-bend*(.42+ready*1.27+.18*attack);
 p.yz=rot(a)*(p.yz-elbow.yz)+elbow.yz;n.yz=rot(a)*n.yz;
 a=-side*(.37+ready*.58+attack*.70)*bend;
 p.xz=rot(-a)*(p.xz-elbow.xz)+elbow.xz;n.xz=rot(-a)*n.xz;
 vec3 joint=vec3(side*.241,shoulder,0.);
 float b=arm*(-.085-.31*ready-1.415*attack+.12*recoil+.042*breath);
 p.yz=rot(b)*(p.yz-joint.yz)+joint.yz;n.yz=rot(b)*n.yz;
 float h=modelId<.5?.553:(modelId<1.5?.456:.414);
 float nod=smoothstep(h-.042,h+.056,p.y)*(modelId<.5?-.19:-.135);
 p.yz=rot(nod)*(p.yz-vec2(h,.01))+vec2(h,.01);n.yz=rot(nod)*n.yz;
 p.x+=side*guard*.092*max(0.,-p.y);
 float tilt=trunk*(thrust*.168-recoil*.29+.014*breath);
 p.yz=rot(tilt)*p.yz;n.yz=rot(tilt)*n.yz;
 p.y+=.012*breath*trunk-.043*thrust*trunk;
 p.xz=rot(-lead*.25*thrust*trunk)*p.xz;n.xz=rot(-lead*.25*thrust*trunk)*n.xz;
 vec4 mv=modelViewMatrix*vec4(p,1.);
 eyeDir=-mv.xyz;norm=normalMatrix*n;
 gl_Position=projectionMatrix*mv;
}`;
const fsFighter=`
varying vec3 pos, norm, eyeDir;
uniform float modelId, form, flash, impact;
uniform vec3 ki;
const vec3 ink=vec3(.041,.032,.099),skin=vec3(1.,.731,.507),gold=vec3(1.,.723,.154),white=vec3(.994,.99,1.),blue=vec3(.075,.206,.529),orange=vec3(1.,.337,.039);
void main(){
 bool v=modelId>1.5,up=modelId>.5;
 vec3 p=pos;float x=abs(p.x+.004),y=p.y,z=p.z;
 vec3 hair= form<.5?vec3(.107,.106,.165):(form<1.5?vec3(1.,.835,.153):(form<2.5?vec3(.048,.73,1.):(v?vec3(.601,.145,.941):vec3(.817,.875,.989))));
 vec3 c=skin;
 bool isHair=false,line=false,metal=false;
 float ey=v?.477:(up?.496:.593);
 float depth=v?.068:(up?.042:-.021);
 if(y>ey-.058||y>ey-.092&&x<.095&&z>depth){
  float edge=ey+.065;
  if (v) edge=.568+min(.044,x*.76)-max(0.,x-.061)*.84;
  else if (up)edge=.628-.119*smoothstep(.018,.06,x);
  else edge=.714-.094*smoothstep(.021,.074,x);
  isHair=y>edge || (y>ey-.025&&z<depth-.023&&x<.117) || (x>.123 && y>ey-.034)||
    (x>.091 && y>ey+.027 && z>depth+.016);
  if(x>.092&&x<.131&&z>depth-.021&&y<ey+.036)isHair=false;
  if(!v&&up&&y>.512&&z>.176-.18*x)isHair=true;
  if(!up&&y>.607&&z>.109-.055*x)isHair=true;
  if(v&&y>.547&&x>.09)isHair=true;
  if(isHair)c=hair;
  else if(z>depth+.044&&x<.101){
   float dx=x-.011,dy=y-ey;
   float top=.002+.41*dx,bot=-.013-.084*dx;
   float w=dx+.14*dy;
   if(w>0.&&w<.062 && dy<top && dy>bot && dy>-.02+(w-.050)*.69){
     c=white;line=true;
     if(dy>top-.004||dy<bot+.0025||w>.059||w<.0025)c=ink;
     float pupil=length(vec2((dx-.021)*1.12,dy-.001));
     if(pupil<.011)c=ink;
     if(form>.5 && pupil<.0085)c=form<1.5?vec3(.034,.67,.54):ki*.78;
     if(pupil<.004)c=ink;
     if(length(vec2(dx-.019,dy-.004))<.0023)c=white;
   }
   if(w>-.005&&w<.073&&dy>top+.001&&dy<top+.012+.004*sin(w*48.)&&!(v&&form>2.5)){
    c=form<.5?ink:hair*.74;line=true;
   }
   if(w>.016&&w<.043&&abs(dy+.021-.14*dx)<.0015)c=skin*.59;
   if(x<.024&&abs(dy+.045+x*.16)<.0023){c=vec3(.232,.082,.071);line=true;}
   if(x<.009&&abs(dy+.054)<.0014)c=skin*.60;
  }
 }else if(!v){
  float offset=up?.063:0.;
  float Y=y+offset;
  float edge=.22+max(0.,.251-y)*.36;
  bool arm=x>edge-.007&&Y<.255+(x-.19)*.94;
  c=orange;
  if(arm){
   float wrist=Y-(x-.405)*.43;
   c=wrist>-.033&&wrist<.067?blue:skin;
   if(Y>.214+(x-.19)*.90)c=blue;
  }else if(y< (up?-.729:-.696)){
   c=blue;
   float bx=x-.259;
   if(y<-.958||abs(bx)<.018)c=vec3(.91,.145,.052);
   if(abs(y+(up?.901:.872))<.014||y<-.982)c=gold;
  }else{
   float u=up?.081:.139;
   if(y<u&&y>u-.059)c=blue;
   if(y<u+.013&&y>u-.282&&z>(up?.168:.154)&&x<.034+(u-y)*.294)c=blue;
   if(Y>.485+.43*x&&x<.101)c=skin;
   if(z>.052&&x<.12&&Y>.237+x*1.55){
    c=blue;
    if(Y>.451+.51*x)c=skin;
   }
   if(z<-.055&&Y>.474&&x<.102)c=blue;
   vec2 emblem=vec2(p.x-(up?.134:.114),Y-(up?.229:.241));
   float d=length(emblem);
   if(z>.103&&d<.054){
     c=d>.047?ink:white;
     vec2 a=emblem*100.;
     if(abs(length(a)-3.72)<.28 || (abs(a.x+1.83)<.27&&abs(a.y)<2.21)||
     (abs(a.y)<.32&&a.x<-.6&&a.x>-3.)||
     (abs(a.y-2.)<.28&&a.x>-.57&&a.x<2.3)||
     (abs(a.y-.18)<.28&&a.x>-.68&&a.x<2.5)||
     (abs(a.x-.51-.28*a.y)<.27&&a.y>0.&&a.y<2.)||
     (abs(a.x-1.71)<.27&&a.y>0.&&a.y<1.36)||
     (abs(a.y-1.18)<.24&&a.x>0.&&a.x<1.71)||
     (abs(max(abs(a.x-.91)-1.03,abs(a.y+1.51)-.79))<.25))c=ink;
   }
  }
 }else{
  c=vec3(.094,.222,.647);
  if(y<-.698){
    c=white;
    if(y<-.87&&z>.091||y<-.97)c=gold;
    if(y<-.89&&z>.097&&sin(z*245.)>.68)c*=.68;
  }else if(x>.226+max(0.,.175-y)*.348){
   if(y-.48*(x-.348)<.053)c=white;
  }else{
   float edge=.178+max(0.,.22-y)*.25;
   bool armor=y>.016&&x<edge&&y<.314+min(.09,max(0.,x-.096)*8.);
   if(z<0.&&y>.29&&x<.158&&y<.40)armor=true;
   if(armor){
    c=white;metal=true;
    if(y>.303&&x>.099&&x<.164||y<.185-.67*x*x*1.7&&y>.05&&x<.112){
     c=gold;
     if(cos(y*176.)>.76)c*=.70;
    }
    if(y>.046&&y<.062)c=vec3(.83,.85,.933);
   }
   if(x<.094&&y>.335+.286*x)c=skin;
  }
 }
 vec3 N=normalize(norm);float lam=dot(N,normalize(vec3(-.36,.73,.62)));
 float rim=1.-clamp(dot(N,normalize(eyeDir)),0.,1.);
 vec3 shade=mix(vec3(.60,.50,.61),vec3(.92,.863,.918),smoothstep(-.08,.055,lam));
 shade+=.128*smoothstep(.39,.56,lam);
 if(!line)c*=shade;
 if(isHair){
   c+=vec3(.43,.54,.75)*smoothstep(.75,.96,lam)*(form<.5?.31:.44);
   if(form>.5)c+=hair*.17;
 }
 if(metal)c+=vec3(.13,.18,.28)*pow(max(lam,0.),8.);
 c+=ki*pow(rim,2.65)*(.34+form*.12);
 c=mix(c,ink,smoothstep(.85,.99,rim)*.86);
 c=mix(c,white,min(.81,flash*.74+impact*.55));
 gl_FragColor=vec4(c,1.);
}`;

function Stage(canvas){
 const T=THREE,ren=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance',preserveDrawingBuffer:false});
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(38,1,.1,140),PI=Math.PI;
 const dark=0x151731,white=0xf0eeff,clock=new T.Clock(),reduced=matchMedia('(prefers-reduced-motion:reduce)');
 const group=(p,x=0,y=0,z=0)=>{let a=new T.Group();p.add(a);a.position.set(x,y,z);return a};
 const cache=new Map();
 function mat(c,lit=false){
  const key=c+':'+lit;
  if(!cache.has(key))cache.set(key,lit?new T.MeshBasicMaterial({color:c}):new T.MeshStandardMaterial({color:c,roughness:.43,metalness:.29}));
  return cache.get(key)
 }
 function shape(p,g,c,x,y,z,lit){
   let v=new T.Mesh(g,typeof c==='object'?c:mat(c,lit));v.position.set(x,y,z);p.add(v);return v
 }
 const orb=(p,c,x,y,z,w,h=w,d=w,lit=false)=>{let o=shape(p,new T.SphereGeometry(1,26,18),c,x,y,z,lit);o.scale.set(w,h,d);return o};
 const tube=(p,c,x,y,z,a,b,h,n=24,lit=false)=>shape(p,new T.CylinderGeometry(a,b,h,n),c,x,y,z,lit);
 const ring=(p,c,y,r,w)=>{let o=shape(p,new T.TorusGeometry(r,w,8,80),c,0,y,0,true);o.rotation.x=PI/2;return o};
 function light(c,k,x,y,z){let v=new T.DirectionalLight(c,k);v.position.set(x,y,z);scene.add(v)}
 scene.add(new T.HemisphereLight(0xfff4ff,0xa695ff,1.76));light(0xffeadd,3.25,-3,6,5);light(0xa6edff,4.6,2,4,-4);light(0xfa8dff,2,-3,3,-4);
 const bg=document.createElement('canvas');bg.width=1024;bg.height=720;
 const ctx=bg.getContext('2d'),sky=ctx.createLinearGradient(0,0,0,720);
 [[0,'#0b0c32'],[.32,'#383286'],[.58,'#9d61cf'],[.72,'#ff9a92'],[1,'#443777']].forEach(([v,c])=>sky.addColorStop(v,c));
 ctx.fillStyle=sky;ctx.fillRect(0,0,1024,720);
 for(let i=0;i<460;i++){ctx.fillStyle='rgba(255,255,255,'+Math.random()*.9+')';ctx.beginPath();ctx.arc(Math.random()*1024,Math.random()*431,Math.random()*1.7,0,7);ctx.fill()}
 for(let k=0;k<3;k++){
   ctx.beginPath();ctx.moveTo(0,720);
   for(let j=0;j<=48;j++)ctx.lineTo(j*22,415+k*55+Math.random()*81-65*Math.cos(j*.26+1.2*k));
   ctx.lineTo(1024,720);ctx.fillStyle=['#7156ac','#483980','#252358'][k];ctx.fill()
 }
 const tex=new T.CanvasTexture(bg);tex.colorSpace=T.SRGBColorSpace;scene.background=tex;
 const arena=group(scene);
 tube(arena,0x15183c,0,-.23,0,6.4,6.6,.44,80);
 tube(arena,0x353467,0,-.05,0,5.85,5.85,.1,80);
 for(const [r,c,w] of [[1.15,0x9281fb,.021],[1.36,0x8174c1,.012],[4.9,0x7977c9,.017],[5.6,0x67eeff,.036],[6.25,0xc084ff,.035]])ring(arena,c,.016,r,w);
 for(let j=0;j<32;j++){
  let g=group(arena);g.rotation.y=j*PI/16;
  const bar=shape(g,new T.BoxGeometry(.018,.01,4.13),0x6b63a2,0,.005,-3.46,true);
  if(j%3===0){tube(g,0x393057,0,.48,-6.73,.19,.32,1.2,6);orb(g,0xffbe65,0,1.29,-6.73,.19,.26,.19,true);ring(g,0x9efaff,1.05,.2,.03).position.z=-6.73}
 }
 let dust=[];
 for(let j=0;j<160;j++)dust.push(Math.random()*18-9,Math.random()*8-2,Math.random()*4-6);
 const geom=new T.BufferGeometry();geom.setAttribute('position',new T.Float32BufferAttribute(dust,3));
 const stars=new T.Points(geom,new T.PointsMaterial({color:0xffd398,size:.043}));scene.add(stars);
 const shapes=[];
 function model(id){
  if(!shapes[id]){
   const raw=atob(Figures[id]),buf=Uint8Array.from(raw,c=>c.charCodeAt(0)).buffer;
   const count=new DataView(buf).getUint32(0,true);
   const p=Float32Array.from(new Int16Array(buf,4,3*count),n=>n/32767);
   const g=new T.BufferGeometry();
   g.setAttribute('position',new T.BufferAttribute(p,3));
   g.setIndex(new T.BufferAttribute(new Uint16Array(buf,4+count*6),1));g.computeVertexNormals();
   shapes[id]=g
  }
  return shapes[id]
 }
 const rgb=h=>new T.Color(h).convertLinearToSRGB();
 function fighter(skin){
  const root=group(scene);
  orb(root,0x1a163b,0,.03,0,1.02,.026,.56,true);
  const circle=ring(root,energy(skin,0),.047,1.005,.019);
  circle.material=circle.material.clone();
  const uniforms={};for(const k of ['form','modelId','flash','breath','thrust','guard','recoil','lead','impact','ki'])uniforms[k]={value:0};
  const material=new T.ShaderMaterial({uniforms,vertexShader:vsFighter,fragmentShader:fsFighter});
  const body=new T.Mesh(model(skin?2:0),material);
  body.scale.setScalar(1.72);body.position.y=1.78;body.frustumCulled=false;root.add(body);
  const halo=new T.Mesh(new T.PlaneGeometry(4.1,4.8),new T.ShaderMaterial({
   transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{color:uniforms.ki,time:{value:0},burst:uniforms.flash,power:uniforms.form},
   vertexShader:'varying vec2 pt;void main(){pt=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
   fragmentShader:`varying vec2 pt;uniform vec3 color;uniform float time,power,burst;
    void main(){
     vec2 xy=(pt-.5)*2.;float y=pt.y;
     float a=atan(xy.y,xy.x);
     float rib=sin(13.*a+time*3.)*.05+sin(27.*a-time*4.)*.038+cos(47.*a-time*6.)*.019;
     float w=.028*sin(21.*xy.y-5.*time)+.025*sin(38.*xy.y-time*8.);
     float r=length(xy*vec2(1.52,1.05))+rib+w-y*.13;
     float flame=(1.-smoothstep(.34,.94,r))*.33+pow(max(0.,1.-abs(r-.77)*6.5),2.)*.43;
     float fade=smoothstep(.07,.19,y)*(1.-smoothstep(.884,.998,y));
     gl_FragColor=vec4(color,fade*flame*(.28+power*.37+burst*2.0));
    }`}));
  scene.add(halo);
  const specks=[];
  for(let i=0;i<42;i++)specks.push(Math.sin(i*17)*1.14,Math.random()*3.5,Math.cos(i*17)*.36);
  const dustGeo=new T.BufferGeometry();
  dustGeo.setAttribute('position',new T.Float32BufferAttribute(specks,3));
  const sparks=new T.Points(dustGeo,new T.PointsMaterial({size:.044,color:0xffee88,blending:T.AdditiveBlending,transparent:true,depthWrite:false}));
  root.add(sparks);
  let current=-1,changed=-10;
  function setForm(k,animate){
   if(k===current)return;
   current=k;changed=animate?clock.getElapsedTime():-10;
   const id=skin?2:(k?1:0);
   body.geometry=model(id);uniforms.modelId.value=id;uniforms.form.value=k;
   uniforms.ki.value=rgb(energy(skin,k));circle.material.color.set(energy(skin,k));sparks.material.color.set(energy(skin,k))
  }
  setForm(0,false);
  function draw(t,v,step,hit,dir){
   const burst=Math.max(0,1-(t-changed)/.82);
   uniforms.flash.value=reduced.matches?0:burst;
   uniforms.breath.value=Math.sin(2.55*v+skin);
   uniforms.lead.value=dir;
   uniforms.guard.value=battle?1:0;
   uniforms.thrust.value=step;uniforms.recoil.value=hit;uniforms.impact.value=Math.max(0,hit);
   halo.position.set(root.position.x,1.98,-.43);
   halo.material.uniforms.time.value=v;
   const scale=1+burst*.13;
   halo.scale.setScalar(scale);circle.scale.setScalar(1+burst*.26);
   sparks.visible=current>0&&!reduced.matches;
   if(sparks.visible){
    const attr=sparks.geometry.attributes.position;
    for(let j=0;j<42;j++)attr.setY(j,(v*(1+j%3*.32)+j*1.54)%3.6);
    attr.needsUpdate=true;sparks.rotation.y=v*.56
   }
  }
  function dispose(){
   root.remove(body,circle,sparks);scene.remove(halo);
   for(const ob of [circle,sparks,halo]){ob.geometry.dispose();ob.material.dispose()}
   material.dispose();clear(root)
  }
  return {root,draw,skin,dispose,setForm}
 }
 let units=[],fx=group(scene),battle=false,stamp=-10,hits=[0,0],rot=0,drag=null,zoom=false;
 function clear(g){scene.remove(g);g.traverse(n=>n.geometry?.dispose())}
 function set(skins){
  clear(fx);fx=group(scene);hits=[0,0];units.forEach(v=>v.dispose());
  units=skins.map(fighter);battle=skins.length===2;rot=0;stamp=-10;zoom=false;resize()
 }
 function forms(levels,animate=true){levels.forEach((l,i)=>units[i]?.setForm(formId(l),animate))}
 function fire(d,l){
  forms(l);stamp=clock.getElapsedTime();hits=d;clear(fx);fx=group(scene);
  d.forEach((v,i)=>{if(!v)return;
    const co=energy(units[i].skin,formId(l[i]));
    const bolt=orb(fx,co,0,0,0,.395,.395,.395,true);bolt.userData={i,bolt:true};
    orb(bolt,white,0,0,.1,.81,.81,.81,true);
    for(let a=0;a<21;a++){const s=tube(fx,a%2?co:white,0,0,0,.01,.064,.32,5,true);s.userData={i,a:a*2.4,r:.66+Math.random()};s.rotation.z=a*2.4-PI/2}
  })
 }

 function resize(){
  let w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
  ren.setPixelRatio(Math.min(window.devicePixelRatio,1.65,Math.sqrt(1350000/(w*h))));ren.setSize(w,h,false);cam.aspect=w/h;
  cam.fov=battle?35:39;cam.updateProjectionMatrix()
 }
 new ResizeObserver(resize).observe(canvas);
 canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)};
 canvas.onpointermove=e=>{if(drag!=null){rot+=(e.clientX-drag)*.014;drag=e.clientX}};
 canvas.onlostpointercapture=()=>drag=null;
 let last=0;
 function loop(now){
  requestAnimationFrame(loop);if(document.hidden||canvas.clientWidth===0||now-last<32)return;last=now;
  const t=clock.getElapsedTime(),v=reduced.matches?0:t,dt=t-stamp;
  stars.position.y=(v*.18)%1;
  const offset=cam.aspect<1.85?1.85:2.58;
  const z=battle?Math.max(7.35,9.65/cam.aspect):Math.max(6.45,3.94/cam.aspect);
  cam.position.set(0,zoom?2.92:2.13,zoom?3.13:z);
  const shake=!reduced.matches&&hits.some(Boolean)&&dt>.57&&dt<.87?.062*Math.sin(102*t):0;
  cam.lookAt(shake,zoom?2.69:battle?1.74:1.78,0);
  units.forEach((a,i)=>{
   const dir=i?-1:1,step=hits[i]&&dt<.83?Math.sin(PI*dt/.83):0,hit=hits[1-i]&&dt>.56&&dt<1.06?Math.sin((dt-.56)*2*PI):0;
   a.root.position.x=battle?-dir*(offset-.47*step+.21*hit):0;
   a.root.rotation.y=battle?dir*.92:rot+.10+.14*Math.sin(v*.87);
   a.draw(t,v,step,hit,dir);
  });
  fx.children.forEach(o=>{let {i,bolt,a,r}=o.userData,dir=i?-1:1;
   if(bolt){o.visible=dt<.62;o.position.set(dir*(-offset+.76+(offset*2-.76)*Math.max(0,(dt-.21)/.41)),2.01+i*.29,.69);o.scale.setScalar(.13+Math.min(1,dt*4)*hits[i]*.012)}
   else{let k=(dt-.6)*2.3;o.visible=k>=0&&k<1;if(o.visible){o.position.set(dir*offset+Math.cos(a)*k*r,1.77+Math.sin(a)*k*r,.85);o.scale.setScalar(1.7*(1-k))}}
  });
  ren.render(scene,cam)
 }
 requestAnimationFrame(loop);return {set,fire,forms,zoom(z){zoom=!!z},resize}
}

