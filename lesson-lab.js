// Các khung hình dưới đây dùng thời gian mô phỏng. Độ dài và màu sắc có tính minh họa.
const LessonLab=(()=>{
const pi=Math.PI,{sin,cos,sqrt,abs,min,max}=Math,rad=pi/180;
const blue='#66caff',yellow='#ffd761',mint='#41e1bd',red='#ff758d',purple='#b29aff',white='#f0f5ff',gray='#899fbe';
const fmt=(x,d=2)=>Number(x.toFixed(d)).toLocaleString('vi-VN',{maximumFractionDigits:d});
function scene(ctx,name,[a,b,c],t){
 const path=(points,color=gray,w=2)=>{
  ctx.beginPath();points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y));ctx.lineWidth=w;ctx.strokeStyle=color;ctx.stroke();
 };
 function line(x,y,u,v,color,w){path([[x,y],[u,v]],color,w)}
 function rect(x,y,w,h,color,r=4){ctx.beginPath();ctx.roundRect(x,y,w,h,r);ctx.fillStyle=color;ctx.fill()}
 function dot(x,y,r,col=yellow){ctx.beginPath();ctx.arc(x,y,r,0,2*pi);ctx.fillStyle=col;ctx.fill()}
 function text(s,x,y,col=white,size=14){ctx.font='bold '+size+'px "Be Vietnam Pro",sans-serif';ctx.textAlign='center';ctx.fillStyle=col;ctx.fillText(s,x,y)}
 function arrow(x,y,u,v,color=yellow){
  const d=Math.atan2(v-y,u-x);line(x,y,u,v,color,2.7);
  for(const j of [-.5,.5])line(u,v,u-10*cos(d+j),v-10*sin(d+j),color,2.7);
 }
 function plot(fn,x,y,w,h,col){
  line(x,y,x+w,y,gray,1);line(x,y-h,x,y+h,gray,1);
  path(Array.from({length:481},(_,i)=>[x+w*i/480,y-h*fn(i/480)]),col,2);
 }
 function car(x,y,col){
  rect(x-20,y-20,40,16,col);rect(x-13,y-30,24,13,col);rect(x-10,y-28,17,7,'#243a55',2);
  for(const d of [-12,12]){dot(x+d,y-6,6,'#090f21');dot(x+d,y-6,3,white)}
 }
 function liquid(x,y,w,h,f,col){
  rect(x,y,w,h,'#253956');rect(x+4,y+h-4-(h-8)*f,w-8,(h-8)*f,col,2);
  path([[x,y],[x,y+h],[x+w,y+h],[x+w,y]],white);
  for(let j=1;j<=5;j++)line(x,y+h*j/6,x+10,y+h*j/6,white,1);
 }
 ctx.fillStyle='#0e1932';ctx.fillRect(0,0,520,270);ctx.lineCap='round';
 for(let x=10;x<520;x+=20)for(let y=10;y<270;y+=20)dot(x,y,.85,'#273859');
 switch(name){
 case 'scale':{
   const p=a*b,y=93+p*12;
   rect(144,26,174,9,gray);
   path(Array.from({length:25},(_,i)=>[222+(i===0||i===24?0:i%2?12:-12),35+(y-35)*i/24]),mint);
   for(let i=0;i<=10;i++){line(300,93+i*12,315,93+i*12,gray);if(i%2===0)text(i+' N',347,98+i*12)}
   arrow(245,y,296,y);rect(189,y,66,34,purple);text(fmt(a)+' kg',222,y+22,'#151936');
   return ['Trọng lượng',fmt(p)+' N','Khối lượng',fmt(a)+' kg'];
 }
 case 'moon':{
   const z=2*pi*a/29.53,f=(1-cos(z))/2;
   for(let j=0;j<80;j++)dot(j*47%520,j*97%270,j%3*.55,'#8895b5');
   for(let y=52;y<230;y+=35)arrow(6,y,47,y,yellow);
   ctx.beginPath();ctx.arc(162,126,87,0,pi*2);ctx.strokeStyle=gray;ctx.lineWidth=1;ctx.stroke();
   dot(162,126,22,blue);dot(155,120,11,mint);dot(175,134,6,mint);text('Trái Đất',162,170);
   const x=162-87*cos(z),y=126+87*sin(z);dot(x,y,12,'#394569');
   for(let i=-11;i<=11;i++)line(x-sqrt(144-i*i),y+i,x,y+i,white,1.4);
   dot(392,127,74,'#31405b');
   if(f>.001)for(let i=-73;i<=73;i++){
     const d=sqrt(74*74-i*i),side=z<=pi?1:-1;
     line(392+side*d*cos(z),127+i,392+side*d,127+i,white,1.4)
   }
   text('Nhìn từ Trái Đất',392,236);text('Quỹ đạo',162,236,gray);
   return ['Phần đĩa sáng',fmt(f*100,1)+'%','Ngày',fmt(a)];
 }
 case 'race':{
   const s=t%(100/min(a,b)+1);
   for(let i=0;i<2;i++){
    const y=101+94*i,col=i?yellow:mint;
    line(50,y,470,y,gray);car(55+405*min(1,s*(i?b:a)/100),y,col);
    text(i?'B':'A',24,y-10,col);text(fmt(min(100,s*(i?b:a)),1)+' m',260,y+22,col);
   }
   line(460,41,460,205,white);text('100 m',460,30);
   return ['Xe A',fmt(100/a)+' s','Xe B',fmt(100/b)+' s'];
 }
 case 'echo':{
   const right=130+2*a,s=(t*b/8)%(2*a),x=60+(right-60)*(1-abs(1-s/a));
   rect(right,40,18,182,purple);rect(33,102,27,64,blue);dot(46,135,10,'#14233d');
   line(60,135,right,135,gray,1);
   for(let i=0;i<3;i++){ctx.beginPath();ctx.arc(x,135,15+i*10,-.95+(s>a?pi:0),.95+(s>a?pi:0));ctx.strokeStyle=s>a?mint:yellow;ctx.stroke()}
   text(a+' m',(60+right)/2,207);text(s>a?'Âm phản xạ':'Âm tới',260,36,s>a?mint:yellow);
   return ['Quãng đường',2*a+' m','Thời gian',fmt(2*a/b,3)+' s'];
 }
 case 'mirror':case 'tir':{
   const glass=name==='tir',z=a*rad,u=sin(z)*(b||1);
   rect(0,133,520,137,glass?'#18416e':'#233351',0);line(30,133,490,133,blue,3);
   ctx.setLineDash([5,5]);line(260,18,260,251,gray);ctx.setLineDash([]);
   const y=glass?1:-1;
   arrow(260-112*sin(z),133+y*112*cos(z),260,133);
   arrow(260,133,260+112*sin(z),133+y*112*cos(z),mint);
   if(glass&&u<=1)arrow(260,133,260+112*u,133-112*sqrt(1-u*u),red);
   text('i = '+fmt(a)+'°',136,glass?218:52,yellow);
   text(glass?(u>1?'Phản xạ toàn phần':'Khúc xạ'):'Gương phẳng',360,glass?23:212,white);
   return glass?['Góc giới hạn',fmt(Math.asin(1/b)/rad)+'°','Góc khúc xạ',u>1?'Không có':fmt(Math.asin(u)/rad)+'°']:['Góc phản xạ',a+'°','Góc giữa hai tia',a*2+'°'];
 }
 case 'press':{
   const w=54*sqrt(b),d=18*(1-cos(t*1.5)),y=92+d,h=150-d/b;
   rect(82,210,280,20,blue);rect(55,y,54,229-y,blue);rect(360-w/2,h,w,229-h,blue);
   for(const [x,r,v] of [[82,54,y],[360,w,h]])rect(x-r/2,v-10,r,11,gray);
   arrow(82,y-71,82,y-15);arrow(360,h-16,360,h-89,mint);
   text(a+' N',141,62,yellow);text(a*b+' N',421,50,mint);
   text('S₁',82,179,'#163358',18);text('S₂',360,186,'#163358',18);
   return ['Lực nâng',a*b+' N','Lợi về lực',b+' lần'];
 }
 case 'wrench':{
   const x=102+6*a,z=b*rad,u=x+95*cos(z),v=135-95*sin(z),d=a*sin(z);
   const fx=102+6*d*sin(z),fy=135+6*d*cos(z);
   line(102,135,x,135,gray,18);dot(102,135,28,white);dot(102,135,14,'#233452');
   ctx.setLineDash([5,4]);line(x-370*cos(z),135+370*sin(z),x+370*cos(z),135-370*sin(z),gray,1);ctx.setLineDash([]);
   line(102,135,fx,fy,mint,3);arrow(x,135,u,v);text(c+' N',u,v-10,yellow);
   text('d = '+fmt(d)+' cm',261,245,mint);
   return ['Cánh tay đòn',fmt(d)+' cm','Moment',fmt(c*d/100)+' N·m'];
 }
 case 'mix':case 'calor':{
   const mix=name==='mix',u=mix?c:20+a/b/4200,v=mix?20:20+a/b/c;
   const eq=(u*a+b*v)/(a+b);
   for(const [i,T,l,col] of (mix?[[0,u,a/530,red],[1,v,b/530,blue],[2,eq,(a+b)/1050,purple]]:[[0,u,b/2.1,blue],[2,v,b/2.1,yellow]])){
     const x=43+i*165;liquid(x,63,104,133,l,col);text(fmt(T)+' °C',x+52,42,col,17);
     text(mix?(i===2?'Sau khi trộn':(i?b:a)+' g'):(i?'Mẫu B':'Nước'),x+52,226);
   }
   text(mix?'+':'Q như nhau',mix?178:260,136,white,16);if(mix)arrow(321,131,354,131);
   return mix?['Cân bằng',fmt(eq)+' °C','Tổng khối lượng',(a+b)+' g']:['Nước tăng',fmt(u-20)+' K','Mẫu B tăng',fmt(v-20)+' K'];
 }
 case 'track':{
   const phase=t*1.4,x=190-144*cos(phase),h=a*15;
   path(Array.from({length:101},(_,i)=>[46+i*2.88,215-h*(i/50-1)**2]),blue,4);
   dot(x,201-h*cos(phase)**2,12,yellow);
   const r=cos(phase)**2;for(const [i,f,label,col] of [[0,r,'Wₜ',mint],[1,1-r,'Wđ',purple]]){
     rect(380+i*57,64,32,150,'#253956');rect(380+i*57,214-150*f,32,150*f,col);text(label,396+i*57,237,col)
   }
   text(a+' m',55,42);
   return ['Cơ năng',a*b*10+' J','Tốc độ ở đáy',fmt(sqrt(20*a))+' m/s'];
 }
 case 'wire':{
   const r=6+sqrt(b)*12,x=83+1.75*a;
   rect(70,135-r,x-70,2*r,'#e49659');line(70,134-r*.55,x,134-r*.55,'#ffdbad',4);
   ctx.beginPath();ctx.ellipse(x,135,.43*r,r,0,0,pi*2);ctx.fillStyle='#ffc786';ctx.fill();
   line(70,65,x,65,white);text(a+' m',(70+x)/2,55);text(fmt(b)+' mm²',x,201,blue);
   return ['Điện trở',fmt(c*a/b,4)+' Ω','Tiết diện',fmt(b)+' mm²'];
 }
 case 'meter':{
   const k=a*b/60000;
   rect(98,31,324,209,'#2e4462',18);rect(122,62,276,62,'#121c30');text(k.toFixed(4)+' kWh',260,103,mint,29);
   for(let j=0;j<40;j++)rect(138+j*6,152,4,30,j<40*a/3000?yellow:gray);
   text(a+' W   ×   '+b+' phút',260,215);
   return ['Điện năng',fmt(k,4)+' kWh','Đổi sang J',fmt(a*b*60)+' J'];
 }
 case 'fall':{
   const T=sqrt(2*a/b),s=min(t%(T+1),T);
   line(42,234,240,234,gray,4);
   for(let i=0;i<=8;i++)dot(114,31+190*(i/8)**2,3,gray);
   dot(114,31+190*(s/T)**2,12,yellow);text(a+' m',62,132,white);
   plot(u=>u*u,280,217,189,156,mint);dot(280+189*s/T,217-156*(s/T)**2,5,yellow);text('Độ dời theo thời gian',378,34);
   return ['Thời gian rơi',fmt(T)+' s','Tốc độ chạm đất',fmt(b*T)+' m/s'];
 }
 case 'atwood':{
   const g=9.8*(b-a)/(a+b),d=g?Math.sign(g)*min(61,32*abs(g)*(t%(sqrt(61/32/abs(g))+.8))**2):0;
   dot(260,63,45,gray);dot(260,63,37,'#223555');dot(260,63,6,yellow);
   for(const [x,y,m,col] of [[215,156-d,a,mint],[305,156+d,b,purple]]){
     line(x,63,x,y,white);rect(x-34,y,68,36,col);text(fmt(m)+' kg',x,y+23,'#0d1831');
   }
   return ['Gia tốc',fmt(g)+' m/s²','Lực căng',fmt(a*(9.8+g))+' N'];
 }
 case 'impact':{
   const v=a*c/(a+b),time=t%((170/c+200/v)/28+.6),collide=170/(28*c),d=min(200,max(0,(time-collide)*v*28));
   line(28,171,498,171,gray,3);car(225+d+min(0,(time-collide)*c*28),171,mint);car(265+d,171,yellow);
   text(time<collide?'Trước va chạm':'Sau va chạm',260,66,white,17);text('p = '+fmt(a*c)+' kg·m/s',260,224,blue);
   return ['Vận tốc chung',fmt(v)+' m/s','Động năng giảm',fmt((a*c*c-(a+b)*v*v)/2)+' J'];
 }
 case 'orbit':{
   const r=36+a*22,z=t*b,x=252+r*cos(z),y=135+r*sin(z);
   ctx.beginPath();ctx.arc(252,135,r,0,2*pi);ctx.strokeStyle=gray;ctx.lineWidth=2;ctx.stroke();
   line(x,y,252,135,gray);dot(252,135,4);dot(x,y,9,white);arrow(x,y,x-55*sin(z),y+55*cos(z),mint);arrow(x,y,x-r*.7*cos(z),y-r*.7*sin(z));
   text('v',62,102,mint,20);text('aₕₜ',62,151,yellow,18);
   return ['Tốc độ',fmt(a*b)+' m/s','Gia tốc',fmt(a*b*b)+' m/s²'];
 }
 case 'error':{
   const m=(a+b+c)/3,u=x=>60+(x-9)*200;
   for(let i=0;i<=20;i++){line(60+i*20,212,60+i*20,i%5?202:192,gray);if(!(i%5))text(fmt(9+i/10),60+i*20,236)}
   ;[a,b,c].forEach((x,i)=>{line(60,70+43*i,u(x),70+43*i,blue,6);dot(u(x),70+43*i,7,yellow)});
   line(u(m),41,u(m),202,mint);text('Trung bình',u(m),28,mint);
   return ['Giá trị trung bình',fmt(m,3)+' cm','Sai số ngẫu nhiên',fmt((abs(a-m)+abs(b-m)+abs(c-m))/3,3)+' cm'];
 }
 case 'pendulum':{
   const w=sqrt(c/a),l=80+a*64,z=b*rad*cos(w*t),x=120+l*sin(z),y=23+l*cos(z);
   line(63,23,177,23,gray,5);line(120,23,x,y,white);dot(x,y,15,yellow);
   plot(u=>cos(w*t-4*pi*(1-u)),250,133,225,7*b,mint);dot(475,133-7*b*cos(w*t),5,yellow);text('Góc lệch · 2 chu kì',365,42);
   return ['Chu kì',fmt(2*pi/w)+' s','Tần số',fmt(w/2/pi)+' Hz'];
 }
 case 'beats':{
   plot(u=>.5*(sin(2*pi*a*(u+t*.18))+sin(2*pi*b*(u+t*.18))),36,136,450,75,blue);
   for(const sign of [1,-1])path(Array.from({length:200},(_,j)=>[36+450*j/199,136+sign*75*abs(cos(pi*(a-b)*(j/199+t*.18)))]),yellow,1.6);
   text('Tín hiệu tổng trong 1 s',260,33);
   return ['Tần số phách',abs(a-b)+' Hz','Khoảng giữa hai phách',a===b?'Không có phách':fmt(1/abs(a-b),3)+' s'];
 }
 case 'plates':case 'flux':{
   const plates=name==='plates',r=plates?52+b*14:196;
   for(let i=0;i<7;i++)arrow(260-r,48+i*29,260+r,48+i*29,blue);
   if(plates){
     for(const dir of [-1,1]){
       rect(250+r*dir,25,20,220,dir===1?blue:red);
       for(let j=0;j<6;j++)text(dir===1?'−':'+',260+r*dir,50+35*j,'#14213a',18)
     }
     if(c)arrow(260,120,260+Math.sign(c)*min(r-18,55),120,yellow);
     dot(260,120,12,c<0?blue:c>0?red:white);text(c===0?'0':c>0?'+':'−',260,126,'#122034',17);
     return ['Điện trường',fmt(a*100/b)+' V/m','Lực có dấu',fmt(a*c/10/b,3)+' µN'];
   }
   const z=a*rad;
   line(260-95*sin(z),135+95*cos(z),260+95*sin(z),135-95*cos(z),white,7);
   arrow(260,135,260+94*cos(z),135+94*sin(z));text('B',68,26,blue);text('Pháp tuyến',381,26,yellow);
   return ['Từ thông',fmt(b*c*cos(z)/10,3)+' mWb','Góc',a+'°'];
 }
 case 'joule':{
   path([[235,65],[68,65],[68,182],[452,182],[452,65],[273,65]],gray,4);
   line(235,40,235,90,white,4);line(273,52,273,78,white,4);
   path(Array.from({length:39},(_,i)=>[108+i*8,182+14*sin(pi*i/2)]),'hsl('+max(0,52-a*a*b/4)+' 96% 60%)',5);
   if(a)for(let i=0;i<10;i++)dot(78+(i*36+t*a*30)%360,128,3,mint);
   text('I = '+fmt(a)+' A',153,45);text('R = '+b+' Ω',260,232);
   return ['Công suất',fmt(a*a*b)+' W','Nhiệt lượng',fmt(a*a*b*c)+' J'];
 }
 case 'heat':{
   const q=a/b>3013.9999?3014:a/b,temp=min(100,max(0,(q-334)/4.2)),v=max(0,(q-754)/2260);
   liquid(41,52,135,160,.82*min(1,q/334)*(1-v),'#438bd0');
   if(q<334){const h=100*sqrt(1-q/334);rect(109-h/2,208-h-(1-h/100)*72,h,h,'#b1ecff')}
   for(let j=0;j<v*24;j++)dot(50+j*37%115,214-(t*36+j*17)%195,3,'#c3deff');
   const px=x=>224+x*.085,py=y=>205-1.4*y;
   path([[224,35],[224,205],[496,205]],gray);path([[224,205],[px(334),205],[px(754),65],[px(3014),65]],mint,4);
   dot(px(q),py(temp),6,yellow);text('T (°C)',252,31);text('Q/m (kJ/kg)',416,236);
   return ['Nhiệt độ',fmt(temp)+' °C','Trạng thái',q===0?'Nước đá':q<334?'Đang tan':q<754?'Nước lỏng':v<1?'Đang sôi':'Hơi bão hòa'];
 }
 case 'gas':{
   const v=sqrt(3*8314*a/b),fold=x=>1-abs(((x%2)+2)%2-1);
   rect(38,28,444,214,'#4b6388');rect(40,30,440,210,'#102341');
   for(let i=0;i<60;i++){
     const u=t*v/620*(.4+i%7*.13);
     dot(48+424*fold(i*.77+u*cos(i*3)),40+190*fold(i*.413+u*sin(i*3)),4,i%3?mint:yellow)
   }
   return ['Tốc độ hiệu dụng',fmt(v,1)+' m/s','Động năng TB',fmt(1.5*1.380649*a/1000,3)+' zJ'];
 }
 case 'transform':{
   rect(125,37,270,196,gray,15);rect(153,64,214,142,'#0e1932',8);
   for(const [x,n,col] of [[139,b,red],[381,c,blue]]){
    const k=2+n/50;
    for(let i=0;i<k;i++)line(x-31,76+i*116/k,x+31,79+i*116/k,col,4);
    text(n+' vòng',x,256,col)
   }
   text(a+' V',56,141);text(fmt(a*c/b)+' V',456,141);
   for(let j=0;j<6;j++)dot(168+(j*33+28*sin(t*3)+198)%198,51,4,yellow);
   return ['Điện áp ra',fmt(a*c/b)+' V','Chế độ',b===c?'Cách li':b>c?'Hạ áp':'Tăng áp'];
 }
 case 'ac':{
   const z=t*a,E=a*b*c*.02;
   rect(20,64,52,140,red);rect(203,64,52,140,blue);text('N',46,141);text('S',229,141);
   for(let i=0;i<4;i++)arrow(77,81+35*i,196,81+35*i,gray);
   for(let i=0;i<2;i++)line(137-52*sin(z),85+i*94+17*cos(z),137+52*sin(z),85+i*94-17*cos(z),yellow,4);
   for(let j of [-1,1])line(137+j*52*sin(z),85-j*17*cos(z),137+j*52*sin(z),179-j*17*cos(z),yellow,4);
   plot(u=>sin(z-4*pi*(1-u)),287,133,205,62,mint);
   text('e(t) · Hai chu kì',390,46);text('S = 0,02 m²',138,238);
   return ['Biên độ',fmt(E)+' V','Tần số',fmt(a/2/pi)+' Hz'];
 }
 case 'binding':{
   const d=1+.5*(1+sin(t))*a/.2;
   for(let i=0;i<b;i++){
     const r=9*sqrt(i)*d,z=i*2.4;
     dot(150+r*cos(z),135+r*sin(z),8,i%2?red:blue)
   }
   arrow(263,135,309,135,yellow);text(fmt(a*931.5,3),404,138,yellow,27);text('MeV',404,166);text(b+' nucleon',150,253);
   return ['Liên kết',fmt(a*931.5,3)+' MeV','Liên kết riêng',fmt(a*931.5/b,3)+' MeV'];
 }
 }
}


// Bên trái là mô hình, bên phải biểu diễn quan hệ khi giữ các biến còn lại cố định.
function relation(item,inputs,values,canvas){
 const chart=document.getElementById('folioChart');
 if(!chart||canvas.id!=='readCanvas')return;
 const funcs={
  scale:[0,'Trọng lượng','N',(a,b)=>a*b],
  moon:[0,'Phần đĩa sáng','%',a=>50*(1-cos(2*pi*a/29.53))],
  race:[0,'Thời gian xe A','s',a=>100/a],
  echo:[0,'Thời gian âm đi và về','s',(a,b)=>2*a/b],
  mirror:[0,'Góc giữa hai tia','°',a=>2*a],
  press:[1,'Lực nâng','N',(a,b)=>a*b],
  wrench:[1,'Moment lực','N·m',(a,b,c)=>a*c*sin(b*rad)/100],
  mix:[0,'Nhiệt độ cân bằng','°C',(a,b,c)=>(a*c+b*20)/(a+b)],
  track:[0,'Tốc độ ở đáy','m/s',a=>sqrt(20*a)],
  tir:[1,'Góc giới hạn','°',(a,b)=>Math.asin(1/b)/rad],
  wire:[1,'Điện trở','Ω',(a,b,c)=>c*a/b],
  meter:[1,'Điện năng','kWh',(a,b)=>a*b/60000],
  error:[0,'Sai số ngẫu nhiên','cm',(a,b,c)=>{const m=(a+b+c)/3;return (abs(a-m)+abs(b-m)+abs(c-m))/3}],
  fall:[0,'Thời gian rơi','s',(a,b)=>sqrt(2*a/b)],
  atwood:[1,'Gia tốc','m/s²',(a,b)=>9.8*(b-a)/(b+a)],
  impact:[1,'Vận tốc chung','m/s',(a,b,c)=>a*c/(a+b)],
  orbit:[1,'Gia tốc hướng tâm','m/s²',(a,b)=>a*b*b],
  pendulum:[0,'Chu kì','s',(a,b,c)=>2*pi*sqrt(a/c)],
  beats:[1,'Tần số phách','Hz',(a,b)=>abs(a-b)],
  plates:[1,'Điện trường','V/m',(a,b)=>a*100/b],
  joule:[0,'Nhiệt lượng','J',(a,b,c)=>a*a*b*c],
  heat:[0,'Nhiệt độ','°C',(a,b)=>min(100,max(0,(a/b-334)/4.2))],
  calor:[2,'Độ tăng nhiệt độ B','K',(a,b,c)=>a/b/c],
  gas:[0,'Tốc độ hiệu dụng','m/s',(a,b)=>sqrt(3*8314*a/b)],
  flux:[0,'Từ thông','mWb',(a,b,c)=>b*c*cos(a*rad)/10],
  transform:[2,'Điện áp ra','V',(a,b,c)=>a*c/b],
  ac:[0,'Biên độ suất điện động','V',(a,b,c)=>a*b*c*.02],
  binding:[0,'Năng lượng liên kết','MeV',a=>a*931.5]
 };
 const [idx,title,unit,calc]=funcs[item.code],el=inputs[idx],p=item.params[idx],g=chart.getContext('2d');
 const X=48,Y=194,D=246,H=122;
 const num=x=>abs(x)<1e-8?'0':fmt(+x.toPrecision(4),4);
 const text=(s,x,y,color='#485879',size=10,align='center')=>{
  g.fillStyle=color;g.font='600 '+size+'px "Be Vietnam Pro",sans-serif';g.textAlign=align;g.fillText(s,x,y)
 };
 function line(x,y,a,b,color='#e1e8f6',dash=[]){
   g.setLineDash(dash);g.strokeStyle=color;g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(a,b);g.stroke()
 }
 const update=e=>{
   const r=chart.getBoundingClientRect();
   const u=min(1,max(0,((e.clientX-r.left)*320/r.width-X)/D));
   el.value=+el.min+u*(el.max-el.min);
   el.dispatchEvent(new Event('input',{bubbles:true}));
 };
 chart.onpointerdown=e=>{chart.setPointerCapture(e.pointerId);update(e)};
 chart.onpointermove=e=>{if(chart.hasPointerCapture(e.pointerId))update(e)};
 let previousKey='';
 return ()=>{
   const k=values.join(',');
   if(k===previousKey)return;previousKey=k;
   const lo=+el.min,hi=+el.max,at=v=>{const inputs=[...values];inputs[idx]=v;return calc(...inputs)};
   const points=Array.from({length:201},(_,i)=>at(lo+(hi-lo)*i/200));
   const a=min(...points,0),b=max(...points,0)||1;
   const y=v=>Y-H*(v-a)/(b-a),xx=X+D*(values[idx]-lo)/(hi-lo),v=calc(...values),yy=y(v);
   g.setTransform(3,0,0,3,0,0);g.fillStyle='#fbfdff';g.fillRect(0,0,320,270);
   text(title,18,23,'#28385e',12,'left');text(num(v)+' '+unit,18,48,'#6040d6',17,'left');
   for(let j=0;j<=4;j++){
    const x=X+j*D/4,t=Y-j*H/4;line(X,t,X+D,t);line(x,Y-H,x,Y);
    if(j%2===0){text(num(a+(b-a)*j/4),X-5,t+3,'#485879',9,'right');text(num(lo+(hi-lo)*j/4),x,Y+14)}
   }
   line(X,y(0),X+D,y(0),'#93a3b9');line(X,Y-H,X,Y,'#93a3b9');
   g.setLineDash([]);g.lineWidth=2.4;g.strokeStyle='#018692';g.beginPath();
   points.forEach((v,i)=>g.lineTo(X+D*i/200,y(v)));g.stroke();
   line(xx,Y,xx,yy,'#653ce2',[3,3]);line(X,yy,xx,yy,'#653ce2',[3,3]);
   for(const [r,c] of [[10,'#7657f52b'],[5,'#6141db'],[2,'#fff']]){
    g.beginPath();g.arc(xx,yy,r,0,2*pi);g.fillStyle=c;g.fill();
   }
   text(p.label+'  ·  '+fmt(values[idx],3)+' '+p.unit,165,231,'#5e3ed3',11);
   text('Kéo trên đồ thị để thay đổi thông số',160,255,'#566887',10)
 };
}

function phaseScene(ctx,[A,w,deg],t,small){
 const W=small?260:520,H=small?412:225;
 const ink='#14234b',sub='#526386',grid='#dce6f5',aqua='#008a98',plum='#603be0',pink='#e74267';
 const p=w*t+deg*rad,L=65,C=184,O=115,R=A*6.3,dy=-R*cos(p),X=C-R*sin(p),Y=O+dy;
 const line=(x,y,u,v,color=grid,l=1,d=[])=>{ctx.setLineDash(d);ctx.strokeStyle=color;ctx.lineWidth=l;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,v);ctx.stroke();ctx.setLineDash([])};
 const label=(s,x,y,c=sub,n=8,align='center')=>{ctx.fillStyle=c;ctx.font='bold '+n+'px "Be Vietnam Pro",sans-serif';ctx.textAlign=align;ctx.fillText(s,x,y)};
 const circle=(x,y,r,color,border)=>{
  ctx.beginPath();ctx.arc(x,y,r,0,2*pi);
  if(color){ctx.fillStyle=color;ctx.fill()}
  if(border){ctx.strokeStyle=border;ctx.lineWidth=1;ctx.stroke()}
 };
 ctx.fillStyle='#fbfdff';ctx.fillRect(0,0,W,H);ctx.lineCap='round';
 for(let x=5;x<W;x+=10)for(let y=5;y<H;y+=10)circle(x,y,.46,'#d7e4f1');
 label('CON LẮC LÒ XO',L,17,sub,7.6);label('ĐƯỜNG TRÒN PHA',C,17,sub,7.6);
 for(let j=-1;j<=1;j++){
   const y=O+j*R;line(28,y,255,y,grid,1,[3,3]);label(j===0?'O':j>0?'−A':'+A',19,y+3,j?plum:sub);
 }
 line(30,191,30,33,sub);line(27,38,30,33,sub);line(33,38,30,33,sub);label('x',21,36);
 line(C,38,C,192,grid);line(C-67,O,C+67,O,grid);
 circle(C,O,R,'#7146ff09','#a59ad8');
 for(let i=0;i<24;i++)circle(C+R*sin(i*pi/12),O-R*cos(i*pi/12),i%6?.95:1.9,i%6?'#b7b1dd':plum);
 const theta=p%(2*pi);ctx.beginPath();ctx.moveTo(C,O);ctx.arc(C,O,min(20,R*.64),-pi/2,-pi/2-theta,true);ctx.closePath();ctx.fillStyle='#ffd04c8f';ctx.fill();
 line(C,O,X,Y,plum,1.7);circle(C,O,2,plum);
 line(L,Y,small?252:290,Y,aqua,1,[2,2]);
 for(let i=0;i<8;i++)line(44+i*5,32,49+i*5,26,sub,.7);
 line(43,32,87,32,ink,2.5);
 for(let i=0;i<160;i++){
   const px=k=>L+7*sin(k*pi/8),py=k=>32+(Y-41)*k/160;
   line(px(i),py(i),px(i+1),py(i+1),i%16<8?'#465c82':'#91aacc',1.25)
 }
 const ball=ctx.createRadialGradient(L-4,Y-5,.5,L,Y,11);
 ball.addColorStop(0,'#d4f9ff');ball.addColorStop(.35,'#17cced');ball.addColorStop(1,'#1849ba');
 circle(L,Y,15,'#0db8e024');circle(L,Y,10,ball,'#1261b2');
 circle(X,Y,9,'#ff3a6930');circle(X,Y,4.6,pink,'white');label('M',X+9,Y-6,pink,9);
 label('x = '+fmt(A*cos(p))+' cm',L,207,aqua,9);
 label('Pha  '+fmt(((p%(2*pi))+2*pi)%(2*pi))+' rad',C,207,plum,9);
 if(small)ctx.translate(-260,211);else line(260,10,260,214,grid);
 const B=290,G=207,cycle=t*w/(2*pi),u=cycle-Math.floor(cycle);
 label('LI ĐỘ THEO THỜI GIAN',390,17,sub,7.6);
 for(let i=0;i<=8;i++)line(B+i*G/8,40,B+i*G/8,187,grid,.6);
 for(let j=-1;j<=1;j++){
   line(B,O+j*R,501,O+j*R,j?grid:sub,.8);
   label(j?fmt(-j*A):'0',B-6,O+j*R+2,sub,7,'right');
 }
 line(B,190,B,36,sub);label('x (cm)',B,31);label('t',508,O+3);
 const point=v=>[B+G*v,O-R*cos(v*2*pi+deg*rad)];
 const curve=(end,color,d,width)=>{
   ctx.beginPath();ctx.setLineDash(d);
   for(let i=0;i<=160;i++)ctx.lineTo(...point(i*end/160));
   ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke();ctx.setLineDash([]);
 };
 curve(1,'#acbdda',[3,3],1.3);curve(u,aqua,[],2.1);
 const [xx,yy]=point(u);
 line(B,yy,xx,yy,aqua,1,[2,2]);line(xx,yy,xx,188,pink,1,[2,2]);
 circle(xx,yy,7,'#e7426729');circle(xx,yy,3.6,pink,'white');
 for(let i=0;i<=4;i++)label(['0','T/4','T/2','3T/4','T'][i],B+G*i/4,198,sub,7.5);
 label('T = '+fmt(2*pi/w)+' s',395,212,aqua,8.5);
 return ['Li độ x',fmt(A*cos(p))+' cm','Vận tốc v',fmt(-A*w*sin(p))+' cm/s'];
}

function mount(item,canvas,controls,meters){
 const values=item.params.map(x=>x.value),ctx=canvas.getContext('2d');
 let time=0,frame=0,previous=0,playing=!matchMedia('(prefers-reduced-motion: reduce)').matches,disposed=false;
 const phase=item.code==='phase';
 let small=phase&&canvas.id==="readCanvas"&&canvas.clientWidth<520;
 const sweep=!phase&&!['press','race','echo','track','atwood','fall','impact','orbit','pendulum','beats','gas','transform','ac','heat','joule'].includes(item.code);
 if(sweep)playing=false;
 let W=small?260:520,H=phase?(small?436:225):270;
 canvas.width=W*(small?4:2);canvas.height=H*(small?4:2);
 
 controls.innerHTML=item.params.map(p=>'<label>'+p.label+'<output></output><input type="range" min="'+p.min+'" max="'+p.max+'" step="'+p.step+'" value="'+p.value+'"></label>').join('')+
 '<div><button type="button" data-play></button><button type="button" data-reset>Đặt lại</button></div>';
 controls.classList.add('lessonControls');const play=controls.querySelector('[data-play]');
 let visible=true;
 const watcher=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting});
 watcher.observe(canvas);
 let scrub,resize,lastLaw;
 const live=phase&&canvas.id==='readCanvas'?document.getElementById('phaseLaw'):null;
 if(live){
   resize=new ResizeObserver(()=>{
    const narrow=canvas.clientWidth<520;
    if(!canvas.clientWidth||narrow===small)return;
    small=narrow;W=small?260:520;H=small?436:225;
    canvas.width=W*(small?4:2);canvas.height=H*(small?4:2);
    draw()
   });
   resize.observe(canvas);
 }
 if(phase){
  const label=document.createElement('label');
  label.innerHTML='Thời điểm trong chu kì<output></output><input aria-label="Thời điểm trong chu kì" type="range" min="0" max="1000" step="1">';
  controls.appendChild(label);scrub=label.lastElementChild;
  scrub.oninput=()=>{playing=false;run();time=+scrub.value/1000*2*pi/values[1]*(1-1e-10);draw()};
 }
 function draw(){
  ctx.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  if(phase){
    if(live&&lastLaw!==values.join()){
     lastLaw=values.join();
     const [a,w,d]=values,decimal=v=>String(v).replace('.','{,}');
     const gcd=(u,v)=>v?gcd(v,u%v):u;
     const g=gcd(abs(d),180),n=abs(d)/g,k=180/g;
     const phi=d===0?'':(d>0?'+':'-')+(k===1?'\\pi':'\\frac{'+(n===1?'':n)+'\\pi}{'+k+'}');
     live.innerHTML=TexView.render('$x='+decimal(a)+'\\cos\\!\\left('+(w===1?'':decimal(w))+'t'+phi+'\\right)\\,\\mathrm{cm}$');
    }
    const frac=(time*values[1]/(2*pi))%1;
    scrub.value=Math.round(frac*1000);
    scrub.previousElementSibling.textContent=fmt(frac*2*pi/values[1])+' s';
  }
  const [l,x,r,y]=phase?phaseScene(ctx,values,time,small):scene(ctx,item.code,values,time);
  chartUpdate?.();
  const html='<div><small>'+l+'</small><strong>'+x+'</strong></div><div><small>'+r+'</small><strong>'+y+'</strong></div>';
  if(meters.lastMarkup!==html){meters.innerHTML=html;meters.lastMarkup=html}
 }
 function tick(now){
   if(disposed)return;
   if(now-previous>=32){
     if(visible&&!document.hidden&&canvas.getClientRects().length&&(canvas.id!=='readCanvas'||(lab.classList.contains('hidden')&&hbModal.classList.contains('hidden')))){time+=min(.07,(now-previous)/1000);
       if(sweep){
        const el=inputs[0],p=item.params[0];
        el.value=p.min+(p.max-p.min)*(.5-.5*cos(time*.65));values[0]=+el.value;
        el.previousElementSibling.textContent=fmt(values[0],3)+' '+p.unit;
       }
       draw()}
     previous=now;
   }
   frame=requestAnimationFrame(tick);
 }
 function run(){
   cancelAnimationFrame(frame);play.textContent=playing?'Ⅱ Tạm dừng':sweep?'▷ Quét thông số':'▷ Phát';play.setAttribute('aria-pressed',playing);
   if(playing){previous=performance.now();frame=requestAnimationFrame(tick)}
 }
 const inputs=[...controls.querySelectorAll('input')].slice(0,item.params.length);
 if(live){
  for(const b of document.querySelectorAll('#phaseSteps button'))b.onclick=()=>{scrub.value=b.dataset.tick;scrub.oninput()};
 }
 const chartUpdate=phase?null:relation(item,inputs,values,canvas);
 inputs.forEach((el,i)=>{
   el.oninput=()=>{
     if(sweep&&playing){playing=false;run()}
     values[i]=+el.value;
     if(item.code==='heat'&&i===1){
       inputs[0].max=(3014*values[1]).toFixed(1);
       inputs[0].step='0.1';
       inputs[0].oninput();
     }
     el.previousElementSibling.textContent=fmt(values[i],3)+' '+item.params[i].unit;
     time=0;draw()
   };
   el.oninput();
 });
 play.onclick=()=>{
   if(!playing&&sweep){
     const p=item.params[0];time=Math.acos(1-2*(values[0]-p.min)/(p.max-p.min))/.65;
   }
   playing=!playing;run()
 };
 if(phase){
   canvas.style.touchAction='none';
   let target='';
   const pos=e=>{const b=canvas.getBoundingClientRect();const k=min(b.width/W,b.height/H);return [(e.clientX-b.left-b.width/2)/k+W/2,(e.clientY-b.top-b.height/2)/k+H/2]};
   function drag(e){
     if(!target)return;
     const [x,y]=pos(e),[A,w,d]=values,R=A*6.3;
     if(target==='plot')time=min(.99999,max(0,(x-(small?30:290))/207))*2*pi/w;
     else {
       let angle=Math.atan2(184-x,115-y);
       if(target==='ball'){
         angle=Math.acos(max(-1,min(1,(115-y)/R)));
         if(sin(time*w+d*rad)<-1e-6)angle=-angle;
       }
       time=((angle-d*rad+4*pi)%(2*pi))/w;
     }
     draw()
   }
   canvas.onpointerdown=e=>{
     const [x,y]=pos(e);
     if((small?y>221:x>263))target='plot';
     else if(x>110)target='circle';
     else if(Math.abs(x-65)<30)target='ball';
     else return;
     canvas.setPointerCapture(e.pointerId);playing=false;run();drag(e)
   };
   canvas.onpointermove=drag;
   canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=()=>target='';
 }
 controls.querySelector('[data-reset]').onclick=()=>{inputs.forEach((el,i)=>{el.value=item.params[i].value;el.oninput()});run()};
 run();
 return ()=>{resize?.disconnect();watcher.disconnect();
 if(phase){
 canvas.onpointerdown=canvas.onpointermove=canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=null;
 canvas.style.touchAction='';canvas.width=1040;canvas.height=540;
 }
 disposed=true;cancelAnimationFrame(frame);controls.classList.remove('lessonControls')};
}
return {mount};
})();

