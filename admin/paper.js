/* Shared by the teacher's preview and the student's assigned test. */
(() => {
  const safe=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const norm=s=>String(s??'').normalize('NFC').trim().replace(/−/g,'-').replace(/(\d),(\d)/g,'$1.$2').replace(/\s+/g,' ');
  function matches(a,b){
    const x=norm(a),y=norm(b);
    if(!x||!y)return false;
    const numeric=/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?$/i;
    if(numeric.test(x)&&numeric.test(y))return Number(x)===Number(y);
    return x===y;
  }
  function right(q,r){
    if(q.type==='short')return matches(r,q.answer);
    if(q.type==='tf')return q.statements.every((_,j)=>r?.[j]===q.answers[j]);
    return q.correct===r;
  }
  function complete(q,r){
    if(q.type==='short')return !!norm(r);
    if(q.type==='tf')return q.statements.every((_,j)=>typeof r?.[j]==='boolean');
    return Number.isInteger(r);
  }
  const type=q=>q.type==='tf'?'Đúng / Sai':q.type==='short'?'Trả lời ngắn':'Chọn đáp án';
  function valid(q){
    if(!q||!q.question)return false;
    if(q.type==='tf')return q.statements?.length>0&&q.statements.every((s,j)=>s&&typeof q.answers?.[j]==='boolean');
    if(q.type==='short')return !!norm(q.answer);
    return q.options?.length>=2&&Number.isInteger(q.correct)&&q.correct>=0&&q.correct<q.options.length;
  }
  async function unpack(raw){
    let qs=typeof raw==='string'?JSON.parse(raw):raw;
    if(qs?.[0]?.type==='packed-v1'){
      const bytes=Uint8Array.from(atob(qs[0].data),c=>c.charCodeAt(0));
      const stream=new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
      const reader=stream.getReader(),chunks=[];let size=0;
      for(;;){const {value,done}=await reader.read();if(done)break;size+=value.length;if(size>1800000){await reader.cancel();throw Error('Đề quá lớn.')}chunks.push(value)}
      qs=JSON.parse(await new Blob(chunks).text());
    }
    if(!Array.isArray(qs)||!qs.length||!qs.every(valid))throw Error('Không đủ dữ liệu để mở đề. Hãy báo giáo viên kiểm tra lại bản giao.');
    return qs;
  }
  function open(title,qs,onFinish){
    if(!qs.length||!qs.every(valid)){alert('Đề đang thiếu câu hoặc đáp án. Hãy rà soát lại.');return}
    const dialog=document.createElement('dialog');dialog.id='teacherQuiz';dialog.setAttribute('aria-label',title);
    const now=Date.now(),responses=qs.map(q=>q.type==='tf'?[]:null);
    let i=0,graded=false,score=0;
    document.body.append(dialog);
    dialog.innerHTML=`<style>
    #teacherQuiz{box-sizing:border-box;width:min(960px,96vw);max-width:96vw;max-height:94dvh;overflow:auto;overscroll-behavior:contain;padding:0;margin:auto;border:2px solid #22213e;background:#fff;color:#1b1a38;border-radius:20px;font:500 15px/1.55 "Be Vietnam Pro",sans-serif;color-scheme:light}
    #teacherQuiz::backdrop{background:#101128b8}body:has(#teacherQuiz[open]){overflow:hidden}
    #teacherQuiz *{box-sizing:border-box}#teacherQuiz button{font:inherit;cursor:pointer;border-radius:10px;background:white;border:1px solid #b9b7d0;color:#272447;padding:9px 14px;min-height:38px}
    #teacherQuiz button:disabled{opacity:.45;cursor:default}#teacherQuiz button:not(:disabled):hover{border-color:#6542cf;background:#f0ecff;color:#413182}
    #teacherQuiz .tq-head,#teacherQuiz .tq-foot{display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;border-bottom:1px solid #dddcea;background:#fff;padding:15px 20px}
    #teacherQuiz .tq-head strong{flex:1;overflow-wrap:anywhere}#teacherQuiz .tq-foot{border-top:1px solid #dddcea;border-bottom:none}
    #teacherQuiz .tq-map{display:flex;gap:6px;overflow-x:auto;max-height:128px;padding:12px 20px;background:#f6f6ff}
    #teacherQuiz .tq-map button{padding:5px;min-width:37px}
    #teacherQuiz .answered{background:#dcf9ed;color:#155744}
    #teacherQuiz .missed{background:#ffe7ec;color:#9b1d42}
    #teacherQuiz button.selected,#teacherQuiz .tq-finish{background:#6844dc;color:white;border-color:#5433c4;font-weight:700}
    #teacherQuiz .tq-map .selected{outline:2px solid #3c307d;outline-offset:1px}
    #teacherQuiz .tq-main{padding:20px;overflow-wrap:anywhere}#teacherQuiz .tq-main p{font-size:.89rem;color:#55537a;margin:0 0 14px}
    #teacherQuiz h3{font:700 1.08rem/1.6 "Be Vietnam Pro",sans-serif;white-space:pre-wrap;margin:8px 0 16px}
    #teacherQuiz .tq-choice{display:block;text-align:left;width:100%;margin:8px 0;padding:12px 14px;white-space:pre-wrap}
    #teacherQuiz .tq-tf{display:flex;align-items:center;gap:8px;border-top:1px solid #e5e3ee;padding:12px 0}
    #teacherQuiz .tq-tf>span{flex:1}#teacherQuiz .tq-tf button{padding:7px 9px}
    #teacherQuiz img{display:block;max-width:100%;max-height:320px;object-fit:contain;margin:auto auto 12px}
    #teacherQuiz input{padding:11px;border-radius:10px;border:1px solid #8c88af;background:#fff;color:#181533;width:65%}
    #teacherQuiz .tq-result{padding:13px;border-radius:10px;white-space:pre-wrap;margin-top:12px}
    #teacherQuiz .tq-tot{background:#ffdf75;color:#231e43;padding:10px 20px;font-weight:bold}
    @media(max-width:570px){#teacherQuiz{font-size:14px}#teacherQuiz .tq-tf{flex-wrap:wrap}#teacherQuiz .tq-tf>span{flex-basis:100%}#teacherQuiz .tq-head,#teacherQuiz .tq-main,#teacherQuiz .tq-foot{padding:13px}#teacherQuiz button{padding:8px}}
    </style>
    <div class="tq-head"><strong>${onFinish?'Đề được giao':'Làm thử'} · ${safe(title)}</strong><button id="tqClose">Đóng</button></div>
    <div class="tq-tot" hidden></div><div class="tq-map"></div><div class="tq-main"></div><div class="tq-foot"><button id="tqBack">‹ Trước</button><span id="tqCount"></span><button id="tqNext">Tiếp ›</button><button class="tq-finish">Nộp bài</button></div>`;
    const $=s=>dialog.querySelector(s);
    const close=()=>{if(graded||!responses.some((r,j)=>complete(qs[j],r))||confirm('Rời đề và bỏ các câu vừa làm?'))dialog.close()};
    dialog.oncancel=ev=>{ev.preventDefault();close()};dialog.onclose=()=>dialog.remove();$('#tqClose').onclick=close;
    function status(){
      const done=qs.filter((q,j)=>complete(q,responses[j])).length;
      $('#tqCount').textContent=done+' / '+qs.length+' câu';
      $('.tq-map').innerHTML=qs.map((q,j)=>`<button data-n="${j}" class="${j===i?'selected':graded?(right(q,responses[j])?'answered':'missed'):complete(q,responses[j])?'answered':''}">${j+1}</button>`).join('');
      const map=$('.tq-map'),active=map.children[i];map.scrollLeft=active.offsetLeft-map.offsetLeft-map.clientWidth/2;
    }
    function paint(){
      const q=qs[i],r=responses[i];
      const pick=(value,label,sel,j='')=>`<button class="${j===''?'tq-choice ':''}${sel?'selected':''}" aria-pressed="${sel}" ${graded?'disabled':''} data-pick="${value}" data-row="${j}">${safe(label)}</button>`;
      let controls,answer;
      if(q.type==='short'){
        controls=`<input autocomplete="off" aria-label="Trả lời ngắn" placeholder="Nhập đáp án" value="${safe(r)}" ${graded?'disabled':''}> ${safe(q.unit)}`;
        answer=q.answer+' '+(q.unit||'');
      }else if(q.type==='tf'){
        controls=q.statements.map((s,j)=>`<div class="tq-tf"><span>${String.fromCharCode(97+j)}) ${safe(s)}</span>${pick(1,'Đúng',r[j]===true,j)}${pick(0,'Sai',r[j]===false,j)}</div>`).join('');
        answer=q.answers.map((x,j)=>String.fromCharCode(97+j)+') '+(x?'Đúng':'Sai')).join(' · ');
      }else{
        controls=q.options.map((o,j)=>pick(j,String.fromCharCode(65+j)+'. '+o,r===j)).join('');
        answer=String.fromCharCode(65+q.correct)+'. '+q.options[q.correct];
      }
      const ok=right(q,r);
      $('.tq-main').innerHTML=`<p>${safe(q.section||type(q))}</p><h3>Câu ${safe(q.number||i+1)}. ${safe(q.question)}</h3>
      ${q.figure&&/^data:image\/(png|jpeg|webp);base64,[a-z0-9+/=]+$/i.test(q.figure)?'<img alt="Hình trong đề" src="'+q.figure+'">':''}
      ${controls}${graded?`<div class="tq-result ${ok?'answered':'missed'}"><b>${ok?'Đúng':'Chưa đúng'} · Đáp án ${safe(answer)}</b><br>${safe(q.explanation)}</div>`:''}`;
      TexView.hydrate($('.tq-main'));
      $('#tqBack').disabled=!i;$('#tqNext').disabled=i===qs.length-1;
      status();
    }
    $('.tq-main').onclick=ev=>{
      const b=ev.target.closest('[data-pick]');if(!b||graded)return;
      if(b.dataset.row==='')responses[i]=+b.dataset.pick;else responses[i][+b.dataset.row]=!!Number(b.dataset.pick);
      const scroll=dialog.scrollTop;paint();dialog.scrollTop=scroll;
      $('.tq-main [data-pick="'+b.dataset.pick+'"][data-row="'+b.dataset.row+'"]')?.focus({preventScroll:true});
    };
    $('.tq-main').oninput=ev=>{if(!graded&&ev.target.tagName==='INPUT'){responses[i]=ev.target.value;status()}};
    const go=n=>{if(n>=0&&n<qs.length){i=n;paint();dialog.scrollTop=0}};
    $('.tq-map').onclick=ev=>{if(ev.target.dataset.n!=null)go(+ev.target.dataset.n)};
    $('#tqBack').onclick=()=>go(i-1);$('#tqNext').onclick=()=>go(i+1);
    $('.tq-finish').onclick=()=>{
      if(graded)return close();
      const missing=qs.filter((q,j)=>!complete(q,responses[j])).length;
      if(!confirm((missing?'Còn '+missing+' câu chưa hoàn tất. ':'')+'Nộp bài? Mỗi câu tính một điểm, câu đúng/sai cần đúng tất cả các ý.'))return;
      graded=true;score=qs.filter((q,j)=>right(q,responses[j])).length;
      $('.tq-tot').hidden=false;$('.tq-tot').textContent='Đúng '+score+'/'+qs.length+' câu · '+(score*10/qs.length).toFixed(2)+'/10'+(onFinish?'':' · Bản thử không gửi điểm');
      $('.tq-finish').textContent='Kết thúc';go(0);
      if(onFinish)onFinish(score,Number(((Date.now()-now)/1000).toFixed(1)));
    };
    dialog.showModal();paint();
  }
  window.QuizPaper={open,unpack,right};
})();
