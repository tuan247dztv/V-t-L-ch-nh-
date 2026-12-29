/* Không chạy chuỗi người dùng dưới dạng JavaScript. Phân tích cú pháp thành hàm một biến. */
const MathDesk=(()=>{
 const dlg=ui('desk'),tabs=ui('deskTabs'),work=ui('deskWork'),$=id=>document.getElementById(id);
 const esc=escapeHtml,fmt=x=>Number.isFinite(x)?String(Number(x.toPrecision(11))).replace('.',','):'Không xác định';
 const fail=m=>{throw Error(m)};
 function parse(str,deg=false,xok=true,ans=0){
  const raw=str.toLowerCase().replace(/×|·/g,'*').replace(/÷/g,'/').replace(/−/g,'-').replace(/√/g,'sqrt').replaceAll('π','pi').replaceAll(',','.').replaceAll('²','^2').replaceAll('³','^3').replace(/\s+/g,'');
  const tokens=raw.match(/(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?|sqrt|sin|cos|tan|ln|log|abs|pi|ans|[ex()+*%/^!-]/g)||[];
  if(!raw||tokens.join('')!==raw||tokens.length>140)fail('Kiểm tra lại biểu thức và ký hiệu.');
  const snap=x=>Math.abs(x)<1e-14?0:x,ang=x=>deg?x*Math.PI/180:x,fn={sqrt:Math.sqrt,abs:Math.abs,ln:Math.log,log:Math.log10,sin:x=>snap(Math.sin(ang(x))),cos:x=>snap(Math.cos(ang(x))),tan:x=>Math.abs(Math.cos(ang(x)))<1e-13?NaN:snap(Math.tan(ang(x)))};
  let i=0;
  const peek=()=>tokens[i],take=()=>tokens[i++],eat=t=>peek()===t&&!!take();
  function atom(){
    const t=take();let f;
    if(t==='('||fn[t]){
      if(fn[t]&&!eat('('))fail('Viết hàm kèm ngoặc, ví dụ sin(30).');
      const sub=sum();if(!eat(')'))fail('Thiếu dấu ngoặc đóng.');
      f=t==='('?sub:x=>fn[t](sub(x))
    }else if(t==='x'&&xok)f=x=>x;
    else if(t==='pi'||t==='e'||t==='ans')f=()=>t==='pi'?Math.PI:t==='e'?Math.E:ans;
    else if(Number.isFinite(+t))f=()=>+t;
    else fail('Thiếu số hoặc sai vị trí phép tính.');
    while(peek()==='%'||peek()==='!'){
      const pre=f;
      if(take()==='%')f=x=>pre(x)/100;
      else f=x=>{let z=pre(x);if(!Number.isInteger(z)||z<0||z>170)return NaN;let m=1;while(z>1)m*=z--;return m}
    }
    return f
  }
  function sign(){if(eat('-')){const a=sign();return x=>-a(x)}if(eat('+'))return sign();const a=atom();if(eat('^')){const b=sign();return x=>a(x)**b(x)}return a}
  function product(){let a=sign();while(peek()&&!['+','-',')'].includes(peek())){
    if(/^\d|\./.test(peek())&&/^\d|\./.test(tokens[i-1]))fail('Thừa dấu thập phân.');
    const op=['*','/'].includes(peek())?take():'*',b=sign(),t=a;a=op==='*'?x=>t(x)*b(x):x=>t(x)/b(x)
  }return a}
  function sum(){let a=product();while(peek()==='+'||peek()==='-'){const op=take(),t=a,b=product();a=op==='+'?x=>t(x)+b(x):x=>t(x)-b(x)}return a}
  const result=sum();if(peek())fail('Thừa dấu ngoặc đóng.');return result
 }
 const groups={calc:'Máy tính',plot:'Đồ thị',solve:'Phương trình',geom:'Hình học',stat:'Thống kê'};
 let deg=true,ans=0,history=[],mem={},dispose=()=>{};
 const remember=()=>{for(const inp of work.querySelectorAll('input[id]:not([type=range]),select[id]'))mem[inp.id]=inp.value};
 const release=()=>{remember();dispose();dispose=()=>{}};
 const close=()=>{if(dlg.open)dlg.close()};
 dlg.addEventListener('close',()=>{release();document.body.classList.remove('mathOpen')});
 dlg.addEventListener('click',ev=>{if(ev.target===dlg)close()});
 $('dClose').onclick=close;
 $('dExpand').onclick=()=>{const on=dlg.classList.toggle('max');$('dExpand').innerHTML=ico(on?'minimize':'maximize');$('dExpand').setAttribute('aria-label',on?'Thu nhỏ':'Phóng to')};
 function shell(title,labels,key,cb){
   release();$('deskTitle').textContent=title;work.replaceChildren();work.scrollTop=0;
   tabs.replaceChildren();
   for(const [id,t] of Object.entries(labels)){
     const b=document.createElement('button');b.textContent=t;b.onclick=()=>cb(id);
     b.setAttribute('aria-pressed',key===id);tabs.append(b)
   }
   if(!dlg.open){dlg.showModal();document.body.classList.add('mathOpen')}
   tabs.querySelector('[aria-pressed=true]')?.scrollIntoView({block:'nearest',inline:'nearest'})
 }
 const inp=(id,v,desc='',type='text')=>`<label>${desc}<input type="${type}" id="${id}" value="${esc(mem[id]??String(v))}" autocomplete="off" spellcheck="false" maxlength="160" aria-label="${desc||id}"></label>`;
 const box=(a,b)=>{work.innerHTML='<div class="bench"><div class="inputs">'+a+'</div><div class="outputs">'+b+'</div></div>'};
 const out='<div id="toolOut" aria-live="polite"></div>';
 function calc(){
   box(`<div class="hrow"><h3>Tính biểu thức</h3><button id="unit">${deg?'DEG':'RAD'}</button></div>
    ${inp('expr','sqrt(144) + 2^3','Biểu thức')}<output id="read" aria-live="polite"></output>
    <div id="keys">${['sin','cos','tan','√','AC','ln','log','xʸ','π','⌫','(',')','!','%','÷','7','8','9','×','−','4','5','6','+','x²','1','2','3','0',',','Ans','|x|','e','='].map(t=>'<button>'+t+'</button>').join('')}</div>`,
    `<div class="hrow"><h3>Lịch sử tính</h3><button id="erase">Xóa</button></div><div id="hist"></div><p>Chọn một phép tính để dùng lại. Ans là kết quả gần nhất. Chuyển DEG sang RAD khi góc tính theo radian.</p><p>Ví dụ, nhập <b>15% × 240</b> để tính 15% của 240.</p>`);
   const input=$('expr');
   function render(){ $('hist').innerHTML=history.map(([t,v])=>'<button><span>'+esc(t)+'</span><b>= '+fmt(v)+'</b></button>').join('')||'<p>Nhấn dấu bằng để lưu phép tính đầu tiên.</p>' }
   function compute(store=false){
    try{const val=parse(input.value,deg,false,ans)();if(!Number.isFinite(val))fail('Không xác định trong tập số thực.');
     $('read').textContent='= '+fmt(val);
     if(store){history.unshift([input.value,val]);history=history.slice(0,20);ans=val;render();input.focus();input.select()}
    }catch(e){$('read').textContent=store?e.message:'…'}
   }
   $('erase').onclick=()=>{history=[];render()};
   $('unit').onclick=()=>{deg=!deg;$('unit').textContent=deg?'DEG':'RAD';compute()};
   $('hist').onclick=e=>{const b=e.target.closest('button');if(b){input.value=b.querySelector('span').textContent;input.focus();compute()}};
   input.oninput=()=>compute();input.onkeydown=e=>{if(e.key==='Enter')compute(true)};
   $('keys').onclick=e=>{if(!e.target.closest('button'))return;
    const t=e.target.innerText;if(t==='=')return compute(true);
    const i=input.selectionStart,j=input.selectionEnd;
    const pad={'√':'sqrt(','xʸ':'^','x²':'^2','|x|':'abs(','AC':'','⌫':''};
    const v=pad[t]??(['log','ln','tan','cos','sin'].includes(t)?t+'(':t);
    input.setRangeText(v,t==='AC'?0:t==='⌫'&&i===j?Math.max(0,i-1):i,t==='AC'?input.value.length:j,'end');
    input.focus();compute()
   };
   render();compute();input.focus();input.select()
 }
 function plot(){
   box(`<h3>Khảo sát hàm số</h3>${inp('fx','x^2 - 4','f(x) =')+inp('gx','x + 2','g(x) =  (tùy chọn)')}
   <div class="pills"><button data-ex="x^2 - 4|x + 2">Parabol</button><button data-ex="sin(x)|cos(x)">Sin và cos</button><button data-ex="1/x|">1/x</button></div>
   ${inp('pos','1','Hoành độ điểm M')}<input aria-label="Di chuyển M" id="slide" type="range" step="any">
   <label class="check"><input id="der" type="checkbox"> Hiện tiếp tuyến tại M</label>${out}<p>Góc tính theo radian. Kéo nền để di chuyển, chạm đường vẽ để chọn điểm. Giá trị đạo hàm được tính gần đúng.</p>`,
   `<div class="hrow"><b><i></i> f(x)　 <i></i> g(x)</b><div><button id="less">−</button><button id="homeXY">Gốc O</button><button id="more">+</button></div></div><canvas id="graph" width="960" height="720" aria-label="Đồ thị hàm số"></canvas><output id="statGraph"></output>`);
   let cx=0,cy=0,z=1,drag=null;const cv=$('graph'),g=cv.getContext('2d');
   function draw(){
    const dx=72*z,X=x=>480+(x-cx)*dx,Y=v=>360-(v-cy)*dx,xx=j=>cx+(j-480)/dx;
    const line=(x,v,a,b,C,w=1)=>{g.strokeStyle=C;g.lineWidth=w;g.beginPath();g.moveTo(x,v);g.lineTo(a,b);g.stroke()};
    const txt=(s,x,v)=>{g.fillStyle='#dbe7ff';g.font='22px sans-serif';g.fillText(s,x,v)};
    const step=2**Math.round(-Math.log2(z));g.fillStyle='#111b38';g.fillRect(0,0,960,720);
    for(let j=-13;j<14;j++){
     let x=(Math.floor(cx/step)+j)*step,v=(Math.floor(cy/step)+j)*step;
     line(X(x),0,X(x),720,'#2a375a',1.6);line(0,Y(v),960,Y(v),'#2a375a',1.6);
     if(x&&j%2===0)txt(fmt(x),X(x)+4,Math.min(710,Math.max(27,Y(0)+27)));
     if(v&&j%2===0)txt(fmt(v),Math.min(905,Math.max(10,X(0)+7)),Y(v)-7)
    }
    line(0,Y(0),960,Y(0),'#95a4cb',2);line(X(0),0,X(0),720,'#95a4cb',2);
    txt('x',935,Y(0)-9);txt('y',X(0)-25,26);
    function curve(fn,C,width=4){g.beginPath();let last;for(let j=0;j<=960;j++){
      const v=Y(fn(xx(j)));
      if(!isFinite(v)||Math.abs(v)>20000){last=null;continue}
      if(last==null||Math.abs(last-v)>720)g.moveTo(j,v);else g.lineTo(j,v);last=v
    }g.strokeStyle=C;g.lineWidth=width;g.stroke()}
    $('slide').min=xx(4);$('slide').max=xx(956);
    try{
      const fn=parse($('fx').value),sec=$('gx').value.trim()?parse($('gx').value):null;
      curve(fn,'#4cead7');if(sec)curve(sec,'#ff89b2');
      const x=num('pos'),v=fn(x),h=1e-5,m=(fn(x+h)-fn(x-h))/(2*h);$('slide').value=x;
      const smooth=isFinite(m)&&Math.abs((fn(x+h)-v)/h-(v-fn(x-h))/h)<.001*(1+Math.abs(m));
      if(Number.isFinite(v)){
        if($('der').checked&&smooth)curve(n=>m*(n-x)+v,'#ffd54b',2.5);
        g.fillStyle='#ffd54b';g.beginPath();g.arc(X(x),Y(v),9,0,2*Math.PI);g.fill();
      }
      $('toolOut').textContent='M ('+fmt(x)+'; '+fmt(v)+')'+($('der').checked?(smooth?' • f′ ≈ '+fmt(m):' • Chưa xác định được tiếp tuyến'):'');
      $('statGraph').textContent='f('+fmt(x)+') = '+fmt(v)+(sec?'     ·     g('+fmt(x)+') = '+fmt(sec(x)):'')
    }catch(e){$('toolOut').textContent=e.message;$('statGraph').textContent=''}
   }
   work.oninput=e=>{if(e.target===$('slide'))$('pos').value=Number(e.target.value).toFixed(2);draw()};
   work.onclick=e=>{if(e.target.dataset.ex){[$('fx').value,$('gx').value]=e.target.dataset.ex.split('|');cx=cy=0;z=1;draw()}};
   const zoom=q=>{z=Math.max(1/32,Math.min(32,z*q));draw()};
   $('less').onclick=()=>zoom(.67);$('more').onclick=()=>zoom(1.5);$('homeXY').onclick=()=>{cx=cy=0;z=1;draw()};
   cv.onwheel=ev=>{ev.preventDefault();zoom(ev.deltaY>0?.86:1.16)};
   cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);drag=[e.clientX,e.clientY,cx,cy]};
   cv.onpointermove=e=>{if(!drag)return;cx=drag[2]-(e.clientX-drag[0])*960/cv.clientWidth/72/z;cy=drag[3]+(e.clientY-drag[1])*720/cv.clientHeight/72/z;draw()};
   cv.onpointerup=e=>{if(drag&&Math.hypot(e.clientX-drag[0],e.clientY-drag[1])<5)$('pos').value=(cx+(e.offsetX*960/cv.clientWidth-480)/72/z).toFixed(2);drag=null;draw()};
   cv.onpointercancel=()=>drag=null;draw()
 }
 function num(id){const s=$(id).value.trim(),n=Number(s.replace(',','.'));if(!s||!Number.isFinite(n)||Math.abs(n)>1e10)fail('Nhập đủ các giá trị số hợp lệ.');return n}


 function advanced(key){
   const modes={
    solve:[['Phương trình bậc hai','ax² + bx + c = 0','abc',[1,-5,6]],['Hệ hai phương trình','ax + by = c  ·  dx + ey = f','abcdef',[2,1,7,1,-1,2]],['Phương trình bậc nhất','ax + b = 0','ab',[3,-12]]],
    geom:[['Tam giác vuông','a, b là hai cạnh góc vuông','ab',[3,4]],['Hình tròn','r là bán kính','r',[5]],['Hình hộp chữ nhật','a, b, h là ba kích thước','abh',[5,4,3]],['Hình trụ','r là bán kính đáy, h là chiều cao','rh',[3,6]],['Hình nón','r là bán kính đáy, h là chiều cao','rh',[3,4]],['Hình cầu','r là bán kính','r',[3]],['Chóp tứ giác đều','a là cạnh đáy, h là chiều cao','ah',[4,6]]],
    stat:[['Đặc trưng của mẫu','Ngăn cách bằng dấu cách hoặc dấu chấm phẩy. Dùng dấu phẩy cho phần thập phân.','',[]],['Hoán vị, chỉnh hợp, tổ hợp','Nhập hai số nguyên 0 ≤ k ≤ n ≤ 170','nk',[10,3]],['Xác suất có điều kiện','a = P(A ∩ B), b = P(B)','ab',[.15,.5]]]
   }[key];
   const id='mode'+key;
   box(`<h3>${groups[key]}</h3><select id="${id}" aria-label="Chọn dạng">${modes.map(([t],j)=>'<option value="'+j+'">'+t+'</option>').join('')}</select><p id="guide"></p><div id="values"></div><button id="solveBtn" class="prime">Tính kết quả</button>`,'<h3>Phân tích và kết quả</h3>'+out+'<div id="diagram"></div>');
   const sel=$(id);sel.value=mem[id]||'0';
   function fields(){
     const [title,hint,names,vals]=modes[+sel.value];$('guide').textContent=hint;
     $('values').innerHTML=names?[...names].map((s,j)=>inp(key+sel.value+s,vals[j],s)).join(''):inp('series','4 6 6 8 10','Mẫu dữ liệu');
     calculate()
   }
   function calculate(){
    const i=+sel.value,[title,hint,names]=modes[i];const el=$('toolOut');el.innerHTML='';$('diagram').replaceChildren();
    const step=(label,value)=>{if(typeof value==='number'&&!Number.isFinite(value))fail('Kết quả vượt quá miền tính.');el.insertAdjacentHTML('beforeend','<div class="eq"><span>'+esc(label)+'</span><b>'+esc(typeof value==='number'?fmt(value):value)+'</b></div>')};
    try{
     const vals=[...names].map(n=>num(key+i+n)),[a,b,c,d,e,f]=vals;
     let art;
     if(key==='solve'){
       if(i===1){
         const det=a*e-b*d,x=c*e-b*f,z=a*f-c*d;
         step('D = ae − bd',det);step('Dₓ = ce − bf',x);step('Dᵧ = af − cd',z);
         if(!det)step('Kết luận',x||z||(!a&&!b&&c)||(!d&&!e&&f)?'Vô nghiệm':'Vô số nghiệm');
         else{step('x = Dₓ / D',x/det);step('y = Dᵧ / D',z/det)}
       }else if(i===2||!a){
         const [j,h]=i===2?[a,b]:[b,c];step('Dạng bậc nhất',fmt(j)+'x + ('+fmt(h)+') = 0');
         step('Nghiệm',j?-h/j:h?'Vô nghiệm':'Mọi số thực')
       }else{
         const delta=b*b-4*a*c;
         step('Δ = b² − 4ac',delta);
         if(delta<0)step('Trong ℝ','Vô nghiệm');
         else if(!delta)step('Nghiệm kép −b/(2a)',-b/(2*a));
         else{const h=-.5*(b+(b<0?-1:1)*Math.sqrt(delta)),m=h/a,n=c/h;step('√Δ',Math.sqrt(delta));step('x₁',Math.min(m,n));step('x₂',Math.max(m,n))}
         art=['func',[a,b,c]]
       }
     }else if(key==='geom'){
       if(vals.some(n=>n<=0))fail('Độ dài phải lớn hơn 0.');
       const pi=Math.PI;
       if(!i){step('Cạnh huyền √(a² + b²)',Math.hypot(a,b));step('Diện tích ab/2',a*b/2);step('Chu vi',a+b+Math.hypot(a,b));art=['tri',vals]}
       if(i===1){step('Chu vi 2πr',2*pi*a);step('Diện tích πr²',pi*a*a);art=['circle',[a,360]]}
       if(i===2){step('Diện tích toàn phần 2(ab + ah + bh)',2*(a*b+a*c+b*c));step('Thể tích abh',a*b*c);art=['box',vals]}
       if(i===3||i===4){step('Diện tích đáy πr²',pi*a*a);step('Diện tích xung quanh',pi*a*(i===3?2*b:Math.hypot(a,b)));step('Thể tích '+(i===3?'πr²h':'πr²h/3'),pi*a*a*b/(i===3?1:3));art=['cylinder',[a,b,+(i===3)]]}
       if(i===5){step('Diện tích 4πr²',4*pi*a*a);step('Thể tích 4πr³/3',4*pi*a**3/3);art=['sphere',vals]}
       if(i===6){step('Trung đoạn',Math.hypot(a/2,b));step('Diện tích xung quanh',2*a*Math.hypot(a/2,b));step('Thể tích a²h/3',a*a*b/3);art=['pyramid',vals]}
     }else if(!i){
       const list=$('series').value.trim().split(/[;\s]+/).map(s=>s?Number(s.replace(',','.')):NaN).sort((a,b)=>a-b);
       if(list.some(v=>!Number.isFinite(v)))fail('Kiểm tra các số và dấu phân cách.');
       const n=list.length,m=list.reduce((a,v)=>a+v,0)/n,s=list.reduce((x,v)=>x+(v-m)**2,0)/n;
       step('Số phần tử n',n);step('Trung bình cộng',m);step('Trung vị',(list[Math.floor(n/2)]+list[Math.floor((n-1)/2)])/2);step('Khoảng biến thiên',list.at(-1)-list[0]);step('Phương sai (chia n)',s);step('Độ lệch chuẩn',Math.sqrt(s))
     }else if(i===1){
       if(![a,b].every(Number.isInteger)||b<0||b>a||a>170)fail('Cần 0 ≤ k ≤ n ≤ 170.');
       const fact=n=>{let f=1;for(let i=1;i<=n;i++)f*=i;return f};
       step('Hoán vị n!',fact(a));step('Chỉnh hợp A(n,k)',Math.round(fact(a)/fact(a-b)));step('Tổ hợp C(n,k)',Math.round(fact(a)/fact(a-b)/fact(b)))
     }else{if(a<0||b<=0||b>1||a>b)fail('Cần 0 ≤ a ≤ b ≤ 1 và b > 0.');step('P(A | B) = a/b',a/b)}
     if(art){
       $('diagram').innerHTML='<canvas aria-label="Minh họa" width="1040" height="568"></canvas><p>Hình minh họa, không theo tỉ lệ.</p>'; QuizView.paint($('diagram').firstChild.getContext('2d'),{key:art[0],data:art[1]},.1,true)
     }
    }catch(e){el.textContent=e.message}
   }
   sel.onchange=()=>{remember();fields()};$('solveBtn').onclick=calculate;work.oninput=e=>{if(e.target.tagName==='INPUT')calculate()};fields()
 }
 function open(key='calc'){
   shell('Công cụ Toán',groups,key,open);
   dispose=()=>{work.oninput=null;work.onclick=null};
   if(key==='calc')calc();else if(key==='plot')plot();else advanced(key)
 }
 $('openLabBtn').onclick=()=>open();
 return {shell,open,close,parse,work}
})();

