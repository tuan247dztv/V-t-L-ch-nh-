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
 const index=new Map();
 function origin(part,q){
   if(!index.size)for(const p of PARTS)for(const a of p.questions)index.set(a.topic+'|'+a.question,p.id);
   return index.get(q.topic+'|'+q.question)||part.id
 }

 const names={
   readplot:'Đọc đồ thị',capgroup:'Bộ tụ điện',potential:'Điện tích trong điện trường',meters:'Đo điện trên mạch',coilheat:'Dây dẫn tỏa nhiệt',bounce:'Bóng chạm tường',chute:'Chuyển động của dù',incline:'Vật trên dốc',wire:'Dây dẫn thẳng',rays:'Chùm tia sáng',filter:'Ánh sáng và vật',gravity:'Vật và trọng lực',pend:'Con lắc đơn',spring:'Con lắc lò xo',harmonic:'Dao động và li độ',damp:'Dao động tắt dần',drive:'Hệ dao động có ngoại lực',circle:'Chuyển động tròn',phase:'Hai dao động',wave:'Sóng trên dây',long:'Sóng dọc',standing:'Sóng trên dây',sound:'Nguồn âm',echo:'Xung âm và vách chắn',water:'Hai nguồn sóng nước',em:'Sóng điện từ',prism:'Ánh sáng qua lăng kính',spectra:'Quang phổ',young:'Thí nghiệm hai khe',mirror:'Ánh sáng và gương',image:'Vật và gương phẳng',shade:'Nguồn sáng và vật cản',lens:'Đường đi của ánh sáng',bend:'Hai môi trường',field:'Điện tích điểm',cap:'Hai bản kim loại',charge:'Tương tác điện',current:'Hạt tải điện',circuit:'Mạch điện',battery:'Nguồn điện',power:'Mạch điện và tải',magnet:'Từ trường',coil:'Cuộn dây và nam châm',generator:'Khung dây quay',transform:'Hai cuộn dây',motor:'Dây dẫn trong từ trường',earth:'Trái Đất trong không gian',moon:'Trái Đất và Mặt Trăng',solar:'Hệ hành tinh',wind:'Năng lượng trong tự nhiên',
   ruler:'Thước chia độ',scale:'Cân và mẫu vật',clock:'Đồng hồ bấm giây',temperature:'Nhiệt kế',heat:'Trao đổi nhiệt',ice:'Nước và nước đá',gas:'Mô hình chất khí',particle:'Chuyển động nhiệt',solid:'Mô hình chất rắn',nucleus:'Mô hình hạt nhân',decay:'Mô hình phân rã',fall:'Vật rơi',throw:'Quỹ đạo của vật',motion:'Chuyển động trên đường',force:'Vật chịu lực',collision:'Tương tác hai vật',lever:'Thanh và điểm tựa',float:'Vật trong chất lỏng',press:'Áp lực lên mặt đỡ',energy:'Chuyển động trên máng',work:'Kéo vật trên mặt phẳng',graph:'Đồ thị của đề bài'
 };
 const defaults={
  ch1_p1:'harmonic',ch1_p2:'harmonic',ch1_p3:'drive',song_co:'wave',do_thi_song:'wave',giao_thoa_song:'water',song_dien_tu:'em',sas_p1:'prism',sas_p2:'young',sas_p3:'em',ch3_p1:'field',ch3_p2:'cap',ch3_p3:'cap',ch4_p1:'circuit',ch4_p2:'battery',ch4_p3:'power',
  g6_p1:'ruler',g6_p2:'force',g6_p3:'wind',g6_p4:'solar',g7_p1:'motion',g7_p2:'sound',g7_p3:'mirror',g7_p4:'magnet',g8_p1:'float',g8_p2:'lever',g8_p3:'circuit',g8_p4:'heat',g9_p1:'energy',g9_p2:'bend',g9_p3:'lens',g9_p4:'circuit',g9_p5:'coil',g10_p1:'motion',g10_p2:'fall',g10_p3:'force',g10_p4:'work',g10_p5:'collision',g10_p6:'circle',
  g12_p1:'particle',g12_p2:'heat',g12_p3:'gas',g12_p4:'motor',g12_p5:'generator',g12_p6:'nucleus',g12_p7:'heat',g12_p8:'particle',g12_p9:'gas',g12_p10:'em',g12_p11:'nucleus',g12_p12:'decay',
  lt6_gk1:'ruler',lt6_ck1:'force',lt6_gk2:'wind',lt6_ck2:'solar',lt7_gk1:'motion',lt7_ck1:'sound',lt7_gk2:'mirror',lt7_ck2:'magnet',lt8_gk1:'float',lt8_ck1:'lever',lt8_gk2:'heat',lt8_ck2:'circuit',lt9_gk1:'energy',lt9_ck1:'bend',lt9_gk2:'circuit',lt9_ck2:'generator',lt10_gk1:'motion',lt10_ck1:'force',lt10_gk2:'energy',lt10_ck2:'circle',lt11_gk1:'harmonic',lt11_ck1:'wave',lt11_gk2:'field',lt11_ck2:'circuit',lt12_gk1:'heat',lt12_ck1:'gas',lt12_gk2:'coil',lt12_ck2:'nucleus'
 };
 const rules=[
  ['young',/y.?âng|young|hai khe|khe đôi|giao thoa ánh sáng|vân (sáng|tối|giao thoa)|khoảng vân/],
  ['spectra',/quang phổ/],['prism',/lăng kính|tán sắc|cầu vồng/],
  ['lens',/thấu kính|kính lúp|tiêu cự|quang tâm|phân kì|tật cận|viễn thị/],
  ['image',/ảnh (ảo |của .*|qua |tạo bởi )?gương|trước gương|khoảng cách ảnh|di chuyển.*gương/],
  ['shade',/bóng tối|nửa tối|vật cản sáng/],['bend',/khúc xạ|snell|chiết suất|phản xạ toàn phần|góc tới hạn|mặt phân cách/],
  ['echo',/tiếng vang|phản xạ âm|đo độ sâu biển|âm phản xạ|cách âm/],['mirror',/gương phẳng|phản xạ ánh sáng|tia (tới|phản xạ)|góc phản xạ|định luật phản xạ/],
  ['em',/sóng điện từ|truyền sóng vô tuyến|hồng ngoại|tử ngoại|điện từ trường/],
  ['standing',/sóng dừng|bụng sóng|nút sóng/],['water',/giao thoa sóng|hai nguồn|sóng nước|nguồn kết hợp/],['long',/sóng dọc/],['sound',/nguồn âm|âm thanh|sóng âm|độ to|độ cao của âm|ngưỡng nghe|tiếng ồn|siêu âm/],
  ['pend',/con lắc đơn|dao động (cơ|tuần hoàn)|quả lắc|dây treo/],['damp',/tắt dần|giảm xóc/],['drive',/cưỡng bức|cộng hưởng/],['phase',/độ lệch pha|hai dao động/],['spring',/lò xo|hooke|đàn hồi|lực kế|độ cứng/],['circle',/chuyển động tròn|hướng tâm|tốc độ góc/],
  ['harmonic',/dao động điều h[òo]a|li độ|tần số góc|pha ban đầu/],
  ['transform',/biến (thế|áp)|sạc không dây/],['generator',/máy phát|đinamô|từ thông|điện xoay chiều|dòng xoay chiều/],['coil',/cuộn dây|cảm ứng điện từ|nam châm điện|faraday|lenz|ống dây|lõi sắt/],
  ['motor',/lực từ|dây dẫn.*từ trường|động cơ điện/],['magnet',/nam châm|la bàn|đường sức từ|từ trường trái đất/],
  ['cap',/tụ điện|điện dung|hai bản|điện trường đều|ghép tụ|bản kim loại/],['charge',/hai điện tích|cu.lông|coulomb|tương tác điện|nhiễm điện/],
  ['field',/điện tích điểm|cường độ điện trường|đường sức điện/],['current',/chiều dòng điện|vận tốc trôi|hạt tải điện|êlectron trong|dịch chuyển.*điện tích/],
  ['power',/công suất điện|điện năng|bóng đèn|tỏa nhiệt|tiêu thụ điện/],['battery',/nguồn điện|điện trở trong|pin và acquy/],['circuit',/mạch điện|ampe kế|vôn kế|điện trở|định luật ôm|định luật ohm/],
  ['decay',/phóng xạ|phân rã|bán rã|định tuổi/],['nucleus',/hạt nhân|nucleon|phân hạch|nhiệt hạch|đồng vị|năng lượng liên kết/],
  ['gas',/khí lí tưởng|khí lý tưởng|đẳng (nhiệt|tích|áp)|boyle|charles|pít.tông/],['particle',/phân tử|khí đơn nguyên tử|brown|động học khí/],
  ['ice',/nóng chảy|đông đặc|nước đá|cục đá|viên đá/],['temperature',/nhiệt kế|thang nhiệt|đo nhiệt độ|celsius|kelvin|fahrenheit|độ c|độ f|đổi đơn vị nhiệt độ/],['heat',/nhiệt dung|hóa hơi|hoá hơi|dẫn nhiệt|đối lưu|truyền nhiệt|đun nước/],
  ['moon',/mặt trăng|trăng (tròn|khuyết|bán nguyệt)|không trăng/],['earth',/ngày và đêm|tự quay|trái đất|mặt trời mọc/],['solar',/hành tinh|ngân hà|mặt trời|thiên thể/],
  ['ruler',/thước|đo chiều dài|đơn vị chiều dài|sai số|vạch chia/],['scale',/đo khối lượng|đơn vị khối lượng|khối lượng tịnh|cân điện tử/],['clock',/đồng hồ|đo thời gian|đơn vị thời gian/],
  ['lever',/đòn bẩy|m[oô]men|làm quay|bập bênh|điểm tựa|cánh cửa/],['press',/áp suất chất rắn|mặt đỡ|diện tích bị ép|tính áp suất|áp lực/],['float',/archim|đẩy.*mét|chất lỏng|vật nổi|chìm và nổi|khối lượng riêng|lực đẩy|áp suất nước/],
  ['throw',/ném (ngang|xiên)|vật ném|tầm bay/],['fall',/rơi tự do|vật rơi|vật được thả|thời gian rơi/],['collision',/va chạm|động lượng|xung lượng|hệ kín/],['force',/newton|ma sát|tổng hợp lực|lực tiếp xúc/],
  ['work',/công cơ học|tính công |lực kéo|công suất/],['energy',/động năng|thế năng|cơ năng/],['motion',/quãng đường|gia tốc|vận tốc|tốc độ|dịch chuyển/]
 ];
 function match(k){return rules.find(([key,re])=>re.test(k))?.[0]}
 function scene(part,q,strict=false){
   const id=origin(part,q),a=(q.topic||'').toLowerCase(),b=q.question.toLowerCase(),text=a+' '+b;
   const def=defaults[id];
   let key=match(a)||match(b)||def;
   if(q.graph)key='graph';
   else if(def){
     const has=re=>re.test(text);
     switch(def){
      case 'harmonic':case 'drive':
       key=has(/lệch pha|hai dao động/)?'phase':has(/tắt dần/)?'damp':has(/cộng hưởng|cưỡng bức/)?'drive':has(/chuyển động tròn/)?'circle':has(/con lắc đơn|dao động cơ|dao động tuần hoàn/)?'pend':has(/lò xo/)?'spring':'harmonic';break;
      case 'wave':case 'water':key=has(/sóng dừng|nút sóng|bụng sóng/)?'standing':has(/khe|vân sáng|vân tối|y.âng|giao thoa ánh sáng/)?'young':has(/giao thoa|hai nguồn/)?'water':has(/sóng dọc/)?'long':has(/sóng âm/)?'sound':def;break;
      case 'prism':key=has(/quang phổ/)?'spectra':'prism';break;
      case 'em':key=id==='g12_p10'&&has(/máy phát|từ thông|biến áp|điện xoay chiều|dây nối đất|bếp từ|truyền tải|nam châm|micro|đàn ghi|đoạn dây/)?(has(/biến áp|truyền tải/)?'transform':has(/từ thông|máy phát/)?'generator':'coil'):'em';break;
      case 'sound': key=has(/phản xạ|vang|đo độ sâu/)?'echo':has(/đồ thị quãng đường|đồ thị s/)?'motion':'sound';break;
      case 'solar':key=has(/trăng/)?'moon':has(/ngày|tự quay|mọc|trái đất/)?'earth':'solar';break;
      case 'wind':key=has(/lò xo|đàn hồi/)?'spring':has(/động năng|thế năng|cơ năng/)?'energy':has(/điện|bàn là/)&&!has(/mặt trời|gió/)?'power':'wind';break;
      case 'lens':case 'young':case 'battery':case 'power':case 'gas':key=def;break;
      case 'lever':key=has(/lực đẩy|chìm|nổi|archim/)?'float':'lever';break;
      case 'collision':key='collision';break;
      case 'field':key=has(/hai bản|điện trường đều|tụ điện|điện dung/)?'cap':has(/điện tích điểm|đường sức|cường độ điện trường/)?'field':'charge';break;
      case 'cap':key='cap';break;
      case 'float':key=has(/chất rắn|tăng giảm áp suất|tính áp suất|mặt đỡ|giảm áp suất|diện tích|mũi đinh/)?'press':'float';break;
      case 'motor':key=has(/nam châm|trường trái đất/)?'magnet':has(/ống dây/)?'coil':'motor';break;
      case 'circle':key=has(/biến dạng|lò xo|độ cứng|đàn hồi|hooke/)?'spring':'circle';break;
      case 'nucleus':case 'decay':key=has(/phóng xạ|phân rã|bán rã|định tuổi/)?'decay':'nucleus';break;
      case 'particle':case 'heat':key=has(/chất rắn|nở vì nhiệt|nở dài|đường ray|cầu thép/)?'solid':has(/thang nhiệt|nhiệt kế|celsius|kelvin|độ c|nhiệt độ tuyệt đối/)?'temperature':has(/nước đá|đông đặc|nóng chảy|viên đá/)?'ice':has(/phân tử|chất lỏng|khí lí|brown|động học|phân tử khí/)?'particle':has(/nén khí|nội năng|khí nhận công|đoạn nhiệt/)?'gas':'heat';break;
      default: {
       const allow={ruler:'ruler scale clock temperature',force:'force spring float throw fall',work:'energy work pend force',energy:'energy work pend collision power',motion:'motion ruler',mirror:'mirror shade image',magnet:'magnet coil',circuit:'circuit charge current power battery',bend:'bend prism lens mirror',coil:'coil magnet motor generator transform em',generator:'generator coil em transform',fall:'throw fall'};
       const wanted=allow[def]?.split(' ');
       key=[match(a),match(b),def].find(v=>wanted?.includes(v))||def;
      }
     }
   }
   if(!q.graph){
    if(def==='ruler'||id==='lt7_gk1'&&a.includes('dụng cụ')){
      key=/nhiệt|fahrenheit|nóng|thời tiết|kelvin|°c/.test(text)?'temperature':/thời gian|bấm giờ|bao lâu|đồng hồ|tính giờ|giây/.test(text)?'clock':/khối lượng|kg\b|tấn|kilôgam|cân không/.test(text)?'scale':/tốc độ|cổng quang|chùm/.test(b)?'motion':'ruler'
    }
    if(def==='force'){
      if(/mặt phẳng nghiêng|mặt nghiêng/.test(text))key='incline';
      else if(/trọng lượng|trọng lực|lực hấp dẫn/.test(a))key='gravity';
      else if(/rơi|ném/.test(a))key=/ném/.test(b)?'throw':'fall'
    }
    if(def==='float'&&id==='lt8_gk1'){
      if(/đo trực tiếp trọng lượng/.test(b))key='spring';
      if(/theo gam/.test(b))key='scale';
      if(/đo ba cạnh/.test(b))key='ruler';
      if(/lực ép/.test(b))key='press'
    }
    if(def==='energy'||def==='work'){
      if(/thả rơi|rơi tự do|ném thẳng đứng/.test(b))key='fall';
      else if(/độ cao|cần cẩu/.test(b))key='gravity';
      else if(/ô tô|xe đang|vận tốc của xe/.test(b))key='motion';
      else if(/đơn vị công|tính công|công cơ học/.test(a))key='work';
    }
    if(def==='fall'&&/ném ngang|ném xiên/.test(text))key='throw';
    if(def==='circuit'&&/cọ xát|trung hòa|nhiễm điện/.test(b))key='charge';
    if(def==='coil'&&/lưới điện|xoay chiều|tần số lưới|truyền tải/.test(a))key=/truyền tải/.test(a)?'transform':'generator';
    if(def==='wave'||def==='water'){
      if(/young|y.âng|vân sáng|vân tối/.test(b))key='young';
      else if(/sóng ngang|dây cao su|viên sỏi/.test(b))key='wave';
      else if(/sóng dọc|nén và thả|sóng âm truyền trong không khí/.test(b))key='long'
    }
    if(def==='harmonic'){
      if(/ngoại lực|tần số kích thích/.test(b))key='drive';
      if(/nhỏ dần|tắt dần/.test(b))key='damp'
    }
    if(def==='mirror'&&/chùm|vật sáng/.test(a))key='rays';
    if(def==='bend'&&/kính lọc|màu sắc vật|màu của vật/.test(a))key='filter';
    if(def==='bend'&&/tia qua quang tâm|thấu kính/.test(b))key='lens';
    if(def==='magnet'&&/cuộn dây|nam châm điện/.test(text))key='coil';
    if(def==='motor'||def==='coil'){
      if(/thẳng dài|hai dây|dây thẳng|bao quanh/.test(a)||/bao quanh dây/.test(b))key='wire';
      if(/hai cuộn dây|máy biến áp/.test(b))key='transform';
      if(/loa điện/.test(a))key='sound';
      if(/động cơ|khung dây|vòng dây/.test(a))key='generator'
    }
    if(def==='gas'&&id==='lt12_ck1'&&/phân tử|động học/.test(a))key='particle';
   }
   if(!q.graph){
    if(/đồ thị|độ dốc/.test(text)&&['motion','circuit','battery'].includes(key))key='readplot';
    if(key==='cap'&&/ghép (tụ |bộ tụ )?(song song|nối tiếp)|tụ điện mắc|mắc (nối tiếp|song song).*tụ điện/.test(text))key='capgroup';
    if(id==='ch3_p2'&&/công|thế năng|điện thế|dịch chuyển|êlectron|điện tích/.test(text)&&!/hai bản/.test(b))key='potential';
    if(['circuit','power','battery','current'].includes(key)){
      if(!/đơn vị/.test(b)&&/đo (cường độ |hiệu điện thế|dòng điện)|ampe kế|vôn kế/.test(b))key='meters';
      else if(/tác dụng nhiệt|bàn là|bếp điện|ấm điện|nhiệt lượng|tỏa nhiệt|len.xơ|joule|jun . len/.test(text))key='coilheat';
      else if(/hạt nào dịch chuyển|tinh thể kim loại|dòng điện trong (kim loại|dây đồng)/.test(text)&&!/pin cấp/.test(b))key='current';
      else if(/mất bớt electron|nhận thêm electron/.test(b))key='charge';
      else if(/phát sáng|đèn led/.test(b))key='power';
      else if(/công suất (toàn|cấp|ngoài)|suất điện động/.test(b))key='battery';
    }
    if(def==='force'){
      if(/bóng.*tường/.test(b))key='bounce';
      else if(/dù mở/.test(b))key='chute';
      else if(/nam châm/.test(b))key='magnet';
      else if(/xe đạp|phanh.*xe/.test(b))key='motion';
      else if(/rời cành|rơi xuống/.test(b))key='fall';
      else if(/dây cao su/.test(b))key='spring'
    }
    if(def==='coil'&&/nam châm.*cuộn dây|điện kế/.test(b))key='coil';
   }
   if(!key&&strict)return null;
   key=key||'motion';
   return {key,text,title:names[key],id,stem:b}
 }

 // All figures use a 520 × 284 logical viewport. u is a scrub-able loop, not wall time.
 const pink='#ff7597',sun='#ffda61',teal='#4ae5d8',ice='#8ad8ff',lilac='#b69dff',white='#f6f6ff',grey='#8394bf',night='#101c38',blue='#6574ff';
 const palettes={gold:['#fffade','#ffd04d','#eb7732','#a13b47'],red:['#fff1e7','#ff867d','#ef4266','#942681'],mint:['#e8fffe','#56f2de','#12b5c5','#18539c'],purple:['#faf1ff','#b19cff','#6756ec','#382789'],sky:['#f6ffff','#68d9ff','#3570ef','#4830a4'],metal:['#ffffff','#c4ddf0','#789ac6','#384668']};
 function paint(g,S,u,solved=false){
  const {key:k,text,stem}=S,A=TAU*u,t=sin(A),c=cos(A),is=(...ids)=>ids.includes(k),has=re=>re.test(text);
  const W=520,H=284;
  g.setTransform(g.canvas.width/W,0,0,g.canvas.height/H,0,0);
  g.clearRect(0,0,W,H);g.lineJoin='round';g.lineCap='round';
  function space(x,y,a,f){g.save();g.translate(x,y);g.rotate(a);f();g.restore()}
  function glow(col,n,f){g.save();g.shadowBlur=n;g.shadowColor=col;f();g.restore()}
  function alpha(p,f){g.save();g.globalAlpha*=clamp(p);f();g.restore()}
  function gradient(x,y,w,h,...colors){const m=g.createLinearGradient(x,y,x+w,y+h);colors.forEach((z,j)=>m.addColorStop(j/(colors.length-1),z));return m}
  function finish(fill,b,w=1){
    if(fill){g.fillStyle=fill;g.fill()}
    if(b){g.lineWidth=w;g.strokeStyle=b;g.stroke()}
  }
  function rect(x,y,w,h,f,r=0,b,l=1){g.beginPath();g.roundRect(x,y,w,h,r);finish(f,b,l)}
  function dot(x,y,r,f,b,l=1){g.beginPath();g.arc(x,y,r,0,TAU);finish(f,b,l)}
  function oval(x,y,r,h,f,b,w=1){g.beginPath();g.ellipse(x,y,r,h,0,0,TAU);finish(f,b,w)}
  function path(v,f,b,l=1,close=true){g.beginPath();for(let j=0;j<v.length;j+=2)g.lineTo(v[j],v[j+1]);if(close)g.closePath();finish(f,b,l)}
  function line(x,y,X,Y,col=grey,w=2,d=[]){g.setLineDash(d);path([x,y,X,Y],null,col,w,false);g.setLineDash([])}
  function arrow(x,y,X,Y,col,w=2){drawArrow(g,x,y,X,Y,col,w,9)}
  function trace(f,n,col,w=2,d=[]){g.beginPath();g.setLineDash(d);for(let j=0;j<=n;j++)g.lineTo(...f(j/n));finish(null,col,w);g.setLineDash([])}
  function label(s,x,y,col=white,h=16,align='center',max=430){
    g.fillStyle=col;g.textAlign=align;g.textBaseline='middle';g.font='700 '+h+'px "Be Vietnam Pro",sans-serif';g.fillText(s,x,y,max)
  }
  function ball(x,y,r,style='gold'){
    const m=g.createRadialGradient(x-r*.34,y-r*.44,0,x,y,r);
    palettes[style].forEach((v,i)=>m.addColorStop([0,.4,.81,1][i],v));
    dot(x,y,r,m,'#ffffff52');oval(x-r*.35,y-r*.46,r*.17,r*.095,'#ffffffaf')
  }
  function steel(x,y,w,h,r=4){rect(x,y,w,h,gradient(x,y,w<h?w:0,w<h?0:h,'#6777aa','#f6ffff','#98b3d9','#485990'),r,'#d4e6ff82')}
  function beam(x,y,X,Y,col,w=3){glow(col,12,()=>line(x,y,X,Y,col,w));line(x,y,X,Y,'#ffffff66',.8)}
  function star(x,y,r,col){path([x,y-r,x+r*.2,y-r*.22,x+r,y,x+r*.2,y+r*.22,x,y+r,x-r*.2,y+r*.22,x-r,y,x-r*.2,y-r*.22],col)}
  function block(x,y,w,h,col=blue){
    path([x,y,x+11,y-10,x+w+11,y-10,x+w,y],ice);
    path([x+w,y,x+w+11,y-10,x+w+11,y+h-10,x+w,y+h],'#283b8d');
    rect(x,y,w,h,gradient(x,y,0,h,col,'#3746c7'),3,'#bfd0ff',1.3);
    line(x+6,y+5,x+w-7,y+5,'#ffffff50',1.4)
  }
  function floor(y){rect(39,y,442,11,'#3a4e74',5);line(40,y,480,y,ice,2);for(let i=0;i<36;i++)line(45+i*12,y+9,50+i*12,y+2,grey,1)}
  function spring(x,y,end,loops=12,r=13){
    const d=end-x;line(x,y,x+d*.12,y,white,3);line(end-d*.12,y,end,y,white,3);
    for(let j=0;j<loops;j++){
      const dx=d*.76/loops,x0=x+d*.12+dx*j;
      trace(f=>[x0+dx*f-5*sin(f*TAU),y-r*sin(f*TAU)],18,gradient(0,y-r,0,r*2,white,ice,'#5161bf'),3)
    }
  }
  function signal(x,y,w,h,fn,color){
    arrow(x-7,y,x+w,y,grey,1.6);arrow(x,y+h+18,x,y-h-18,grey,1.6);
    label('t',x+w-3,y+17,white,15);
    for(let j of [-1,1])line(x,y+h*j,x+w-12,y+h*j,'#405072',1,[4,6]);
    trace(f=>[x+(w-17)*f,y-h*fn(f)],130,color,3);
    dot(x,y-h*fn(0),5,sun)
  }
  function stars(){for(let j=1;j<56;j++)dot(18+j*73%480,10+j*j*11%265,j%4*.45+.35,'#d9ebff90');star(68,48,8,sun);star(433,212,7,white)}
  function light(x,y,theta=0){
    space(x,y,theta,()=>{rect(-56,-11,57,22,gradient(0,-11,0,22,'#9f9bff','#5046bb','#372868'),4,lilac);steel(-9,-13,11,26,2);rect(-47,-14,14,4,pink,2);glow(white,16,()=>rect(1,-7,4,14,white,2))})
  }
  function cell(x,y){
    space(x,y,0,()=>{rect(48,-7,9,14,sun,2);rect(-54,-21,105,42,gradient(0,-21,0,42,'#586199','#262d53','#0b1434'),6,'#bcdcff',1.5);
    rect(14,-21,37,42,gradient(0,-21,0,42,'#ffd493','#fa9f48','#c25332'),4);label('−',-33,-1,white,22);label('+',33,0,night,22)})
  }
  function rayNode(x,y,r,col){glow(col,15,()=>dot(x,y,r,col));dot(x,y,r*.5,white)}
  function magnet(x,y,w=126,rev=false){rect(x-w/2,y-21,w,42,gradient(0,y-21,0,42,'#87deff','#3b79e1','#3348c0'),5);
    rect(rev?x:x-w/2,y-21,w/2,42,gradient(0,y-21,0,42,'#ffb09c','#ee4a65','#af253d'),4);
    rect(x-w/2,y-21,w,42,null,5,'#fff9');label(rev?'S':'N',x-w*.25,y);label(rev?'N':'S',x+w*.25,y)}
  function given(re){return stem.match(re)?.[0]?.replace(/\s+/g,' ')}
  function value(s,x,y,col=ice){
    if(!s)return;
    const units={n:'N',v:'V',w:'W',kw:'kW',a:'A',ω:'Ω'};
    label(s.replace(/[a-zω]+$/i,m=>units[m]||m),x,y,col,17,'center',150)
  }
  function elapsed(x){return (x%1+1)%1}
  g.save();

  if(is('readplot')){
    const electric=has(/điện trở|nguồn điện|hiệu điện thế|cường độ dòng|vôn . ampe/),source=electric&&has(/nguồn/);
    const v=!electric&&has(/vận tốc/),two=has(/hai vật|hai điện trở/),stop=has(/đoạn nằm ngang|dừng chờ/);
    const data=has(/30 km/),sign=has(/đổi chiều/),base=sign?140:228;
    const Y=electric?(source?'U':'I'):v?'v':has(/độ dịch chuyển/)?'d':has(/tọa độ theo thời gian/)?'x':data?'s (km)':'s',X=electric?(source?'I':'U'):data?'t (h)':'t';
    const plot=f=>source?1-.76*f:sign?.54-1.08*f:stop?Math.min(.65,1.7*f):has(/chậm dần/)?2*f-f*f:has(/nhanh dần/)?f*f:v?.18+.82*f:f;
    const point=(f,scale=1)=>[95+327*f,base-165*scale*plot(f)];
    for(let i=1;i<=4;i++)line(95+i*82,48,95+i*82,232,'#394568',1.3,[4,5]);
    for(let i=0;i<=3;i++)line(95,63+55*i,436,63+55*i,'#394568',1.3,[4,5]);
    arrow(77,base,463,base,ice);arrow(95,244,95,25,ice);
    label('O',74,base+16);label(X,462,base+24);label(Y,69,27);
    const gated=!solved&&has(/có dạng|đồ thị biến đổi|đoạn đồ thị nào|đường đặc trưng|đồ thị biểu diễn sự phụ thuộc|đồ thị độ dịch chuyển|giữa hai cực của nguồn điện thực/);
    if(!gated){
      for(const scale of two?[1,.51]:[1]){
        const col=scale===1?teal:sun;
        if(solved&&has(/diện tích/)){
          const pts=[95,base];for(let j=0;j<=50;j++)pts.push(...point(u*j/50));pts.push(point(u)[0],base);
          path(pts,'#987dff44')
        }
        trace(f=>point(f,scale),96,col,3);
        const [x,y]=point(u,scale);line(x,base,x,y,col,1.5,[4,5]);rayNode(x,y,5,col);
        if(two)label(electric?(scale===1?'R₁':'R₂'):(scale===1?'A':'B'),444,point(1,scale)[1],col)
      }
      if(data){label('30',72,63,sun);label('2',422,248,sun)}
    }else{
      const x=95+327*u;line(x,54,x,base,teal,1.4,[4,5]);
      rayNode(x,base,4,sun);label('?',257,135,white,34)
    }
  }else if(is('capgroup')){
    const parallel=has(/song song/);
    function capacitor(x,y,idx){
      for(const j of [-1,1]){
        line(x+j*14,y,x+j*80,y,ice,3);
        steel(x+j*14-4,y-32,8,64,3);
        for(let k=0;k<3;k++)alpha(.8+.2*t,()=>label(j>0?'+':'−',x+j*31,y-22+k*21,j>0?pink:teal,16));
      }
      label(idx,x,y-49,sun,18)
    }
    if(parallel){capacitor(260,95,'C₁');capacitor(260,210,'C₂');for(const x of [180,340])line(x,95,x,210,ice,3)}
    else {capacitor(180,146,'C₁');capacitor(340,146,'C₂')}
    for(const j of [-1,1]){
      const y=parallel?152:146;
      line(260+j*(parallel?80:160),y,260+j*185,y,ice,3);
      dot(260+j*185,y,7,night,sun,3);
      label(j>0?'+':'−',260+j*208,y,white,22)
    }
  }else if(is('potential')){
    const loop=has(/cong kín|đường kín/),cross=has(/vuông góc/),electron=has(/êlectron|electron|q < 0/),release=has(/thả|bay vào/),equiv=has(/u_mn = 0/);
    for(const s of [-1,1]){
      steel(254+s*175,27,12,230);
      for(let j=0;j<6;j++)label(s>0?'−':'+',260+s*194,51+36*j,s>0?ice:pink,19)
    }
    for(let j=0;j<5;j++)arrow(108,56+j*43,411,56+j*43,'#76c9f099',2);
    const at=f=>loop?[260-99*cos(f*TAU),143-64*sin(f*TAU)]:cross||equiv?[electron?366-201*f*f:260,47+186*f]:release?[electron?373-226*f*f:147+226*f*f,142]:[147+226*f,183-85*f];
    const before=release&&!solved;
    if(!release){
      const [x,y]=at(0);label('M',x-17,y-17,sun);dot(x,y,5,sun);
      if(!loop){const [a,b]=at(1);label('N',a+17,b+14,sun);dot(a,b,5,sun)}
    }
    if(!before)trace(f=>at(f),90,lilac,2.5,[5,4]);
    const [x,y]=at(before?0:u);ball(x,y,15,electron?'sky':'gold');
    label(electron?'−':release?'+':'q',x,y,night,16);
    if(before)dot(x,y,21+5*t,null,'#ffc56690',2);
    if(solved&&release)arrow(x,y-21,x+(electron?-51:51),y-21,sun,3)
  }else if(is('meters')){
    const volt=has(/hiệu điện thế|vôn kế/),x=volt?260:373,y=volt?153:133;
    path([92,215,92,62,428,62,428,215,92,215],null,ice,3);
    cell(260,215);
    dot(260,62,31,night,sun,3);line(238,40,282,84,sun,3);line(238,84,282,40,sun,3);
    if(solved){
      if(volt){
        path([157,62,157,153,363,153,363,62],null,teal,3,false);
        for(const k of [157,363])dot(k,62,5,teal)
      }else{
        rect(412,88,35,90,night);
        path([428,88,373,88,373,178,428,178],null,teal,3,false)
      }
    }
    const a=solved?x:260,b=solved?y:142;
    dot(a,b,34,'#d1f1ff',teal,3);
    label(solved?(volt?'V':'A'):'?',a,b+6,night,22);
    if(solved){
      label('+',a+(volt?47:19),b+(volt?20:46),pink,19);
      label('−',a-(volt?47:19),b-(volt?20:46),ice,19)
    }
    for(let i=-3;i<=3;i++)space(a,b+8,i*.27,()=>line(0,-28,0,-34,night,1.6));
    space(a,b+8,solved?.4+.02*t:.6*t,()=>line(0,-16,0,-29,'#d33559',2.8))
  }else if(is('coilheat')){
    path([92,213,92,108,160,108,360,108,428,108,428,213,92,213],null,ice,3);
    cell(260,213);
    rect(147,91,226,34,night);
    const temp=clamp(u*2);
    glow('#ff763f',6+temp*13,()=>trace(f=>[147+226*f-6*sin(12*TAU*f),108+18*sin(12*TAU*f)],360,'hsl('+(30*temp)+',95%,62%)',4.2));
    for(let i=-2;i<=2;i++)alpha(temp,()=>trace(f=>[260+i*38+4*sin(f*TAU-A*3),76-f*50],28,'#ffae64aa',2.4));
    value(given(/\d+(?:[.,]\d+)?\s*a\b/),386,185,teal);
    value(given(/\d+(?:[.,]\d+)?\s*(?:kw|w)\b/),260,158,sun)
  }else if(is('bounce')){
    floor(226);steel(422,29,13,198);const x=66+330*(1-abs(2*u-1));
    ball(x,197,26,'gold');arrow(x,138,x+(u<.5?62:-62),138,teal,3);
    if(abs(u-.5)<.08)glow(pink,10,()=>line(422,165,422,221,pink,4))
  }else if(is('chute')){
    const y=112+58*u,x=250+25*sin(A);
    for(let j=0;j<9;j++){const h=250*elapsed(j*.21-u);line(48+52*j,h,48+52*j,h+19,'#6ce9ff60')}
    for(let j of [-1,1])line(x+98*j,y-27,x,y+35,white,2);
    path([x-98,y-27,...Array.from({length:41},(_,j)=>[x-98*cos(PI*j/40),y-27-68*sin(PI*j/40)]).flat()],blue,lilac,2);
    for(let i of [-1,1])trace(f=>[x+i*39*sin(f*PI/2),y-95+68*f],24,white,2);
    block(x-18,y+34,36,30);
    if(solved){arrow(x+126,y+12,x+126,y-85,teal,4);arrow(x+126,y+12,x+126,y+109,pink,4)}

  }else if(is('gravity')){
    const y=128+8*c;
    steel(143,18,234,14);line(260,32,260,y,white,2.4);
    block(222,y-35,76,72);label('m',260,y,white,20);
    if(solved){arrow(260,y+22,260,y+100,pink,3);label('P',281,y+87,pink,19)}
    value(given(/\d+(?:[.,]\d+)?\s*kg/),368,y)
  }else if(is('incline')){
    path([60,237,434,60,434,237],'#33467a',ice,2);
    const f=has(/đứng yên/)?0:1-u*u;
    space(119+249*f,209-118*f,-Math.atan(177/374),()=>{
      block(-32,-63,64,62);if(solved){arrow(0,-33,0,-113,teal);arrow(0,-33,-37,45,pink)}
    });
    if(has(/đứng yên/))line(110,216,395,79,'#ffd479',2+1.5*t)
  }else if(is('wire')){
    for(let s of has(/hai dây/)?[-1,1]:[0]){
      const x=260+114*s;
      for(let j=1;j<=4;j++){
        const r=j*22;oval(x,143,r,r*.48,null,teal,1.6);
        dot(x+r*c,143+r*.48*t,3,sun)
      }
      steel(x-9,22,18,236);arrow(x+24,80,x+24,28,sun,3);label('I',x+42,56,sun,18)
    }
  }else if(is('rays')){
    const k1=has(/hội tụ/)?-23:has(/phân kì/)?98:60;
    for(let j of [-1,0,1]){
      const a=142+j*60,b=142+j*k1;beam(53,a,462,b,sun,2.5);
      rayNode(53+409*u,a+(b-a)*u,4,white)
    }
  }else if(is('filter')){
    const col=has(/chỉ.*lục/)?teal:has(/đỏ/)?pink:ice;
    light(94,143);beam(94,143,255,143,white);
    rect(246,38,29,208,col+'88',6,col,2);
    rayNode(96+151*u,143,4,white);
    if(solved&&has(/kính lọc/)){beam(275,143,443,143,col);rayNode(275+168*u,143,4,col)}

  }else if(is('pend')){
    const theta=.66*c,L=177,y=33,X=a=>260+L*sin(a),Y=a=>y+L*cos(a);
    rect(166,6,188,15,'#52648e',5);steel(150,16,220,12);for(let j=0;j<11;j++)line(171+j*17,14,178+j*17,7,grey,2);
    line(260,30,260,237,'#bcd1fc85',1.6,[5,7]);
    trace(f=>[X(1.32*f-.66),Y(1.32*f-.66)],90,ice,2,[4,7]);
    for(let s of [-1,1]){
      line(260,y,X(.66*s),Y(.66*s),'#92bbfa60',2,[6,7]);dot(X(.66*s),Y(.66*s),19,'#9bafe018','#b6cafa60',1.2);
      label(s<0?'A':'B',X(.66*s)+s*32,Y(.66*s),ice,17);
    }
    for(let j=10;j>0;j--){const a=.66*cos(A-j*.058);alpha(.23-j*.02,()=>dot(X(a),Y(a),19,sun))}
    steel(250,25,20,17,4);line(260,y,X(theta),Y(theta),white,2.7);ball(260,y,7,'metal');
    space(X(theta),Y(theta),-theta,()=>{steel(-6,-25,12,12);glow('#ffad3577',21,()=>ball(0,0,21))});
    label('O',260,251,white,16);
    if(solved)label('Vị trí cân bằng',283,251,teal,15,'left')
  }else if(is('spring','harmonic','damp','drive','phase')){
    const damp=is('damp'),f=damp?3:2,phi=TAU*f*u,vertical=is('spring')&&has(/treo|thẳng đứng|lực kế|trọng lượng/);
    const osc=x=>cos(x*TAU*f)*(damp?Math.exp(-2.8*x):1);
    const dis=osc(u);
    if(vertical){
      steel(120,12,145,14);
      space(190,26,PI/2,()=>spring(0,0,141+42*c,12,16));
      block(164,166+42*c,52,50);label('m',190,191+42*c);rect(284,34,44,221,'#fedd85',4);
      for(let j=0;j<26;j++)line(284,45+j*8,j%5?295:308,45+j*8,night,2)
    }else if(is('phase')){
      const delta=has(/ngược pha/)?PI:has(/cùng pha/)?0:PI/2;
      signal(67,144,404,86,x=>sin(4*PI*x-A),teal);
      trace(x=>[67+387*x,144-86*sin(4*PI*x-A+delta)],135,pink,3);
      label('x₁',97,25,teal);label('x₂',146,25,pink)
    }else{
      const x=273+114*dis;
      for(let s of [-1,0,1]){
        line(273+114*s,30,273+114*s,132,'#a7b3d867',1.5,[5,6]);
        label(['−A','O','+A'][s+1],273+114*s,15,ice,15)
      }
      floor(116);steel(49,52,14,64);if(is('drive')){ball(55,87,18,'purple');line(55,87,55+13*c,87+13*t,white,4)}
      spring(is('drive')?55+13*c:64,87,x-28,10,16);
      block(x-28,60,56,56);label('m',x,88,white,19);
      if(solved&&has(/gia tốc|lực kéo về|vận tốc/)){
        const v=has(/gia tốc|lực kéo về/)?-dis:-sin(phi);
        if(abs(v)>.06)arrow(x,45,x+83*v,45,sun,3)
      }
      if(solved&&has(/động năng|thế năng|năng lượng|cơ năng/)&&!damp){
        for(const [labelText,frac,y,col] of [['Động năng',1-dis*dis,179,teal],['Thế năng',dis*dis,228,sun]]){
          label(labelText,42,y,col,16,'left');rect(158,y-7,303,14,'#324265',7);rect(158,y-7,303*frac,14,col,7)
        }
      }else if(solved&&has(/đồ thị (v|a) - x/)){
        const vel=has(/đồ thị v - x/);
        arrow(99,205,418,205,grey);arrow(258,262,258,142,grey);label('x',434,205);label(vel?'v':'a',241,147);
        if(vel)oval(258,205,122,47,null,teal,2);else line(136,158,380,252,teal);
        rayNode(258+122*dis,205+47*(vel?sin(phi):dis),5,sun)
      }else{
      signal(61,207,406,41,f=>damp?osc(f):osc(u+f),teal);label('x',40,151,white,16);
      if(damp){const xx=61+389*u;line(xx,158,xx,255,lilac,1.5);rayNode(xx,207-dis*41,5,sun)}
      else line(61,207-dis*41,42,207-dis*41,sun,2)
      }
    }
  }else if(is('circle')){
    const x=258+99*c,y=143-99*t;
    dot(258,143,99,'#4461ed10',lilac,2);
    line(258,143,x,y,white,2);dot(258,143,4,white);
    for(let j=1;j<20;j++)alpha((20-j)/23,()=>dot(258+99*cos(A-j*.078),143-99*sin(A-j*.078),5-j*.19,teal));
    ball(x,y,15);label('O',243,150);label('R',258+45*c+12*t,143-45*t+12*c);
    if(solved){arrow(x,y,x-66*c,y+66*t,pink,3);arrow(x,y,x-60*t,y-60*c,teal,3)}
  }else if(is('wave','standing','long','em')){
    const pp=is('standing')?(has(/bốn bó|4 bó/)?4:3):has(/tần số cao/)?4:2;
    if(is('long')){
      for(let row=-3;row<=3;row++)for(let j=0;j<28;j++){
        const x=53+15.25*j+18*cos(j*.443-A);dot(x,142+15*row,4,j===12?sun:teal)
      }
      arrow(179,53,341,53,ice,2.5)
    }else{
      const wave=x=>is('standing')?sin(PI*x*pp)*cos(A):sin(TAU*pp*x-A);
      arrow(35,142,487,142,grey,1.4);
      if(is('em')){
        line(42,33,42,239,grey);line(6,186,86,100,grey);
        for(let j=0;j<=40;j++){
          const a=j/40,x=42+a*424,b=wave(a);line(x,142,x,142-78*b,'#38ecc686',1.6);line(x,142,x+38*b,142+37*b,'#fa78ab9c',1.8)
        }
        trace(f=>[42+f*424+38*wave(f),142+37*wave(f)],160,pink,3);
        label('E',39,20,teal);label('B',93,91,pink)
      }else for(let n=-1;n<=1;n+=2)line(42,142+78*n,466,142+78*n,'#455379',1.5,[4,7]);
      trace(f=>[42+f*424,142-78*wave(f)],180,teal,3.4);
      if(!is('em'))for(let j=0;j<=36;j++)dot(42+j*424/36,142-78*wave(j/36),j===16?7:3.7,j===16?sun:ice);
      if(is('standing'))for(let j=0;j<=pp;j++)ball(42+j*424/pp,142,7,'red');
      else arrow(338,26,437,26,sun,2.4)
    }
  }else if(is('water')){
    // Equal-phase sources, coloured according to signed superposition.
    if(!S.pool){
      const cv=document.createElement('canvas');cv.width=244;cv.height=130;
      const gg=cv.getContext('2d'),pix=gg.createImageData(244,130),p=[],q=[];
      for(let j=0;j<244*130;j++){
        const x=j%244-122,y=Math.floor(j/244)-65;
        const a=Math.hypot(x-34,y)*.27,b=Math.hypot(x+34,y)*.27;
        p.push((cos(a)+cos(b))*.5);q.push((sin(a)+sin(b))*.5)
      }
      S.pool={cv,gg,pix,p,q}
    }
    const {cv,gg,pix,p,q}=S.pool;
    for(let j=0;j<p.length;j++){
      const v=(p[j]*c+q[j]*t+1)/2;
      pix.data.set([18+112*v**4,44+185*v**2,85+167*v,255],4*j)
    }
    gg.putImageData(pix,0,0);
    g.save();rect(16,12,488,260,night,18);g.clip();g.drawImage(cv,16,12,488,260);g.restore();
    for(let s of [-1,1]){const x=260+s*68;ball(x,142+2*c,8);rect(x-20,102,40,24,night,8);label(s<0?'S₁':'S₂',x,114)}
  }else if(is('sound','echo')){
    const amp=has(/độ to|biên độ/)?1+.32*t:1;
    const dx=7*sin(4*A);
    rect(44,71,78,140,gradient(45,70,78,0,'#514596','#9981ff','#4b4bac'),12,lilac,2);
    oval(116,141,27,67,night,white,2);oval(115+dx,141,19,49,'#364576',grey,2);ball(128+dx,141,16,'metal');
    if(is('echo')){steel(440,41,16,198);for(let j=0;j<5;j++){
      const f=elapsed(u-j*.021),v=f>.5,x=155+280*(1-abs(2*f-1));
      trace(a=>[x+(v?-1:1)*14*sin(a*PI),83+118*a],36,v?sun:teal,3)
    }}else{
      const f=has(/tần số|độ cao/)?6:4;
      for(let j=0;j<8;j++){
        const a=(u*4+j)%8;alpha((8-a)/8,()=>trace(b=>[148+a*36+(10+4*a)*sin(PI*b),142+(b-.5)*(60+a*16)*amp],40,ice,4))
      }
      trace(a=>[167+302*a,142-34*amp*sin(f*PI*a-4*A)],110,sun,2.5)
    }
  }else if(is('prism','spectra')){
    const x=184,y=146;
    const mono=has(/đơn sắc/)&&!has(/trắng|phức tạp|nhiều|tán sắc/);
    const lightColor=mono?(has(/tím/)?lilac:has(/đỏ/)?pink:sun):white;
    const cols=['#ff536d','#ff943c','#ffdf54','#73f37d','#27e9ee','#539bff','#8868ff','#bd75ff'];
    for(let j=1;j<=22;j++)dot(33+j*41%451,14+j*j*29%252,1.15,'#c5daff54');
    oval(249,255,132,11,'#060e2899');
    path([130,244,239,35,344,244,381,221,275,16,239,35],null,ice,2);
    path([239,35,275,16,381,221,344,244],gradient(255,26,76,218,'#92dfff','#7160ec88','#4565b1','#bfe1ff'),white,1.7);
    path([130,244,169,221,381,221,344,244],'#99cbff5a','#90c6fd8a',1.6);
    path([130,244,239,35,344,244],gradient(205,57,83,184,'#cbeeffaa','#5da9f558','#6f69ed55','#b5eeff91'),white,2.4);
    path([140,236,238,50,206,138,159,236],'#c3feff3a');
    path([281,38,370,218,361,223],'#f1fcff8c');
    const from=[x-149,y+68],exitX=295;
    beam(...from,x,y,lightColor,4.6);beam(x,y,exitX,y,lightColor,4.6);
    for(let j=0;j<8;j++){
      if(mono&&j!==3)continue;
      const col=mono?lightColor:cols[j],xe=506,ye=y+28+j*13;
      path([exitX,y-2,xe,ye-6,xe,ye+6,exitX,y+2],col+'8c');
      beam(exitX,y,xe,ye,col,2.7);
      const f=elapsed(2*u-.04*j);
      rayNode(exitX+(xe-exitX)*f,y+(ye-y)*f,2.6,col)
    }
    for(let j=0;j<3;j++){const f=elapsed(u*2+j/3);rayNode(f<.6?35+149*f/.6:184+111*(f-.6)/.4,f<.6?214-68*f/.6:y,2.9,lightColor)}
    for(const [xx,yy] of [[x,y],[exitX,y],[239,35]])glow(white,16,()=>star(xx,yy,10+3*t,white));
    if(is('spectra')){
      rect(321,39,179,53,'#070d22',7,'#758fb6');
      cols.forEach((color,j)=>rect(330+j*20,46,has(/vạch phát/)?3:20,39,color));
      if(has(/hấp thụ/))for(let j of [361,399,408,466])line(j,46,j,85,night,3)
    }
  }else if(is('young')){
    const lambda=given(/\d+(?:[.,]\d+)?\s*(?:nm|[µμ]m)/);
    const w=lambda?parseFloat(lambda.replace(',','.')):0,nm=w<2?w*1000:w;
    const col=nm>605?pink:nm&&nm<485?lilac:nm&&nm>570?sun:has(/đỏ/)?pink:teal;
    light(81,140);beam(85,140,192,116,col);beam(85,140,192,164,col);
    for(const [a,b] of [[33,111],[121,159],[169,248]])steel(191,a,10,b-a);
    for(const yy of [116,164]){
      g.save();rect(201,31,167,219,null);g.clip();
      for(let j=0;j<9;j++)alpha(.75-j*.059,()=>dot(200,yy,(j+u)*22,null,col,1.8));g.restore();
      rayNode(198,yy,4,white)
    }
    rect(368,19,98,242,'#080e22',7,grey,2);
    const d=nm>=380&&nm<=780?nm*.044:23;
    for(let j=-7;j<8;j++)if(abs(d*j)<110)alpha(1-.1*abs(j),()=>glow(col,18,()=>rect(379,137+j*d,76,6,col,2)));
    value(lambda,100,202,col)
  }else if(is('mirror','bend','image','lens','shade')){
    if(is('mirror','bend')){
      const ref=is('bend'),total=has(/toàn phần|góc tới hạn|cáp quang/);
      const deg=stem.match(/(?:góc tới|góc i)\s*(?:là|bằng|=|i\s*=)?\s*(\d{1,2})\s*°/);
      const i=total?1.04:deg?Math.min(70,+deg[1])*PI/180:.69+.13*t,r=ref&&!total?Math.asin(sin(i)/1.5):i;
      const y=ref&&!total?126:207,L=ref&&!total?122:178;
      if(ref)rect(22,total?26:y,476,total?y-26:258-y,gradient(0,28,0,225,'#3c95c680','#3771bd55'),10);
      else{steel(55,y,410,12);for(let j=0;j<23;j++)line(61+18*j,y+25,73+j*18,y+13,grey,2)}
      line(22,y,498,y,ice,2);line(260,20,260,260,grey,1.5,[5,6]);
      const a=260-L*sin(i),b=y-L*cos(i),X=260+L*sin(r),Y=y+L*cos(r)*(ref&&!total?1:-1);
      beam(a,b,260,y,sun);beam(260,y,X,Y,ref?teal:sun);
      for(let j=0;j<2;j++){const f=elapsed(u+j/2);rayNode(f<.5?a+(260-a)*2*f:260+(X-260)*(2*f-1),f<.5?b+(y-b)*2*f:y+(Y-y)*(2*f-1),4,white)}
      if(deg)label(deg[1]+'°',220,y-64,sun);rayNode(260,y,4,white)
    }else if(is('lens')){
      const div=has(/phân kì|phân kỳ|cận thị/),m=div?35:5,w=div?4:37;
      line(33,142,492,142,grey,1,[6,6]);
      g.beginPath();g.moveTo(260-m,30);g.quadraticCurveTo(260-2*w+m,142,260-m,254);g.lineTo(260+m,254);g.quadraticCurveTo(260+2*w-m,142,260+m,30);g.closePath();finish(gradient(214,0,87,0,'#73c4ff44','#b8f8ffca','#5661df55'),ice,2);
      for(let j of [-1,0,1]){
        const y=142+48*j,z=142+(div?105:-30)*j;
        beam(42,y,260,y,sun,2);beam(260,y,482,z,sun,2);
        rayNode(42+440*u,u<.495?y:y+(z-y)*(u-.495)/.505,3,white)
      }
    }else if(is('image')){
      steel(252,30,16,223);line(75,196,445,196,grey,1.5,[6,6]);
      const d=117+31*c;
      arrow(260-d,196,260-d,79,sun,7);alpha(.6,()=>arrow(260+d,196,260+d,79,teal,7));
      line(260-d,79,260+d,79,grey,1.6,[6,6]);label('A',260-d,58,sun);label('A′',260+d,58,teal)
    }else{
      const x=232+48*t,h=28*374/(x-68);
      path([68,142,442,142-h,442,142+h],'#ffcf5544',sun,2);rect(442,16,13,252,white,3);
      rect(442,142-h,13,h*2,grey);path([x,114,442,142-h,442,142+h,x,170],night);
      ball(x,142,28,'purple');glow(sun,20,()=>ball(68,142,16))
    }

  }else if(is('charge','field','cap','current')){
    if(is('cap')){
      const d=has(/khoảng cách/)?98+25*t:98;
      for(const s of [-1,1]){
        const x=260+s*d;
        line(x,142,x+s*78,142,grey,6);steel(x-7,29,14,226);
        for(let j=0;j<6;j++)label(s<0?'+':'−',x+22*s,57+j*34,s<0?pink:ice,20)
      }
      for(let j=0;j<5;j++){
        const y=62+j*40;arrow(275-d,y,245+d,y,ice,2);
        rayNode(275-d+(2*d-30)*elapsed(u+j*.33),y,3,ice)
      }
    }else if(is('current')){
      rect(46,78,428,128,'#6dbdfb32',20,'#6dbdfb94',2);
      for(let i=0;i<7;i++)for(let j=0;j<2;j++){const x=74+62*i,y=103+78*j;ball(x,y,13,'red');label('+',x,y,white)}
      for(let j=0;j<10;j++){const x=64+390*elapsed(j*.1-u),y=142+11*sin(4*A+j*6.7);ball(x,y,10,'sky');label('−',x,y)}
    }else if(is('field')){
      const neg=has(/điện tích âm|q < 0|q<0/);
      for(let i=0;i<16;i++)space(260,142,i*PI/8,()=>{
        arrow(neg?116:37,0,neg?37:116,0,ice,1.8);
        rayNode(40+67*(neg?1-u:u),0,3,teal)
      });
      ball(260,142,33,neg?'sky':'red');label(neg?'−':'+',260,142,white,34)
    }else{
      const equal=has(/cùng dấu|cùng loại|cùng dương|cùng âm/),d=94+19*c;
      line(50,139,470,139,grey,1,[6,8]);
      for(let s of [-1,1]){
        const x=260+s*d,plus=equal?!has(/cùng âm/):s<0;
        for(let j=0;j<2;j++){const a=elapsed(u+j/2);alpha(.55*(1-a),()=>dot(x,139,38+42*a,null,plus?pink:ice,2))}
        ball(x,139,34,plus?'red':'sky');label(plus?'+':'−',x,139,white,32);
        label(s<0?'q₁':'q₂',x,80,white,18);
        if(solved)arrow(x+s*(equal?42:-42),139,x+s*(equal?81:-78),139,sun,3)
      }
      line(260-d,221,260+d,221,grey,2);for(let s of [-1,1])line(260+s*d,214,260+s*d,228,ice);
      label('r',260,239)
    }
  }else if(is('circuit','power','battery')){
    const open=has(/mạch hở|khóa k mở|mở khóa|ngoài để hở|mở .ngắt|ngắt mạch/),series=/nối tiếp/.test(stem),parallel=/song song/.test(stem)&&!/vạch|nối tiếp/.test(stem);
    const short=has(/đoản mạch|ngắn mạch/),batteries=is('battery')&&(series||parallel),lamp=is('power')||has(/bóng đèn|đèn sợi/);
    const nums=Array.from(stem.matchAll(/\d+(?:[.,]\d+)?\s*ω/g),m=>m[0]),three=/ba điện trở/.test(stem);
    const resistance=i=>nums[i]||(three&&nums[0])||['R₁','R₂','R₃'][i];
    const track=[[97,62],[423,62],[423,220],[97,220],[97,62]];
    path(track.flat(),null,'#3a688d',6);
    function resistor(x,y){rect(x-43,y-16,86,32,gradient(x,y-16,0,32,'#ffeeba','#dea457','#a25c38'),9);for(let j=-2;j<=2;j++)rect(x+j*13-3,y-16,6,32,[pink,night,'#7e2e28','#864936',sun][j+2]);}
    function bulb(x,y){
      if(!open){const m=g.createRadialGradient(x,y,4,x,y,79);m.addColorStop(0,'#ffef72da');m.addColorStop(1,'#ffbb4000');dot(x,y,79,m)}
      steel(x-22,y+31,44,27);for(let j=0;j<3;j++)line(x-22,y+35+j*8,x+22,y+35+j*8,night,2);
      dot(x,y,41,open?'#44598b':'#ffef9cde',open?grey:sun,2);
      path([x-12,y+32,x-17,y-6,x-5,y+4,x+5,y-6,x+15,y+4,x+12,y+32],null,open?grey:'#ef7924',3,false);
      if(!open)for(let j=0;j<7;j++)space(x,y,PI+j*PI/6,()=>line(50,0,57+3*t,0,sun,2.4))
    }
    if(!open)for(let j=0;j<22;j++){
      let d=elapsed(-u+j/22)*968;
      for(let i=0;i<4;i++){const [x,y]=track[i],[X,Y]=track[i+1],l=abs(X-x)+abs(Y-y);if(d<=l){dot(x+(X-x)*d/l,y+(Y-y)*d/l,3.6,teal);break}d-=l}
    }
    if(batteries){
      resistor(260,62);
      if(parallel){line(97,145,423,145,ice,3);cell(260,145);cell(260,220)}
      else{cell(180,220);cell(338,220)}
    }else if(short){
      if(solved){glow(pink,10,()=>line(97,62,423,62,pink,4));label('R ≈ 0',260,111,pink,21)}
      else {rect(196,44,128,36,night,8,grey,2);label('?',260,62,sun,22)}
    }else if(parallel){
      (three?[62,119,176]:[62,145]).forEach((y,j)=>{
        if(j)line(97,y,423,y,ice,3);
        for(const x of [97,423])dot(x,y,5,teal);
        if(j)for(let h=0;h<6;h++)dot(423-326*elapsed(u*2+h/6),y,3,teal);
        resistor(260,y);value(resistance(j),260,y-30,sun)
      })
    }else if(series){resistor(181,62);resistor(339,62);value(resistance(0),181,27,sun);value(resistance(1),339,27,sun)}
    else if(lamp)bulb(260,68);else resistor(260,62);
    if(open){rect(412,117,26,53,night);line(423,175,456,119,sun,4);dot(423,115,6,sun);dot(423,175,6,sun)}
    if(!batteries)cell(260,220);
    value(given(/\d+[.,]?\d*\s*v\b/),260,262);
    if(!series&&!parallel&&!lamp)value(nums[0],260,27,sun);
    if(has(/biến trở/))arrow(206+56*u,115,237+56*u,78,sun,3);
    if(solved&&has(/chiều dòng|electron trong dây/)){
      const e=has(/electron trong dây/);
      arrow(393,e?102:181,393,e?181:102,sun,3);label(e?'e⁻':'I',370,142,sun,19);
    }
  }else if(is('magnet','motor','coil','generator','transform')){
    if(is('magnet')){
      for(let s of [-1,1])for(let j=0;j<5;j++){
        const point=f=>[260-(104+18*j)*sin(TAU*f),142+s*(38+20*j)*(1-cos(TAU*f))/2];
        trace(point,106,'#76dbeb95',1.6);
        if(solved)rayNode(...point(.25+u*.5),3,sun)
      }
      magnet(260,142,215);
      const x=431+26*c;dot(x,142,29,night,white,2);space(x,142,PI+.08*sin(A*3),()=>{path([-23,0,0,-6,0,6],ice);path([23,0,0,-6,0,6],pink)})
    }else if(is('coil','transform')){
      const copper=gradient(0,80,0,128,'#ffb45c','#9c3d2b','#ffb86d','#ea6b37');
      const still=has(/nam châm điện|đứng yên|nằm yên|giữ yên|lõi sắt/),x=still?170:198-85*c;
      steel(263,112,180,62,12);
      const turns=(x,n)=>{for(let j=0;j<n;j++)oval(x+j*12,143,19,54,null,copper,7)};
      if(is('transform')){
        steel(66,112,207,62);turns(98,9);turns(316,6);
        trace(f=>[90+119*f,46+13*sin(TAU*f-A)],70,sun);trace(f=>[302+120*f,46+9*sin(TAU*f-A)],70,teal)
      }else{
        turns(289,11);
        if(still&&has(/nam châm điện|lõi sắt|ống dây/)){
          steel(69,111,199,64);turns(88,14);cell(257,231)
        }else if(has(/bên trong một cuộn/)){
          magnet(349,143,156);
          for(let j=0;j<11;j++)trace(f=>[289+j*12+19*cos(PI*f),143+54*sin(PI*f)],20,copper,6)
        }else if(has(/cực bắc/))magnet(x-40,143,155,true);
        else magnet(x-40,143,155);
        if(!still)for(let j=0;j<4;j++)trace(f=>[x+35+(295-x)*f,143+(-1.5+j)*(12+18*sin(PI*f))],36,'#67d8ed99',1.7);
        const B=still?0:has(/cực bắc/)?-t:t;
        path([289,197,289,229,410,229,410,197],null,ice,2.5,false);
        dot(349,229,30,white,grey,3);label('G',349,239,night,13);
        line(349,230,349-21*B,230-21*sqrt(1-B*B),pink,3)
      }
    }else{
      for(let s of [-1,1]){
        rect(226+s*166,52,68,173,s<0?'#e34d72':'#475fdc',8,white);
        label(s<0?'N':'S',260+s*166,142,white,26)
      }
      for(let j=0;j<5;j++)arrow(145,67+37*j,374,67+37*j,'#8ce3fd88',2);
      if(is('motor')){
        const angle=+(stem.match(/(\d{1,2})\s*°/)?.[1]|| (has(/song song/)?0:90));
        space(260,140,-angle*PI/180,()=>{
          steel(-100,-7,200,14);arrow(-74,-18,64,-18,sun,3);label('I',-86,-18,sun);
          dot(-90+180*u,0,4,sun)
        });
        if(solved&&angle!==0){dot(260,140,16,night,sun,2);line(252,132,268,148,sun);line(252,148,268,132,sun)}
      }
      else{steel(256,14,8,255);for(let j=0;j<3;j++){const d=(86-5*j)*c;path([260-d,67-20*t+j*4,260+d,67+20*t+j*4,260+d,219+20*t-j*4,260-d,219-20*t-j*4],null,sun,3)}}
    }
  }else if(is('earth','moon','solar')){
    stars();
    if(is('solar')){
      for(let j=0;j<5;j++){const r=67+36*j;oval(260,142,r,.53*r,null,'#97ace06b',1.4)}
      glow('#ffb236',40,()=>ball(260,142,37));
      for(let j=0;j<5;j++){
        const r=67+36*j,f=-A*(5-j)+j*2.24,x=260+r*cos(f),y=142+.53*r*sin(f);
        ball(x,y,[7,11,14,10,22][j],['metal','gold','sky','red','purple'][j]);if(j===4)oval(x,y,33,7,null,'#f1cf91',2)
      }
    }else{
      const R=72;
      glow('#429af2',23,()=>ball(260,142,R,'sky'));
      g.save();dot(260,142,R,null);g.clip();
      for(let j=-1;j<=1;j++)space(260+(u+j)*202-104,142,0,()=>{
        path([-97,-47,-52,-71,-14,-50,-28,-20,-57,-13,-62,12,-83,-5],'#47e3ac');
        path([-58,1,-29,7,-12,23,-35,56,-43,69,-46,35,-63,20],'#44cab2');
        path([5,-27,28,-41,69,-58,98,-19,64,-4,44,29,22,17,3,-18],'#72e1af');
        path([13,-4,47,4,29,52,19,33],'#58dd9d')
      });
      oval(260,142,53,72,null,'#f4ffff4d');oval(260,142,72,20,null,'#f4ffff4d');
      rect(260,60,82,161,'#06103492');g.restore();
      if(is('moon')){
        oval(260,142,176,103,null,grey,1.4);ball(260+176*c,142-103*t,19,'metal')
      }else{
        line(260,33,260,252,'#d5f2ff75',1.6,[5,6]);
        for(let j=-1;j<=1;j++)arrow(43,142+36*j,158,142+36*j,sun,3);
        glow(sun,24,()=>ball(-21,142,56))
      }
    }
  }else if(is('wind')){
    glow(sun,24,()=>ball(408,57,27));
    path([0,212,125,163,325,236,520,180,520,290,0,290],'#294771');
    path([0,232,150,211,332,247,520,205,520,290,0,290],'#245e74');
    for(const [x,y,r] of [[300,154,60],[138,112,93]]){
      path([x-4,y,x+4,y,x+10,249,x-10,249],white);
      for(let j=0;j<3;j++)space(x,y,A+j*TAU/3,()=>path([3,-2,r*.21,-9,r,-2,r,3,0,5],ice,white));ball(x,y,9,'gold')
    }
    for(let j=0;j<6;j++)line(82*j+u*40,263,82*j+u*40+23,263,teal,2)

  }else if(is('ruler','scale','clock')){
    if(is('ruler')){
      rect(47,128,426,73,'#ffdb75',6,white,2);
      for(let j=0;j<=80;j++){const x=60+j*5;line(x,129,x,j%10?j%5?142:150:160,night,1.6);if(!(j%10))label(j/10,x,179,night)}
      const x=105+45*c;rect(x,79,253,42,'#8067eb',4,lilac,2);
      for(let d of [0,253])line(x+d,68,x+d,142,pink,2,[4,5]);
      label('cm',447,226,ice)
    }else if(is('scale')){
      rect(117,135,286,115,gradient(117,135,0,115,'#a6caea','#4857a3'),20);
      rect(142,169,155,55,night,8);label('– – –  g',219,197,teal,24);
      ball(346,197,18,'purple');steel(139,118,242,24);
      for(let j=0;j<3;j++){const y=118-44*clamp(t-j*.2);rect(172+j*67,y-41,43,41,'#edaa46',6,sun);steel(184+j*67,y-55,19,16)}
    }else{
      steel(245,10,30,36);dot(260,151,111,'#21385a',ice,7);
      for(let j=0;j<60;j++)space(260,151,j*PI/30,()=>line(0,-98,0,j%5?-92:-84,white,j%5?1.3:3));
      for(let j=0;j<4;j++)label(j*15,260+69*sin(j*PI/2),151-69*cos(j*PI/2),white,18);
      line(260,151,260+81*t,151-81*c,pink,4);ball(260,151,8)
    }
  }else if(is('temperature','heat','ice','gas','particle','solid','float')){
    if(is('gas','particle','solid')){
      const gas=is('gas'),solid=is('solid'),fix=has(/đẳng tích|bình kín|bình cứng|thể tích không đổi/);
      const y=gas?(fix?57:84+31*c):34;
      rect(95,32,330,225,'#258acf14',12,ice,3);
      if(gas){steel(248,0,24,y);steel(96,y,328,14);rect(216,1,88,15,pink,5)}
      for(let j=1;j<=36;j++){
        const f=(v)=>1-abs(elapsed(v)*2-1),x=solid?146+j%6*(45+t):113+293*f(j*.618+u*(1+j%3)),Y=solid?47+Math.floor((j-1)/6)*38:y+30+(208-y)*f(j*.781+u*(1+j%4));
        ball(x+(solid?sin(6*A+j)*2:0),Y,solid?13:7,j%5?'mint':'gold')
      }
      for(let j=0;j<11;j++)line(430,46+j*19,j%2?439:449,46+j*19,grey,2)
    }else{
      const hot=is('heat','temperature'),y=hot?113:127-8*t;
      rect(114,y,292,236-y,gradient(0,y,0,153,'#47cfff96','#135ac1a1'),4);oval(260,y,146,12,'#52e9f3a8',ice,2);
      if(hot){
        const fill=114+31*c;
        rect(240,21,40,186,white,20,grey,3);dot(260,196,24,white);
        rect(253,188-fill,14,fill+8,pink,6);ball(260,196,17,'red');
        for(let j=0;j<18;j++)line(265,38+8*j,j%3?273:280,38+8*j,night,1.6);
        label('°C',310,47,white,20);
        if(is('heat'))for(let j=0;j<17;j++){let f=elapsed(u*2+j*.384);dot(132+((j*51)%251)+7*sin(A+j),220-93*f,2+4*f,'#adefff44',ice)}
      }else{
        const down=has(/vật chìm|nhúng chìm|lơ lửng|chìm hoàn toàn/);
        const top=down?y+16:y-31+2*t;
        block(211,top,88,75,is('ice')?'#c3f8ff':blue);
        if(is('float')&&solved){arrow(262,top+34,262,top-36,sun,3);arrow(262,top+34,262,top+107,pink,3)}
      }
      rect(114,y,292,236-y,'#64d7ff29',5);
      path([112,48,112,238,408,238,408,48],null,ice,4,false);
      for(let j=0;j<11;j++)line(407,61+j*16,j%2?394:381,61+j*16,ice,2);
      if(is('heat')){rect(98,239,324,24,'#62688a',6);glow(pink,14,()=>line(137,249,378,249,pink,6))}
    }
  }else if(is('decay','nucleus')){
    const decay=k==='decay';stars();
    if(!decay)for(let j=0;j<3;j++)space(260,142,j*PI/3+.3,()=>oval(0,0,135,49,null,'#a9b4ff49',1.4));
    const balls=[];
    for(let j=0;j<30;j++){
      const z=1-2*(j+.5)/30,r=sqrt(1-z*z),a=j*2.4+A;
      balls.push([260+67*cos(a)*r,142+67*z,r*sin(a),j])
    }
    balls.sort((a,b)=>a[2]-b[2]).forEach(([x,y,z,j])=>ball(x,y,21+4*z,j%2?'red':'sky'));
    if(decay){const f=clamp((u-.2)*1.5);alpha(1-f**4,()=>{line(316,124,316+151*f,124-79*f,sun,1.8,[4,6]);ball(316+151*f,124-79*f,9)})}
  }else if(is('fall','throw')){
    const thrown=is('throw'),angled=has(/xiên/),x0=thrown?70:260,y0=angled?229:51;
    const up=has(/ném thẳng đứng lên/);
    const xy=f=>[x0+(thrown?374*f:0),up?225-710*f*(1-f):y0+(angled?-722*f*(1-f):177*f*f)];
    floor(246);steel(x0-43,29,10,217);steel(x0-44,27,66,9);
    const h=given(/\d+(?:[.,]\d+)?\s*m\b(?!\s*\/)/);
    if(!angled)value(h,x0-72,139);
    const f=clamp(u/.86);trace(x=>xy(x*f),72,lilac,2,[3,7]);
    for(let j=0;j<10;j++)if(j/10<f)dot(...xy(j/10),3,teal);
    if(solved&&thrown&&f<.96){
      const [x,y]=xy(f);arrow(x,y,x+53,y,teal,3);
      const v=angled?93*(2*f-1):54*f;if(abs(v)>2)arrow(x,y,x,y+v,pink,3)
    }
    ball(...xy(f),17);
  }else if(is('lever')){
    floor(235);path([214,234,260,133,306,234],blue,ice,2);
    space(260,135,.16*t,()=>{
      steel(-201,-14,402,19);for(let j=-9;j<=9;j++)line(j*20,-10,j*20,-3,night,1.5);
      for(let j of [-1,1]){const x=j<0?-142:98;line(x,0,x,37,white);block(x-23,37,46,32,j<0?'#b785ff':'#e8767e');arrow(x,-75,x,-20,sun,3)}
      ball(0,0,12)
    })
  }else if(is('motion','collision')){
    floor(194);
    function car(x,col,spin){
      rect(x-33,126,66,45,'#a1dfff',10);rect(x-27,132,54,25,night,5);
      rect(x-52,149,104,32,col,9,white);rect(x+39,155,12,7,sun,3);
      for(let d of [-32,32])space(x+d,179,spin,()=>{dot(0,0,15,night,grey,2);dot(0,0,8,ice);line(0,-8,0,8,grey,3)})
    }
    if(is('collision')){
      const soft=has(/mềm|dính/),dt=Math.max(0,u-.5);
      car(93+Math.min(.5,u)*278+(soft?139*dt:0),blue,TAU*(Math.min(.5,u)*2+(soft?dt:0)));
      car(336+(soft?139:260)*dt,pink,dt*(soft?2:4)*PI)
    }else{
      const f=has(/chậm dần|hãm|phanh/)?2*u-u*u:has(/nhanh dần|gia tốc/)?u*u:u;
      for(let j=0;j<=10;j++)line(82+j*35,203,82+j*35,j%2?211:218,grey);
      const x=82+350*f;car(x,blue,22*f);
      const len=has(/chậm dần|hãm|phanh/)?90*(1-u):has(/nhanh dần|gia tốc/)?90*u:71;
      if(len>9){arrow(x-len/2,95,x+len/2,95,sun,3);label('v',x,74,sun,18)}
      value(given(/\d+(?:[.,]\d+)?\s*(?:km\/h|m\/s)\b/),260,244)
    }
  }else if(is('energy')){
    const xy=f=>[260+175*f,214-149*f*f];
    trace(f=>xy(2*f-1),100,'#8994df',11);trace(f=>xy(2*f-1),100,ice,2);
    let [x,y]=xy(.96*c);ball(x,y-22,17);line(x,y,x,239,grey,1.5,[4,5]);floor(244)
  }else{
    const fixed=has(/đứng yên|cân bằng|ma sát nghỉ/),x=is('press')?257:fixed?213:120+198*u*u,w=is('press')?134:93;
    floor(198);block(x-w/2,114,w,84);
    if(is('press')){arrow(x,32+12*c,x,99,sun,4);glow(pink,8,()=>line(x-67,198,x+70,198,pink,4))}
    else{
      const a=has(/vuông góc/)?-PI/2:has(/hợp với|xiên/)?-(+(stem.match(/(\d+)\s*°/)?.[1]||30))*PI/180:0;
      arrow(x,154,x+128*cos(a),154+128*sin(a),sun,4);
      if(has(/ma sát|cản/))arrow(x,171,x-102,171,pink,3);
      value(given(/\d+(?:[.,]\d+)?\s*n\b/),x+98,126+100*sin(a),sun)
    }
    value(given(/\d+(?:[.,]\d+)?\s*kg/),x,232)
  }
  g.restore()
 }

 const people={pend:'galileo',fall:'galileo',throw:'galileo',prism:'newton',spectra:'newton',force:'newton',young:'young',water:'young',charge:'coulomb',field:'coulomb',circuit:'ohm',current:'ohm',battery:'ohm'};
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
   badge.dataset.d=review?'free':diff.seconds>=22?'hard':diff.seconds>=15?'medium':'easy';
   badge.textContent=review?'Không đếm ngược':diff.label.replace(/^[^A-Za-zÀ-ỹĐ]+/u,'').split(' / ')[0];
   panel.classList.remove('q-done','q-right','q-alert');
   const p=getSelectedPart();
   item('quizPartBadge').textContent=isWrongReviewMode?'Ôn câu hay sai':p.demo?p.title:'Lớp '+p.grade+'   /   '+lessonTitle(p.title);
   item('qSteps').childNodes.forEach((e,j)=>e.className=j===currentIndex?'here':records[j]?(records[j].ok?'hit':'miss'):'');
   item('expLabel').textContent=isGraph?s.title:'Minh họa · '+s.title;
   if(/chọn dụng cụ|dụng cụ đo|dụng cụ theo dõi|nhận diện tia|đơn vị thường gặp/i.test(q.topic)||/dụng cụ nào|tên gọi|thuộc loại nào/i.test(q.question))item('expLabel').textContent='Hình minh họa';
   canvas.setAttribute('aria-label','Minh họa '+s.title.toLowerCase()+' · '+(q.topic||''));
   view.classList.toggle('q-plot',isGraph);item('expCanvasWrap').hidden=isGraph;
   item('qFact').hidden=true;item('qFact').replaceChildren();
   const person=SCIENTISTS[people[s.key]];
   if(person){
     const el=item('qFact');
     el.innerHTML='<details><summary><img alt="" width="40" height="40"><div><b></b><small></small></div>'+svg('chevron-down')+'</summary><p></p></details>';
     el.querySelector('img').src=person.img;
     el.querySelector('b').textContent=person.name;
     el.querySelector('small').textContent=person.years;
     el.querySelector('p').textContent=person.fact;
     el.hidden=false
   }
   size(false);folded(false);caption();reDraw();play();
   TexView.hydrate(item('questionText'));TexView.hydrate(item('optionsContainer'));
   item('questionText').focus({preventScroll:true});
   moves(body,[{opacity:.45,transform:'translateY(5px)'},{opacity:1,transform:'none'}],210)
 }
 function answer(q,pick){
   revealed=true;item('expLabel').textContent=active.title;
   const ok=q.correct===pick;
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
 return {reset,load,answer,recap,stop,review,heart,sound,paper,clearPaper:dialog=>dialog.remove()}
})();
