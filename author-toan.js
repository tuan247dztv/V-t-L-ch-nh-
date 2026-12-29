// Công cụ được mở tại vị trí người soạn đang chỉnh sửa.
window.AuthorTools=(()=>{
 'use strict';
 const $=name=>document.getElementById('au'+name), modal=document.getElementById('authorDialog');
 const db=window.VLFormulas,fig=mathFigures(),selected=new Set(),escape=TexView.esc;
 const gradeName=n=>'Toán '+n;
 const greek={'π':'pi','Ω':'omega','ω':'omega','α':'alpha','β':'beta','θ':'theta','Δ':'delta','δ':'delta','λ':'lambda','ρ':'rho','μ':'mu','φ':'phi','ϕ':'phi','Φ':'phi','ε':'epsilon','√':'sqrt','²':'2','³':'3','₀':'0'};
 function norm(s){
   return s.replace(/[πωΩαβθΔδλρμφϕΦε√²³₀]/g,c=>greek[c]).normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replaceAll('đ','d').replace(/[\\{}_^]/g,'').replace(/\s+/g,' ').trim();
 }
 const keys=db.map(f=>norm([f.name,f.topic,gradeName(f.grade),f.tex,f.tex.replace(/\\(?:d|t)?frac\s*\{([^{}]+)\}\{([^{}]+)\}/g,'$1/$2')].join(' ')));
 let context,mode,svg='',version=0;
 for(let n=6;n<=12;n++)$('Grade').add(new Option(gradeName(n),n));
 fig.names.forEach((s,i)=>$('Model').add(new Option(s,i)));
 function list(){
   const grade=+$('Grade').value,query=norm($('Search').value);
   let section='',s='',count=0;
   db.forEach((f,i)=>{
     if((grade&&grade!==f.grade)||!keys[i].includes(query))return;
     const heading=gradeName(f.grade)+' · '+f.topic;
     if(section!==heading){
       s+=(section?'</div>':'')+'<h4>'+escape(heading)+'</h4><div class="auGroup">';
       section=heading;
     }
     s+='<button data-fidx="'+i+'" aria-pressed="'+selected.has(i)+'"><i></i><span>'+escape(f.name)+'</span><span class="auMath">'+TexView.render('$\\displaystyle '+f.tex+'$')+'</span></button>';
     count++;
   });
   $('Results').innerHTML=count?s+'</div>':'<p>Không tìm thấy công thức. Thử chọn tất cả các lớp hoặc đổi từ khóa.</p>';
   $('Total').textContent=count+' công thức';$('Results').scrollTop=0;
 }
 $('Grade').onchange=$('Search').oninput=list;
 function info(){
   $('Clear').disabled=$('Copy').disabled=$('Insert').disabled=!selected.size;
   $('Insert').textContent='Chèn công thức'+(selected.size?' ('+selected.size+')':'');
   $('Message').textContent=selected.size?Array.from(selected,i=>db[i].name).join(' · '):'Chọn một hoặc nhiều công thức theo thứ tự cần chèn.';
 }
 $('Results').onclick=e=>{
   const b=e.target.closest('[data-fidx]');if(!b)return;
   const i=+b.dataset.fidx;
   if(selected.has(i))selected.delete(i);else selected.add(i);
   b.setAttribute('aria-pressed',selected.has(i));info();
 };
 $('Clear').onclick=()=>{
   selected.clear();for(const b of $('Results').querySelectorAll('[aria-pressed=true]'))b.setAttribute('aria-pressed',false);
   info();
 };
 const picks=()=>Array.from(selected,i=>db[i]);
 $('Copy').onclick=async()=>{
   const s=picks().map(f=>'$'+f.tex+'$').join('\n');
   try{await navigator.clipboard.writeText(s);$('Message').textContent='Đã chép mã LaTeX.'}
   catch{prompt('Sao chép mã LaTeX',s)}
 };
 const triangle=String.raw`\begin{tikzpicture}
\coordinate (A) at (1.5,2.5);
\coordinate (B) at (0,0);
\coordinate (C) at (4,0);
\coordinate (M) at ($(B)!0.5!(C)$);
\draw (A)--(B)--(C)--cycle;
\draw[blue] (A)--(M);
\end{tikzpicture}`;
 $('Code').value=triangle;
 $('Triangle').onclick=()=>{$('Code').value=triangle;plot()};
 $('Rect').onclick=()=>{$('Code').value=String.raw`\begin{tikzpicture}
\draw (0,0)--(4,0)--(4,2)--(0,2)--cycle;
\draw[dashed] (0,0)--(4,2);
\end{tikzpicture}`;plot()};
 function plot(){
   const model=+$('Model').value,count=+$('Lines').value;
   $('Count').textContent=count;$('Note').textContent=fig.notes[model];
   $('Insert').textContent='Chèn hình vào câu';
   $('Message').textContent='Mỗi câu có một hình minh họa.';
   try{
     svg=mode==='field'?fig.field({mode:model,count,arrows:$('Arrows').checked}):fig.tikz($('Code').value);
     $('Art').innerHTML=svg;$('Insert').disabled=false;
   }catch(e){
     svg='';$('Art').textContent=e.message;$('Insert').disabled=true;
   }
 }
 $('Draw').oninput=plot;
 async function raster(source){
   const image=new Image(),c=document.createElement('canvas');
   c.width=544;c.height=306;
   const url=URL.createObjectURL(new Blob([source.replace('<svg ','<svg xmlns="http://www.w3.org/2000/svg" width="1088" height="612" ')],{type:'image/svg+xml'}));
   try{
     image.src=url;await image.decode();
     const g=c.getContext('2d');g.fillStyle='white';g.fillRect(0,0,c.width,c.height);
     g.drawImage(image,0,0,c.width,c.height);
     return c.toDataURL('image/webp',.73);
   }finally{URL.revokeObjectURL(url)}
 }
 function show(t){
   version++;mode=t;
   const math=t==='formula';
   for(const b of modal.querySelectorAll('[data-tool]'))b.setAttribute('aria-pressed',b.dataset.tool===t);
   $('Formula').hidden=!math;$('Draw').hidden=math;$('Field').hidden=t!=='field';$('Tikz').hidden=t!=='tikz';
   $('Target').textContent=math?context.label:context.pictureLabel;
   if(math){list();info()}else plot();
 }
 for(const b of modal.querySelectorAll('[data-tool]'))b.onclick=()=>show(b.dataset.tool);
 $('Insert').onclick=async()=>{
   const token=version;
   try{
     let done;
     if(mode==='formula')done=context.insert(picks(),$('Names').checked);
     else{
       $('Insert').disabled=true;
       const image=await raster(svg);
       if(token!==version||!modal.open)return;
       done=context.attach(image);
     }
     if(done!==false){modal.close();context.focus?.()}
   }catch(e){$('Message').textContent=e.message}
   finally{if(token===version)$('Insert').disabled=false}
 };
 $('Close').onclick=()=>modal.close();
 modal.addEventListener('close',()=>{version++});
 return {open(tool,ctx){
   context=ctx;selected.clear();$('Grade').value=ctx.grade||'';$('Search').value='';
   show(tool);modal.showModal();if(tool==='formula')$('Search').focus();
 }};
})();

function mathFigures(){
 const names=['Tam giác vuông','Đường trung tuyến','Đường tròn','Hình chữ nhật','Hình thang cân','Hình lập phương'];
 return {names,notes:['Góc vuông tại A.','M là trung điểm của BC.','AB là đường kính, C nằm trên đường tròn.','Hai đường chéo cắt nhau tại O.','Hai đáy AB và CD song song.','Nét đứt biểu thị các cạnh khuất.'],tikz:window.VLFigures.tikz,
 field({mode,count,arrows}){
  const groups=[[[145,210],[145,55],[389,210]],[[222,45],[92,210],[430,210],[261,210]],[[156,150],[364,150],[312,150-52*Math.sqrt(3)],[260,150]],[[110,58],[410,58],[410,232],[110,232],[260,145]],[[165,58],[355,58],[430,232],[90,232]],[[155,95],[303,95],[303,243],[155,243],[215,45],[363,45],[363,193],[215,193]]];
  const v=groups[mode],scale=.52+.015*count;
  const line=(seq,dash=false,color='#24315a')=>'<polyline points="'+[...seq].map(i=>v[+i].join(',')).join(' ')+'" stroke="'+color+'" stroke-width="3" fill="none" '+(dash?'stroke-dasharray="7 5"':'')+'/>';
  const art=[line('0120')+('<path d="M145 192H163V210" fill="none" stroke="#6944dd" stroke-width="3"/>'),line('0120')+line(mode===1?'03':'0',false,'#6944dd'),'<circle cx="260" cy="150" r="104" fill="none" stroke="#24315a" stroke-width="3"/>'+line('0120'),line('01230'.slice(0,mode<3?1:5))+line(mode===3?'02':'0',true)+line(mode===3?'13':'0',true),mode===4?line('01230'):'',mode===5?line('01230456')+line('15')+line('26')+line('376',true)+line('47',true):''][mode];
  const labels=['ABC','ABCM','ABCO','ABCDO','ABCD','ABCDEFGH'][mode];
  return '<svg viewBox="0 0 544 306"><g transform="translate(272 153) scale('+scale+') translate(-260 -144)">'+art+v.map(([x,y],i)=>'<circle cx="'+x+'" cy="'+y+'" r="4" fill="#6b46db"/>'+(arrows?'<text x="'+(x+(x>=260?12:-12))+'" y="'+(y+(y>=140?24:-10))+'" text-anchor="middle" font-size="18" font-family="sans-serif" fill="#191833">'+labels[i]+'</text>':'')).join('')+'</g></svg>'
 }}
}

