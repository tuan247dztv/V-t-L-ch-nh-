(() => {
  'use strict';
  const $ = selector => document.querySelector(selector);
  const host = $('#learnBody'), quick = $('.learnQuick'), filter = $('#learnGrade');
  if (!quick || !host || !filter || $('#vlShelf')) return;
  const books = [
    { grade: '10', count: 21, title: 'Chuyển động, lực và năng lượng', chapters: 7 },
    { grade: '12', count: 29, title: 'Nhiệt học, từ trường và hạt nhân', chapters: 4 }
  ];
  const icon = key => '<svg class="ic" aria-hidden="true"><use href="#i-' + key + '"/></svg>';
  const getGrade = () => $('#learnModal.hidden') ? localStorage.getItem('tt_grade') : filter.value;
  const launch = document.createElement('button');
  launch.type = 'button';
  launch.innerHTML = icon('notebook-pen') + 'Sổ tay';
  launch.setAttribute('aria-haspopup','dialog');
  launch.setAttribute('aria-controls','vlShelf');
  quick.classList.add('withBooks');
  quick.append(launch);
  const styles = document.createElement('style');
  styles.textContent = `
    .learnQuick.withBooks{flex-wrap:wrap;row-gap:.6rem}
    .learnQuick.withBooks button{white-space:nowrap}
    @media(min-width:1050px){.learnQuick.withBooks button{font-size:.855rem;gap:6px}.learnQuick.withBooks button .ic{width:17px}}
    .learnQuick.withBooks button:not(:last-child){padding-right:9px}
    .learnQuick.withBooks button+button{padding-left:9px}
    #vlShelf{margin:auto;box-sizing:border-box;background:var(--surface,#fff);color:var(--ink,#171731);padding:0;width:min(610px,94vw);max-height:90dvh;border:2px solid var(--stroke,#191832);border-radius:23px;overscroll-behavior:contain}
    #vlShelf::backdrop{background:#07091db0}
    #vlShelf[open]{animation:vlShelfIn .18s ease-out}
    @keyframes vlShelfIn{from{transform:translateY(10px);opacity:.5}}
    @media(prefers-reduced-motion:reduce){#vlShelf[open]{animation:none}}
    #vlShelf .shelfHead,#vlShelf article,#vlShelf .shelfActions,.vlShelfLinks{display:flex;align-items:center;gap:13px}
    #vlShelf .shelfHead{padding:19px 22px;background:var(--soft,#f8f7ff)}
    #vlShelf .shelfHead>span,#vlShelf .shelfHead button{display:grid;place-items:center;height:40px;width:40px;flex:none;border-radius:11px}
    #vlShelf .shelfHead>span{background:#ffe16a;color:#191833;border:2px solid;transform:rotate(-6deg)}
    #vlShelf .shelfHead button{border:1px solid var(--line,#d6d5e2);margin-left:auto;cursor:pointer;color:inherit}
    #vlShelf h2,#vlShelf h3{font:950 1.44rem/1.24 var(--round,sans-serif);letter-spacing:-.03em;margin:0}
    #vlShelf h3{font-size:1.16rem;margin:0 0 6px}
    #vlShelf article{align-items:start;padding:22px;border-top:1px solid var(--line,#dedce7);gap:20px}
    #vlShelf .shelfCover{width:85px;aspect-ratio:.79;flex:none;position:relative;display:grid;place-content:center;text-align:center;font:950 2.25rem/1.04 var(--round,sans-serif);color:#1a1739;background:#d9d1ff;border:2px solid #191833;border-radius:4px 12px 12px 4px;padding-left:4px}
    #vlShelf .shelfCover:before{content:"";width:6px;border-right:1px solid #191833;position:absolute;top:0;bottom:0;left:0;background:#1918331a}
    #vlShelf .shelfCover small{font-size:.76rem;margin-bottom:6px;letter-spacing:.05em}
    #vlShelf .shelfCover.grade12{background:#b3eaff}
    #vlShelf p{color:var(--muted,#605c74);font-size:.9rem;font-weight:600;line-height:1.5;margin:0 0 12px}
    .vlShelfLinks,#vlShelf .shelfActions{gap:9px;flex-wrap:wrap}
    #vlShelf a,#learnModal .vlShelfLink,#learnModal button.vlShelfLink{display:inline-flex;align-items:center;justify-content:center;gap:7px;text-decoration:none;line-height:1.3;color:var(--blue,#5233cb);border:1px solid var(--line,#cac9e3);background:var(--surface,#fff);border-radius:11px;font-size:.91rem;padding:10px 13px;font-weight:750;cursor:pointer}
    #vlShelf a:first-child{background:var(--cta,#6140d9);border-color:transparent;color:white}
    #vlShelf a:hover,#learnModal .vlShelfLink:hover,#vlShelf button:hover{border-color:var(--blue,#5535c5);text-decoration:underline;text-underline-offset:3px}
    #vlShelf :focus-visible,#learnModal .vlShelfLink:focus-visible{outline:3px solid var(--blue,#5233cb);outline-offset:3px}
    #vlShelf svg,.vlShelfLink svg{width:19px;height:19px;flex:none}
    #learnModal button.vlShelfLink{margin:10px 0 0 5px}
    #learnModal .folioPaper .vlShelfLinks{margin:0 0 12px;justify-content:flex-end}
    #learnModal .folioPaper .vlShelfLink{padding:7px 12px;font-size:.83rem}
    @media(max-width:540px){
      #vlShelf article{padding:17px 13px;gap:13px}
      #vlShelf .shelfHead{padding:15px 13px;gap:10px}
      #vlShelf h2{font-size:1.22rem}
      #vlShelf .shelfCover{width:57px;font-size:1.7rem}
      #vlShelf .shelfCover small{font-size:.61rem}
      #vlShelf p{font-size:.82rem}
      #vlShelf h3{font-size:1.04rem}
      #vlShelf a{padding:9px;font-size:.83rem;gap:5px}#vlShelf .shelfActions{gap:6px}#vlShelf .shelfActions a>svg{width:15px;height:15px}#vlShelf .shelfActions a:first-child>svg{display:none}
      .learnQuick.withBooks button+button,.learnQuick.withBooks button:not(:last-child){padding-inline:8px}
      #learnModal .folioPaper .vlShelfLinks{justify-content:start}
    }
    @media print{#vlShelf,.vlShelfLinks,.vlShelfLink{display:none!important}}
  `;
  document.head.append(styles);
  const dialog = document.createElement('dialog');
  dialog.id = 'vlShelf';
  dialog.setAttribute('aria-labelledby','vlShelfHeading');
  document.body.append(dialog);
  const links = g => `<a class="vlShelfLink" href="./so-tay/${g}/">${icon('book-open')}Đọc sổ tay ${g}</a>
    <a class="vlShelfLink" href="./so-tay/${g}/ban-in.pdf" download="Vat_ly_${g}_Ban_in.pdf" aria-label="Tải PDF Vật lý ${g}">${icon('download')}Tải PDF</a>`;
  function show() {
    if (dialog.open) return;
    const first = getGrade();
    const ordered = first === '12' ? books.slice().reverse() : books;
    dialog.innerHTML = `<div class="shelfHead"><span>${icon('notebook-pen')}</span><h2 id="vlShelfHeading">Sổ tay Vật lý</h2>
      <button type="button" aria-label="Đóng sổ tay" autofocus>${icon('x')}</button></div>` +
      ordered.map(b => `<article><div class="shelfCover grade${b.grade}" aria-hidden="true"><small>VẬT LÝ</small>${b.grade}</div>
        <div><h3>${b.title}</h3>
        <p>${b.chapters} chương · ${b.count} bài · ${b.count+1} trang A4</p>
        <div class="shelfActions">${links(b.grade)}</div></div></article>`).join('');
    dialog.querySelector('button').onclick = () => dialog.close();
    dialog.showModal();
  }
  launch.onclick = show;
  dialog.addEventListener('click', event => {
    if(event.target !== dialog) return;
    const r = dialog.getBoundingClientRect();
    if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();
  });
  document.addEventListener('keydown', e => {
    if (dialog.open && e.key === 'Escape') { e.stopImmediatePropagation();e.preventDefault();dialog.close(); }
  },true);
  function addLinks() {
    const intro=host.querySelector('.roadIntro'), paper=host.querySelector('.folioPaper');
    if (intro && !intro.querySelector('.vlShelfLink')) {
      const b=launch.cloneNode(true);
      b.className='vlShelfLink';
      b.innerHTML=icon('notebook-pen')+'Sổ tay 10 & 12';
      b.onclick=show;
      intro.append(b);
    }
    const g=filter.value;
    if (paper && books.some(b=>b.grade===g) && !paper.querySelector('.vlShelfLinks')) {
      paper.insertAdjacentHTML('afterbegin','<div class="vlShelfLinks">'+links(g)+'</div>');
    }
  }
  new MutationObserver(addLinks).observe(host,{childList:true});
  addLinks();
  if(new URLSearchParams(location.search).get('open')==='so-tay')show();
})();
