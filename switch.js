
(()=>{
 const $=id=>document.getElementById(id),menu=$('ttMenu'),brand=$('brand');
 const hide=()=>{menu.hidden=true;brand.setAttribute('aria-expanded','false')};
 brand.onclick=()=>{menu.hidden=!menu.hidden;brand.setAttribute('aria-expanded',String(!menu.hidden))};
 document.addEventListener('click',e=>{if(!brand.contains(e.target))hide()});
 document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()});
 menu.onclick=e=>{
    if(!e.target.closest('a'))return;
    if(!$('quizScreen').classList.contains('hidden')&&!confirm('Rời bài đang làm? Kết quả chưa nộp sẽ không được lưu.'))e.preventDefault();
 };
 const action=new URLSearchParams(window.PREVIEW_QUERY??location.search).get('open');
 if(!action||action==='so-tay')return;
 requestAnimationFrame(()=>{
 if(action==='login'){
   if(!currentUser)$('openAuthBtn').click();else $('openProfileBtn').click()
 }else if(action==='lab')$('openLabBtn').click();
 else if(action==='calc')MathDesk.open('calc');
 else document.querySelector('.learnQuick [data-learn="'+(['studio','map','formulas','plot','book'].includes(action)?action:'book')+'"]')?.click()
 });
})();


// Sổ tay chỉ dùng trên trang Vật lý. Sách và PDF được tải khi người đọc chọn lớp.
if (document.querySelector('#learnModal #learnGrade') && document.getElementById('openLabBtn')) {
  const shelf = document.createElement('script');
  shelf.src = './so-tay/menu.js';
  document.head.appendChild(shelf);
}
