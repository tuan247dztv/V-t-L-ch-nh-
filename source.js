// Offline import. Macros are never executed.
const ExamSource=(()=>{
 const node=(n,k)=>[...n.children].find(c=>c.localName===k);
 const attr=n=>n?.getAttribute('m:val')??n?.getAttribute('w:val')??n?.getAttribute('val');
 const symbols={'α':'alpha','β':'beta','γ':'gamma','δ':'delta','λ':'lambda','μ':'mu','µ':'mu','ν':'nu','ρ':'rho','σ':'sigma','ω':'omega','π':'pi','φ':'varphi','ϕ':'phi','ε':'varepsilon','τ':'tau','θ':'theta','η':'eta','κ':'kappa','Δ':'Delta','Ω':'Omega','Φ':'Phi','Σ':'Sigma','∞':'infty','±':'pm','∓':'mp','×':'times','÷':'div','⋅':'cdot','·':'cdot','≤':'leq','≥':'geq','≈':'approx','≠':'ne','→':'to','∝':'propto','∑':'sum','∫':'int','∂':'partial','∇':'nabla','∠':'angle','⊥':'perp','∥':'parallel'};
 const sup='⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁽⁾ⁿ',sub='₀₁₂₃₄₅₆₇₈₉₊₋₍₎';
 function symbolsToTex(s){
   return s.replace(/[−–]/g,'-').replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁺⁻⁽⁾ⁿ]+/g,v=>'^{'+[...v].map(c=>'0123456789+-()n'[sup.indexOf(c)]).join('')+'}')
    .replace(/[₀₁₂₃₄₅₆₇₈₉₊₋₍₎]+/g,v=>'_{'+[...v].map(c=>'0123456789+-()'[sub.indexOf(c)]).join('')+'}')
    .replace(/√\s*(\([^()]+\)|[\dA-Za-z]+)/g,(_,x)=>'\\sqrt{'+x.replace(/[()]/g,'')+'}')
    .replace(/°/g,'^{\\circ}').replace(/./gu,c=>symbols[c]?'\\'+symbols[c]+' ':c)
    .replace(/(?<![\\a-zA-Z])(sin|cos|tan|cot|log|ln)(?![a-zA-Z])/g,'\\$1 ').trim();
 }
 function office(n){
   if(!n)return '';
   const key=n.localName,m=k=>office(node(n,k)),p=k=>node(node(n,key+'Pr')||n,k),children=()=>[...n.children].map(office).join('');
   if(/Pr$/.test(key))return '';
   switch(key){
    case 't': return symbolsToTex(n.textContent.replace(/[{}%&#$]/g,'\\$&').replace(/[\u2061\u2062]/g,'')).replace(/√$/,'\\surd ').replace(/(\\[A-Za-z]+)$/,'$1 ');
    case 'f':return '\\frac{'+m('num')+'}{'+m('den')+'}';
    case 'rad':return '\\sqrt'+(m('deg')?'['+m('deg')+']':'')+'{'+m('e')+'}';
    case 'sSub':case 'sSup':case 'sSubSup':case 'sPre':
      return '{'+m('e')+'}'+(m('sub')?'_{'+m('sub')+'}':'')+(m('sup')?'^{'+m('sup')+'}':'');
    case 'd':{
      const delim=(x,f)=>x===''?'.':x==='{'||x==='}'?'\\'+x:x??f;
      return '\\left'+delim(attr(p('begChr')),'(')+[...n.children].filter(c=>c.localName==='e').map(office).join(',')+'\\right'+delim(attr(p('endChr')),')');
    }
    case 'acc':case 'bar':{
      const cmd=({'⃗':'vec','→':'vec','̂':'hat','̃':'tilde','̇':'dot','̈':'ddot','̅':'overline'})[attr(p('chr'))]||(key==='bar'?'overline':'hat');
      return '\\'+cmd+'{'+m('e')+'}';
    }
    case 'nary':return symbolsToTex(attr(p('chr'))||'∫')+(m('sub')?'_{'+m('sub')+'}':'')+(m('sup')?'^{'+m('sup')+'}':'')+' '+m('e');
    case 'limLow':case 'limUpp':return m('e')+(key==='limLow'?'_':'^')+'{'+m('lim')+'}';
    case 'm':case 'eqArr':return '\\begin{matrix}'+[...n.children].filter(c=>['mr','e'].includes(c.localName)).map(office).join('\\\\')+'\\end{matrix}';
    case 'mr':return [...n.children].filter(c=>c.localName==='e').map(office).join('&');
    default:return children();
   }
 }
 async function docx(file){
    const zip=await JSZip.loadAsync(await file.arrayBuffer()),doc=zip.file('word/document.xml');
    if(!doc||doc._data.uncompressedSize>10000000)throw Error('DOCX không hợp lệ hoặc quá dài.');
    const xml=new DOMParser().parseFromString(await doc.async('string'),'application/xml');
    if(xml.querySelector('parsererror'))throw Error('Không mở được tài liệu Word.');
    const tags=(n,k)=>Array.from(n.getElementsByTagNameNS('*',k));
    function extract(n){
      const children=()=>Array.from(n.children,extract).join('');
      switch(n.localName){
        case 'oMath':return (n.previousElementSibling?.localName==='oMath'?' ':'')+'$'+office(n).trim()+'$';
        case 't':return n.textContent;
        case 'del':case 'rPr':case 'instrText':return '';
        case 'drawing':case 'pict':case 'object':return ' [HÌNH] ';
        case 'tab':return '\t';
        case 'br':return '\n';
        case 'tr':return Array.from(n.children).filter(c=>c.localName==='tc').map(c=>extract(c).trim()).join('\t')+'\n';
        case 'r':{
          let s=children();
          if(/^\s*[A-F](?:[.)]|$)/.test(s)&&tags(n,'u').some(u=>attr(u)!=='none'))s='*'+s;
          const pos=attr(tags(n,'vertAlign')[0]);
          return pos==='superscript'?'^{'+s+'}':pos==='subscript'?'_{'+s+'}':s;
        }
      }
      return children()+(n.localName==='p'?'\n':'');
    }
    const text=extract(xml.documentElement);
    return {text,note:/\[HÌNH\]/.test(text)?'Word có hình hoặc đối tượng nhúng. Đính kèm ảnh ở bước rà soát.':'Kiểm tra công thức và số câu tự động của Word.'};
 }
 // Keep the original run order within formulae. Reassemble disjoint text
 // runs on each baseline before reading the next line of a table.
 function layout(items){
   const rows=[];let line,prev;
   const spans=items.filter(i=>i.str?.trim());
   for(let i=0;i<spans.length;i++){
     const item=spans[i];
     const [a,b,,,x,y]=item.transform,h=item.height||Math.hypot(a,b)||10;
     const dx=x-(prev?.right||0),dy=y-(line?.y||0);
     const next=spans[i+1];
     if(line&&next&&dy>line.h*.2&&dy<line.h*.98&&h<=line.h*1.01&&next.height<=line.h*1.01
        &&next.transform[5]<line.y-line.h*.1&&next.transform[5]>line.y-line.h*.88
        &&Math.abs(x+item.width/2-next.transform[4]-next.width/2)<Math.max(item.width,next.width)*.38
        &&[item.str,next.str].every(v=>/^[\da-zA-Zα-ωΑ-Ω+−.,\-]{1,20}$/.test(v))){
       line.str+='$\\frac{'+symbolsToTex(item.str)+'}{'+symbolsToTex(next.str)+'}$';
       prev={right:Math.max(x+item.width,next.transform[4]+next.width)};i++;continue;
     }
     const raised=line&&h<line.h*.91&&Math.abs(dy)>line.h*.16&&Math.abs(dy)<line.h*.78&&dx>-h*.4&&dx<line.h*.8&&/^[\d+−\-a-z]{1,5}$/i.test(item.str.trim());
     if(raised){line.str+=(dy>0?'^':'_')+'{'+item.str.trim()+'}'}
     else if(!line||Math.abs(dy)>Math.max(2,line.h*.37)||dx<-h*.45||dx>h*2){
       line={x,y,h,str:item.str};rows.push(line);
     }else line.str+=(dx>h*.11?' ':'')+item.str;
     prev={right:x+item.width};
   }
   const bands=[];
   for(const r of rows.sort((a,b)=>b.y-a.y)){
     let band=bands.at(-1);
     if(!band||band.y-r.y>Math.max(2,Math.min(band.h,r.h)*.44)){
       band={y:r.y,h:r.h,parts:[]};bands.push(band);
     }
     band.parts.push(r);
   }
   return bands.map(b=>{
     const parts=b.parts.sort((a,b)=>a.x-b.x);
     const str=parts.map(p=>p.str.trim()).join('\t');
     return {...parts[0],str,parts};
   });
 }
 function lines(items){return layout(items).map(b=>b.str).join('\n')}
 // Template matching is only used for a continuation page that has no
 // text layer. Count and font must agree with the preceding section.
 function ink(canvas){
   const {width:w,height:h}=canvas;
   const rgba=canvas.getContext('2d').getImageData(0,0,w,h).data;
   const dark=new Uint8Array(w*h);
   for(let i=0;i<dark.length;i++)dark[i]=rgba[4*i+3]>120&&rgba[4*i]+rgba[4*i+1]+rgba[4*i+2]<465?1:0;
   return {dark,w,h};
 }
 function scanRows(ref,im,mark){
   const {w,h,dark}=im;
   if(ref.w!==w||ref.h!==h)return [];
   const left=Math.round(mark.x*w)-1,top=Math.round(mark.top*h);
   const H=Math.round(mark.height*h),W=Math.round(mark.width*w);
   if(H<7||H>45||W<14||W>96||top<0||left<0||left+W>=w)return [];
   const offsets=[];
   for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(ref.dark[(top+y)*w+left+x])offsets.push(y*w+x);
   if(offsets.length<25)return [];
   const peaks=[];
   for(let y=0;y<h-H;y++){
     let best=0;
     for(let x=Math.max(0,left-H);x<=Math.min(w-W,left+H);x++){
       const start=y*w+x;
       let hits=0;
       for(let i=0;i<offsets.length;i++){hits+=dark[start+offsets[i]];if(i===25&&!hits)break}
       if(hits<offsets.length*.56)continue;
       let area=0;
       for(let j=start;j<start+w*H;j+=w)for(let k=j;k<j+W;k++)area+=dark[k];
       best=Math.max(best,2*hits/(area+offsets.length));
     }
     if(best<.78)continue;
     const prev=peaks.at(-1);
     if(prev&&y-prev.y<H){if(best>prev.best)Object.assign(prev,{y,best})}
     else peaks.push({y,best});
   }

   return peaks.map(p=>p.y);
 }
 function clip(c,x,y,width,height,max=640,quality=.68){
   const out=document.createElement('canvas'),w=c.width*width,h=c.height*height;
   const scale=Math.min(1,max/Math.max(w,h));
   out.width=Math.max(1,Math.round(w*scale));out.height=Math.max(1,Math.round(h*scale));
   out.getContext('2d').drawImage(c,x*c.width,y*c.height,w,h,0,0,out.width,out.height);
   return out.toDataURL('image/webp',quality);
 }
 // Bilevel text keeps scan fragments small enough for the assignment
 // transport. Colour diagrams can be clipped separately in the review UI.
 async function excerpt(c,top,bottom){
   const x=0,y=Math.max(0,Math.round(top*c.height)),height=Math.min(c.height,Math.round(bottom*c.height))-y;
   if(height<10)return '';
   const out=document.createElement('canvas');
   const w=out.width=Math.min(744,c.width),h=out.height=Math.ceil(height*w/c.width);
   const ctx=out.getContext('2d');
   ctx.drawImage(c,x,y,c.width,height,0,0,w,h);
   if(typeof CompressionStream==='undefined')return out.toDataURL('image/webp',.68);
   const pix=ctx.getImageData(0,0,w,h).data,stride=1+Math.ceil(w/8),rows=new Uint8Array(h*stride);
   for(let i=0;i<h;i++)for(let j=0;j<w;j++){
     const p=4*(i*w+j);
     const bright=(pix[p]+pix[p+1]*2+pix[p+2])/4;
     if(bright>138 && !(bright<190 && Math.max(pix[p],pix[p+1],pix[p+2])-Math.min(pix[p],pix[p+1],pix[p+2])>60))rows[stride*i+1+(j>>3)]|=128>>(j%8);
   }
   const stream=new Blob([rows]).stream().pipeThrough(new CompressionStream('deflate'));
   const compressed=new Uint8Array(await new Response(stream).arrayBuffer());
   const uint=n=>[n>>>24,(n>>>16)&255,(n>>>8)&255,n&255];
   function chunk(name,bytes){
     const body=[...name].map(c=>c.charCodeAt(0)).concat(Array.from(bytes));
     let crc=-1;
     for(const b of body){
       crc^=b;
       for(let i=0;i<8;i++)crc=(crc>>>1)^((crc&1)?0xedb88320:0);
     }
     return [...uint(bytes.length),...body,...uint(~crc)];
   }
   const png=[137,80,78,71,13,10,26,10,...chunk('IHDR',[...uint(w),...uint(h),1,0,0,0,0]),...chunk('IDAT',compressed),...chunk('IEND',[])];
   return 'data:image/png;base64,'+btoa(png.map(v=>String.fromCharCode(v)).join(''));
 }

 // Detect an isolated shaded plot beside (not above) the question text.
 // Only remove text spans inside a plot when we can retain its image.
 function sidePlots(c){
   const w=c.width,h=c.height,pix=c.getContext('2d').getImageData(0,0,w,h).data;
   const bands=[];
   const filled=i=>pix[i+3]>200&&(pix[i]+pix[i+1]+pix[i+2])<706;
   for(let y=0;y<h;y++){
     let count=0;
     for(let x=Math.round(.56*w);x<w;x++)if(filled(4*(y*w+x)))count++;
     if(count<.14*w)continue;
     const band=bands.at(-1);
     if(!band||y-band.end>4)bands.push({start:y,end:y});
     else band.end=y;
   }
   const plots=[];
   for(const {start,end} of bands){
     if(end-start<.055*h||end-start>.33*h)continue;
     let left=w,right=0;
     for(let x=Math.round(.5*w);x<w;x++){
       let count=0;
       for(let y=start;y<=end;y++)if(filled(4*(y*w+x)))count++;
       if(count<.7*(end-start))continue;
       left=Math.min(left,x);right=x;
     }
     if(left<.6*w||right-left<.15*w||right-left>.35*w)continue;
     plots.push({x:(left-3)/w,y:(start-3)/h,w:(right-left+7)/w,h:(end-start+7)/h});
   }
   return plots;
 }

 async function pdf(file,report,signal){
   const lib=await import('./pdf.min.mjs');lib.GlobalWorkerOptions.workerSrc=new URL('./pdf.worker.min.mjs',document.baseURI).href;
   const pdf=await lib.getDocument({data:await file.arrayBuffer(),isEvalSupported:false}).promise;
   try{
    const count=pdf.numPages;
    if(count>80)throw Error('Tối đa 80 trang mỗi lần. Hãy chia nhỏ đề.');
    async function page(n,max=1600){
      const p=await pdf.getPage(n),v=p.getViewport({scale:1});
      const vp=p.getViewport({scale:max/Math.max(v.width,v.height)}), c=document.createElement('canvas');
      c.width=Math.ceil(vp.width);c.height=Math.ceil(vp.height);
      await p.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;
      return c;
    }
    const pages=[],empty=[],anchors=[],markers=[],heads=new Map(),scans=new Map();
    for(let n=1;n<=count;n++){
      signal?.throwIfAborted();report('Đang chuyển trang '+n+' / '+count);
      const p=await pdf.getPage(n),t=await p.getTextContent();
      const [x0,y0,x1,y1]=p.view,height=y1-y0,width=x1-x0;
      const rows=layout(t.items.filter(i=>!(/^\s*(?:trang\s*)?\d+(?:\s*\/\s*\d+)?\s*$/i.test(i.str)&&i.transform[5]-y0<height*.05)));
      const mark=t.items.find(i=>/^câu$/i.test(i.str)&&i.transform[4]-x0<width*.1);
      if(mark)markers[n]={x:(mark.transform[4]-x0)/width,top:(y1-mark.transform[5]-mark.height*1.1)/height,width:(mark.width+2)/width,height:mark.height*1.4/height};
      if(mark&&n<=15&&rows.length>=12&&rows.some(r=>/^câu\s*\d/i.test(r.str))){
        const canvas=await page(n,1280);
        for(const b of sidePlots(canvas)){
          const near=rows.find(r=>/^câu\s*\d+/i.test(r.str)&&(y1-r.y)/height>=b.y-.016&&(y1-r.y)/height<b.y+.04);
          if(!near||near.figure||rows.some(r=>r!==near&&/^câu\s*\d+/i.test(r.str)&&(y1-r.y)/height>=b.y&&(y1-r.y)/height<=b.y+b.h))continue;
          near.figure=clip(canvas,b.x,b.y,b.w,b.h,160,.31);
          for(const r of rows){
            r.str=r.parts.filter(run=>{
              const x=(run.x-x0)/width,y=(y1-run.y)/height;
              return !(x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h+.004);
            }).map(p=>p.str.trim()).join('\t');
          }
        }
      }
      let header=0;
      const lines=[];
      for(const r of rows){
        let line=r.str.trim().replace(/giá trị không đôi\b/gi,'giá trị không đổi').replace(/dao động điểu h[oò]a/gi,'dao động điều hòa').replace(/tần sổ\b/gi,'tần số').replace(/^ph[aàầâẩậ]n(?=\s+(?:IV|III|II|I|[1-4])\b)/i,'PHẦN');
        const top=(y1-r.y-1.12*r.h)/height;
        const prior=anchors.at(-1);
        if(prior?.page===n-1&&!prior.bottom&&/^A[.)]\s*hình\s*\d/i.test(line)&&top<.44&&top>header+.04&&lines.some(s=>/hình\s*\d/i.test(s))){
          prior.chart={page:n,top:header,bottom:top};lines.length=0;
        }
        if(!line||top>.88&&/^(?:website\s*:|trang\s*\d*\b|.*(?:zalo|liên hệ).{1,60}trang)/i.test(line))continue;
        if(top<.1&&line.length>18&&!/^(?:câu\s*\d|phần\s+|[a-f][.)])/i.test(line)){
          if(heads.has(line)){header=(y1-r.y+r.h*.35)/height;continue}
          heads.set(line,n);
        }
        const start=line.match(/^câu\s*(\d{1,3})\b/i);
        if(start&&lines.length&&/^[πλαβ]$/.test(lines.at(-1))&&/cos|sin/.test(line)){
          line+=' '+lines.pop();
        }
        if(start||/^phần\s+|^(?:bảng\s+)?đáp án\s*$/i.test(line)){
          const prev=anchors.at(-1);
          if(prev?.page===n&&!prev.bottom)prev.bottom=top;
          if(start)anchors.push({page:n,number:start[1],top,figure:r.figure});
        }
        lines.push(line);
      }
      pages.push(lines.join('\n'));
      if(!lines.length)empty.push(n);
      p.cleanup();
    }
    for(const n of empty){
      const last=pages[n-2]?.trim().split('\n').at(-1)||'';
      const range=last.match(/^phần\s+.*trả lời ngắn.*từ câu\s*(\d+)\s*đến câu\s*(\d+)/i);
      const expected=range?+range[2]-Number(range[1])+1:0;
      if(!markers[n-1]||expected<2||expected>40)continue;
      signal?.throwIfAborted();report('Đang dò vị trí câu trên ảnh trang '+n+'…');
      try{
        const ref=ink(await page(n-1,1650)),canvas=await page(n,1650),im=ink(canvas);
        const starts=scanRows(ref,im,markers[n-1]);
        if(starts.length!==expected)continue;
        const boxes=[];
        for(let i=0;i<starts.length;i++){
          const top=starts[i]-Math.round(im.h*.012);
          let end=starts[i+1]?starts[i+1]-Math.round(im.h*.012):im.h;
          if(i===starts.length-1){
            let gap=0;
            for(let y=starts[i];y<im.h;y++){
              let sum=0;
              for(let x=0;x<im.w;x++)sum+=im.dark[y*im.w+x];
              if(sum>im.w*.022)gap=0;else gap++;
              if(gap>im.h*.029){end=y-Math.floor(gap/2);break}
            }
          }
          if(end-top<im.h*.03)break;
          boxes.push({page:n,number:String(+range[1]+i),top:top/im.h,bottom:end/im.h,scan:true});
        }
        if(boxes.length===expected){
          scans.set(n,boxes);
          pages[n-1]=boxes.map(b=>'Câu '+b.number+': Đọc câu '+b.number+' trong hình và điền kết quả.').join('\n');
        }
      }catch(err){signal?.throwIfAborted()}
    }
    const all=anchors.concat(...scans.values()).sort((a,b)=>a.page-b.page||a.top-b.top);
    // Match occurrences, not just numbers, because numbering restarts in each section.
    async function prepare(qs){
      let k=0,canvas,prev=0;
      for(const q of qs){
        const a=all[k];
        if(!a||q.number!==a.number)continue;
        k++;q.page=a.page;
        q.box=[0,Math.max(0,a.top),1,Math.min(1,a.bottom||1)];

        if(a.figure){
          q.figure=a.figure;q.warning='Kiểm tra hình bên cạnh câu hỏi và các nhãn trong hình.';continue;
        }
        if(markers[a.page]){
          const txt=[q.question,...(q.statements||q.options||[])].join('\n');
          if(!q.warning&&/(?:\d\/\s+[a-z]|[€✗]|bước sóng\s+[A-ZÂ]\b|\d-\d[, ]|cos\s*\d|[\n\t]π\s*\n|cos\s*\([o0]t\))/u.test(txt))
            q.warning='Dữ liệu nhận dạng có thể sai. So sánh ký hiệu và số liệu với PDF.';
        }
        if(a.chart){
          const box=a.chart;
          q.figure=clip(await page(box.page,1650),0,box.top,1,box.bottom-box.top-.005,392,.31);
          q.warning='Kiểm tra đồ thị ở trang '+box.page+' và thứ tự phương án.';
          continue;
        }
        const incomplete=q.type==='mcq'&&q.options.length===4&&(q.options.some(x=>!x)||q.warning?.includes('nhãn phương án'));
        if(!a.scan&&(!incomplete||q.correct!==-1||q.explanation||!a.bottom))continue;
        signal?.throwIfAborted();
        if(prev!==a.page){canvas=await page(a.page,1650);prev=a.page}
        const figure=await excerpt(canvas,a.scan?a.top:a.top-.003,a.scan?a.bottom:a.bottom-.0035);
        if(!figure)throw Error('Không cắt được vùng câu hỏi ở trang '+a.page+'. Hãy kiểm tra bản gốc.');
        q.figure=figure;
        if(a.scan){
          q.warning='Câu từ ảnh quét. Kiểm tra khung ảnh và đơn vị trước khi xác nhận.';
        }else{
          q.warning='Công thức hoặc phương án chưa tách rõ. Kiểm tra ảnh có đủ A–D và không lộ đáp án.';
          q.question='Đọc đề trong hình và chọn phương án đúng.';
          q.options=['A','B','C','D'].map(v=>'Phương án '+v+' trong hình');
        }
      }
    }
    const missing=empty.filter(n=>!scans.has(n));
    const note=[scans.size?'Đã tách câu bằng ảnh ở trang '+[...scans.keys()].join(', ')+'.':'',
      missing.length?'Chưa đọc được trang '+missing.join(', ')+'. Kiểm tra đề gốc và bổ sung câu còn thiếu.':'',
      'Đối chiếu số liệu, công thức và hình với PDF.'].filter(Boolean).join(' ');
    return {count,page,prepare,dispose:()=>pdf.destroy(),text:pages.join('\n'),note};

   }catch(e){await pdf.destroy();throw e}
 }
 async function read(file,report,signal){
    if(!file||file.size>20*1024*1024)throw Error('Chọn một tệp tối đa 20 MB.');
    const ext=file.name.split('.').pop().toLowerCase();
    if(ext==='txt'||ext==='tex')return {text:await file.text(),isTex:ext==='tex'};
    if(ext==='docx')return docx(file);
    if(ext==='pdf')return pdf(file,report,signal);
    throw Error('Chọn PDF có chữ, DOCX, TXT hoặc TEX. Hãy lưu tệp .doc cũ thành .docx.');
 }
 async function image(file){
   const b=await createImageBitmap(file);
   try{const c=document.createElement('canvas'),scale=Math.min(1,740/Math.max(b.width,b.height));c.width=b.width*scale;c.height=b.height*scale;
    c.getContext('2d').drawImage(b,0,0,c.width,c.height);return c}finally{b.close()}
 }
 return {read,image,clip,figure:c=>c.toDataURL('image/webp',.8),symbolsToTex,lines};
})();
