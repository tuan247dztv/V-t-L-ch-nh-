(() => {
'use strict';
const $=id=>document.getElementById(id),e=escapeHtml;
const sample=`ĐỀ KIỂM TRA VẬT LÝ LỚP 11
PHẦN I. Trắc nghiệm
Câu 1. Đơn vị của tần số là gì?
A. Mét
B. Héc
C. Giây
D. Niutơn
Câu 2. Một sóng truyền với vận tốc 12 m/s và tần số 4 Hz. Bước sóng bằng bao nhiêu?
A. 3 m     B. 4 m     C. 8 m     D. 48 m
PHẦN II. Đúng / Sai
Câu 1. Một vật dao động điều hòa với chu kì $T=2\\,\\mathrm{s}$ và biên độ $A=4\\,\\mathrm{cm}$.
a) Tần số là 0,5 Hz.
b) Biên độ là 8 cm.
c) Tốc độ ở vị trí cân bằng là lớn nhất.
d) Vật đi được 4 cm trong một chu kì.
Đáp án: Đ S Đ S
PHẦN III. Trả lời ngắn
Câu 1. Một vật thực hiện 20 dao động trong 10 s. Tần số bằng bao nhiêu Hz?
Đáp án: 2
Lời giải: $f=\\frac{N}{t}=\\frac{20}{10}=2\\,\\mathrm{Hz}$.
BẢNG ĐÁP ÁN
PHẦN I
1.B 2.A`;
let mode='file',file,source,quiz=[],index=0,saved='',note='',request,serial=0,editId='';
const types={mcq:'Chọn đáp án',tf:'Đúng / Sai',short:'Trả lời ngắn'};
const report=(text,bad=false,id='readStatus')=>{const node=$(id);node.textContent=text;node.classList.toggle('bad',bad)};
function sourceMode(next){
  mode=next;
  $('dropzone').hidden=next!=='file';$('sourcePaste').hidden=next!=='paste';
  for(const id of ['file','paste'])$(id+'Mode').setAttribute('aria-pressed',next===id);
  report('');
}
for(const id of ['file','paste'])$(id+'Mode').onclick=()=>sourceMode(id);
function pick(f){
  if(!f||request)return;
  file=f;$('sourceName').textContent=f.name;$('sourceInfo').textContent=(f.size/1024/1024).toFixed(2)+' MB';$('pickLabel').textContent='Đổi tệp';report('');
}
$('sourceFile').onchange=ev=>pick(ev.target.files[0]);
$('dropzone').onkeydown=ev=>{if(['Enter',' '].includes(ev.key)){ev.preventDefault();$('sourceFile').click()}};
for(const name of ['dragover','dragleave','drop'])$('dropzone').addEventListener(name,evt=>{
  evt.preventDefault();$('dropzone').classList.toggle('over',name==='dragover');
  if(name==='drop')pick(evt.dataTransfer.files[0]);
});
const texTemplate="% !TeX program = xelatex\n\\documentclass[12pt,a4paper]{article}\n\\usepackage{fontspec,amsmath,amssymb,graphicx}\n\\usepackage[margin=22mm]{geometry}\n\\IfFontExistsTF{Times New Roman}{\\setmainfont{Times New Roman}}{\\setmainfont{DejaVu Serif}}\n\\setlength{\\parindent}{0pt}\n\\newif\\ifwithkey\n\\withkeyfalse % Đổi thành \\withkeytrue để in đáp án\n\\newcounter{question}\n\\newcounter{itemno}\n\\newenvironment{ex}[1][]{\\par\\medskip\\stepcounter{question}\\textbf{Câu \\if\\relax\\detokenize{#1}\\relax\\arabic{question}\\else#1\\fi. }\\ignorespaces}{\\par\\smallskip}\n\\newcommand{\\True}{\\ifwithkey\\textbf{[Đúng] }\\fi\\ignorespaces}\n\\newcommand{\\ChuaRo}{\\ifwithkey\\textbf{[?] }\\fi\\ignorespaces}\n\\newcommand{\\loigiai}[1]{\\ifwithkey\\par\\textit{Lời giải. }#1\\par\\fi}\n\\newcommand{\\shortans}[1]{\\par\\textbf{Trả lời}\\quad\\ifwithkey #1\\else\\dotfill\\fi}\n\\newcommand{\\donvi}[1]{\\quad #1}\n\\newcommand{\\hinh}[1]{\\par{\\centering\\IfFileExists{#1.png}{\\includegraphics[width=0.48\\linewidth]{#1.png}}{[Hình #1]}\\par}}\n\\makeatletter\n\\newcommand{\\choice}{\\setcounter{itemno}{0}\\def\\vlname{\\Alph{itemno}.}\\vlmore}\n\\newcommand{\\choiceTF}{\\setcounter{itemno}{0}\\def\\vlname{\\alph{itemno})}\\vlmore}\n\\newcommand{\\vlmore}{\\@ifnextchar\\bgroup{\\vlitem}{}}\n\\newcommand{\\vlitem}[1]{\\par\\stepcounter{itemno}\\textbf{\\vlname}\\enspace #1\\vlmore}\n\\makeatother\n\\title{TITLE_HERE}\n\\date{}\\author{}\n\\begin{document}\n\\maketitle\nBODY_HERE\n\\end{document}\n";
const code=$('txCode'),images=new Map();
let draft=false,ranges=[],timer,pg=1,pgRequest=0;
const snippets={frac:'\\frac{a}{b}',sqrt:'\\sqrt{x}',power:'x^{2}',sub:'x_{1}',vec:'\\vec{F}',correct:'\\True '};
$('vecGlyph').innerHTML=TexView.render('$\\vec F$');
 $('txExample').innerHTML=TexView.render('$T=2\\pi\\sqrt{\\frac{\\ell}{g}}$');
function step(n){
  ['sourcePanel','txPanel','review','donePanel'].forEach((id,i)=>$(id).hidden=i!==n);
  document.querySelectorAll('.steps li').forEach((node,i)=>node.classList.toggle('now',n===i));
  $('stepReview').disabled=n!==1;
  $('keySheet').open=false;$('keyResult').textContent='';window.scrollTo(0,0);
}
$('useSample').onclick=()=>{sourceMode('paste');$('sourcePaste').value=sample};
$('stopRead').onclick=()=>request?.abort();
$('adminLogoutBtn').addEventListener('click',()=>{request?.abort();clearSource();step(0)});
function clearSource(){
  $('txGrade').value='';$('scanGrade').value='';
  clearTimeout(timer);source?.dispose?.();source=null;lastSource=null;serial++;pgRequest++;file=null;quiz=[];editId='';saved='';index=0;note='';draft=false;images.clear();ranges=[];
  for(const id of ['sourceFile','sourcePaste','scanTitle','txCode','txTitle'])$(id).value='';
  $('sourceName').textContent='Kéo đề vào đây hoặc chọn tệp';$('sourceInfo').textContent='PDF, DOCX, TXT, TEX · Tối đa 20 MB';$('pickLabel').textContent='Chọn tệp đề';
  for(const id of ['sourceView','editQuestion','questionList','txPreview','txText'])$(id).replaceChildren();
  $('txResume').hidden=true;$('txFixRaw').hidden=true;report('');
}
function checkDraft(){
 if(code.value.length>300000)throw Error('Mã đề quá dài.');
 return ExamTex.parseDraft(code.value,images);
}
function updatePreview(){
 clearTimeout(timer);$('txDownload').textContent=[...images.keys()].some(id=>code.value.includes('\\hinh{'+id+'}'))?'Tải .tex + hình':'Tải .tex';const view=$('txPreview'),scroll=view.scrollTop;
 try{
   const {qs,ranges:rs}=checkDraft();ranges=rs;
   const issues=qs.map(ExamReader.errors),n=issues.filter(p=>p.length).length;
   const missing=issues.filter(p=>p.some(isKey)).length;
   const content=issues.filter(p=>p.some(x=>!isKey(x))).length;
   const broken=qs.find(q=>q.repair);
   const empty=qs.length===1&&Object.keys(types).some(t=>code.value.trim()===template(t,1).trim());
   $('txAlert').hidden=empty||!n;
   $('txAlert').textContent=n?[
     broken?'Dòng '+broken.repair.line+' · '+broken.warning:'',
     missing?missing+' câu thiếu đáp án.':'',content?content+' câu cần đối chiếu nội dung.':'',
     'Bấm “Rà soát quiz” để kiểm tra'+(missing?' và nhập nhanh đáp án.':'.')
   ].filter(Boolean).join(' '):'';
   view.innerHTML=qs.map(ExamTex.preview).join('');view.scrollTop=scroll;
   report(qs.length+' câu · '+(n?n+' câu cần kiểm tra':'Đã nhận đủ đáp án')+(note?' · '+note:''),!!n,'txStatus');
   if(empty){
     view.innerHTML='<div class="auWelcome"><h3>Soạn câu đầu tiên</h3><p>Nhập câu hỏi dưới dòng <code>\\begin{ex}</code>. Dùng <b>Σ Công thức</b> để chèn biểu thức vào vị trí con trỏ.</p><p>'+(qs[0].type==='short'?'Ghi kết quả trong <code>\\shortans{}</code>.':'Điền từng ý vào một cặp <code>{ }</code>. Đặt <code>\\True</code> trước ý đúng.'+(qs[0].type==='tf'?' Xóa <code>\\ChuaRo</code> ở các ý đã xác định.':''))+'</p><button data-demo>Dùng đề mẫu 3 phần</button></div>';
     report('Hoặc bấm Rà soát quiz để nhập từng câu bằng biểu mẫu.',false,'txStatus');
   }
   track(false);return qs;
 }catch(err){
   $('txAlert').hidden=false;$('txAlert').textContent=err.message;
   ranges=[];view.replaceChildren();const p=document.createElement('p');p.className='tx-info';p.textContent=err.message;view.append(p);report(err.message,true,'txStatus');return null;
 }
}
function track(move=true){
 const at=code.selectionStart,i=ranges.findIndex(([a,b])=>a<=at&&at<=b);
 $('txLine').textContent='Dòng '+code.value.slice(0,at).split('\n').length+(i>=0?' · Câu '+(i+1):'');
 const v=$('txPreview');v.querySelector('.active')?.classList.remove('active');
 const a=v.children[i];if(a){a.classList.add('active');if(move&&v.clientHeight){const r=a.getBoundingClientRect(),b=v.getBoundingClientRect();if(r.top<b.top||r.top>b.bottom-60)v.scrollTop+=r.top-b.top}}
}
code.oninput=()=>{clearTimeout(timer);timer=setTimeout(updatePreview,260);draft=true};
code.onkeyup=code.onclick=()=>track();
$('txPreview').onclick=ev=>{
 if(ev.target.closest('[data-demo]')){$('txSample').click();return}
 const art=ev.target.closest('[data-q]');if(!art)return;
 const r=ranges[+art.dataset.q];if(!r)return;
 code.focus({preventScroll:true});code.setSelectionRange(r[0],r[0]);
 code.scrollTop=Math.max(0,(code.value.slice(0,r[0]).split('\n').length-2)*parseFloat(getComputedStyle(code).lineHeight));track(false);
};
function replace(s,from=code.selectionStart,to=code.selectionEnd){
 code.setRangeText(s,from,to,'end');code.focus();draft=true;updatePreview();track();
}
document.querySelectorAll('[data-frag]').forEach(btn=>btn.onclick=()=>{
 const name=btn.dataset.frag;let s=snippets[name];
 const selected=code.value.slice(code.selectionStart,code.selectionEnd);
 if(name==='correct'){
   const begin=code.selectionStart;
   const unknown=code.value.slice(0,begin).match(/\\ChuaRo\s*$/);
   if(unknown){replace(s+selected,begin-unknown[0].length,code.selectionEnd);return}
   s+=selected;
 }
 else{
   if(selected)s=s.replace(name==='frac'?'{a}':name==='vec'?'{F}':'x',()=>['frac','vec'].includes(name)?'{'+selected+'}':selected);
   if(!TexView.parts(code.value.slice(0,code.selectionStart)).some(p=>p.error))s='$'+s+'$';
 }
 replace(s);
});
function template(type,n){
 const q=ExamReader.normal({type,number:String(n),question:''},n-1);
 return ExamTex.serialize([q]).replace('\\end{ex}','\\loigiai{}\n\\end{ex}');
}
$('txInsert').onchange=ev=>{
 const k=ev.target.value;if(!k)return;ev.target.value='';
 updatePreview();
 if(!code.value.trim()||Object.keys(types).some(t=>code.value.trim()===template(t,1).trim())){
   if(k!=='part'){const fresh=template(k,1);replace(fresh,0,code.value.length);const pos=questionStart(fresh);code.setSelectionRange(pos,pos);track();return}
 }
 const n=(code.value.match(/\\begin\{ex\}/g)||[]).length+1;
 const s=k==='part'?'\\section*{PHẦN MỚI}':template(k,n);
 const at=code.value.length;
 const gap=at?'\n\n':'';
 replace(gap+s+'\n',at,at);
 const p=at+gap.length+(k==='part'?10:questionStart(s));
 code.setSelectionRange(p,k==='part'?at+gap.length+s.length-1:p);track();
};
async function originalPage(n){
 const mine=++pgRequest,root=$('txText');root.replaceChildren();
 $('txPages').hidden=!source?.page;
 if(!source?.page){root.textContent=source?.text||'Đề đang được soạn trực tiếp.';return}
 pg=Math.max(1,Math.min(n,source.count));$('txPrev').disabled=pg===1;$('txNext').disabled=pg===source.count;$('txPg').textContent='Trang '+pg+' / '+source.count;
 try{
   const c=await source.page(pg,1500);if(mine!==pgRequest)return;
   const img=new Image();img.src=c.toDataURL('image/jpeg',.91);img.alt='Trang '+pg;
   img.onclick=()=>{$('lightboxImg').src=img.src;$('lightboxModal').classList.remove('hidden')};
   root.append(img);$('txOriginal').scrollTop=0;
 }catch{if(mine===pgRequest)root.textContent='Không mở được trang.'}
}
function compare(show){
 $('txShow').setAttribute('aria-pressed',!show);$('txCompare').setAttribute('aria-pressed',show);
 $('txPreview').hidden=show;$('txOriginal').hidden=!show;if(show)originalPage(pg);
}
$('txShow').onclick=()=>compare(false);$('txCompare').onclick=()=>compare(true);
$('txPrev').onclick=()=>originalPage(pg-1);$('txNext').onclick=()=>originalPage(pg+1);
function editor(tex){
 $('txGrade').value=$('scanGrade').value;
 $('txCompare').hidden=!source;
 $('txDownload').textContent=images.size?'Tải .tex + hình':'Tải .tex';
 code.value=tex;code.setSelectionRange(0,0);code.scrollTop=0;
 $('txTitle').value=$('scanTitle').value;draft=true;$('txResume').hidden=false;
 compare(false);step(1);$('txPreview').scrollTop=0;updatePreview();
}
$('txBack').onclick=()=>step(0);
$('txFixRaw').onclick=()=>{
 if(!source?.text)return;
 sourceMode('paste');$('sourcePaste').value=source.text;step(0);$('sourcePaste').focus();
 report('Sửa văn bản trích xuất rồi bấm Chuyển sang LaTeX. Bản nháp cũ vẫn có thể mở lại trước khi chuyển.');
};
$('txResume').onclick=()=>step(1);
$('writeNew').onclick=()=>{
 if(draft&&!confirm('Thay bản nháp đang soạn bằng đề mới?'))return;
 clearSource();$('scanGrade').value='';$('scanTitle').value='Đề kiểm tra Vật lý';editor(template('mcq',1));code.focus({preventScroll:true});
 const p=questionStart(code.value);code.setSelectionRange(p,p);track(false);
};
$('scanRun').onclick=async()=>{
 if(request)return;
 const pasted=mode==='paste',input=$('sourcePaste').value.trim(),chosen=file;
 if(pasted?!input:!chosen)return report('Hãy chọn tệp hoặc dán nội dung đề.',true);
 if(draft&&!confirm('Chuyển lại sẽ thay thế bản nháp đang sửa. Tiếp tục?'))return;
 request=new AbortController();const signal=request.signal;
 const tools=[...$('sourcePanel').querySelectorAll('button,input,textarea')].filter(n=>n.id!=='stopRead');
 tools.forEach(n=>n.disabled=true);$('stopRead').hidden=false;report('Đang mở tài liệu…');
 let src;
 try{
  src=pasted?{text:input}:await ExamSource.read(chosen,report,signal);
  signal.throwIfAborted();
  const raw=src.text.trim();
  if(!raw)throw Error('Không tìm thấy văn bản. Với bản scan, hãy nhận dạng chữ (OCR) trước rồi tải lại PDF hoặc Word.');
  if(raw.length>300000)throw Error('Đề quá dài. Hãy tách theo phần kèm đáp án.');
  const tex=src.isTex||/\\begin\{ex\}/.test(raw);
  let items=[],extra='';
  if(!tex){
    items=ExamReader.parse(raw);
    if(items.length>200)throw Error('Tối đa 200 câu mỗi lượt.');
    await src.prepare?.(items);
    signal.throwIfAborted();
    items=items.map(ExamTex.transform);
    if(!items.length){
      items=[ExamTex.transform(ExamReader.normal({type:'mcq',question:raw,warning:'Chưa tách được câu. Chia lại nội dung và điền đáp án.'},0))];
      extra='Chưa nhận ra số câu. Đã giữ văn bản trong một câu để sửa.';
    }
    const ns=raw.match(/^\s*câu\s*\d+/gim)?.length;
    if(ns&&ns!==items.length)extra='Nguồn có thể có '+ns+' câu. Hãy kiểm tra lại.';
    if(items.length>200)throw Error('Tối đa 200 câu mỗi lượt.');
    const seen=new Set();for(const q of items){const k=q.question.toLowerCase().replace(/\s+/g,' ');if(k&&seen.has(k))q.warning='Có thể trùng câu. '+(q.warning||'');seen.add(k)}
  }
  source?.dispose?.();source=src;src=null;images.clear();pg=1;pgRequest++;quiz=[];index=0;editId='';
  note=[source.note,extra].filter(Boolean).join(' ');
  const title=tex&&raw.match(/\\title\{([^{}\n]+)\}/)?.[1];
  $('scanTitle').value=title||(!pasted?chosen.name.replace(/\.\w+$/,''):tex||/^(?:câu\s*\d|phần\s)/i.test(raw)?'Đề kiểm tra Vật lý':raw.split('\n')[0].slice(0,100));
  const grade=($('scanTitle').value+' '+raw.slice(0,250)).match(/(?:lớp|vật l[ýí])\s*(1[012]|[6-9])\b/i)?.[1];
  $('scanGrade').value=grade?'Lớp '+grade:'';
  $('txFixRaw').hidden=tex;
  report('');editor(tex?ExamTex.body(raw):ExamTex.serialize(items,images));
 }catch(err){report(signal.aborted?'Đã hủy chuyển đổi.':err.message||'Không đọc được đề.',true)}
 finally{src?.dispose?.();request=null;$('stopRead').hidden=true;tools.forEach(n=>n.disabled=false)}
};
let reviewChanged=false;
function jumpToLine(line,block){
 const lines=code.value.split('\n'),n=Math.min(lines.length,Math.max(1,line));
 const pos=lines.slice(0,n-1).reduce((v,s)=>v+s.length+1,0);
 code.focus({preventScroll:true});
 code.setSelectionRange(block?.[0]??pos,block?.[1]??pos+lines[n-1].length);
 const h=parseFloat(getComputedStyle(code).lineHeight)||24;
 // Measure wrapped lines before the selected text on narrow screens.
 const style=getComputedStyle(code);
 const ruler=document.createElement('div');
 ruler.style.cssText='position:fixed;left:-99999px;top:0;visibility:hidden;white-space:pre-wrap;overflow-wrap:break-word;';
 ruler.style.font=style.font;ruler.style.lineHeight=style.lineHeight;ruler.style.tabSize=style.tabSize;
 ruler.style.width=(code.clientWidth-parseFloat(style.paddingLeft)-parseFloat(style.paddingRight))+'px';
 ruler.textContent=code.value.slice(0,code.selectionStart)+'|';document.body.append(ruler);
 code.scrollTop=Math.max(0,(ruler.offsetHeight||n*h)-4*h);ruler.remove();track(false);
 code.scrollIntoView({block:'nearest'});
}
function openReview(){
 const qs=updatePreview();
 if(!qs){
    $('txAlert').scrollIntoView({block:'center'});$('txAlert').focus({preventScroll:true});return;
 }
 // A syntax issue or malformed formula should be editable in the review form.
 const first=qs.findIndex(q=>q.repair);
 const math=qs.findIndex(q=>TexView.check(q).length);
 const other=qs.findIndex(q=>ExamReader.errors(q).length);
 quiz=qs;index=first>=0?first:math>=0?math:Math.max(0,other);
 reviewChanged=false;$('scanTitle').value=$('txTitle').value.trim();
 $('scanFilter').value='all';$('checkedExam').checked=false;report('',false,'reviewStatus');step(2);render();
 if(other!==-1)$('reviewIssues').scrollIntoView({block:'nearest'});
}
$('txApply').onclick=openReview;
$('stepReview').onclick=()=>{if(!$('txPanel').hidden)openReview()};
$('jumpIssue').onclick=()=>{
 const bad=quiz.map((q,i)=>ExamReader.errors(q).length?i:-1).filter(i=>i>=0);
 if(!bad.length)return;
 index=bad.find(i=>i>index)??bad[0];$('scanFilter').value='all';render();
 $('editQuestion').scrollIntoView({block:'start'});
};
$('backSource').onclick=()=>{
 const q=quiz[index],line=q?.repair?.line;
 let tex=code.value;
 const same=!reviewChanged&&tex.length>0;
 if(!same){
   const previous=new Map(images);images.clear();
   tex=ExamTex.serialize(quiz,images);
   for(const [id,data] of previous)if(!images.has(id)&&tex.includes('\\hinh{'+id+'}'))images.set(id,data);
 }
 editor(tex);
 const range=ranges[index];
 if(range){
   const n=same&&line?line:code.value.slice(0,range[0]).split('\n').length;
   jumpToLine(n,same&&line?null:[range[0],range[0]]);
   track(true);
 }
};
async function downloadTex(tex,title,assets){
 assets=new Map([...assets].filter(([id])=>tex.includes('\\hinh{'+id+'}')));
 const pack=assets.size>0,full=texTemplate.replace('TITLE_HERE',()=>ExamTex.encode(title||'Đề kiểm tra Vật lý')).replace('BODY_HERE',()=>tex);
 const a=document.createElement('a');let blob=new Blob([full],{type:'application/x-tex;charset=utf-8'});
 if(pack){
   const z=new JSZip();z.file('de.tex',full);
   for(const [id,data] of assets){
     const img=new Image();img.src=data;await img.decode();
     const c=document.createElement('canvas');c.width=img.width;c.height=img.height;c.getContext('2d').drawImage(img,0,0);
     z.file(id+'.png',c.toDataURL('image/png').split(',')[1],{base64:true});
   }
   blob=await z.generateAsync({type:'blob'});
 }
 a.href=URL.createObjectURL(blob);a.download=(title||'De-vat-ly').replace(/[\\/:*?"<>|]/g,'-').slice(0,90)+(pack?'.zip':'.tex');
 a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);
}
$('txDownload').onclick=()=>downloadTex(code.value,$('txTitle').value,images).catch(()=>report('Không xuất được tệp. Kiểm tra hình đính kèm.',true,'txStatus'));
window.downloadBankTex=id=>{
 const item=loadExamBank().find(x=>x.id===id);if(!item?.questions?.length)return;
 const pics=new Map(),tex=ExamTex.serialize(item.questions.map(ExamReader.normal),pics);
 downloadTex(tex,item.title,pics).catch(()=>alert('Không xuất được đề. Kiểm tra lại hình.'));
};

const isKey=s=>s.startsWith('Thiếu đáp án');
const onlyKey=errors=>errors.length&&errors.every(isKey);
const keyTypes=['mcq','tf','short'];
function refreshKeys(){
  $('keyMsg').textContent='';
  for(const t of keyTypes){
    const rows=quiz.filter(q=>q.type===t);
    const el=$('key_'+t);
    el.parentElement.hidden=!rows.length;
    el.previousElementSibling.textContent=types[t]+' · '+rows.length+' câu';
    el.value=rows.map(q=>t==='mcq'?'ABCDEF'[q.correct]||'?':t==='tf'?q.answers.map(x=>x==null?'?':x?'Đ':'S').join(''):q.answer||'?').join(t==='short'?'\n':' ');
  }
}
$('keySheet').ontoggle=()=>{if($('keySheet').open)refreshKeys()};
$('applyKeys').onclick=()=>{
  const changes=[];
  let overwrites=0;
  const fail=msg=>{report(msg,true,'keyMsg')};
  for(const t of keyTypes){
    const input=$('key_'+t).value.trim(),rows=quiz.filter(q=>q.type===t);
    if(!rows.length||!input)continue;
    const values=t==='short'?input.split(/[\n;]+/).map(s=>s.trim()):input.toUpperCase().split(/[\s,;|]+/).filter(Boolean);
    if(t==='mcq'&&values.length===1&&/^[A-F?]+$/.test(values[0]))values.splice(0,1,...values[0]);
    if(values.length!==rows.length)return fail(types[t]+' cần '+rows.length+' đáp án, đã nhập '+values.length+'. Dùng ? để bỏ qua một câu.');
    for(let j=0;j<rows.length;j++){
      const q=rows[j],value=values[j];
      if(value==='?')continue;
      const prefix=types[t]+' · vị trí '+(j+1)+' (câu '+q.number+') ';
      if(t==='mcq'){
        const k='ABCDEF'.indexOf(value);
        if(value.length!==1||k<0||k>=q.options.length)return fail(prefix+'không có phương án này.');
        if(k===q.correct)continue;
        if(q.correct>=0)overwrites++;
        changes.push(()=>q.correct=k);
      }else if(t==='tf'){
        if(!/^[ĐDS?]+$/.test(value)||value.length!==q.statements.length)return fail(prefix+'cần '+q.statements.length+' ký tự Đ, S hoặc ?.');
        const next=[...value].map((v,i)=>v==='?'?q.answers[i]:v!=='S');
        if(next.every((v,i)=>v===q.answers[i]))continue;
        if(next.some((v,i)=>q.answers[i]!=null&&v!==q.answers[i]))overwrites++;
        changes.push(()=>q.answers=next);
      }else{
        if(!value)return fail(prefix+'cần kết quả hoặc dấu ?.');
        if(value===q.answer)continue;
        if(q.answer)overwrites++;
        changes.push(()=>q.answer=value);
      }
      if(q.repair)return fail(prefix+'cần sửa mã LaTeX trước khi nhập nhanh.');
    }
  }
  if(!changes.length)return fail('Chưa có đáp án mới.');
  if(overwrites&&!confirm('Thay đáp án đã có của '+overwrites+' câu?'))return;
  changes.forEach(fn=>fn());
  $('keySheet').open=false;$('scanFilter').value='all';if(index<0)index=0;changed(false);render();
  report('Đã cập nhật đáp án cho '+changes.length+' câu.',false,'keyResult');
};

function filtered(problems){
  const f=$('scanFilter').value;
  return quiz.map((q,i)=>i).filter(i=>{
    if(f==='all'||f===quiz[i].type)return true;
    const issues=problems?.[i]??ExamReader.errors(quiz[i]);
    return f==='needs'?issues.length:f==='key'?issues.some(isKey):f==='content'&&issues.some(x=>!isKey(x));
  });
}
const opt=(v,t,sel)=>`<option value="${e(v)}" ${sel?'selected':''}>${e(t)}</option>`;
function menu(){
  const problems=quiz.map(ExamReader.errors),count=problems.filter(x=>x.length).length;
  const noKey=problems.filter(p=>p.some(isKey)).length,content=problems.filter(p=>p.some(x=>!isKey(x))).length;
  if(index>=0&&['key','content','needs'].includes($('scanFilter').value)&&!filtered(problems).length)$('scanFilter').value='all';
  $('reviewIssues').hidden=!count;
  const here=quiz[index],line=here?.repair?.line;
  $('issueLabel').textContent=(line?'Dòng '+line+' · ':'')+[
    noKey===quiz.length?'Chưa có đáp án đầy đủ cho câu nào. Dùng “Nhập nhanh đáp án” hoặc điền từng câu.':noKey?noKey+' câu thiếu đáp án.':'',
    content?content+' câu cần đối chiếu nội dung.':''
  ].filter(Boolean).join(' ');
  $('jumpIssue').hidden=count===1&&!!problems[index]?.length;
  $('summary').textContent=[quiz.length+' câu',...Object.keys(types).map(k=>quiz.filter(q=>q.type===k).length+' '+types[k].toLowerCase()),count+' cần kiểm tra'].join('   ·   ')+(note?' — '+note:'');
  $('summary').classList.toggle('bad',!!content);
  $('summary').classList.toggle('keyOnly',!content&&!!noKey);
  const panel=$('questionList');const before=panel.scrollTop;
  panel.innerHTML=filtered(problems).map(i=>`<button data-i="${i}" aria-pressed="${index===i}" class="${onlyKey(problems[i])?'needsKey':problems[i].length?'flag':''}"><span>${String(i+1).padStart(2,'0')}</span>${types[quiz[i].type]} ${onlyKey(problems[i])?'<b title="Thiếu đáp án">?</b>':problems[i].length?'<b title="Kiểm tra nội dung">!</b>':''}</button>`).join('')||'<p>Không còn câu trong bộ lọc.</p>';
  panel.scrollTop=before;
  const ids=filtered(problems);$('prevQuestion').disabled=!ids.some(i=>i<index);$('nextQuestion').disabled=!ids.some(i=>i>index);
  $('proof').innerHTML=quiz[index]?ExamTex.preview(quiz[index],index):'';
  if($('issue'))$('issue').classList.toggle('keyOnly',!!onlyKey(problems[index]||[]));
  if($('issue'))$('issue').textContent=quiz[index]?ExamReader.errors(quiz[index]).join(' • '):'';
}
$('questionList').onclick=ev=>{const b=ev.target.closest('[data-i]');if(b){index=Number(b.dataset.i);render()}};
for(const id of ['scanGrade','scanTitle'])$(id).oninput=()=>{$('checkedExam').checked=false;report('',false,'reviewStatus');menu()};
$('scanFilter').onchange=()=>{index=filtered()[0]??-1;render()};
function jump(dir){const ids=filtered();index=(dir>0?ids.find(i=>i>index):ids.reverse().find(i=>i<index))??index;render()}
$('prevQuestion').onclick=()=>jump(-1);$('nextQuestion').onclick=()=>jump(1);
function changed(editCurrent=true){ $('keyResult').textContent='';reviewChanged=true;if(editCurrent&&quiz[index]?.repair)quiz[index].repair.edited=true;$('checkedExam').checked=false;report('',false,'reviewStatus');menu() }
let lastSource=null,lastPage,lastQuestion;
function alignQuestion(){
  const q=quiz[index],view=$('sourceView'),frame=view.querySelector('.pageCrop');
  if(!frame||!q?.box||q.page!==lastPage)return;
  view.scrollTop=Math.max(0,frame.offsetTop+q.box[1]*frame.clientHeight-view.clientHeight*.24);
}
async function original(n){
  const moved=lastQuestion!==quiz[index];
  lastQuestion=quiz[index];
  if(source && source===lastSource && lastPage===n){
    if(moved){viewReset();alignQuestion()}
    return;
  }
  function viewReset(){
    const frame=$('sourceView').querySelector('.pageCrop.drawing');
    if(frame)frame.previousElementSibling.click();
  }
  lastSource=source;lastPage=n;
  const view=$('sourceView'),token=++serial;view.replaceChildren();
  if(!source?.page){view.textContent=source?.text||'Đề soạn bằng LaTeX. Đặt con trỏ trong câu hỏi, phương án hoặc lời giải rồi chọn Công thức để chèn.';return}
  const pg=Math.min(source.count,Math.max(n||1,1));
  view.innerHTML=`<div class="pg"><button id="pgBack" ${pg===1?'disabled':''}>‹</button><span>Trang ${pg} / ${source.count}</span><button id="pgNext" ${pg===source.count?'disabled':''}>›</button></div>`;
  $('pgBack').onclick=()=>original(pg-1);$('pgNext').onclick=()=>original(pg+1);
  try{
    const c=await source.page(pg,1350);if(token!==serial)return;
    const img=new Image();img.src=c.toDataURL('image/jpeg',.88);img.alt='Xem trang '+pg;img.title='Phóng to';
    const cut=document.createElement('button');
    cut.type='button';cut.textContent='Cắt hình từ trang này';
    const frame=document.createElement('div'),box=document.createElement('span');
    frame.className='pageCrop';box.hidden=true;frame.append(img,box);
    view.append(cut,frame);
    let cropping=false,start;
    const toggle=on=>{
      cropping=on;start=null;box.hidden=true;
      cut.textContent=on?'Hủy cắt · Kéo trên ảnh để chọn vùng':'Cắt hình từ trang này';
      frame.classList.toggle('drawing',on);
    };
    cut.onclick=()=>toggle(!cropping);
    const point=ev=>{
      const r=img.getBoundingClientRect(),limit=x=>Math.max(0,Math.min(1,x));
      return [limit((ev.clientX-r.left)/r.width),limit((ev.clientY-r.top)/r.height)];
    };
    const rect=ev=>{
      const [x,y]=point(ev),[a,b]=start;
      return [Math.min(x,a),Math.min(y,b),Math.abs(x-a),Math.abs(y-b)];
    };
    frame.onpointerdown=ev=>{
      if(!cropping||!quiz[index]||ev.button!==0)return;
      ev.preventDefault();frame.setPointerCapture(ev.pointerId);start=point(ev);
    };
    frame.onpointermove=ev=>{
      if(!start)return;
      const [x,y,w,h]=rect(ev);box.hidden=false;
      Object.assign(box.style,{left:x*100+'%',top:y*100+'%',width:w*100+'%',height:h*100+'%'});
    };
    frame.onpointercancel=()=>toggle(false);
    frame.onpointerup=ev=>{
      if(!start)return;
      const [x,y,w,h]=rect(ev);toggle(false);
      const q=quiz[index];
      if(!q||w*c.width<16||h*c.height<16)return;
      if(q.figure&&!confirm('Thay ảnh hiện có của câu '+q.number+' bằng vùng vừa chọn?'))return;
      q.figure=ExamSource.clip(c,x,y,w,h);changed();render();
    };
    img.draggable=false;
    img.onclick=ev=>{if(cropping||ev.target!==img)return;$('lightboxImg').src=img.src;$('lightboxModal').classList.remove('hidden')};
    view.scrollTop=0;

  }catch{if(token===serial)view.append('Không hiện được trang này.')}
}
function render(){
  const q=quiz[index],host=$('editQuestion');host.oninput=null;menu();
  if(!q){host.textContent='Chọn một câu hoặc thay đổi bộ lọc.';return}
  const rows=q.type==='tf'?q.statements:q.options;
  host.innerHTML=`<div class="editHead"><strong>Câu ${index+1} / ${quiz.length}</strong><select id="editType" aria-label="Dạng câu">${Object.keys(types).map(t=>opt(t,types[t],q.type===t)).join('')}</select><button id="deleteQuestion" aria-label="Xóa câu">Xóa</button></div>
  <p id="issue" class="bad"></p>
  ${q.repair?`<details class="repairSource"><summary>Xem mã gốc của câu này · dòng ${q.repair.line}</summary><pre>${e(q.repair.raw)}</pre></details>`:''}${q.warning?'<button class="link" id="approve">Đã kiểm tra lưu ý này</button>':''}
  <div class="line2"><label>Phần<input data-k="section" value="${e(q.section)}"></label><label>Số câu gốc<input data-k="number" value="${e(q.number)}"></label></div>
  <label>Nội dung<textarea data-k="question" rows="3">${e(q.question)}</textarea></label>
  ${q.figure?`<img class="crop" alt="Hình đính kèm" src="${e(q.figure)}"><button id="removeImage">Gỡ hình</button>`:''}
  <label class="link">${q.figure?'Thay hình':'Thêm hình cho câu hỏi'}<input id="attach" type="file" accept="image/png,image/jpeg,image/webp" hidden></label>
  ${rows?`<b>${q.type==='tf'?'Đánh dấu đúng / sai từng ý':'Chọn phương án đúng'}</b>${rows.map((o,j)=>`<div class="answerLine">
    ${q.type==='tf'?`<select aria-label="Đáp án ý ${j+1}" data-flag="${j}">${opt('','—',q.answers[j]==null)+opt('1','Đúng',q.answers[j]===true)+opt('0','Sai',q.answers[j]===false)}</select>`:`<label><input type="radio" name="key" value="${j}" ${q.correct===j?'checked':''}> ${'ABCDEF'[j]}</label>`}
    <textarea rows="1" aria-label="Nội dung ý ${j+1}" data-row="${j}">${e(o)}</textarea>
    <button data-cut="${j}" aria-label="Xóa ý ${j+1}" ${rows.length<=2?'disabled':''}>×</button></div>`).join('')}
    <button id="addRow" ${rows.length>=(q.type==='mcq'?6:10)?'disabled':''}>+ Thêm ý</button>`:`<div class="line2"><label>Đáp án ngắn<input data-k="answer" value="${e(q.answer)}"></label><label>Đơn vị<input data-k="unit" value="${e(q.unit)}"></label></div>`}
  <label>Lời giải nếu có<textarea rows="2" data-k="explanation">${e(q.explanation)}</textarea></label>`;
  menu();original(q.page);
  const attached=host.querySelector('.crop');
  if(attached)attached.onclick=()=>{$('lightboxImg').src=attached.src;$('lightboxModal').classList.remove('hidden')};
  const active=$('questionList').querySelector('[aria-pressed=true]');if(active){const p=active.parentElement;if(active.offsetTop<p.scrollTop||active.offsetTop+active.offsetHeight>p.scrollTop+p.clientHeight)p.scrollTop=active.offsetTop}
  $('editType').onchange=ev=>{
    if(!confirm('Đổi dạng câu và nhập lại đáp án cho câu này?')){ev.target.value=q.type;return}
    const next=ExamReader.normal({...q,type:ev.target.value,statements:rows,options:rows,correct:-1,answer:'',answers:[]},index);
    if(q.repair)next.repair=q.repair;
    quiz[index]=next;changed();render();
  };
  if($('approve'))$('approve').onclick=()=>{delete q.warning;delete q.repair;changed();render()};
  $('deleteQuestion').onclick=()=>{if(confirm('Bỏ câu này khỏi đề?')){quiz.splice(index,1);index=Math.min(index,quiz.length-1);$('scanFilter').value='all';changed(false);render()}};
  if($('removeImage'))$('removeImage').onclick=()=>{delete q.figure;changed();render()};
  $('attach').onchange=async ev=>{const f=ev.target.files[0];if(!f)return;try{q.figure=ExamSource.figure(await ExamSource.image(f));changed();render()}catch{report('Không đọc được ảnh.',true,'reviewStatus')}};
  if(rows){
    $('addRow').onclick=()=>{rows.push('');q.answers?.push(null);changed();render()};
    host.querySelectorAll('[data-cut]').forEach(b=>b.onclick=()=>{
      const j=+b.dataset.cut;rows.splice(j,1);
      if(q.answers)q.answers.splice(j,1);else if(q.correct===j)q.correct=-1;else if(q.correct>j)q.correct--;
      changed();render();
    });
  }
  host.oninput=ev=>{
    const el=ev.target,d=el.dataset;
    if(d.k)q[d.k]=el.value;
    else if(d.row!=null)rows[+d.row]=el.value;
    else if(d.flag!=null)q.answers[+d.flag]=el.value===''?null:el.value==='1';
    else if(el.name==='key')q.correct=Number(el.value);
    else return;
    changed();
  };
}
$('newQuestion').onclick=()=>{index=Math.max(0,index+1);quiz.splice(index,0,ExamReader.normal({type:'mcq'},index));$('scanFilter').value='all';changed();render()};

$('saveBank').onclick=()=>saveReviewed(false);
function saveReviewed(assign){
  const title=$('scanTitle').value.trim(),grade=$('scanGrade').value;
  const fail=msg=>{report(msg,true,'reviewStatus');if(!title||!grade){const el=!title?$('scanTitle'):$('scanGrade');el.focus();report(msg,true,'summary')}};
  if(!title||!grade||!quiz.length)return fail(!title?'Nhập tên đề trước khi lưu.':!grade?'Chọn khối lớp trước khi lưu.':'Hãy thêm ít nhất một câu.');
  const bad=quiz.findIndex(q=>ExamReader.errors(q).length);
  if(bad>=0){index=bad;$('scanFilter').value='needs';render();$('editQuestion').scrollIntoView({block:'center'});return fail('Hãy sửa các câu cần kiểm tra trước khi lưu.')}
  if(!$('checkedExam').checked){$('checkedExam').focus();return fail('Hãy xác nhận đã kiểm tra đề trước khi lưu.')} 
  const questions=quiz.map(({page,box,warning,repair,...q})=>q);
  const bank=loadExamBank(),id=editId||'scan_'+Date.now();
  const exam={id,title,grade,createdAt:new Date().toLocaleDateString('vi-VN'),questions,imported:true};
  $('ebFilterGrade').value='all';$('ebSearchInput').value='';
  try{saveExamBank([exam,...bank.filter(item=>item.id!==id)])}
  catch{return fail('Bộ nhớ kho đã đầy. Sao lưu kho trước khi dọn bớt hoặc giảm ảnh.')}
  saved=id;$('doneTitle').textContent='Đã lưu “'+title+'”';$('doneMeta').textContent=grade+' · '+questions.length+' câu · Lưu trên trình duyệt này. Hãy xuất JSON để sao lưu.';
  step(3);clearSource();saved=id;
  if(assign)$('toPush').click();
};
$('again').onclick=()=>{clearSource();sourceMode('file');step(0)};
$('toBank').onclick=()=>switchTab('exambank');
$('toPush').onclick=()=>{switchTab('exambank');openExamBankPreview(saved)};
window.editSavedExam=id=>{
  const item=loadExamBank().find(x=>x.id===id);if(!item?.questions?.length)return;
  if(request){alert('Vui lòng đợi quá trình chuyển đề hoàn tất.');return}
  if(draft&&!confirm('Đóng bản nháp hiện tại để sửa đề đã lưu?'))return;
  clearSource();reviewChanged=true;editId=id;quiz=item.questions.map(ExamReader.normal);$('scanTitle').value=item.title;$('scanGrade').value=item.grade;
  $('checkedExam').checked=false;$('scanFilter').value='all';report('',false,'reviewStatus');switchTab('scan');draft=true;step(2);render();
};
// Bắt đầu đề mới hoặc tiếp tục đúng bước của đề đang sửa.
$('composeNow').onclick=$('bankCompose').onclick=()=>{
  switchTab('scan');
  if(request)return;
  if(!draft){$('writeNew').click();return}
  if(!$('review').hidden){$('backSource').click();return}
  step(1);code.focus({preventScroll:true});
};
$('bankImport').onclick=()=>{
  switchTab('scan');
  if(!$('review').hidden&&draft)$('backSource').click();
  step(0);
};
$('txGrade').onchange=()=>{$('scanGrade').value=$('txGrade').value};
$('txAnswers').onchange=$('txSolutions').onchange=()=>{
  $('txPreview').classList.toggle('noKeys',!$('txAnswers').checked);
  $('txPreview').classList.toggle('noSolutions',!$('txSolutions').checked);
};
$('txSample').onclick=()=>{
  if(code.value.trim()!==template('mcq',1).trim()&&code.value.trim()&&!confirm('Thay bản nháp bằng đề mẫu ba câu?'))return;
  clearSource();$('scanGrade').value='Lớp 11';$('scanTitle').value='Dao động và sóng · Đề mẫu';
  editor(ExamTex.serialize([
    {section:'PHẦN I. Trắc nghiệm',type:'mcq',number:'1',question:'Một sóng có tốc độ $v=12\\,\\mathrm{m/s}$ và tần số $f=4\\,\\mathrm{Hz}$. Bước sóng bằng bao nhiêu?',options:['$3\\,\\mathrm m$','$4\\,\\mathrm m$','$8\\,\\mathrm m$','$48\\,\\mathrm m$'],correct:0,explanation:'Ta có $\\lambda=\\dfrac{v}{f}=3\\,\\mathrm m$.'},
    {section:'PHẦN II. Đúng / Sai',type:'tf',number:'1',question:'Xét một dao động điều hòa $x=4\\cos(\\pi t)\\,\\mathrm{cm}$ với $t$ tính bằng giây.',statements:['Biên độ là $4\\,\\mathrm{cm}$.','Chu kì là $1\\,\\mathrm{s}$.','Tần số là $0{,}5\\,\\mathrm{Hz}$.','Vận tốc cực đại tại biên.'],answers:[true,false,true,false],explanation:'$T=2\\pi/\\omega=2\\,\\mathrm{s}$. Vận tốc bằng 0 tại biên.'},
    {section:'PHẦN III. Trả lời ngắn',type:'short',number:'1',question:'Trong $10\\,\\mathrm{s}$, một vật thực hiện 20 dao động toàn phần. Tính tần số dao động.',answer:'2',unit:'Hz',explanation:'$f=\\dfrac{N}{t}=2\\,\\mathrm{Hz}$.'}
  ]));
};
function questionStart(text){
  const m=text.match(/\\begin\{ex\}(?:\[[^\]\n]*\])?[ \t]*\n?(?:%[^\n]*\n)*/);
  return m?m.index+m[0].length:0;
}
function activeBlock(){
  const data=checkDraft(),p=code.selectionStart;
  let i=data.ranges.findIndex(([a,b])=>a<=p&&p<=b);
  if(i<0)i=data.ranges.findIndex(([a])=>a>p);
  if(i<0)i=data.qs.length-1;
  const [a,b]=data.ranges[i],raw=code.value.slice(a,b);
  return {a,b,i,raw};
}
function insertMath(el,items,names,from,to){
  const prefix=el.value.slice(0,from);
  const math=TexView.parts(prefix).some(p=>p.error);
  let s=items.map(f=>{
    if(math)return f.tex;
    const label=names?(el===code?ExamTex.encode(f.name):f.name)+' ':'';
    return label+'$'+f.tex+'$';
  }).join(math?'\\quad ':', ');
  if(!math){
    if(/[\p{L}\p{N}$]$/u.test(prefix))s=' '+s;
    if(/^[\p{L}\p{N}$]/u.test(el.value.slice(to)))s+=' ';
  }
  if(el===code){replace(s,from,to);compare(false)}
  else{
    el.setRangeText(s,from,to,'end');
    el.dispatchEvent(new Event('input',{bubbles:true}));
  }
}
function openInSource(tool){
  let part;
  try{part=activeBlock()}catch{}
  const {a=0,i=0,raw=''}=part||{};
  let from=code.selectionStart,to=code.selectionEnd;
  const start=a+questionStart(raw),end=a+raw.lastIndexOf('\\end{ex}');
  if(raw.includes('\\begin{ex}')&&(from<start||from>=end||to>end))from=to=start;
  const label=part?'Câu '+(i+1):'Mã LaTeX';
  AuthorTools.open(tool,{
    grade:$('txGrade').value.replace(/\D/g,''),label:label+' · Tại con trỏ',pictureLabel:label+' · Hình minh họa',
    insert:(items,names)=>{
      if(!code.value.trim()){
        code.value=template('mcq',1);from=to=questionStart(code.value);
      }
      insertMath(code,items,names,from,to);
    },
    attach:data=>{
      const marker=raw.search(/\\(?:choiceTF|choice|shortans)\b/);
      if(marker<0||!raw.includes('\\begin{ex}'))throw Error('Hãy chọn câu có lệnh \\choice, \\choiceTF hoặc \\shortans trước khi chèn hình.');
      const old=raw.slice(0,marker).match(/\\hinh\{[^{}]*\}/);
      if(old&&!confirm('Thay hình hiện có của câu này?'))return false;
      let n=1;while(images.has('ve-'+n)||code.value.includes('\\hinh{ve-'+n+'}'))n++;
      const id='ve-'+n;images.set(id,data);
      replace('\\hinh{'+id+'}'+(old?'':'\n'),a+(old?old.index:marker),a+(old?old.index+old[0].length:marker));
      compare(false);
    },
    focus:()=>{code.focus({preventScroll:true});track()}
  });
}
for(const b of $('txPanel').querySelectorAll('[data-author]'))b.onclick=()=>openInSource(b.dataset.author);
let inputTarget;
$('editQuestion').addEventListener('focusin',ev=>{
  if(ev.target.matches('textarea'))inputTarget=ev.target;
});
function openInReview(tool){
  const q=quiz[index];if(!q){report('Chọn một câu để chèn nội dung.',true,'reviewStatus');return}
  const el=inputTarget?.isConnected?inputTarget:$('editQuestion').querySelector('[data-k=question]');
  const label=el.dataset.k==='question'?'Nội dung':el.dataset.k==='explanation'?'Lời giải':'Ý '+(+el.dataset.row+1);
  const title='Câu '+(index+1)+' · ',from=el.selectionStart,to=el.selectionEnd;
  AuthorTools.open(tool,{
    grade:$('scanGrade').value.replace(/\D/g,''),label:title+label,pictureLabel:title+'Hình minh họa',
    insert:(items,names)=>insertMath(el,items,names,from,to),
    attach:data=>{
      if(q.figure&&!confirm('Thay hình hiện có của câu này?'))return false;
      q.figure=data;changed();render();
    },
    focus:()=>{if(el.isConnected)el.focus()}
  });
}
for(const b of $('review').querySelectorAll('[data-author]'))b.onclick=()=>openInReview(b.dataset.author);
$('txTry').onclick=()=>{
  const qs=updatePreview();
  if(!qs||qs.some(q=>ExamReader.errors(q).length)){
    $('txAlert').textContent='Cần hoàn thiện nội dung và đáp án trước khi làm thử. Bấm “Rà soát quiz” để xem các câu cần sửa.';
    $('txAlert').hidden=false;$('txAlert').focus();return;
  }
  QuizPaper.open($('txTitle').value||'Đề LaTeX',qs);
};
$('txNew').onclick=()=>$('writeNew').click();
$('saveAndPush').onclick=()=>saveReviewed(true);
$('editBankTex').onclick=()=>{
  const item=activePreviewBankExam;
  if(request){alert('Vui lòng đợi quá trình chuyển đề hoàn tất.');return}
  if(!item?.questions?.length||item.kind==='pdf')return;
  if(draft&&!confirm('Đóng bản nháp để mở đề trong kho?'))return;
  $('ebPreviewModal').classList.add('hidden');
  clearSource();editId=item.imported?item.id:'';
  $('scanTitle').value=item.title+(editId?'':' (bản sao)');$('scanGrade').value=item.grade;
  switchTab('scan');editor(ExamTex.serialize(item.questions.map(ExamReader.normal),images));
};

})();
