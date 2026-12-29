// Minh họa SVG định tính. Tọa độ và tên trong mã TikZ luôn được kiểm tra trước khi vẽ.
window.VLFigures=(()=>{
  const names=['Điện tích dương','Điện tích âm','Hai điện tích trái dấu','Hai điện tích cùng dấu','Hai bản phẳng tích điện trái dấu','Nam châm thẳng','Hai nam châm, cực khác tên','Hai nam châm, cực cùng tên','Dòng điện thẳng','Ống dây có dòng điện'];
  const notes=[
    'Đường sức đi ra từ điện tích dương.', 'Đường sức hướng vào điện tích âm.',
    'Chiều điện trường từ điện tích dương đến điện tích âm.', 'Hai điện tích dương bằng nhau. Điện trường bằng 0 tại trung điểm.',
    'Ở vùng giữa hai bản, điện trường gần như đều, hướng từ bản dương sang bản âm.',
    'Ở bên ngoài nam châm, đường sức đi từ cực Bắc (N) về cực Nam (S).',
    'Giữa hai cực khác tên, đường sức nối từ N đến S.', 'Hai cực Nam đối diện nhau. Từ trường triệt tiêu ở điểm giữa hai cực đối xứng.',
    'Dòng điện đi ra khỏi mặt phẳng hình vẽ. Theo quy tắc nắm tay phải, đường sức ngược chiều kim đồng hồ.',
    'Trong lòng ống dây, từ trường gần như đều và hướng từ cực Nam tới cực Bắc.'
  ];
  const pt=([x,y])=>x.toFixed(2)+','+y.toFixed(2);
  function field({mode:m,count:n,arrows}){
    if(!Number.isInteger(m)||!names[m]||!Number.isInteger(n)||n<3||n>32)throw Error('Kiểm tra thông số hình.');
    const red='#e03b59',blue='#2561cf',ink='#5144bd',tau=2*Math.PI;
    let s='';
    function line(p,at=.52){
      if(p.length<2)return;
      s+='<polyline points="'+p.map(pt).join(' ')+'" fill="none" stroke="'+ink+'" stroke-width="1.7"/>';
      if(!arrows)return;
      const i=Math.max(1,Math.floor((p.length-1)*at)),[x,y]=p[i], [u,v]=p[i-1];
      s+='<path fill="'+ink+'" transform="translate('+pt([x,y])+') rotate('+Math.atan2(y-v,x-u)*360/tau+')" d="M6 0 -5 -4 -3 0 -5 4Z"/>';
    }
    function label(x,y,t,c='white'){
      s+='<text x="'+x+'" y="'+(y+7)+'" text-anchor="middle" font-family="Arial" font-size="21" font-weight="bold" fill="'+c+'">'+t+'</text>';
    }
    function pole(x,q){
      s+='<circle cx="'+x+'" cy="180" r="16" fill="'+(q>0?red:blue)+'"/>';
      label(x,180,q>0?'+':'−');
    }
    function magnet(a,b){
      const w=(b-a)/2;
      for(let i=0;i<2;i++){
        const north=i===0;
        s+='<rect x="'+(a+i*w)+'" y="154" width="'+w+'" height="52" fill="'+(north?red:blue)+'"/>';
        label(a+(i+.5)*w,180,north?'N':'S');
      }
    }
    if(m===4){
      for(let i=0;i<n;i++){
        const y=49+262*i/(n-1);
        line([[132,y],[320,y],[508,y]]);
      }
      for(const x of [132,508]){
        s+='<rect x="'+(x-13)+'" y="30" width="26" height="300" rx="5" fill="'+(x===132?red:blue)+'"/>';
        for(let i=0;i<8;i++)label(x,54+i*36,x===132?'+':'−');
      }
    }else if(m===8){
      for(let i=0;i<n;i++){
        const r=32+132*i/(n-1);
        line(Array.from({length:151},(_,j)=>[320+r*Math.cos(j*tau/150),180-r*Math.sin(j*tau/150)]),.15+.7*i/(n-1));
      }
      s+='<circle cx="320" cy="180" r="17" fill="none" stroke="'+red+'" stroke-width="3"/><circle cx="320" cy="180" r="6" fill="'+red+'"/>';
      label(285,170,'I',red);
    }else if(m===9){
      // Đường sức khép kín, bên ngoài đi từ N đến S.
      for(let i=0;i<n;i++){
        const side=i%2?-1:1, f=Math.floor(i/2)/Math.ceil(n/2);
        const x=176+54*f,y=180+side*(48-45*f),h=38+45*f;
        const points=[[320,y],[320+x,y]];
        for(let j=1;j<=48;j++)points.push([320+x+h*Math.sin(j*Math.PI/48),y+side*h*(1-Math.cos(j*Math.PI/48))]);
        points.push([320,y+side*2*h],[320-x,y+side*2*h]);
        for(let j=1;j<=48;j++)points.push([320-x-h*Math.sin(j*Math.PI/48),y+side*h*(1+Math.cos(j*Math.PI/48))]);
        points.push([320,y]);
        line(points,.5);
      }
      for(let x=158;x<=482;x+=27){
        s+='<ellipse cx="'+x+'" cy="180" rx="14" ry="64" transform="rotate(-9 '+x+' 180)" fill="none" stroke="#b66814" stroke-width="4" opacity=".8"/>';
      }
      if(arrows)s+='<path d="M275 180h86m-10 -7 10 7 -10 7" fill="none" stroke="#29206c" stroke-width="4"/>';
      label(152,94,'S',blue);label(488,94,'N',red);
    }else{
      // Lấy mẫu theo hướng của trường tổng hợp.
      const poles=({0:[[320,1]],1:[[320,-1]],2:[[206,1],[434,-1]],3:[[206,1],[434,1]],
        5:[[210,1],[430,-1]],6:[[78,1],[258,-1],[382,1],[562,-1]],7:[[78,1],[258,-1],[382,-1],[562,1]]})[m];
      const dir=(x,y)=>{
        let u=0,v=0;
        for(const [cx,q] of poles){
          const dx=x-cx,dy=y-180,w=q/Math.pow(dx*dx+dy*dy,1.5);
          u+=dx*w;v+=dy*w;
        }
        const h=Math.hypot(u,v)||1;return [u/h,v/h];
      };
      const starts=m===1?poles:poles.filter(p=>p[1]>0);
      for(const [cx,q] of starts)for(let i=0;i<n;i++){
        const a=tau*(i+.5)/n;
        let x=cx+8*Math.cos(a),y=180+8*Math.sin(a);
        const p=[[x,y]];
        for(let j=0;j<550;j++){
          const [u,v]=dir(x,y), [dx,dy]=dir(x+1.5*q*u,y+1.5*q*v);
          x+=3*q*dx;y+=3*q*dy;p.push([x,y]);
          if(poles.some(([c,z])=>z!==q&&Math.hypot(x-c,y-180)<9)||Math.hypot(x-320,y-180)>1400)break;
        }
        // Giữ cả nhánh quay lại sau khi ra khỏi khung.
        const visible=p.filter(([x,y])=>x>8&&x<632&&y>8&&y<352);
        if(q<0)p.reverse();
        const k=p.indexOf(visible[Math.floor(visible.length*.36)]);
        line(p,Math.max(.001,k/(p.length-1)));
        if(p.length>=550||Math.hypot(x-320,y-180)>1400){
          if(m===2||m===5||m===6)line(p.map(([u,v])=>[640-u,v]).reverse(),.93);
        }
      }
      if(m<4)for(const z of poles)pole(...z);
      else if(m===5)magnet(190,450);
      else{
        magnet(58,278);
        if(m===6)magnet(362,582);
        else{
          s+='<rect x="362" y="154" width="110" height="52" fill="'+blue+'"/><rect x="472" y="154" width="110" height="52" fill="'+red+'"/>';
          label(417,180,'S');label(527,180,'N');
        }
      }
    }
    return '<svg viewBox="0 0 640 360" role="img" aria-label="'+names[m]+'">'+s+'</svg>';
  }

  // Hỗ trợ điểm, nội suy và các đoạn thẳng.
  function tikz(code){
    const points=new Map(),paths=[],bounds=[];
    const number='([-+]?(?:\\d*\\.)?\\d+)';
    const pair=new RegExp('^\\(\\s*'+number+'\\s*,\\s*'+number+'\\s*\\)$');
    function point(str){
      let m=str.match(pair);
      if(m)return [+m[1],+m[2]];
      m=str.match(/^\(([\w-]+)\)$/);
      if(m&&points.has(m[1]))return points.get(m[1]);
      m=str.match(/^\(\$\s*(\([\w-]+\))\s*!\s*(\d*\.?\d+)\s*!\s*(\([\w-]+\))\s*\$\)$/);
      if(m){
        const a=point(m[1]),b=point(m[3]);
        return a.map((v,i)=>v+(b[i]-v)*Number(m[2]));
      }
      throw Error('Kiểm tra tọa độ '+str.slice(0,48));
    }
    const clean=code.replace(/%[^\n]*/g,'').trim().replace(/^\\begin\{tikzpicture\}/,'').replace(/\\end\{tikzpicture\}$/,'');
    for(const raw of clean.split(';')){
      const s=raw.trim();if(!s)continue;
      const coord=s.match(/^\\coordinate\s*\(([\w-]+)\)\s*at\s*(.+)$/s);
      if(coord){points.set(coord[1],point(coord[2]));continue}
      const draw=s.match(/^\\draw\s*(?:\[(red|blue|dashed|thick)\])?\s*(.*)$/s);
      if(!draw)throw Error('Chỉ hỗ trợ \\coordinate và \\draw. Kiểm tra dấu ; sau mỗi lệnh.');
      const style=draw[1],steps=[];
      let rest=draw[2],join=false;
      while(rest){
        const token=rest.match(/^(\([^()]+\)|--|cycle)\s*/);
        if(!token)throw Error('Chỉ hỗ trợ đoạn thẳng và đa giác. Kiểm tra gần '+rest.slice(0,26));
        rest=rest.slice(token[0].length);
        if(token[1]==='--'){if(!steps.length||join)throw Error('Thiếu điểm trước dấu --');join=true;continue}
        if(token[1]==='cycle'){steps.push(['Z']);join=false;continue}
        const p=point(token[1]);bounds.push(p);steps.push([join?'L':'M',p]);join=false;
      }
      if(join||!steps.some(([t])=>t==='L'))throw Error('Cần ít nhất một đoạn thẳng.');
      paths.push({style,steps});
    }
    if(!bounds.length||bounds.some(p=>p.some(x=>!Number.isFinite(x)||Math.abs(x)>10000)))throw Error('Cần tọa độ hợp lệ và ít nhất một đường vẽ.');
    const xs=bounds.map(p=>p[0]),ys=bounds.map(p=>p[1]);
    const dx=Math.max(...xs)-Math.min(...xs),dy=Math.max(...ys)-Math.min(...ys);
    const scale=Math.min(520/(dx||.001),260/(dy||.001));
    const pos=([x,y])=>[320+scale*(x-Math.min(...xs)-dx/2),180-scale*(y-Math.min(...ys)-dy/2)];
    let body='';
    for(const {style,steps} of paths){
      const d=steps.map(([t,p])=>t+(p?pt(pos(p)):'')).join(' ');
      body+='<path d="'+d+'" fill="none" stroke="'+(style==='red'?'#db3051':style==='blue'?'#235ce1':'#29264e')+'" stroke-width="'+(style==='thick'?5:2.5)+'" '+(style==='dashed'?'stroke-dasharray="9 6"':'')+'/>';
    }
    for(const [name,p] of points){
      if(!bounds.includes(p))continue;
      const [x,y]=pos(p);
      body+='<circle cx="'+x+'" cy="'+y+'" r="4" fill="#6550dc"/><text x="'+(x+7)+'" y="'+(y<180?y-10:y+22)+'" fill="#312878" font-size="18">'+name+'</text>';
    }
    return '<svg viewBox="0 0 640 360" role="img" aria-label="Hình TikZ">'+body+'</svg>';
  }
  return {names,notes,field,tikz};
})();
