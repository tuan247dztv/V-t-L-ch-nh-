(() => {
  ui('totalQuestions').textContent=PARTS.reduce((sum,p)=>sum+p.questions.length,0).toLocaleString('vi-VN');
  ui('totalLabs').textContent=MathBook.length;
  ui('findLesson').addEventListener('input',renderParts);
  const toggle=(toggleId,open)=>{
    const b=ui(toggleId);
    b.setAttribute('aria-expanded',String(open));
    if(toggleId==='navToggle') {
      ui('primary').classList.toggle('expanded',open);
      b.innerHTML=ico(open?'x':'menu');
      b.setAttribute('aria-label',open?'Đóng điều hướng':'Mở điều hướng');
    } else ui('settingsPanel').hidden=!open;
  };
  const menuIds=['navToggle','optionsToggle'];
  document.addEventListener('click',e=>{
    menuIds.forEach(id=>toggle(id, !!e.target.closest('#'+id) && ui(id).getAttribute('aria-expanded')!=='true'));
  });
  ui('showAssignments').onclick=()=>{
    ui('assignmentDetails').hidden=!ui('assignmentDetails').hidden;
    ui('showAssignments').setAttribute('aria-expanded',String(!ui('assignmentDetails').hidden));
  };
  const practice=()=>showMode('chapters');
  ui('practiceNow').onclick=ui('practiceNav').onclick=practice;
  ui('brand').onclick=()=>{
    if(ui('startScreen').classList.contains('hidden'))ui('homeNavBtn').click();
    window.scrollTo(0,0);
  };
  ui('heroLab').onclick=()=>ui('openLabBtn').click();
  const modals=[...document.querySelectorAll('body > .fixed.inset-0:not(canvas)')];
  const visible=m=>!m.classList.contains('hidden')&&m.style.display!=='none';
  const top=()=>modals.filter(visible).sort((a,b)=>+getComputedStyle(b).zIndex-+getComputedStyle(a).zIndex)[0];
  const controls=m=>[...m.querySelectorAll('button:not(:disabled),input:not(:disabled),textarea,select,a[href]')].filter(e=>e.getClientRects().length);
  const initModal=m=>{
    m.setAttribute('role','dialog');
    m.setAttribute('aria-modal','true');
    m.setAttribute('aria-label',m.querySelector('h3')?.textContent||'Xem ảnh');
    m.tabIndex=-1;
    let opener,wasOpen=false;
    const closeBtn=m.querySelector('button[id^="close"],button[aria-label="Đóng"]');
    if(closeBtn)closeBtn.setAttribute('aria-label','Đóng');
    const onChange=()=>{
      const open=visible(m);
      if(open===wasOpen)return;
      wasOpen=open;
      if(open) {
        opener=document.activeElement;
        m.focus({preventScroll:true});
        m.firstElementChild.scrollTop=0;
      }else if(opener?.isConnected) opener.focus({preventScroll:true});
      document.body.classList.toggle('modalOpen',modals.some(visible));
    };
    new MutationObserver(onChange).observe(m,{attributes:true,attributeFilter:['class','style']});onChange();
    if(closeBtn&&m.id!=='download-app-modal')m.addEventListener('click',e=>{if(e.target===m)closeBtn.click()});
  };
  modals.forEach(initModal);
  new MutationObserver(changes=>{
    for(const change of changes)for(const m of change.addedNodes){
      if(m.matches?.('#seasonalThemeModal')&&!modals.includes(m)){modals.push(m);initModal(m)}
    }
  }).observe(document.body,{childList:true});
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape') menuIds.forEach(id=>toggle(id,false));
    const m=top();
    if(!m)return;
    if(e.key==='Escape')m.querySelector('button[id^="close"],button[aria-label="Đóng"]')?.click();
    if(e.key!=='Tab')return;
    const list=controls(m),first=list[0],last=list.at(-1);
    if(!first){e.preventDefault();return;}
    if(e.shiftKey && [first,m].includes(document.activeElement)){last.focus();e.preventDefault()}
    else if(!e.shiftKey&&document.activeElement===last){first.focus();e.preventDefault()}
  });
  ui('openDownloadAppBtn').title='Cài ứng dụng Toán học 6–12';
})();
