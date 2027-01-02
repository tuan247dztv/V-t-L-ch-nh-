/* Thanh Tuấn Edu · touch navigation. The original commands handle data and permissions. */
(()=>{
 const $=s=>document.querySelector(s), app=$('#adminApp'), subject=$('#startScreen')
 const portal=$('header [data-play=arena]')
 const narrow=matchMedia('(max-width: 760px)')
 if((!app&&!subject&&!portal)||$('.tt-dock'))return
 const kind=app?'teacher':subject?'subject':'portal'
 const root=app||document.body
 const paths={
 home:'M3 10 12 3l9 7v10a1 1 0 0 1-1 1h-5v-8H9v8H4a1 1 0 0 1-1-1Z',
 bolt:'M13 2 4 14h7l-1 8 10-13h-8Z',
 sword:'m3 3 5 1 12 13-3 3L4 8Zm11 17 6-6m-1 5 3 3M15 7l3-3 3-1-1 4-3 3M4 14l6 6m-5-1-3 3',
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0ZM4 21a8 8 0 1 1 16 0',
 book:'M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14',
 pen:'M15 5l4 4M3 21l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L4 16Z',
 send:'M3 3l18 9L3 21l3-9Zm3 9h15',
 lab:'M8 3h8m-6 0v6L4 19q-1 2 2 2h12q3 0 2-2L14 9V3M8 14h8',
 qr:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h3v3h-3zM21 14v4M14 21h3m4 0h-.1',
 calc:'M5 2h14q1 0 1 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 1-2ZM8 7h8M8 12h.1m4 0h.1m4 0h.1M8 17h.1m4 0h.1m4 0h.1',
 folder:'M2 7V5q0-1 2-1h5l3 3h8q2 0 2 2v9q0 2-2 2H4q-2 0-2-2V7ZM2 10h20',
 more:'M4 12a1 1 0 1 1 2 0 1 1 0 1 1-2 0m7 0a1 1 0 1 1 2 0 1 1 0 1 1-2 0m7 0a1 1 0 1 1 2 0 1 1 0 1 1-2 0',
 close:'M6 6l12 12M18 6 6 18',time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
 check:'M4 12l5 5L20 6'
 }
 const icon=k=>'<svg width="22" height="22" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[k]+'"/></svg>'
 const dock=document.createElement('div')
 dock.className='tt-dock';dock.setAttribute('role','navigation');dock.setAttribute('aria-label','Truy cập nhanh')
 const more=document.createElement('dialog')
 more.className='tt-sheet';more.setAttribute('aria-label','Tất cả chức năng')
 more.innerHTML='<div><strong>'+ (app?'Không gian giáo viên':'Học tập') +'</strong><button aria-label="Đóng">'+icon('close')+'</button></div>'
 more.querySelector('button').onclick=()=>more.close()
 more.addEventListener('click',e=>{if(e.target===more&&e.clientY<more.getBoundingClientRect().top)more.close()})
 const math=!!$('#desk')
 const top=app?[['home','Tổng quan','overview'],['qr','Học phí','sessions'],['folder','Kho đề','exambank'],['send','Giao bài','assignments'],['more','Thêm','more']]:
 subject?[['home','Trang chủ','../'],['pen','Luyện tập','#practiceNow'],['book','Học liệu','#learnStart'],math?['calc','Công cụ','#heroLab']:['lab','Thí nghiệm','#heroLab'],['more','Thêm','more']]:
 [['home','Trang chủ','header nav a:first-child'],['bolt','Thử thách','header [data-play=daily]'],['sword','Đấu trường','header [data-play=arena]'],['user','Hồ sơ','header nav a:last-child']]
 const extras=app?[['pen','Soạn & chuyển đề','scan'],['bolt','AI soạn đề','aiexam'],['check','Chấm bài','homework'],['time','Nhật ký','history']]:
 [['time','Ôn theo kỳ','#periodNav'],['book','Cẩm nang','#openHandbookBtn'],['send','Bài tập','#openHomeworkBtn'],['check','Câu hay sai','#openWrongBookBtn'],['user','Hồ sơ chung','../hoso/'],[math?'lab':'calc',math?'Vật lý':'Toán học',math?'../vatly/':'../toan/']]
 const target=k=>$(app?'.adminNav [data-tab="'+k+'"]':k)
 function mount(list,parent){
  for(const [key,label,k] of list){
   const link=k.startsWith('../')
   const dest=link||k==='more'?null:target(k)
   if(!dest&&!link&&k!=='more')continue
   const b=document.createElement(link?'a':'button')
   b.dataset.key=k;b.innerHTML=icon(key)+'<span>'+label+'</span>'
   if(link)b.href=k
   else{
    b.type='button'
    if(k==='more')b.setAttribute('aria-haspopup','dialog')
    b.onclick=()=>{
     if(k==='more'){more.showModal();return}
     if(more.open)more.close()
     dest.click()
    }
   }
   parent.append(b)
  }
 }
 mount(top,dock);if(!portal)mount(extras,more)
 if(dock.children.length<4)return
 root.append(dock,more)
 document.body.classList.add('tt-'+kind)
 const active=k=>{for(const b of dock.children)b.setAttribute('aria-current',b.dataset.key===k?'page':'false')}
 if(app){
  const sync=()=>{
   const k=$('.adminNav .active')?.dataset.tab
   active(top.some(t=>t[2]===k)?k:'more')
   more.querySelectorAll('[data-key]').forEach(b=>b.setAttribute('aria-current',b.dataset.key===k?'page':'false'))
   if(app.classList.contains('hidden')&&more.open)more.close()
  }
  const obs=new MutationObserver(sync)
  obs.observe($('.adminNav'),{subtree:true,attributes:true,attributeFilter:['class']})
  obs.observe(app,{attributes:true,attributeFilter:['class']});sync()
  const layout=$('#txPanel .tx-layout')
  if(layout){
   const tabs=document.createElement('div');tabs.className='tt-tex'
   tabs.innerHTML='<button type="button">Soạn LaTeX</button><button type="button">Xem trước</button>'
   layout.before(tabs)
   const pick=r=>{
    layout.classList.toggle('tt-right',r)
    Array.from(tabs.children).forEach((e,i)=>e.setAttribute('aria-pressed',String(i===+r)))
   }
   tabs.firstChild.onclick=()=>pick(false);tabs.lastChild.onclick=()=>pick(true);pick(false)
   for(const id of ['txApply','stepReview','txBack','writeNew','composeNow','useSample'])$('#'+id)?.addEventListener('click',()=>pick(false),true)
  }
 }else if(portal)active(top[location.pathname.includes('/hoso/')?3:0][2])
 else{
  // Keep the number pad visible without a second keyboard on narrow screens.
  const desk=$('#deskWork')
  if(desk){
   const keyboardMode=()=>{
    const input=desk.querySelector('#expr')
    if(!input)return
    if(!narrow.matches){input.removeAttribute('inputmode');desk.querySelector('.tt-pad')?.remove();return}
    if(desk.querySelector('.tt-pad'))return
    const b=document.createElement('button')
    b.className='tt-pad';b.type='button'
    const set=os=>{
     input.inputMode=os?'text':'none'
     b.textContent=os?'Dùng phím máy tính':'Bàn phím điện thoại'
    }
    b.onclick=()=>{input.blur();set(input.inputMode==='none');input.focus({preventScroll:true})}
    desk.querySelector('.inputs .hrow')?.append(b);set(false)
    if(input===document.activeElement)input.blur()
   }
   new MutationObserver(keyboardMode).observe(desk,{childList:true})
   narrow.addEventListener('change',keyboardMode);keyboardMode()
  }
  const practice=$('#practice')
  if(practice)new IntersectionObserver(([e])=>active(e.isIntersecting?'#practiceNow':''),{rootMargin:'0px 0px -25% 0px'}).observe(practice)
  for(const id of ['learnTabs','deskTabs','chapterTabs','vlabGradeTabs','hbGradeTabs']){
   const el=document.getElementById(id);if(!el)continue
   const reveal=()=>{if(!narrow.matches)return
    const btn=el.querySelector('[aria-pressed=true],.active,.sel')
    if(!btn||el.scrollWidth<=el.clientWidth)return
    el.scrollLeft+=btn.getBoundingClientRect().left-el.getBoundingClientRect().left-(el.clientWidth-btn.offsetWidth)/2
   }
   new MutationObserver(reveal).observe(el,{childList:true,subtree:true,attributes:true,attributeFilter:['aria-pressed','class']})
   reveal()
  }
 }
 narrow.addEventListener('change',()=>{if(!narrow.matches&&more.open)more.close()})
 // Don't take up the bottom of a short visual viewport while typing.
 function keyboard(){
  root.classList.toggle('tt-typing',!!window.visualViewport&&visualViewport.height<innerHeight*.76&&visualViewport.scale<1.1)
 }
 window.visualViewport?.addEventListener('resize',keyboard)
})()
