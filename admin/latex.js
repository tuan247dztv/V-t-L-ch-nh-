// Editable exchange format. Only a small grammar is parsed, never compiled or executed.
const ExamTex=(()=>{
const texMap={'%':'\\%','#':'\\#','&':'\\&','_':'\\_','{':'\\{','}':'\\}','~':'\\textasciitilde{}','^':'\\textasciicircum{}','\\':'\\textbackslash{}','$':'\\$'};
const escape=s=>String(s??'').replace(/[\\%#&_{}~^$]/g,c=>texMap[c]);
const unescape=s=>s.replace(/\\(textasciitilde\{\}|textasciicircum\{\}|textbackslash\{\}|[%#&_{}])/g,(v)=>Object.keys(texMap).find(k=>texMap[k]===v)||v);
const mapParts=(s,fn)=>TexView.parts(s).map(p=>p.raw??fn(p.text)).join('');
const encode=s=>mapParts(s,t=>t.split('\\$').map(escape).join('\\$'));
const decode=s=>mapParts(s,unescape).trim();
function convert(s){
 return mapParts(s,t=>t.replace(/(?:[a-zA-Zα-ωΑ-Ωµ][a-zA-Z₀-₉ₐ-ₜ₊₋⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹]*(?:[_^]\{[^\n{}]+\})?\s*(?:=|≈|≤|≥|≠)\s*(?:[a-zA-Zα-ωΑ-Ωµ₀-₉⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹0-9√°±−+×⋅·*/()^_{}.\-]|,(?=\d)|\s+(?=[+\-×⋅·*/−()]|\d*[α-ω])|(?<=[+×⋅·*/−\-])\s+)+)|√(?:\([^\n()]+\)|[a-z0-9]+)|[0-9a-zA-Zα-ωΑ-Ωµ]+(?:[_^]\{[^{}\n]+\}|[₀-₉⁺⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)+|[α-ωΑ-Ωµ∞±×÷⋅≤≥≈≠→∝∑∫∂∇∠⊥∥°]+/gu,match=>{
    const end=match.match(/[.\s]*$/)[0];let x=ExamSource.symbolsToTex(match.slice(0,match.length-end.length));
    x=x.replace(/\\sqrt\{([^{}\/]+)\/([^{}\/]+)\}/g,'\\sqrt{\\frac{$1}{$2}}')
      .replace(/(^|=\s*)([a-zA-Z0-9]+)\/([a-zA-Z0-9]+)$/,'$1\\frac{$2}{$3}');
    return x?'$'+x+'$'+end:match;
  }));
}
function transform(q){
  for(const k of ['question','section','unit','explanation'])if(q[k])q[k]=convert(q[k]);
  for(const k of ['options','statements'])if(q[k])q[k]=q[k].map(convert);
  if(q.type==='short'&&q.answer&&!q.unit){
    const m=q.answer.match(/^([+\-−]?\d+(?:[.,]\d+)?)\s+(Hz|kHz|MHz|m\/s²?|m\/s\^2|cm|mm|km|m|s|ms|kg|g|A|V|N|Pa|kPa|J|W|Ω|°C)\.?$/i);
    if(m){q.answer=m[1];q.unit=m[2]}
  }
  if(q.answer)q.answer=q.answer.replace(/^\$([^$]+)\$$/,'$1');
  return q;
}
function serialize(qs,images=new Map()){
 let section=null;
 return qs.map((q,i)=>{
    const lines=[];
    if(q.section!==section&&(section!==null||q.section))lines.push('\\section*{'+encode(q.section)+'}');
    section=q.section;
    if(q.repair&&!q.repair.edited){lines.push(q.repair.raw);return lines.join('\n')}
    lines.push('\\begin{ex}['+String(q.number||i+1).replace(/[\r\n\[\]{}\\%]/g,'')+']');
    if(Number.isInteger(q.page)&&q.page>0)lines.push('% Trang PDF '+q.page+(q.box?' '+q.box[1].toFixed(4):''));
    if(q.warning)lines.push('%! '+q.warning.replace(/\s+/g,' '));
    lines.push(encode(q.question));
    if(q.figure){
      const id='hinh-'+(i+1);
      images.set(id,q.figure);lines.push('\\hinh{'+id+'}');
    }
    if(q.type==='short'){
      lines.push('\\shortans{'+encode(q.answer)+'}'+(q.unit?'\\donvi{'+encode(q.unit)+'}':''));
    }else{
      const tf=q.type==='tf';lines.push(tf?'\\choiceTF':'\\choice');
      (tf?q.statements:q.options).forEach((v,j)=>{
        const correct=tf?q.answers[j]:q.correct===j;
        lines.push('{'+(correct==null?'\\ChuaRo ':correct?'\\True ':'')+encode(v)+'}');
      });
    }
    if(q.explanation)lines.push('\\loigiai{'+encode(q.explanation)+'}');
    lines.push('\\end{ex}');return lines.join('\n');
 }).join('\n\n');
}
const body=s=>s.replace(/^[\s\S]*?\\begin\{document\}/,'').replace(/\\end\{document\}[\s\S]*$/,'').replace(/^\s*\\maketitle\b/,'').trim();
function parse(source,images=new Map()){
 const text=body(source);
 if(text.length>300000)throw Error('Mã đề quá dài. Hãy chia nhỏ đề.');
 let pos=0,section='',local=0;const qs=[],ranges=[];
 const fail=(msg,p=pos)=>{const n=text.slice(0,p).split('\n').length;throw Object.assign(Error('Dòng '+n+' · '+msg),{line:n})};
 const peek=()=>text[pos];
 function space(){
   while(pos<text.length){
     if(/\s/.test(peek()))pos++;
     else if(peek()==='%'&&text[pos+1]!=='!'){while(pos<text.length&&peek()!=='\n')pos++}
     else break;
   }
 }
 function take(cmd){space();if(text.startsWith(cmd,pos)&&(!/[a-z]$/i.test(cmd)||!/[a-z]/i.test(text[pos+cmd.length]||''))){pos+=cmd.length;return true}return false}
 function group(open='{',close='}'){
   space();const start=pos;
   if(peek()!==open)fail('Cần nhóm nội dung trong '+open+'…'+close);
   pos++;let depth=1;
   while(pos<text.length){
     const c=text[pos++];if(c==='\\'){pos++;continue}
     if(c===open)depth++;if(c===close&&!--depth)return text.slice(start+1,pos-1).trim();
   }
   fail('Thiếu dấu '+close,start);
 }
 for(;;){
   space();if(pos>=text.length)break;
   if(take('\\section*')||take('\\section')){section=decode(group());local=0;continue}
   const begin=pos;
   if(!take('\\begin{ex}'))fail('Mỗi câu cần bắt đầu bằng \\begin{ex}. Dùng nút “Chèn câu” hoặc chuyển lại văn bản.');
   if(qs.length>=200)fail('Tối đa 200 câu một lần');
   space();local++;
   const number=peek()==='['?group('[',']'):String(local);
   space();let warning='';
   if(peek()==='%'&&text[pos+1]==='!'){const j=text.indexOf('\n',pos);warning=text.slice(pos+2,j<0?undefined:j).trim();pos=j<0?text.length:j+1}
   space();
   const cut=/\\(?:choiceTF|choice|shortans|loigiai|hinh)\b|\\(?:begin|end)\{ex\}/g;
   cut.lastIndex=pos;const found=cut.exec(text);
   if(!found)fail('Thiếu \\choice, \\choiceTF hoặc \\shortans');
   const raw=text.slice(pos,found.index).replace(/(?<!\\)%[^\n]*/g,'').trim();pos=found.index;
   const q={number,section,question:decode(raw),warning};
   const pg=text.slice(begin,found.index).match(/^% Trang PDF (\d+)(?: (0\.\d+))?$/m);
   if(pg)q.page=Number(pg[1]);
   if(pg?.[2])q.box=[0,Number(pg[2]),1,1];
   if(take('\\hinh')){
      const image=images.get(group());if(image)q.figure=image;else q.warning='Thiếu hình, hãy đính kèm lại';
   }
   if(take('\\shortans')){
     q.type='short';space();if(peek()==='[')group('[',']');
     q.answer=decode(group()).replace(/^\$([^$]+)\$$/,'$1');if(take('\\donvi'))q.unit=decode(group());
   }else{
     const tf=take('\\choiceTF');
     if(!tf&&!take('\\choice'))fail('Chọn dạng câu bằng \\choice, \\choiceTF hoặc \\shortans');
     q.type=tf?'tf':'mcq';const rows=[],flags=[];
     space();while(peek()==='{'){
       const s=group();const right=/^\\True\b/.test(s);
       flags.push(/^\\ChuaRo\b/.test(s)?null:right);
       rows.push(decode(s.replace(/^\\(?:True|ChuaRo)\b\s*/,'')));space();
     }
     if(rows.length<2||rows.length>(tf?10:6))fail('Cần 2–'+(tf?10:6)+' ý, mỗi ý trong một cặp ngoặc nhọn');
     if(tf){q.statements=rows;q.answers=flags}
     else{
        if(flags.filter(Boolean).length>1)fail('Câu chọn đáp án chỉ được đánh dấu một \\True');
        q.options=rows;q.correct=flags.indexOf(true);
     }
   }
   if(take('\\loigiai'))q.explanation=decode(group());
   if(!take('\\end{ex}'))fail('Thiếu \\end{ex} hoặc có lệnh ngoài mẫu');
   qs.push(ExamReader.normal(q,qs.length));ranges.push([begin,pos]);
 }
 if(!qs.length)fail('Chưa có câu hỏi. Chọn một mẫu để bắt đầu.',0);
 return {qs,ranges};
}
// A broken exercise must not prevent the teacher from reviewing the others.
// Keep parse() strict for validation. For a draft, retry isolated exercises.
function parseDraft(source,images=new Map()){
 const text=body(source);
 if(!text.trim())throw Error('Đề đang trống. Hãy dán đề hoặc chèn một câu hỏi trước khi rà soát.');
 if(text.length>300000)throw Error('Mã đề quá dài. Hãy chia nhỏ đề.');
 const offset=source.indexOf(text),baseLine=source.slice(0,offset).split('\n').length;
 const qs=[],ranges=[];
 const locate=(p)=>baseLine+text.slice(0,p).split('\n').length-1;
 // Mask comments without shifting the positions used to select the source.
 const masked=text.replace(/(?<!\\)%[^\n]*/g,x=>' '.repeat(x.length));
 const marks=[...masked.matchAll(/\\begin\{ex\}|\\section\*?(?=\s*\{)/g)];
 if(marks.filter(m=>m[0]==='\\begin{ex}').length>200)throw Error('Tối đa 200 câu. Hãy tách đề trước khi rà soát.');
 if(!marks.length){
   const plain=ExamReader.parse(text).map(transform);
   if(plain.length>200)throw Error('Tối đa 200 câu. Hãy chia đề thành nhiều phần.');
   if(plain.length)return {qs:plain,ranges:plain.map(()=>[offset,offset+text.length])};
   throw Error('Chưa thấy câu hỏi. Dùng “Chèn câu” hoặc nhập theo mẫu \\begin{ex} … \\end{ex}.');
 }
 let section='',local=0;
 function add(q,begin,end){
   if(qs.length>=200)throw Error('Tối đa 200 câu. Hãy tách đề trước khi rà soát.');
   qs.push(q);ranges.push([offset+begin,offset+end]);
 }
 function unmatched(begin,end){
   if(!masked.slice(begin,end).trim())return;
   const raw=text.slice(begin,end).trim();
   const q=ExamReader.normal({section,question:raw,warning:'Có nội dung ngoài khung câu hỏi. Chuyển vào câu phù hợp hoặc xóa phần dư.'},qs.length);
   q.repair={raw,line:locate(begin),reason:'Nội dung chưa được tách thành câu.'};add(q,begin,end);
 }
 unmatched(0,marks[0].index);
 for(let k=0;k<marks.length;k++){
   const mark=marks[k],start=mark.index,end=marks[k+1]?.index??text.length;
   const raw=text.slice(start,end).trimEnd();
   if(mark[0]!=='\\begin{ex}'){
      let i=masked.indexOf('{',start),depth=0;
      for(;i<end;i++){
        if(masked[i]==='\\'){i++;continue}
        if(masked[i]==='{')depth++;
        if(masked[i]==='}'&&!--depth)break;
      }
      if(i>=end){unmatched(start,end);continue}
      section=decode(text.slice(masked.indexOf('{',start)+1,i));local=0;
      unmatched(i+1,end);continue;
   }
   local++;
   const label=raw.match(/^\\begin\{ex\}\s*\[([^\]\n]+)\]/)?.[1];
   let q;
   try{
     q=parse(raw,images).qs[0];
     q.section=section;q.number=label?.trim()||String(local);
   }catch(err){
     const reason=err.message.replace(/^Dòng \d+ · /,'');
     const row=locate(start)+(err.line||1)-1;
     // Recover answer groups independently, leaving uncertain keys unset.
     const inner=raw.replace(/^\\begin\{ex\}\s*(?:\[[^\]\n]*\])?\s*/,'').replace(/\\end\{ex\}\s*$/,'');
     const marker=/\\(choiceTF|choice|shortans)\b/.exec(inner);
     const before=marker?inner.slice(0,marker.index):inner;
     const content=before.replace(/^%![^\n]*\n/,'').replace(/\\hinh\{[^{}]*\}/g,'');
     const form=marker?.[1],tf=form==='choiceTF'||(!form&&/đúng\s*(?:\/|hay)?\s*sai/i.test(section));
     const partial={number:label||String(local),section,question:decode(content),
       type:form==='shortans'||(!form&&/trả lời ngắn/i.test(section))?'short':tf?'tf':'mcq'};
     const h=before.match(/\\hinh\{([^{}]+)\}/);if(h)partial.figure=images.get(h[1]);
     let tails=marker?inner.slice(marker.index+marker[0].length).trim():'';
     const solution=tails.match(/\\loigiai\s*\{([\s\S]*)\}\s*$/);
     if(solution){partial.explanation=decode(solution[1]);tails=tails.slice(0,solution.index).trim()}
     let message=reason;
     if(partial.type!=='short'){
       const rows=[],flags=[];
       let pos=0;
       while(pos<tails.length&&rows.length<100){
         if(/\s/.test(tails[pos])){pos++;continue}
         if(tails[pos]!=='{')break;
         let depth=1,begin=++pos;
         for(;pos<tails.length;pos++){
           if(tails[pos]==='\\'){pos++;continue}
           if(tails[pos]==='{')depth++;
           if(tails[pos]==='}'&&!--depth)break;
         }
         if(depth){pos=begin-1;break}
         const s=tails.slice(begin,pos++).trim();
         flags.push(/^\\True\b/.test(s)?true:/^\\ChuaRo\b/.test(s)?null:false);
         rows.push(decode(s.replace(/^\\(?:True|ChuaRo)\b\s*/,'')));
       }
       const rest=tails.slice(pos).trim();
       if(rest){
         const loose=rest.split(/\n\s*(?=[{]|[a-jA-J][.):])|[ \t]+(?=[a-jA-J][.)]\s)/).filter(Boolean);
         if(loose.length<100)for(const item of loose){
            rows.push(decode(item.replace(/^[a-jA-J][.):]\s*|^\{\s*/,'').replace(/\}\s*$/,'').replace(/^\\(?:True|ChuaRo)\b\s*/,'')));flags.push(null);
         }
       }
       const size=rows.length;
       if(size<2){
         message=size?'Chỉ đọc được 1 ý. Bổ sung ý còn thiếu hoặc đổi dạng câu.':'Chưa tách được các ý. Hãy nhập phương án hoặc đổi dạng câu.';
         while(rows.length<(size?2:4)){rows.push('');flags.push(null)}
       }else if(size>(tf?10:6))message='Đọc được '+size+' ý. Hãy tách câu ghép hoặc xóa ý dư.';
       else if(!rest&&flags.filter(Boolean).length>1&&!tf)message='Có nhiều đáp án đúng. Chọn lại một phương án.';
       if(tf){partial.statements=rows;partial.answers=flags}
       else{partial.options=rows;partial.correct=flags.filter(Boolean).length===1?flags.indexOf(true):-1}
     }
     partial.warning=message;
     q=ExamReader.normal(partial,qs.length);
     q.repair={raw,line:row,reason};
   }
   add(q,start,start+raw.length);
 }
 if(!qs.length)throw Error('Đề chưa có câu hỏi. Dùng “Chèn câu” để thêm câu trước khi rà soát.');
 return {qs,ranges};
}

function preview(q,i){
 const r=s=>TexView.render(s);
 const details=q.type==='short'?'<p class="auKey">Đáp án <b>'+r(q.answer||'…')+'</b> '+r(q.unit)+'</p>':
 (q.options||q.statements).map((s,j)=>{
   const tf=q.type==='tf',right=tf?q.answers[j]:q.correct===j;
   return '<div class="tx-item '+(right?'tx-right':'')+'"><b>'+String.fromCharCode((tf?97:65)+j)+(tf?')':'.')+'</b><div>'+r(s)+'</div><strong>'+(tf?(right==null?'?':right?'Đúng':'Sai'):right?'✓':'')+'</strong></div>';
 }).join('');
 const issues=ExamReader.errors(q);
 return `<article data-q="${i}"><small>${r(q.section||({tf:'Đúng / Sai',mcq:'Trắc nghiệm',short:'Trả lời ngắn'})[q.type])}</small><p><b>Câu ${TexView.esc(q.number)}.</b> ${r(q.question)}</p>${q.figure?'<img alt="Hình câu hỏi" src="'+q.figure+'">':''}${details}${q.explanation?'<p class="auSolution"><b>Lời giải</b> '+r(q.explanation)+'</p>':''}${issues.length?'<p class="bad">'+TexView.esc(issues.join(' · '))+'</p>':''}</article>`;
}
return {serialize,parse,parseDraft,convert,transform,encode,body,preview};
})();
