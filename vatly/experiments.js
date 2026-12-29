/* =========================================================================
   Vật Lý 11 / 6–12 — Virtual Lab Module (Phase 2: 27 Interactive Labs)
   Includes CT GDPT 2018 Observation Guides & New SHM x-v-a/Energy Lab
   ========================================================================= */
    const VLAB_EXPS = [
      { id: 'optics', label: '🔭 Quang hình', title: 'Quang hình tương tác (Thấu kính, Gương phẳng, Khúc xạ)', desc: 'Chọn Thấu kính hội tụ, phân kì, Gương phẳng hoặc Khúc xạ ánh sáng để kéo vị trí vật, tiêu cự và góc tới.' },
      { id: 'vector_circle', label: '🎯 Vectơ quay', title: 'Vòng tròn lượng giác & Vectơ quay dao động điều hòa', desc: 'Kéo biên độ A và pha φ để thấy vectơ quay và hình chiếu li độ x = A·cos(φ) xuống trục Ox.' },
      { id: 'ch3_coulomb', label: '🧲 Đường sức điện-từ', title: 'Mô phỏng Đường sức điện trường & Từ trường', desc: 'Chọn cấu hình điện tích đơn, trái dấu, cùng dấu, 2 bản phẳng hoặc nam châm thẳng và thay đổi số đường sức.' },
      { id: 'free_body', label: '📦 Sơ đồ lực', title: 'Sơ đồ lực tác dụng lên vật', desc: 'Chọn cách đặt vật, sau đó bật hoặc tắt từng lực để xem hướng của vectơ tương ứng.' },
      { id: 'ch1_spring', label: '🌀 Con lắc lò xo', title: 'Mô phỏng Con lắc lò xo & Đồ thị x − t', desc: 'Thay đổi A, k, m để xem chu kì, vận tốc cực đại và cơ năng thay đổi theo thời gian thực.' },
      { id: 'ch2_wave', label: '🌊 Sóng trên dây', title: 'Sóng truyền trên dây (Đồ thị u − x)', desc: 'Đổi chiều truyền sóng và quan sát mũi tên vận tốc lên/xuống của phần tử dây tại điểm M.' },
      { id: 'ch2_young', label: '🌈 Khe Y-âng', title: 'Thí nghiệm giao thoa ánh sáng khe Y-âng', desc: 'Kéo bước sóng λ (380–760 nm), a và D để quan sát vân giao thoa đổi màu và co giãn trực tiếp.' },
      { id: 'ch4_ohm', label: '💡 Định luật Ôm', title: 'Mạch điện kín & Định luật Ôm toàn mạch', desc: 'Chỉnh E, r và biến trở R để xem tốc độ êlectron, độ sáng đèn và cực đại công suất khi R = r.' },
      { id: 'v_water_inter', label: '💧 Giao thoa nước', title: 'Thí nghiệm Giao thoa sóng nước (2 nguồn S₁, S₂)', desc: 'Quan sát vân cực đại - cực tiểu và các đường hypebol giao thoa khi thay đổi tần số f và khoảng cách S₁S₂.' },
      { id: 'v_resonance', label: '🔔 Cộng hưởng cơ', title: 'Dao động cưỡng bức & Hiện tượng cộng hưởng', desc: 'Thay đổi tần số ngoại lực f (f₀ = 1 Hz) và lực cản để xem biên độ tăng vọt tại đỉnh cộng hưởng trên đồ thị A(f).' },
      { id: 'v_standing', label: '🎸 Sóng dừng dây', title: 'Thí nghiệm Sóng dừng trên sợi dây (L = 1,2 m)', desc: 'Chỉnh tần số cần rung f để tạo các bó sóng ổn định, quan sát nút sóng và bụng sóng rõ nét.' },
      { id: 'v_sound_tube', label: '🔊 Ống cộng hưởng âm', title: 'Đo tốc độ truyền âm bằng ống cộng hưởng', desc: 'Kéo pít-tông thay đổi chiều dài cột khí L và quan sát đồ thị độ to đạt đỉnh tại các vị trí cộng hưởng âm.' },
      { id: 'v_rc_cap', label: '🔋 Nạp/Phóng tụ RC', title: 'Thí nghiệm Nạp điện & Phóng điện của tụ điện', desc: 'Gạt khóa K giữa vị trí 1 (Nạp điện) và 2 (Phóng điện) để xem đồng hồ U, I và đồ thị U(t), I(t) biến thiên theo hàm mũ.' },
      { id: 'v_archimedes', label: '⚓ Archimedes (L8)', title: 'Lớp 8 • Lực đẩy Archimedes & Sự nổi của vật', desc: 'Thay đổi khối lượng riêng của vật và chất lỏng để quan sát vật chìm, lơ lửng hay nổi và số chỉ lực kế.' },
      { id: 'v_lever', label: '⚖️ Đòn bẩy (L8)', title: 'Lớp 8 • Cân bằng Đòn bẩy & Moment lực', desc: 'Điều chỉnh lực F₁, F₂ và cánh tay đòn d₁, d₂ để kiểm nghiệm quy tắc cân bằng F₁·d₁ = F₂·d₂.' },
      { id: 'v_projectile', label: '🎯 Ném xiên (L10)', title: 'Lớp 10 • Chuyển động Ném ngang & Ném xiên', desc: 'Thay đổi vận tốc đầu v₀ và góc ném α để quan sát quỹ đạo parabol, tầm xa L và độ cao cực đại H.' },
      { id: 'v_ideal_gas', label: '💨 Khí lí tưởng (L12)', title: 'Lớp 12 • Khí lí tưởng (Định luật Boyle & Charles)', desc: 'Kéo pít-tông đổi thể tích V và chỉnh nhiệt độ T để quan sát chuyển động nhiệt phân tử & đồ thị p(V).' },
      { id: 'v_faraday', label: '⚡ Faraday (L9/12)', title: 'Lớp 9 & 12 • Cảm ứng điện từ Faraday', desc: 'Thay đổi tốc độ di chuyển nam châm qua ống dây và số vòng N để quan sát kim điện kế và độ sáng bóng đèn.' },
      { id: 'v_radioactive', label: '☢️ Phóng xạ (L12)', title: 'Lớp 12 • Phân rã phóng xạ & Chu kì bán rã T', desc: 'Quan sát 100 hạt nhân phân rã theo định luật hàm mũ N(t) = N₀·2^(−t/T) và đường cong phân rã.' },
      { id: 'v_density', label: '⚖️ Đo khối lượng riêng (L6)', title: 'Lớp 6 • Thực hành đo khối lượng riêng', desc: 'Thay đổi khối lượng và thể tích mẫu vật để tính khối lượng riêng, so sánh với nước và dự đoán vật nổi hay chìm.' },
      { id: 'v_sound_vibration', label: '🔊 Dao động âm (L7)', title: 'Lớp 7 • Âm cao, âm thấp và độ to', desc: 'Điều chỉnh tần số và biên độ dao động của nguồn âm để quan sát dạng sóng, độ cao và độ to của âm.' },
      { id: 'v_liquid_pressure', label: '🌊 Áp suất chất lỏng (L8)', title: 'Lớp 8 • Áp suất chất lỏng theo độ sâu', desc: 'Thay đổi độ sâu và khối lượng riêng chất lỏng để quan sát áp suất tăng theo độ sâu: p = ρgh.' },
      { id: 'v_series_parallel', label: '💡 Mạch nối tiếp/song song (L9)', title: 'Lớp 9 • Khảo sát mạch điện nối tiếp và song song', desc: 'Đổi cách mắc hai điện trở, thay đổi hiệu điện thế và điện trở để so sánh cường độ dòng điện trong mỗi mạch.' },
      { id: 'v_newton2', label: '🚗 Định luật II Newton (L10)', title: 'Lớp 10 • Khảo sát định luật II Newton', desc: 'Thay đổi lực kéo và khối lượng xe để quan sát gia tốc, kiểm nghiệm a = F/m trong điều kiện bỏ qua ma sát.' },
      { id: 'v_doppler', label: '🚑 Hiệu ứng Doppler (L11)', title: 'Lớp 11 • Hiệu ứng Doppler của sóng âm', desc: 'Điều chỉnh tần số nguồn và tốc độ chuyển động tương đối để so sánh âm nghe được phía trước và phía sau nguồn.' },
      { id: 'v_photoelectric', label: '☀️ Quang điện (L12)', title: 'Lớp 12 • Khảo sát hiện tượng quang điện', desc: 'Thay đổi bước sóng và công thoát để xác định điều kiện bật electron, động năng cực đại và hiệu điện thế hãm.' },
      { id: 'g11_shm_graphs', label: '📊 Đồ thị x–v–a & W (L11)', title: 'Đồ thị dao động và năng lượng', desc: 'Quan sát đồng thời ba đồ thị li độ x(t), vận tốc v(t), gia tốc a(t) và sự chuyển hóa liên tục giữa động năng Wđ và thế năng Wt.' },
    ];

    const vlabParams = {
      // Optics
      opticsMode: 'converging', // converging | diverging | mirror | refraction
      optD: 18, optF: 10, optH: 4.5,
      refN1: 1.0, refN2: 1.33, refI: 45,
      // Vector circle
      vcA: 4, vcPhiDeg: 60, vcAutoSpin: false,
      // Field lines
      fieldMode: 'dipole', // pos | neg | dipole | same | plates | magnet
      fieldCount: 14, fieldArrows: true,
      // Free body
      fbScene: 'horizontal', // horizontal | inclined | hanging
      fbForces: { P: true, N: true, Fms: true, F: true, T: false, Fdh: false },
      // Core experiments
      amp: 6, k: 40, m: 0.4,
      // Phase 2 SHM Graphs & Energy
      shmA: 6, shmOmega: 4, shmPhiDeg: 0, shmM: 0.5,
      wAmp: 36, wLambda: 140, wFreq: 1.2, wDir: 1,
      lambdaNm: 580, slitA: 1.0, distD: 2.0,
      emf: 12, rIn: 2, rOut: 4,
      // Additional curriculum experiments
      wiFreq: 20, wiDist: 6, wiShowHyper: true,
      resFreq: 0.8, resDamp: 0.25,
      stFreq: 15, stLen: 1.2,
      sndFreq: 500, sndL: 17,
      rcSwitch: 1, rcR: 1.0, rcC: 1000, rcClock: 0, rcV0: 0,
      archRhoObj: 800, archRhoLiq: 1000, archVol: 2.0,
      levF1: 40, levD1: 1.5, levF2: 30, levD2: 2.0,
      projV0: 25, projAng: 45, projH0: 0,
      gasV: 4.0, gasT: 300,
      farSpeed: 2.0, farTurns: 6,
      radHalfLife: 4.0, radClock: 0,
      densityMass: 250, densityVol: 100,
      soundAmp: 35, soundFreq: 440,
      liquidRho: 1000, liquidDepth: 2.0,
      circuitMode: 'series', circuitVoltage: 6, circuitR1: 4, circuitR2: 6,
      newtonForce: 8, newtonMass: 2,
      dopFreq: 500, dopSourceSpeed: 0, dopObserverSpeed: 0,
      photoLambda: 400, photoWorkFn: 2.2, photoIntensity: 50
    };

    let activeVlabId = 'optics';
    let vlabAnimId = null;
    let vlabTime = 0;

    function wavelengthToRgb(nm) {
      if (nm < 440) return '#8b5cf6';
      if (nm < 485) return '#3b82f6';
      if (nm < 510) return '#06b6d4';
      if (nm < 565) return '#22c55e';
      if (nm < 590) return '#eab308';
      if (nm < 625) return '#f97316';
      return '#ef4444';
    }

    function stopVlabAnim() {
      if(bookStop){bookStop();bookStop=null}
      if (vlabAnimId) { cancelAnimationFrame(vlabAnimId); vlabAnimId = null; }
    }

    const VLAB_GRADE_GROUPS = [
      { id: 'all', label: 'Tất cả' },
      { id: '6-7', label: 'Lớp 6–7' },
      { id: '8',   label: 'Lớp 8' },
      { id: '9',   label: 'Lớp 9' },
      { id: '10',  label: 'Lớp 10' },
      { id: '11',  label: 'Lớp 11' },
      { id: '12',  label: 'Lớp 12' }
    ];

    // Chapter-grouped & textbook-lesson-ordered Virtual Labs per grade
    const VLAB_CURRICULUM_TREE = {
      '6-7': [
        { ch: 'L6 • Ch.1: Lực', items: [{ id: 'free_body', lbl: '1. 📦 Sơ đồ lực' }] },
        { ch: 'L6 • Ch.2: Đo lường', items: [{ id: 'v_density', lbl: '2. ⚖️ Khối lượng riêng' }] },
        { ch: 'L7 • Ch.2: Âm thanh', items: [{ id: 'v_sound_tube', lbl: '3. 🔊 Sóng âm & Cộng hưởng' }] },
        { ch: 'L7 • Ch.2: Dao động âm', items: [{ id: 'v_sound_vibration', lbl: '4. 🎵 Cao độ & độ to' }] },
        { ch: 'L7 • Ch.3: Ánh sáng & Từ', items: [{ id: 'optics', lbl: '5. 🔭 Gương phẳng & Phản xạ' }, { id: 'ch3_coulomb', lbl: '6. 🧲 Đường sức nam châm' }] }
      ],
      '8': [
        { ch: 'Ch.1: KLR & Áp suất', items: [{ id: 'v_archimedes', lbl: '1. ⚓ Lực đẩy Archimedes' }, { id: 'v_liquid_pressure', lbl: '2. 🌊 Áp suất chất lỏng' }] },
        { ch: 'Ch.2: Moment & Đòn bẩy', items: [{ id: 'v_lever', lbl: '3. ⚖️ Đòn bẩy cân bằng' }] },
        { ch: 'Ch.3: Điện học', items: [{ id: 'ch4_ohm', lbl: '4. 💡 Mạch điện cơ bản' }] }
      ],
      '9': [
        { ch: 'Ch.2: Quang hình', items: [{ id: 'optics', lbl: '1. 🔭 Khúc xạ & Thấu kính' }] },
        { ch: 'Ch.3: Điện & Cảm ứng', items: [{ id: 'ch4_ohm', lbl: '2. 💡 Định luật Ôm' }, { id: 'v_series_parallel', lbl: '3. 🔌 Mạch nối tiếp/song song' }, { id: 'v_faraday', lbl: '4. ⚡ Cảm ứng Faraday' }] }
      ],
      '10': [
        { ch: 'Ch.1: Động học', items: [{ id: 'v_projectile', lbl: '1. 🎯 Chuyển động ném' }] },
        { ch: 'Ch.2: Động lực học', items: [{ id: 'free_body', lbl: '2. 📦 Phân tích lực Newton' }] },
        { ch: 'Ch.2: Động lực học', items: [{ id: 'v_newton2', lbl: '3. 🚗 Định luật II Newton' }] },
        { ch: 'Ch.3: Moment lực', items: [{ id: 'v_lever', lbl: '4. ⚖️ Cân bằng Moment' }] }
      ],
      '11': [
        { ch: 'Ch.1: Dao động', items: [
          { id: 'vector_circle', lbl: '1. 🎯 Vectơ quay (B1–2)' },
          { id: 'ch1_spring', lbl: '2. 🌀 Con lắc lò xo (B3–5)' },
          { id: 'g11_shm_graphs', lbl: '📊 Đồ thị x–v–a & Năng lượng (Mới)' },
          { id: 'v_resonance', lbl: '3. 🔔 Cộng hưởng cơ (B6)' }
        ]},
        { ch: 'Ch.2: Sóng', items: [
          { id: 'ch2_wave', lbl: '4. 🌊 Sóng trên dây (B8)' },
          { id: 'v_water_inter', lbl: '5. 💧 Giao thoa nước (B12)' },
          { id: 'ch2_young', lbl: '6. 🌈 Khe Y-âng (B12)' },
          { id: 'v_standing', lbl: '7. 🎸 Sóng dừng dây (B13)' },
          { id: 'v_sound_tube', lbl: '8. 🔊 Ống cộng hưởng âm (B13)' },
          { id: 'v_doppler', lbl: '9. 🚑 Hiệu ứng Doppler' }
        ]},
        { ch: 'Ch.3: Điện trường', items: [
          { id: 'ch3_coulomb', lbl: '10. 🧲 Đường sức điện (B16)' },
          { id: 'v_rc_cap', lbl: '11. 🔋 Nạp/Phóng tụ RC (B21)' }
        ]},
        { ch: 'Ch.4: Dòng điện', items: [
          { id: 'ch4_ohm', lbl: '12. 💡 Định luật Ôm toàn mạch (B24)' }
        ]}
      ],
      '12': [
        { ch: 'Ch.2: Khí lí tưởng', items: [{ id: 'v_ideal_gas', lbl: '1. 💨 Boyle – Charles (B9–11)' }] },
        { ch: 'Ch.3: Từ trường', items: [{ id: 'ch3_coulomb', lbl: '2. 🧲 Đường sức từ (B14)' }, { id: 'v_faraday', lbl: '3. ⚡ Cảm ứng Faraday (B16)' }] },
        { ch: 'Ch.4: Vật lí hiện đại', items: [{ id: 'v_photoelectric', lbl: '4. ☀️ Hiện tượng quang điện' }, { id: 'v_radioactive', lbl: '5. ☢️ Phân rã phóng xạ (B23)' }] }
      ]
    };

    // Một bài thực hành có thể được mở trong cả sách và phòng thí nghiệm.
    for(const item of VLBooks){
      const grade=+item.grade<8?'6-7':item.grade;
      const groups=VLAB_CURRICULUM_TREE[grade];
      const label=(grade==='6-7'?'Lớp '+item.grade+' · ':'')+'Thực hành SGK';
      let group=groups.find(g=>g.ch===label);
      if(!group){group={ch:label,items:[]};groups.push(group)}
      group.items.push({id:item.id,lbl:item.title});
      VLAB_EXPS.push({id:item.id,label:item.title,title:item.title,desc:item.ask,lesson:item});
    }
    let bookStop;
    let activeVlabGrade = '11';

    function getVlabFlatIdsForGrade(gId) {
      if (gId === 'all') return VLAB_EXPS.map(e => e.id);
      const groups = VLAB_CURRICULUM_TREE[gId] || [];
      return groups.flatMap(grp => grp.items.map(it => it.id));
    }

    const lab = document.getElementById('virtualLabModal');
    const labPicker = document.getElementById('labPicker');
    const labExpand = document.getElementById('labExpand');
    const cleanLabName = label => label.replace(/^[^\p{L}]+/u,'').replace(/\s*\(Mới\)/,'');
    function selectLab(id, grade=activeVlabGrade, source=null) {
      activeVlabGrade=grade;
      const ids=getVlabFlatIdsForGrade(grade);
      activeVlabId=ids.includes(id)?id:ids[0];
      if(activeVlabId==='optics' && grade==='6-7')vlabParams.opticsMode='mirror';
      if(activeVlabId==='optics' && grade==='9' && vlabParams.opticsMode==='mirror')vlabParams.opticsMode='converging';
      if(activeVlabId==='ch3_coulomb' && grade!=='all'){
        if(grade==='6-7'||grade==='12')vlabParams.fieldMode='magnet';
        else if(vlabParams.fieldMode==='magnet')vlabParams.fieldMode='dipole';
      }
      renderVlabTabs(source);
      stopVlabAnim();
      const lesson=VLBooks.find(x=>x.id===activeVlabId);
      ui('vlabReadouts').classList.toggle('bookMeters',!!lesson);
      if(lesson){
        ui('vlabTitle').textContent=lesson.title;
        ui('vlabDesc').textContent=lesson.ask;
        ui('vlabFormulaBox').innerHTML=TexView.render('$'+lesson.tex+'$');
        const guide=ui('vlabGuideBox');
        guide.classList.remove('hidden');
        guide.innerHTML='<div>Gợi ý quan sát</div><p>'+TexView.esc(lesson.example)+'</p>';
        bookStop=LessonLab.mount(lesson,ui('vlabCanvas'),ui('vlabControls'),ui('vlabReadouts'));
      }else renderVlabControls();
      for(const node of lab.querySelectorAll('.labConsole,.labContent,.labDesk'))node.scrollTop=0;
      if(!lesson)startVlabLoop();
    }
    function renderVlabTabs(source) {
      const grades = ui('vlabGradeTabs'), list=ui('vlabTabs');
      if (!grades.childElementCount){
        for(const g of VLAB_GRADE_GROUPS){
          const btn=document.createElement('button');
          btn.dataset.grade=g.id;
          btn.setAttribute('aria-label',g.label);
          if(g.id==='all')btn.textContent=g.label;
          else{const prefix=document.createElement('span');prefix.textContent='Lớp ';btn.append(prefix,g.label.slice(4))}
          btn.onclick=()=>selectLab(activeVlabId,g.id,'grade');
          grades.append(btn);
        }
      }
      for(const btn of grades.children)btn.setAttribute('aria-pressed',btn.dataset.grade===activeVlabGrade);
      const activeGrade=grades.querySelector('[aria-pressed=true]');
      grades.scrollLeft=activeGrade.offsetLeft-(grades.clientWidth-activeGrade.offsetWidth)/2;
      const ids=getVlabFlatIdsForGrade(activeVlabGrade);
      ui('labCount').textContent=ids.length;
      if(list.dataset.grade!==activeVlabGrade){
        list.dataset.grade=activeVlabGrade;
        list.replaceChildren();
        labPicker.replaceChildren();
        const groups=activeVlabGrade==='all'?[{ch:'',items:VLAB_EXPS.map(e=>({id:e.id,lbl:e.label}))}]:VLAB_CURRICULUM_TREE[activeVlabGrade];
        let last='',group=labPicker;
        for(const {ch,items} of groups){
          if(ch!==last){
            const header=document.createElement('p');
            header.textContent=ch.replace(/^L(\d) • Ch.\d+:/,'Lớp $1 ·').replace(/^Ch\.(\d+):/,'Chương $1 ·');
            list.append(header);
            group=document.createElement('optgroup');group.label=header.textContent;labPicker.append(group);
            last=ch;
          }
          for(const item of items){
            const btn=document.createElement('button');
            btn.dataset.exp=item.id;
            const title=cleanLabName(item.lbl);
            const num=String(ids.indexOf(item.id)+1).padStart(2,'0');
            btn.innerHTML='<span aria-hidden="true">'+num+'</span>';
            btn.append(title);
            btn.onclick=()=>selectLab(item.id,activeVlabGrade,'list');
            list.append(btn);
            group.append(new Option(title,item.id));
          }
        }
      }
      labPicker.value=activeVlabId;
      for(const btn of list.querySelectorAll('button'))btn.setAttribute('aria-pressed',btn.dataset.exp===activeVlabId);
      const active=list.querySelector('[aria-pressed=true]');
      if(source==='grade'||!source)list.scrollTop=0;
      if(active.offsetTop<list.scrollTop||active.offsetTop+active.offsetHeight>list.scrollTop+list.clientHeight){
        list.scrollTop=active.offsetTop-list.clientHeight/2;
      }
    }
    labPicker.onchange=()=>selectLab(labPicker.value,activeVlabGrade,'picker');
    function advanceLab(by){
      const ids=getVlabFlatIdsForGrade(activeVlabGrade);
      selectLab(ids[(ids.indexOf(activeVlabId)+by+ids.length)%ids.length],activeVlabGrade,'step');
    }
    ui('labPrev').onclick=()=>advanceLab(-1);
    ui('labNext').onclick=()=>advanceLab(1);
    function expandLab(expanded){
      lab.classList.toggle('labWide',expanded);
      labExpand.setAttribute('aria-pressed',expanded);
      labExpand.title=expanded?'Thu nhỏ':'Mở rộng';
      labExpand.setAttribute('aria-label',labExpand.title);
      labExpand.innerHTML=ico(expanded?'minimize':'maximize');
    }
    labExpand.onclick=()=>expandLab(!lab.classList.contains('labWide'));

    const forceTypes=[
      ['P','Trọng lực','P','#ff647e'],['N','Phản lực','N','#64acff'],
      ['Fms','Ma sát','F<sub>ms</sub>','#41e4b1'],['F','Lực kéo','F','#ffd150'],
      ['T','Căng dây','T','#bf98ff'],['Fdh','Đàn hồi','F<sub>đh</sub>','#ff92d7']
    ];
    function forceControls(box,fBox) {
      const select=makeSelectRow('Tình huống', 'fbScene', [
        ['horizontal','Mặt phẳng ngang'],['inclined','Mặt phẳng nghiêng'],['hanging','Treo vật bằng dây']
      ]);
      box.append(select);
      const grid=document.createElement('div');
      grid.className='forceGrid';
      const refresh=(draw=true)=>{
        for(const btn of grid.children)btn.setAttribute('aria-pressed',vlabParams.fbForces[btn.dataset.force]);
        fBox.innerHTML='<div class="vectorLaw"><b>Σ</b> <i>F</i> = m <i>a</i></div>';
        if(draw){updateVlabReadouts();startVlabLoop();}
      };
      for(const [k,label,symbol,color] of forceTypes){
        const b=document.createElement('button');
        b.dataset.force=k;
        b.style.setProperty('--force',color);
        b.innerHTML='<span></span>'+label+' <em>'+symbol+'</em>';
        b.onclick=()=>{vlabParams.fbForces[k]=!vlabParams.fbForces[k];refresh()};
        grid.append(b);
      }
      box.append(grid);
      select.querySelector('select').onchange=()=>{
        const hanging=vlabParams.fbScene==='hanging';
        Object.assign(vlabParams.fbForces,{P:true,N:!hanging,Fms:!hanging,F:!hanging,T:hanging,Fdh:false});
        refresh();
      };
      refresh(false);
    }
    function drawFreeBody(ctx,W,H){
      const scene=vlabParams.fbScene, suspended=scene==='hanging';
      const angle=scene==='inclined'?-.34:0;
      const cx=W/2,cy=H/2+1;
      const path=(points,color,fill=false,width=1)=>{
        ctx.beginPath();for(const [x,y] of points)ctx.lineTo(x,y);
        if(fill){ctx.closePath();ctx.fillStyle=color;ctx.fill()}
        else{ctx.strokeStyle=color;ctx.lineWidth=width;ctx.stroke()}
      };
      ctx.save();ctx.translate(cx,cy);
      ctx.lineJoin='round';ctx.lineCap='round';
      if(suspended){
        path([[-61,-115],[61,-115]],'#a6b9db',false,4);
        for(let i=-60;i<60;i+=10)path([[i,-117],[i+6,-124]],'#798cb0',false,1.2);
        path([[0,-115],[0,-29]],'#c4d1e5',false,2);
      }
      ctx.save();ctx.rotate(angle);
      if(!suspended){
        const len=217;
        path([[-len,30],[len,30],[len-10,44],[-len+10,44]],'#233652',true);
        for(let i=-len+4;i<len-12;i+=12)path([[i,41],[i+8,31]],'#485a78');
        path([[-len,30],[len,30]],'#abc2df',false,2);
      }
      // Chamfered block, with the arrow origins on the centre of the front face.
      path([[-36,-27],[-26,-37],[46,-37],[36,-27]],'#c8cdff',true);
      path([[36,-27],[46,-37],[46,19],[36,29]],'#686aba',true);
      ctx.fillStyle='#484884';ctx.strokeStyle='#b6c3ff';ctx.lineWidth=1.5;
      ctx.beginPath();ctx.roundRect(-36,-27,72,56,3);ctx.fill();ctx.stroke();
      ctx.restore();
      function vector(key,theta,length,dx,dy){
        if(!vlabParams.fbForces[key])return;
        const col=forceTypes.find(v=>v[0]===key)[3];
        const x=length*Math.cos(theta),y=length*Math.sin(theta);
        drawArrow(ctx,0,0,x,y,col,3.2,11);
        const tx=x+dx,ty=y+dy;
        ctx.fillStyle=col;ctx.font='italic bold 17px Georgia, serif';
        ctx.fillText(key[0],tx,ty);
        if(key.length>1){ctx.font='bold 11px sans-serif';ctx.fillText(key==='Fms'?'ms':'đh',tx+12,ty+3)}
      }
      const half=Math.PI/2;
      vector('P',half,96,9,-1);
      vector('N',angle-half,92,9,6);
      vector('Fms',angle+Math.PI,120,-24,-10);
      vector('F',angle-.35,135,7,5);
      if(vlabParams.fbForces.N && angle===0)ctx.translate(-6,0);
      vector('T',-half,101,-23,3);
      if(vlabParams.fbForces.N && angle===0)ctx.translate(6,0);
      vector('Fdh',angle,108,7,13);
      ctx.beginPath();ctx.arc(0,0,4.4,0,2*Math.PI);ctx.fillStyle='#fff';ctx.fill();
      ctx.restore();
    }

    function makeSliderRow(label, key, min, max, step, unit) {
      const val = vlabParams[key];
      const div = document.createElement('div');
      div.innerHTML = `
        <div class="flex justify-between text-xs mb-1">
          <span class="font-semibold text-slate-300">${label}</span>
          <span class="font-extrabold text-sky-300 val-out">${val} ${unit}</span>
        </div>
        <input type="range" min="${min}" max="${max}" step="${step}" value="${val}"
          class="w-full accent-violet-400 cursor-pointer" />
      `;
      const inp = div.querySelector('input');
      inp.setAttribute('aria-label',label);
      const out = div.querySelector('.val-out');
      inp.addEventListener('input', () => {
        vlabParams[key] = Number(inp.value);
        out.textContent = `${vlabParams[key]} ${unit}`;
        updateVlabReadouts();
      });
      return div;
    }

    function makeSelectRow(label, key, options, onChangeExtra) {
      const div = document.createElement('div');
      div.innerHTML = `
        <label class="block text-xs font-semibold text-slate-300 mb-1">${label}</label>
        <select class="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-white text-xs font-bold">
          ${options.map(([v, t]) => `<option value="${v}" ${vlabParams[key] === v ? 'selected' : ''}>${t}</option>`).join('')}
        </select>
      `;
      div.querySelector('label').htmlFor='lab-'+key;
      div.querySelector('select').id='lab-'+key;
      div.querySelector('select').addEventListener('change', (e) => {
        vlabParams[key] = e.target.value;
        if (onChangeExtra) onChangeExtra();
        updateVlabReadouts();
      });
      return div;
    }

    function renderVlabControls() {
      const exp = VLAB_EXPS.find(e => e.id === activeVlabId) || VLAB_EXPS[0];
      document.getElementById('vlabTitle').textContent = exp.title;
      document.getElementById('vlabDesc').textContent = exp.desc;
      const box = document.getElementById('vlabControls');
      const fBox = document.getElementById('vlabFormulaBox');
      box.innerHTML = '';

      if (activeVlabId === 'optics') {
        box.appendChild(makeSelectRow('Tình huống quang hình', 'opticsMode', [
          ['converging', 'Thấu kính hội tụ'],
          ['diverging', 'Thấu kính phân kì'],
          ['mirror', 'Gương phẳng'],
          ['refraction', 'Khúc xạ ánh sáng (n₁·sin i = n₂·sin r)']
        ], () => renderVlabControls()));
        if (vlabParams.opticsMode === 'refraction') {
          box.appendChild(makeSliderRow('Chiết suất n₁ (môi trường tới)', 'refN1', 1.0, 2.42, 0.01, ''));
          box.appendChild(makeSliderRow('Chiết suất n₂ (môi trường khúc xạ)', 'refN2', 1.0, 2.42, 0.01, ''));
          box.appendChild(makeSliderRow('Góc tới i', 'refI', 5, 85, 1, '°'));
          const presets = document.createElement('div');
          presets.className = 'flex flex-wrap gap-1.5';
          [['Khí→Nước', 1.0, 1.33], ['Khí→Thủy tinh', 1.0, 1.5], ['Nước→Khí (PXTP)', 1.33, 1.0], ['Khí→Kim cương', 1.0, 2.42]].forEach(([lbl, a, b]) => {
            const pb = document.createElement('button');
            pb.type = 'button';
            pb.className = 'px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-sky-500/25 text-[11px] font-bold text-sky-200 border border-slate-700';
            pb.textContent = lbl;
            pb.addEventListener('click', () => { vlabParams.refN1 = a; vlabParams.refN2 = b; renderVlabControls(); });
            presets.appendChild(pb);
          });
          box.appendChild(presets);
          fBox.innerHTML = `<div class="math-expr justify-center"><i>n</i><sub>1</sub>·sin <i>i</i> = <i>n</i><sub>2</sub>·sin <i>r</i></div>`;
        } else {
          box.appendChild(makeSliderRow('Khoảng cách vật d', 'optD', 3, 30, 0.5, 'cm'));
          if (vlabParams.opticsMode !== 'mirror') {
            box.appendChild(makeSliderRow('Độ lớn tiêu cự |f|', 'optF', 5, 16, 0.5, 'cm'));
          }
          box.appendChild(makeSliderRow('Chiều cao vật AB', 'optH', 2, 7, 0.5, 'cm'));
          fBox.innerHTML = vlabParams.opticsMode === 'mirror'
            ? `<div class="math-expr justify-center"><i>AH</i> = <i>A'H</i> &nbsp;|&nbsp; <i>i</i> = <i>i'</i></div>`
            : `<div class="math-expr justify-center"><span class="math-frac"><span class="math-num">1</span><span class="math-den"><i>f</i></span></span> = <span class="math-frac"><span class="math-num">1</span><span class="math-den"><i>d</i></span></span> + <span class="math-frac"><span class="math-num">1</span><span class="math-den"><i>d'</i></span></span> &nbsp;|&nbsp; <i>k</i> = −<span class="math-frac"><span class="math-num"><i>d'</i></span><span class="math-den"><i>d</i></span></span></div>`;
        }
      } else if (activeVlabId === 'vector_circle') {
        box.appendChild(makeSliderRow('Biên độ A', 'vcA', 2, 8, 0.5, 'cm'));
        box.appendChild(makeSliderRow('Góc pha φ', 'vcPhiDeg', -180, 180, 5, '°'));
        const spinBtn = document.createElement('button');
        spinBtn.type = 'button';
        spinBtn.className = 'w-full py-2 rounded-xl bg-sky-500/20 hover:bg-sky-500/30 text-sky-200 border border-sky-400/35 text-xs font-extrabold';
        spinBtn.textContent = vlabParams.vcAutoSpin ? '⏸ Dừng quay vectơ' : '▶ Cho vectơ tự quay đều (ω)';
        spinBtn.addEventListener('click', () => { vlabParams.vcAutoSpin = !vlabParams.vcAutoSpin; renderVlabControls(); });
        box.appendChild(spinBtn);
        fBox.innerHTML = `<div class="math-expr justify-center"><i>x</i> = <i>A</i>·cos(<i>φ</i>)</div>`;
      } else if (activeVlabId === 'ch3_coulomb') {
        box.appendChild(makeSelectRow('Cấu hình đường sức', 'fieldMode', [
          ['dipole', 'Hai điện tích trái dấu (+ và −)'],
          ['same', 'Hai điện tích cùng dấu (+ và +)'],
          ['pos', 'Điện tích dương cô lập (+)'],
          ['neg', 'Điện tích âm cô lập (−)'],
          ['plates', 'Hai bản phẳng tích điện trái dấu'],
          ['magnet', 'Nam châm thẳng (Bắc N − Nam S)']
        ]));
        box.appendChild(makeSliderRow('Số đường sức', 'fieldCount', 6, 20, 2, 'đường'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>E</i> = <i>k</i><span class="math-frac"><span class="math-num">|<i>Q</i>|</span><span class="math-den"><i>εr</i><sup>2</sup></span></span></div>`;
      } else if (activeVlabId === 'free_body') {
        forceControls(box,fBox);
      } else if (activeVlabId === 'g11_shm_graphs') {
        box.appendChild(makeSliderRow('Biên độ A', 'shmA', 2, 12, 0.5, 'cm'));
        box.appendChild(makeSliderRow('Tần số góc ω', 'shmOmega', 1, 10, 0.5, 'rad/s'));
        box.appendChild(makeSliderRow('Pha ban đầu φ₀', 'shmPhiDeg', -180, 180, 15, '°'));
        box.appendChild(makeSliderRow('Khối lượng m', 'shmM', 0.1, 2.0, 0.1, 'kg'));
        fBox.innerHTML = `<div class="text-[11px] leading-relaxed text-amber-200 font-semibold">
          x = A·cos(ωt + φ₀) &nbsp;|&nbsp; v = −ωA·sin(ωt + φ₀) &nbsp;|&nbsp; a = −ω²x<br/>
          W = W<sub>đ</sub> + W<sub>t</sub> = ½·m·ω²·A² = hằng số
        </div>`;
      } else if (activeVlabId === 'ch1_spring') {
        box.appendChild(makeSliderRow('Biên độ A', 'amp', 2, 10, 0.5, 'cm'));
        box.appendChild(makeSliderRow('Độ cứng lò xo k', 'k', 10, 100, 5, 'N/m'));
        box.appendChild(makeSliderRow('Khối lượng vật m', 'm', 0.1, 2.0, 0.1, 'kg'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>ω</i> = <span class="math-sqrt">√<span class="math-rad"><span class="math-frac"><span class="math-num"><i>k</i></span><span class="math-den"><i>m</i></span></span></span></span> &nbsp;|&nbsp; <i>T</i> = <span class="math-frac"><span class="math-num">2π</span><span class="math-den"><i>ω</i></span></span></div>`;
      } else if (activeVlabId === 'ch2_wave') {
        box.appendChild(makeSliderRow('Biên độ sóng A', 'wAmp', 16, 54, 2, 'px'));
        box.appendChild(makeSliderRow('Bước sóng λ', 'wLambda', 90, 220, 10, 'px'));
        box.appendChild(makeSliderRow('Tần số f', 'wFreq', 0.5, 2.5, 0.1, 'Hz'));
        const dirBtn = document.createElement('button');
        dirBtn.type = 'button';
        dirBtn.className = 'w-full py-2 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 text-amber-200 border border-amber-400/35 text-xs font-extrabold';
        dirBtn.textContent = vlabParams.wDir === 1 ? 'Chiều truyền: Trái → Phải (Bấm để đảo)' : 'Chiều truyền: Phải → Trái (Bấm để đảo)';
        dirBtn.addEventListener('click', () => { vlabParams.wDir *= -1; renderVlabControls(); });
        box.appendChild(dirBtn);
        fBox.innerHTML = `<div class="math-expr justify-center"><i>λ</i> = <i>v</i>·<i>T</i> = <span class="math-frac"><span class="math-num"><i>v</i></span><span class="math-den"><i>f</i></span></span></div>`;
      } else if (activeVlabId === 'ch2_young') {
        box.appendChild(makeSliderRow('Bước sóng λ', 'lambdaNm', 380, 760, 10, 'nm'));
        box.appendChild(makeSliderRow('Khoảng cách 2 khe a', 'slitA', 0.5, 2.5, 0.1, 'mm'));
        box.appendChild(makeSliderRow('Khoảng cách màn D', 'distD', 1.0, 3.5, 0.1, 'm'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>i</i> = <span class="math-frac"><span class="math-num"><i>λD</i></span><span class="math-den"><i>a</i></span></span> &nbsp;|&nbsp; <i>x</i><sub>s</sub> = <i>k</i>·<i>i</i></div>`;
      } else if (activeVlabId === 'ch4_ohm') {
        box.appendChild(makeSliderRow('Suất điện động E', 'emf', 3, 24, 1, 'V'));
        box.appendChild(makeSliderRow('Điện trở trong r', 'rIn', 1, 6, 0.5, 'Ω'));
        box.appendChild(makeSliderRow('Biến trở mạch ngoài R', 'rOut', 0.5, 12, 0.5, 'Ω'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>I</i> = <span class="math-frac"><span class="math-num"><i>E</i></span><span class="math-den"><i>R</i> + <i>r</i></span></span> &nbsp;|&nbsp; <i>P</i> = <i>R</i>·<i>I</i><sup>2</sup></div>`;
      } else if (activeVlabId === 'v_water_inter') {
        box.appendChild(makeSliderRow('Tần số 2 nguồn f', 'wiFreq', 10, 35, 1, 'Hz'));
        box.appendChild(makeSliderRow('Khoảng cách S₁S₂', 'wiDist', 3, 10, 0.5, 'cm'));
        const hypBtn = document.createElement('button');
        hypBtn.type = 'button';
        hypBtn.className = 'w-full py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/30 text-rose-200 border border-rose-400/35 text-xs font-extrabold';
        hypBtn.textContent = vlabParams.wiShowHyper ? '✓ Đang hiện đường cực đại (Bấm để ẩn)' : '+ Hiện đường cực đại hypebol';
        hypBtn.addEventListener('click', () => { vlabParams.wiShowHyper = !vlabParams.wiShowHyper; renderVlabControls(); });
        box.appendChild(hypBtn);
        fBox.innerHTML = `<div class="math-expr justify-center"><i>λ</i> = <span class="math-frac"><span class="math-num"><i>v</i></span><span class="math-den"><i>f</i></span></span> &nbsp;|&nbsp; <i>d</i><sub>2</sub> − <i>d</i><sub>1</sub> = <i>kλ</i></div>`;
      } else if (activeVlabId === 'v_resonance') {
        box.appendChild(makeSliderRow('Tần số lực cưỡng bức f (f₀ = 1 Hz)', 'resFreq', 0.2, 2.0, 0.05, 'Hz'));
        box.appendChild(makeSliderRow('Hệ số lực cản', 'resDamp', 0.12, 0.65, 0.05, ''));
        fBox.innerHTML = `<div class="math-expr justify-center">Cộng hưởng khi <i>f</i> = <i>f</i><sub>0</sub> = 1,0 Hz ⇒ <i>A</i><sub>max</sub></div>`;
      } else if (activeVlabId === 'v_standing') {
        box.appendChild(makeSliderRow('Tần số cần rung f', 'stFreq', 5, 35, 5, 'Hz'));
        box.appendChild(makeSliderRow('Chiều dài dây L', 'stLen', 0.8, 1.6, 0.2, 'm'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>L</i> = <i>k</i>·<span class="math-frac"><span class="math-num"><i>λ</i></span><span class="math-den">2</span></span> &nbsp;(<i>k</i> bó sóng, <i>k</i>+1 nút)</div>`;
      } else if (activeVlabId === 'v_sound_tube') {
        box.appendChild(makeSliderRow('Vị trí pít-tông L', 'sndL', 2, 78, 1, 'cm'));
        box.appendChild(makeSliderRow('Tần số loa phát f', 'sndFreq', 350, 750, 50, 'Hz'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>v</i> = 2<i>f</i>·Δ<i>L</i> ≈ 340 m/s</div>`;
      } else if (activeVlabId === 'v_rc_cap') {
        const swRow = document.createElement('div');
        swRow.className = 'grid grid-cols-2 gap-2';
        const b1 = document.createElement('button');
        b1.type = 'button';
        b1.className = vlabParams.rcSwitch === 1
          ? 'py-2 rounded-xl bg-emerald-500 text-slate-950 font-extrabold text-xs shadow'
          : 'py-2 rounded-xl bg-slate-950 text-slate-300 border border-slate-700 font-bold text-xs';
        b1.textContent = '⚡ Khóa K → 1 (Nạp điện)';
        const b2 = document.createElement('button');
        b2.type = 'button';
        b2.className = vlabParams.rcSwitch === 2
          ? 'py-2 rounded-xl bg-rose-500 text-white font-extrabold text-xs shadow'
          : 'py-2 rounded-xl bg-slate-950 text-slate-300 border border-slate-700 font-bold text-xs';
        b2.textContent = '🔋 Khóa K → 2 (Phóng điện)';
        b1.addEventListener('click', () => { vlabParams.rcSwitch = 1; vlabParams.rcClock = 0; renderVlabControls(); });
        b2.addEventListener('click', () => { vlabParams.rcSwitch = 2; vlabParams.rcClock = 0; renderVlabControls(); });
        swRow.appendChild(b1); swRow.appendChild(b2);
        box.appendChild(swRow);
        box.appendChild(makeSliderRow('Điện trở R', 'rcR', 0.5, 3.0, 0.5, 'kΩ'));
        box.appendChild(makeSliderRow('Điện dung tụ C', 'rcC', 500, 2000, 250, 'µF'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>τ</i> = <i>R</i>·<i>C</i> &nbsp;|&nbsp; <i>U</i><sub>nạp</sub> = <i>E</i>(1 − <i>e</i><sup>−<i>t</i>/<i>τ</i></sup>)</div>`;
      } else if (activeVlabId === 'v_archimedes') {
        box.appendChild(makeSliderRow('KLR vật ρ_vật', 'archRhoObj', 300, 2500, 100, 'kg/m³'));
        box.appendChild(makeSliderRow('KLR chất lỏng ρ_lỏng', 'archRhoLiq', 700, 1400, 50, 'kg/m³'));
        box.appendChild(makeSliderRow('Thể tích vật V', 'archVol', 1.0, 5.0, 0.5, 'dm³'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>F</i><sub>A</sub> = <i>d</i>·<i>V</i><sub>chìm</sub> = <i>ρ</i><sub>lỏng</sub><i>gV</i><sub>chìm</sub></div>`;
      } else if (activeVlabId === 'v_lever') {
        box.appendChild(makeSliderRow('Lực bên trái F₁', 'levF1', 10, 100, 5, 'N'));
        box.appendChild(makeSliderRow('Cánh tay đòn d₁', 'levD1', 0.5, 3.0, 0.25, 'm'));
        box.appendChild(makeSliderRow('Lực bên phải F₂', 'levF2', 10, 100, 5, 'N'));
        box.appendChild(makeSliderRow('Cánh tay đòn d₂', 'levD2', 0.5, 3.0, 0.25, 'm'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>M</i><sub>1</sub> = <i>F</i><sub>1</sub><i>d</i><sub>1</sub> &nbsp;?&nbsp; <i>M</i><sub>2</sub> = <i>F</i><sub>2</sub><i>d</i><sub>2</sub></div>`;
      } else if (activeVlabId === 'v_projectile') {
        box.appendChild(makeSliderRow('Vận tốc đầu v₀', 'projV0', 10, 40, 1, 'm/s'));
        box.appendChild(makeSliderRow('Góc ném α', 'projAng', 0, 80, 5, '°'));
        box.appendChild(makeSliderRow('Độ cao ban đầu h₀', 'projH0', 0, 30, 2, 'm'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>x</i> = (<i>v</i><sub>0</sub>cos<i>α</i>)<i>t</i> &nbsp;|&nbsp; <i>y</i> = <i>h</i><sub>0</sub> + (<i>v</i><sub>0</sub>sin<i>α</i>)<i>t</i> − ½<i>gt</i>²</div>`;
      } else if (activeVlabId === 'v_ideal_gas') {
        box.appendChild(makeSliderRow('Thể tích xi-lanh V', 'gasV', 1.5, 8.0, 0.5, 'lít'));
        box.appendChild(makeSliderRow('Nhiệt độ tuyệt đối T', 'gasT', 200, 600, 20, 'K'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>p</i>·<i>V</i> = <i>n</i>·<i>R</i>·<i>T</i> &nbsp; (<i>n</i> = 0,2 mol)</div>`;
      } else if (activeVlabId === 'v_faraday') {
        box.appendChild(makeSliderRow('Tốc độ nam châm', 'farSpeed', 0, 5, 0.5, 'x'));
        box.appendChild(makeSliderRow('Số vòng cuộn dây N', 'farTurns', 3, 12, 1, 'vòng'));
        fBox.innerHTML = `<div class="math-expr justify-center">|<i>e</i><sub>c</sub>| = <i>N</i> · |Δ<i>Φ</i> / Δ<i>t</i>|</div>`;
      } else if (activeVlabId === 'v_radioactive') {
        box.appendChild(makeSliderRow('Chu kì bán rã T', 'radHalfLife', 2, 10, 1, 's'));
        const resetBtn = document.createElement('button');
        resetBtn.type = 'button';
        resetBtn.className = 'w-full py-2 rounded-xl bg-amber-500 text-slate-950 font-extrabold text-xs shadow';
        resetBtn.textContent = '🔄 Bắt đầu lại mẫu 100 hạt nhân';
        resetBtn.addEventListener('click', () => { vlabParams.radClock = 0; updateVlabReadouts(); });
        box.appendChild(resetBtn);
        fBox.innerHTML = `<div class="math-expr justify-center"><i>N</i>(<i>t</i>) = <i>N</i><sub>0</sub> · 2<sup>−<i>t</i>/<i>T</i></sup></div>`;
      } else if (activeVlabId === 'v_density') {
        box.appendChild(makeSliderRow('Khối lượng mẫu m', 'densityMass', 50, 500, 10, 'g'));
        box.appendChild(makeSliderRow('Thể tích mẫu V', 'densityVol', 20, 200, 5, 'cm³'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>ρ</i> = <span class="math-frac"><span class="math-num"><i>m</i></span><span class="math-den"><i>V</i></span></span> &nbsp;|&nbsp; đơn vị: g/cm³</div>`;
      } else if (activeVlabId === 'v_sound_vibration') {
        box.appendChild(makeSliderRow('Biên độ dao động', 'soundAmp', 5, 60, 5, '%'));
        box.appendChild(makeSliderRow('Tần số âm f', 'soundFreq', 100, 1000, 50, 'Hz'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>T</i> = <span class="math-frac"><span class="math-num">1</span><span class="math-den"><i>f</i></span></span> &nbsp;|&nbsp; <i>λ</i> = <span class="math-frac"><span class="math-num"><i>v</i></span><span class="math-den"><i>f</i></span></span> &nbsp;(<i>v</i> ≈ 340 m/s)</div>`;
      } else if (activeVlabId === 'v_liquid_pressure') {
        box.appendChild(makeSliderRow('Khối lượng riêng ρ', 'liquidRho', 700, 1300, 50, 'kg/m³'));
        box.appendChild(makeSliderRow('Độ sâu h', 'liquidDepth', 0.5, 5, 0.5, 'm'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>p</i> = <i>ρgh</i> &nbsp;|&nbsp; <i>g</i> ≈ 10 m/s²</div>`;
      } else if (activeVlabId === 'v_series_parallel') {
        box.appendChild(makeSelectRow('Cách mắc', 'circuitMode', [
          ['series', 'Nối tiếp'],
          ['parallel', 'Song song']
        ], () => renderVlabControls()));
        box.appendChild(makeSliderRow('Hiệu điện thế nguồn U', 'circuitVoltage', 3, 12, 1, 'V'));
        box.appendChild(makeSliderRow('Điện trở R₁', 'circuitR1', 2, 20, 1, 'Ω'));
        box.appendChild(makeSliderRow('Điện trở R₂', 'circuitR2', 2, 20, 1, 'Ω'));
        fBox.innerHTML = vlabParams.circuitMode === 'series'
          ? `<div class="math-expr justify-center"><i>R</i><sub>tđ</sub> = <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> &nbsp;|&nbsp; <i>I</i> = <span class="math-frac"><span class="math-num"><i>U</i></span><span class="math-den"><i>R</i><sub>tđ</sub></span></span></div>`
          : `<div class="math-expr justify-center"><span class="math-frac"><span class="math-num">1</span><span class="math-den"><i>R</i><sub>tđ</sub></span></span> = <span class="math-frac"><span class="math-num">1</span><span class="math-den"><i>R</i><sub>1</sub></span></span> + <span class="math-frac"><span class="math-num">1</span><span class="math-den"><i>R</i><sub>2</sub></span></span></div>`;
      } else if (activeVlabId === 'v_newton2') {
        box.appendChild(makeSliderRow('Lực kéo tổng hợp F', 'newtonForce', 1, 20, 1, 'N'));
        box.appendChild(makeSliderRow('Khối lượng xe m', 'newtonMass', 0.5, 5, 0.5, 'kg'));
        fBox.innerHTML = `<div class="math-expr justify-center">Σ<i>F</i> = <i>ma</i> &nbsp;|&nbsp; <i>a</i> = <span class="math-frac"><span class="math-num"><i>F</i></span><span class="math-den"><i>m</i></span></span> &nbsp;(bỏ qua ma sát)</div>`;
      } else if (activeVlabId === 'v_doppler') {
        box.appendChild(makeSliderRow('Tần số nguồn f', 'dopFreq', 200, 1000, 50, 'Hz'));
        box.appendChild(makeSliderRow('Tốc độ nguồn tiến về người nghe', 'dopSourceSpeed', 0, 100, 5, 'm/s'));
        box.appendChild(makeSliderRow('Tốc độ người nghe tiến về nguồn', 'dopObserverSpeed', 0, 30, 2.5, 'm/s'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>f'</i> = <i>f</i>·<span class="math-frac"><span class="math-num"><i>v</i> + <i>v</i><sub>o</sub></span><span class="math-den"><i>v</i> − <i>v</i><sub>s</sub></span></span> &nbsp;(<i>v</i> ≈ 340 m/s)</div>`;
      } else if (activeVlabId === 'v_photoelectric') {
        box.appendChild(makeSliderRow('Bước sóng ánh sáng λ', 'photoLambda', 200, 700, 10, 'nm'));
        box.appendChild(makeSliderRow('Công thoát kim loại A', 'photoWorkFn', 1.5, 4, 0.1, 'eV'));
        box.appendChild(makeSliderRow('Cường độ ánh sáng', 'photoIntensity', 0, 100, 10, '%'));
        fBox.innerHTML = `<div class="math-expr justify-center"><i>ε</i> = <span class="math-frac"><span class="math-num">1240</span><span class="math-den"><i>λ</i> (nm)</span></span> &nbsp;|&nbsp; <i>W</i><sub>đ max</sub> = <i>ε</i> − <i>A</i></div>`;
      }
      updateVlabReadouts();
    }

    function updateVlabReadouts() {
      const box = document.getElementById('vlabReadouts');
      let cards = [];
      if (activeVlabId === 'g11_shm_graphs') {
        const A_m = vlabParams.shmA / 100;
        const w = vlabParams.shmOmega;
        const m = vlabParams.shmM;
        const T = (2 * Math.PI) / w;
        const vmax = w * vlabParams.shmA; // cm/s
        const amax = w * w * A_m; // m/s^2
        const W = 0.5 * m * w * w * A_m * A_m; // J
        cards = [
          ['Chu kì T', `${T.toFixed(2)} s`, 'text-sky-300'],
          ['v_max = ωA', `${vmax.toFixed(1)} cm/s`, 'text-emerald-400'],
          ['a_max = ω²A', `${amax.toFixed(2)} m/s²`, 'text-rose-400'],
          ['Cơ năng W', `${(W * 1000).toFixed(1)} mJ`, 'text-amber-300']
        ];
      } else if (activeVlabId === 'optics') {
        if (vlabParams.opticsMode === 'refraction') {
          const sinR = (vlabParams.refN1 / vlabParams.refN2) * Math.sin(vlabParams.refI * Math.PI / 180);
          const tir = Math.abs(sinR) > 1;
          const rDeg = tir ? 'PXTP!' : `${(Math.asin(sinR) * 180 / Math.PI).toFixed(1)}°`;
          cards = [
            ['Chiết suất n₁', vlabParams.refN1.toFixed(2), 'text-sky-300'],
            ['Chiết suất n₂', vlabParams.refN2.toFixed(2), 'text-emerald-400'],
            ['Góc tới i', `${vlabParams.refI}°`, 'text-amber-300'],
            ['Góc khúc xạ r', rDeg, tir ? 'text-rose-400' : 'text-violet-300']
          ];
        } else if (vlabParams.opticsMode === 'mirror') {
          cards = [
            ['Khoảng cách AH', `${vlabParams.optD} cm`, 'text-sky-300'],
            ["Khoảng cách ảnh A'H", `${vlabParams.optD} cm`, 'text-emerald-400'],
            ["Chiều cao A'B'", `${vlabParams.optH} cm`, 'text-amber-300'],
            ['Tính chất ảnh', 'Ảnh ảo, cùng chiều', 'text-violet-300']
          ];
        } else {
          const f = vlabParams.opticsMode === 'converging' ? vlabParams.optF : -vlabParams.optF;
          const d = vlabParams.optD;
          const dp = Math.abs(d - f) < 0.05 ? Infinity : (d * f) / (d - f);
          const k = !isFinite(dp) ? Infinity : -dp / d;
          cards = [
            ['Vị trí vật d', `${d.toFixed(1)} cm`, 'text-sky-300'],
            ['Tiêu cự f', `${f.toFixed(1)} cm`, 'text-amber-300'],
            ["Vị trí ảnh d'", isFinite(dp) ? `${dp.toFixed(1)} cm` : '∞ (ở vô cực)', dp < 0 ? 'text-violet-300' : 'text-emerald-400'],
            ['Độ phóng đại k', isFinite(k) ? k.toFixed(2) : '∞', k < 0 ? 'text-rose-300' : 'text-emerald-300']
          ];
        }
      } else if (activeVlabId === 'vector_circle') {
        const rad = vlabParams.vcPhiDeg * Math.PI / 180;
        const x = vlabParams.vcA * Math.cos(rad);
        cards = [
          ['Biên độ A', `${vlabParams.vcA} cm`, 'text-sky-300'],
          ['Pha φ (độ)', `${Math.round(vlabParams.vcPhiDeg)}°`, 'text-amber-300'],
          ['Pha φ (rad)', `${(rad / Math.PI).toFixed(2)}π`, 'text-violet-300'],
          ['Li độ x = A·cosφ', `${x.toFixed(2)} cm`, 'text-emerald-400']
        ];
      } else if (activeVlabId === 'ch3_coulomb') {
        const names = { dipole: 'Trái dấu (+/−)', same: 'Cùng dấu (+/+)', pos: 'Đ.tích dương (+)', neg: 'Đ.tích âm (−)', plates: '2 bản phẳng', magnet: 'Nam châm N−S' };
        cards = [
          ['Cấu hình', names[vlabParams.fieldMode] || '', 'text-sky-300'],
          ['Số đường sức', `${vlabParams.fieldCount}`, 'text-amber-300'],
          ['Đặc điểm', vlabParams.fieldMode === 'magnet' ? 'Đường cong kín' : 'Không khép kín', 'text-emerald-400'],
          ['Chiều đường sức', vlabParams.fieldMode === 'magnet' ? 'Ra Bắc vào Nam' : 'Ra (+) vào (−)', 'text-violet-300']
        ];
      } else if (activeVlabId === 'free_body') {
        const activeList = forceTypes.filter(([key])=>vlabParams.fbForces[key]).map(row=>row[2]);
        cards = [
          ['Số lực đang vẽ', `${activeList.length} lực`, 'text-emerald-400'],
          ['Các lực', activeList.join(', ') || 'Chưa chọn', 'text-sky-300'],
          ['Định luật II Newton', '<b>F</b><sub>hl</sub> = m<b>a</b>', 'text-amber-300'],
          ['Cân bằng', 'Σ<b>F</b> = <b>0</b>', 'text-violet-300']
        ];
      } else if (activeVlabId === 'ch1_spring') {
        const w = Math.sqrt(vlabParams.k / vlabParams.m);
        const T = (2 * Math.PI) / w;
        const vmax = w * vlabParams.amp;
        const W = 0.5 * vlabParams.k * Math.pow(vlabParams.amp / 100, 2);
        cards = [
          ['Tần số góc ω', `${w.toFixed(1)} rad/s`, 'text-emerald-400'],
          ['Chu kì T', `${T.toFixed(2)} s`, 'text-sky-300'],
          ['v_max', `${vmax.toFixed(1)} cm/s`, 'text-amber-300'],
          ['Cơ năng W', `${(W * 1000).toFixed(1)} mJ`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'ch2_wave') {
        const v = (vlabParams.wLambda * vlabParams.wFreq).toFixed(0);
        const T = (1 / vlabParams.wFreq).toFixed(2);
        cards = [
          ['Chiều truyền', vlabParams.wDir === 1 ? 'Trái → Phải' : 'Phải → Trái', 'text-amber-300'],
          ['Chu kì T', `${T} s`, 'text-sky-300'],
          ['Tốc độ v', `${v} px/s`, 'text-emerald-400'],
          ['Quy tắc M', 'Sườn trước LÊN', 'text-violet-300']
        ];
      } else if (activeVlabId === 'ch2_young') {
        const lamUm = vlabParams.lambdaNm / 1000;
        const iMm = (lamUm * vlabParams.distD) / vlabParams.slitA;
        cards = [
          ['Khoảng vân i', `${iMm.toFixed(2)} mm`, 'text-emerald-400'],
          ['Vân sáng bậc 2', `${(2 * iMm).toFixed(2)} mm`, 'text-sky-300'],
          ['Vân tối thứ 1', `${(0.5 * iMm).toFixed(2)} mm`, 'text-amber-300'],
          ['Bước sóng λ', `${vlabParams.lambdaNm} nm`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'ch4_ohm') {
        const I = vlabParams.emf / (vlabParams.rOut + vlabParams.rIn);
        const U = vlabParams.emf - I * vlabParams.rIn;
        const P = vlabParams.rOut * I * I;
        const H = (vlabParams.rOut / (vlabParams.rOut + vlabParams.rIn)) * 100;
        const isPmax = Math.abs(vlabParams.rOut - vlabParams.rIn) < 0.01;
        cards = [
          ['Cường độ I', `${I.toFixed(2)} A`, 'text-sky-300'],
          ['Hiệu điện thế U', `${U.toFixed(2)} V`, 'text-emerald-400'],
          ['Công suất P', `${P.toFixed(1)} W${isPmax ? ' (MAX!)' : ''}`, isPmax ? 'text-amber-300' : 'text-violet-300'],
          ['Hiệu suất H', `${H.toFixed(0)}%`, 'text-rose-300']
        ];
      } else if (activeVlabId === 'v_water_inter') {
        const vWater = 30; // cm/s
        const lam = vWater / vlabParams.wiFreq;
        const maxK = Math.floor(vlabParams.wiDist / lam);
        const numMax = 2 * maxK + 1;
        cards = [
          ['Tốc độ v', '30 cm/s', 'text-sky-300'],
          ['Bước sóng λ', `${lam.toFixed(2)} cm`, 'text-emerald-400'],
          ['S₁S₂', `${vlabParams.wiDist} cm`, 'text-amber-300'],
          ['Số cực đại S₁S₂', `${numMax} đường`, 'text-rose-300']
        ];
      } else if (activeVlabId === 'v_resonance') {
        const f = vlabParams.resFreq, f0 = 1.0, g = vlabParams.resDamp;
        const A = 1.4 / Math.sqrt(Math.pow(f0 * f0 - f * f, 2) + Math.pow(g * f, 2));
        const isRes = Math.abs(f - f0) < 0.06;
        cards = [
          ['Tần số ngoại lực f', `${f.toFixed(2)} Hz`, 'text-sky-300'],
          ['Tần số riêng f₀', '1.00 Hz', 'text-amber-300'],
          ['Biên độ A', `${Math.min(12, A).toFixed(1)} cm`, isRes ? 'text-rose-400' : 'text-emerald-400'],
          ['Trạng thái', isRes ? '🔥 CỘNG HƯỞNG!' : 'Cưỡng bức', isRes ? 'text-amber-300' : 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_standing') {
        const kB = Math.max(1, Math.round(vlabParams.stFreq / 5));
        const lam = (2 * vlabParams.stLen) / kB;
        cards = [
          ['Số bó sóng (bụng)', `${kB} bụng`, 'text-emerald-400'],
          ['Số nút sóng', `${kB + 1} nút`, 'text-sky-300'],
          ['Bước sóng λ', `${lam.toFixed(2)} m`, 'text-amber-300'],
          ['Chiều dài dây L', `${vlabParams.stLen} m`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_sound_tube') {
        const lamCm = (34000 / vlabParams.sndFreq); // v = 340 m/s = 34000 cm/s
        const n1 = lamCm / 4, n2 = 3 * lamCm / 4;
        const d1 = Math.abs(vlabParams.sndL - n1), d2 = Math.abs(vlabParams.sndL - n2);
        const loud = Math.max(Math.exp(-(d1 * d1) / 14), Math.exp(-(d2 * d2) / 14));
        cards = [
          ['Vị trí pít-tông L', `${vlabParams.sndL} cm`, 'text-sky-300'],
          ['Bước sóng λ', `${lamCm.toFixed(1)} cm`, 'text-amber-300'],
          ['Độ to âm', `${Math.round(loud * 100)}%`, loud > 0.85 ? 'text-rose-400' : 'text-emerald-400'],
          ['Cộng hưởng 1 & 2', `${n1.toFixed(0)} & ${n2.toFixed(0)} cm`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_rc_cap') {
        const tau = (vlabParams.rcR * 1000) * (vlabParams.rcC * 1e-6); // seconds
        const t = Math.min(14, vlabParams.rcClock);
        const E = 6.0;
        const U = vlabParams.rcSwitch === 1 ? E * (1 - Math.exp(-t / tau)) : E * Math.exp(-t / tau);
        const I = (E / vlabParams.rcR) * Math.exp(-t / tau) * (vlabParams.rcSwitch === 1 ? 1 : -1);
        cards = [
          ['Chế độ khóa K', vlabParams.rcSwitch === 1 ? 'Đang NẠP điện' : 'Đang PHÓNG điện', vlabParams.rcSwitch === 1 ? 'text-emerald-400' : 'text-rose-400'],
          ['Hằng số τ = RC', `${tau.toFixed(2)} s`, 'text-amber-300'],
          ['Hiệu điện thế U', `${U.toFixed(2)} V`, 'text-sky-300'],
          ['Dòng điện I', `${I.toFixed(2)} mA`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_archimedes') {
        const g = 10;
        const Vm3 = vlabParams.archVol / 1000;
        const P = vlabParams.archRhoObj * Vm3 * g;
        const subRatio = Math.min(1, vlabParams.archRhoObj / vlabParams.archRhoLiq);
        const FA = vlabParams.archRhoLiq * (Vm3 * subRatio) * g;
        const state = vlabParams.archRhoObj < vlabParams.archRhoLiq ? 'NỔI trên mặt' : (vlabParams.archRhoObj === vlabParams.archRhoLiq ? 'LƠ LỬNG' : 'CHÌM xuống đáy');
        cards = [
          ['Trạng thái', state, vlabParams.archRhoObj <= vlabParams.archRhoLiq ? 'text-emerald-400' : 'text-rose-400'],
          ['Trọng lượng P', `${P.toFixed(1)} N`, 'text-amber-300'],
          ['Lực đẩy FA', `${FA.toFixed(1)} N`, 'text-sky-300'],
          ['Tỉ lệ chìm', `${Math.round(subRatio * 100)}%`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_lever') {
        const M1 = vlabParams.levF1 * vlabParams.levD1;
        const M2 = vlabParams.levF2 * vlabParams.levD2;
        const diff = M1 - M2;
        const st = Math.abs(diff) < 0.1 ? '✅ CÂN BẰNG' : (diff > 0 ? '↙ Nghiêng Trái' : '↘ Nghiêng Phải');
        cards = [
          ['Trạng thái', st, Math.abs(diff) < 0.1 ? 'text-emerald-400' : 'text-amber-300'],
          ['Moment trái M₁', `${M1.toFixed(1)} N·m`, 'text-sky-300'],
          ['Moment phải M₂', `${M2.toFixed(1)} N·m`, 'text-rose-300'],
          ['Chênh lệch ΔM', `${Math.abs(diff).toFixed(1)} N·m`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_projectile') {
        const g = 10;
        const rad = vlabParams.projAng * Math.PI / 180;
        const vx = vlabParams.projV0 * Math.cos(rad);
        const vy = vlabParams.projV0 * Math.sin(rad);
        const tTotal = (vy + Math.sqrt(vy * vy + 2 * g * vlabParams.projH0)) / g;
        const range = vx * tTotal;
        const hMax = vlabParams.projH0 + (vy * vy) / (2 * g);
        cards = [
          ['Thời gian bay t', `${tTotal.toFixed(2)} s`, 'text-sky-300'],
          ['Tầm bay xa L', `${range.toFixed(1)} m`, 'text-emerald-400'],
          ['Độ cao cực đại H', `${hMax.toFixed(1)} m`, 'text-amber-300'],
          ['Vận tốc ngang vx', `${vx.toFixed(1)} m/s`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_ideal_gas') {
        const n = 0.2, R = 0.082; // atm·L/(mol·K)
        const pAtm = (n * R * vlabParams.gasT) / vlabParams.gasV;
        const pKpa = pAtm * 101.3;
        cards = [
          ['Áp suất p (atm)', `${pAtm.toFixed(2)} atm`, 'text-rose-400'],
          ['Áp suất p (kPa)', `${pKpa.toFixed(0)} kPa`, 'text-amber-300'],
          ['Tích p·V', `${(pAtm * vlabParams.gasV).toFixed(2)} atm·L`, 'text-sky-300'],
          ['Nhiệt độ °C', `${(vlabParams.gasT - 273).toFixed(0)} °C`, 'text-emerald-400']
        ];
      } else if (activeVlabId === 'v_faraday') {
        const eMax = vlabParams.farSpeed * vlabParams.farTurns * 0.45;
        cards = [
          ['Tốc độ biến thiên', vlabParams.farSpeed === 0 ? 'Đứng yên (0)' : `${vlabParams.farSpeed.toFixed(1)}x`, 'text-sky-300'],
          ['Số vòng dây N', `${vlabParams.farTurns} vòng`, 'text-amber-300'],
          ['Suất ĐĐ cực đại', `${eMax.toFixed(2)} V`, 'text-emerald-400'],
          ['Trạng thái đèn', vlabParams.farSpeed > 0 ? '💡 Sáng nhấp nháy' : '⚫ Tắt (ΔΦ = 0)', vlabParams.farSpeed > 0 ? 'text-yellow-300' : 'text-slate-400']
        ];
      } else if (activeVlabId === 'v_radioactive') {
        const t = vlabParams.radClock;
        const T = vlabParams.radHalfLife;
        const remain = 100 * Math.pow(2, -t / T);
        const decayed = 100 - remain;
        cards = [
          ['Thời gian t', `${t.toFixed(1)} s`, 'text-sky-300'],
          ['Hạt còn lại N', `${remain.toFixed(1)}%`, 'text-emerald-400'],
          ['Đã phân rã ΔN', `${decayed.toFixed(1)}%`, 'text-rose-400'],
          ['Số chu kì t/T', `${(t / T).toFixed(2)} T`, 'text-amber-300']
        ];
      } else if (activeVlabId === 'v_density') {
        const rho = vlabParams.densityMass / vlabParams.densityVol;
        const state = rho < 1 ? 'Nhẹ hơn nước • nổi' : (rho > 1 ? 'Nặng hơn nước • chìm' : 'Bằng nước • lơ lửng');
        cards = [
          ['Khối lượng m', `${vlabParams.densityMass} g`, 'text-sky-300'],
          ['Thể tích V', `${vlabParams.densityVol} cm³`, 'text-amber-300'],
          ['Khối lượng riêng ρ', `${rho.toFixed(2)} g/cm³`, 'text-emerald-400'],
          ['So với nước', state, rho <= 1 ? 'text-violet-300' : 'text-rose-300']
        ];
      } else if (activeVlabId === 'v_sound_vibration') {
        const f = vlabParams.soundFreq;
        const pitch = f < 250 ? 'Âm trầm' : (f >= 700 ? 'Âm cao' : 'Âm trung');
        cards = [
          ['Tần số f', `${f} Hz`, 'text-sky-300'],
          ['Chu kì T', `${(1000 / f).toFixed(2)} ms`, 'text-amber-300'],
          ['Bước sóng λ', `${(340 / f).toFixed(2)} m`, 'text-emerald-400'],
          ['Cảm nhận', `${pitch} • ${vlabParams.soundAmp}% biên độ`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_liquid_pressure') {
        const pressurePa = vlabParams.liquidRho * 10 * vlabParams.liquidDepth;
        cards = [
          ['Khối lượng riêng ρ', `${vlabParams.liquidRho} kg/m³`, 'text-sky-300'],
          ['Độ sâu h', `${vlabParams.liquidDepth.toFixed(1)} m`, 'text-amber-300'],
          ['Áp suất dư p', `${(pressurePa / 1000).toFixed(1)} kPa`, 'text-rose-300'],
          ['Lực trên 1 cm²', `${(pressurePa / 10000).toFixed(2)} N`, 'text-emerald-400']
        ];
      } else if (activeVlabId === 'v_series_parallel') {
        const r1 = vlabParams.circuitR1, r2 = vlabParams.circuitR2;
        const isSeries = vlabParams.circuitMode === 'series';
        const req = isSeries ? r1 + r2 : (r1 * r2) / (r1 + r2);
        const totalI = vlabParams.circuitVoltage / req;
        cards = [
          ['Cách mắc', isSeries ? 'Nối tiếp' : 'Song song', 'text-sky-300'],
          ['Điện trở tương đương', `${req.toFixed(2)} Ω`, 'text-amber-300'],
          ['Dòng mạch chính', `${totalI.toFixed(2)} A`, 'text-emerald-400'],
          [isSeries ? 'Dòng qua R₁, R₂' : 'Dòng nhánh I₁ / I₂', isSeries ? `${totalI.toFixed(2)} A (như nhau)` : `${(vlabParams.circuitVoltage / r1).toFixed(2)} / ${(vlabParams.circuitVoltage / r2).toFixed(2)} A`, 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_newton2') {
        const acceleration = vlabParams.newtonForce / vlabParams.newtonMass;
        cards = [
          ['Lực tổng hợp F', `${vlabParams.newtonForce} N`, 'text-sky-300'],
          ['Khối lượng m', `${vlabParams.newtonMass.toFixed(1)} kg`, 'text-amber-300'],
          ['Gia tốc a = F/m', `${acceleration.toFixed(2)} m/s²`, 'text-emerald-400'],
          ['Trạng thái', 'Chuyển động nhanh dần', 'text-violet-300']
        ];
      } else if (activeVlabId === 'v_doppler') {
        const f = vlabParams.dopFreq, vs = vlabParams.dopSourceSpeed, vo = vlabParams.dopObserverSpeed;
        const soundSpeed = 340;
        const fFront = f * (soundSpeed + vo) / (soundSpeed - vs);
        const fBehind = f * (soundSpeed - vo) / (soundSpeed + vs);
        cards = [
          ['Tần số nguồn f', `${f} Hz`, 'text-sky-300'],
          ['Nghe phía trước', `${fFront.toFixed(0)} Hz`, 'text-rose-300'],
          ['Nghe phía sau', `${fBehind.toFixed(0)} Hz`, 'text-emerald-400'],
          ['Độ lệch phía trước', `+${(fFront - f).toFixed(0)} Hz`, 'text-amber-300']
        ];
      } else if (activeVlabId === 'v_photoelectric') {
        const photonEnergy = 1240 / vlabParams.photoLambda;
        const kineticEnergy = Math.max(0, photonEnergy - vlabParams.photoWorkFn);
        const emitted = kineticEnergy > 0;
        cards = [
          ['Năng lượng photon ε', `${photonEnergy.toFixed(2)} eV`, 'text-sky-300'],
          ['Công thoát A', `${vlabParams.photoWorkFn.toFixed(1)} eV`, 'text-amber-300'],
          ['Electron bật ra?', emitted ? 'Có • phát quang điện' : 'Không • photon chưa đủ năng lượng', emitted ? 'text-emerald-400' : 'text-rose-300'],
          ['Wđ max / U_h', emitted ? `${kineticEnergy.toFixed(2)} eV / ${kineticEnergy.toFixed(2)} V` : '0 eV / 0 V', 'text-violet-300']
        ];
      }
      const markup=cards.map(([name,value])=>'<div><small>'+name+'</small><strong>'+value+'</strong></div>').join('');
      if (markup!==box.lastMarkup) { box.innerHTML=markup;box.lastMarkup=markup; }
    }

    function startVlabLoop() {
      stopVlabAnim();
      const canvas = document.getElementById('vlabCanvas');
      const ctx = canvas.getContext('2d');
      const W = 520, H = 270;
      ctx.setTransform(2,0,0,2,0,0);
      let previous=0;
      function tick(now=performance.now()) {
        if (lab.classList.contains('hidden'))return;
        const elapsed=previous?Math.min(50,now-previous):1000/60;
        if(elapsed<15.7){vlabAnimId=requestAnimationFrame(tick);return;}
        previous=now;
        const dt=elapsed*.06;
        ctx.clearRect(0, 0, W, H);
        ctx.save();
        vlabTime += 0.03*dt;

        if (activeVlabId === 'g11_shm_graphs') {
          const A_cm = vlabParams.shmA;
          const A_m = A_cm / 100;
          const w = vlabParams.shmOmega;
          const phi = vlabParams.shmPhiDeg * Math.PI / 180;
          const m = vlabParams.shmM;
          const tCur = vlabTime * 0.7;

          // Layout: left waveform area, right energy bar chart
          const gX = 40, gW = 328, gTop = 26, gH = 212;
          const midY = gTop + gH / 2;
          const ampPx = 68;

          // Background grid
          ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
          ctx.fillRect(gX, gTop, gW, gH);
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.16)';
          ctx.lineWidth = 1;
          for (let i = 0; i <= 4; i++) {
            const gy = gTop + (gH / 4) * i;
            ctx.beginPath(); ctx.moveTo(gX, gy); ctx.lineTo(gX + gW, gy); ctx.stroke();
          }
          // Time axis
          ctx.strokeStyle = 'rgba(226, 232, 240, 0.45)';
          ctx.lineWidth = 1.4;
          ctx.beginPath(); ctx.moveTo(gX, midY); ctx.lineTo(gX + gW, midY); ctx.stroke();

          // Draw 3 normalized waveforms: x(t), v(t), a(t) over 2.5 s window
          const tWin = 2.5;
          const plotWave = (fn, color, lw) => {
            ctx.strokeStyle = color; ctx.lineWidth = lw;
            ctx.beginPath();
            for (let px = 0; px <= gW; px += 2) {
              const tt = tCur + (px / gW) * tWin;
              const val = fn(tt);
              const py = midY - val * ampPx;
              if (px === 0) ctx.moveTo(gX + px, py); else ctx.lineTo(gX + px, py);
            }
            ctx.stroke();
          };
          plotWave((tt) => Math.cos(w * tt + phi), '#38bdf8', 2.4);            // x(t)
          plotWave((tt) => -Math.sin(w * tt + phi), '#10b981', 2.0);           // v(t)
          plotWave((tt) => -Math.cos(w * tt + phi), '#f43f5e', 1.7);           // a(t)

          // Current cursor at tCur (left edge marker)
          const xNorm = Math.cos(w * tCur + phi);
          const vNorm = -Math.sin(w * tCur + phi);
          const aNorm = -xNorm;
          const dotAt = (yNorm, col) => {
            ctx.fillStyle = col;
            ctx.beginPath(); ctx.arc(gX + 2, midY - yNorm * ampPx, 4.5, 0, Math.PI * 2); ctx.fill();
          };
          dotAt(xNorm, '#38bdf8');
          dotAt(vNorm, '#10b981');
          dotAt(aNorm, '#f43f5e');

          // Legend
          ctx.font = 'bold 11px sans-serif';
          ctx.fillStyle = '#38bdf8'; ctx.fillText('● x(t) li độ', gX + 8, 17);
          ctx.fillStyle = '#10b981'; ctx.fillText('● v(t) vận tốc', gX + 94, 17);
          ctx.fillStyle = '#f43f5e'; ctx.fillText('● a(t) gia tốc', gX + 196, 17);
          ctx.fillStyle = '#94a3b8'; ctx.font = '10px sans-serif';
          ctx.fillText('Chuẩn hóa', 4, midY - 4);
          ctx.fillText('t (s) →', gX + gW - 34, gTop + gH + 16);

          // Energy conservation panel (right side)
          const eX = 386, eW = 120, eTop = 26, eH = 212;
          ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
          ctx.fillRect(eX, eTop, eW, eH);
          ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 11px sans-serif';
          ctx.fillText('Năng lượng (mJ)', eX + 12, 17);

          const W_tot = 0.5 * m * w * w * A_m * A_m;
          const Wt_frac = xNorm * xNorm;
          const Wd_frac = 1 - Wt_frac;
          const barBase = eTop + eH - 28;
          const barMaxH = 148;
          const drawBar = (bx, frac, col, lbl, valMj) => {
            const bh = Math.max(2, frac * barMaxH);
            ctx.fillStyle = col;
            ctx.fillRect(bx, barBase - bh, 26, bh);
            ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 10px sans-serif';
            ctx.fillText(lbl, bx + 4, barBase + 13);
            ctx.fillStyle = col; ctx.font = '10px sans-serif';
            ctx.fillText(valMj.toFixed(1), bx + 1, barBase - bh - 5);
          };
          drawBar(eX + 12, Wd_frac, '#10b981', 'Wđ', W_tot * Wd_frac * 1000);
          drawBar(eX + 47, Wt_frac, '#38bdf8', 'Wt', W_tot * Wt_frac * 1000);
          drawBar(eX + 82, 1.0, '#f59e0b', 'W', W_tot * 1000);
        } else if (activeVlabId === 'optics') {
          const cy = H * 0.54, ox = W * 0.5, scale = 7.2;
          if (vlabParams.opticsMode === 'refraction') {
            // Interface + Normal
            ctx.fillStyle = 'rgba(56, 189, 248, 0.12)'; ctx.fillRect(0, cy, W, H - cy);
            ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
            ctx.beginPath(); ctx.moveTo(16, cy); ctx.lineTo(W - 16, cy); ctx.stroke();
            ctx.setLineDash([5, 5]); ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(ox, 16); ctx.lineTo(ox, H - 16); ctx.stroke(); ctx.setLineDash([]);
            const iRad = vlabParams.refI * Math.PI / 180;
            const len = 115;
            const sx = ox - len * Math.sin(iRad), sy = cy - len * Math.cos(iRad);
            drawArrow(ctx, sx, sy, ox, cy, '#f43f5e', 2.6, 8);
            const sinR = (vlabParams.refN1 / vlabParams.refN2) * Math.sin(iRad);
            if (Math.abs(sinR) <= 1) {
              const rRad = Math.asin(sinR);
              const rx = ox + len * Math.sin(rRad), ry = cy + len * Math.cos(rRad);
              drawArrow(ctx, ox, cy, rx, ry, '#fbbf24', 2.6, 8);
              // faint reflected ray
              ctx.strokeStyle = 'rgba(244, 63, 94, 0.25)'; ctx.lineWidth = 1.5;
              ctx.beginPath(); ctx.moveTo(ox, cy); ctx.lineTo(ox + len * Math.sin(iRad), sy); ctx.stroke();
            } else {
              // Total internal reflection
              drawArrow(ctx, ox, cy, ox + len * Math.sin(iRad), sy, '#fb7185', 3, 9);
              ctx.fillStyle = '#fda4af'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif'; ctx.fillText('Phản xạ toàn phần!', ox + 16, cy - 20);
            }
            ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif';
            ctx.fillText(`n₁ = ${vlabParams.refN1.toFixed(2)}`, W - 82, cy - 12);
            ctx.fillText(`n₂ = ${vlabParams.refN2.toFixed(2)}`, W - 82, cy + 20);
            ctx.fillText('N', ox + 6, 26); ctx.fillText('I', ox - 14, cy + 15);
          } else if (vlabParams.opticsMode === 'mirror') {
            const mx = W * 0.56;
            // Mirror
            ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4;
            ctx.beginPath(); ctx.moveTo(mx, 24); ctx.lineTo(mx, H - 24); ctx.stroke();
            for (let y = 28; y < H - 28; y += 12) {
              ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.2;
              ctx.beginPath(); ctx.moveTo(mx, y); ctx.lineTo(mx + 10, y + 8); ctx.stroke();
            }
            // Principal line
            ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.2;
            ctx.beginPath(); ctx.moveTo(20, cy); ctx.lineTo(W - 20, cy); ctx.stroke();
            const dPx = vlabParams.optD * 6.5;
            const hPx = vlabParams.optH * 11;
            const ax = mx - dPx, apx = mx + dPx;
            drawArrow(ctx, ax, cy, ax, cy - hPx, '#38bdf8', 3, 8);
            ctx.setLineDash([5, 4]);
            drawArrow(ctx, apx, cy, apx, cy - hPx, '#c084fc', 3, 8);
            ctx.setLineDash([]);
            // Rays
            ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 1.6;
            ctx.beginPath(); ctx.moveTo(ax, cy - hPx); ctx.lineTo(mx, cy); ctx.lineTo(ax, cy + hPx); ctx.stroke();
            ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(244,63,94,0.5)';
            ctx.beginPath(); ctx.moveTo(mx, cy); ctx.lineTo(apx, cy - hPx); ctx.stroke(); ctx.setLineDash([]);
            ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif';
            ctx.fillText('A', ax - 4, cy + 16); ctx.fillText('B', ax - 4, cy - hPx - 8);
            ctx.fillText("A'", apx - 4, cy + 16); ctx.fillText("B'", apx - 4, cy - hPx - 8);
          } else {
            // Converging or Diverging Lens
            const isConv = vlabParams.opticsMode === 'converging';
            const f = isConv ? vlabParams.optF : -vlabParams.optF;
            const d = vlabParams.optD;
            const dp = Math.abs(d - f) < 0.05 ? 999 : (d * f) / (d - f);
            const k = -dp / d;
            // Optical axis
            ctx.strokeStyle = '#64748b'; ctx.lineWidth = 1.4;
            ctx.beginPath(); ctx.moveTo(14, cy); ctx.lineTo(W - 14, cy); ctx.stroke();
            // Lens vertical line + arrowheads
            ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
            ctx.beginPath(); ctx.moveTo(ox, 22); ctx.lineTo(ox, H - 22); ctx.stroke();
            if (isConv) {
              drawArrow(ctx, ox, 40, ox, 18, '#38bdf8', 3, 10);
              drawArrow(ctx, ox, H - 40, ox, H - 18, '#38bdf8', 3, 10);
            } else {
              drawArrow(ctx, ox, 18, ox, 32, '#38bdf8', 3, 8);
              drawArrow(ctx, ox, H - 18, ox, H - 32, '#38bdf8', 3, 8);
            }
            // Focal points F, F'
            const fPx = Math.abs(f) * scale;
            const fx1 = ox - fPx, fx2 = ox + fPx;
            [fx1, fx2].forEach((fx, idx) => {
              ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(fx, cy, 4, 0, Math.PI * 2); ctx.fill();
              ctx.fillStyle = '#fde68a'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif';
              const lbl = isConv ? (idx === 0 ? 'F' : "F'") : (idx === 0 ? "F'" : 'F');
              ctx.fillText(lbl, fx - 5, cy + 18);
            });
            // Object AB
            const ax = ox - d * scale, hPx = vlabParams.optH * 10;
            drawArrow(ctx, ax, cy, ax, cy - hPx, '#38bdf8', 3, 8);
            ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif';
            ctx.fillText('A', ax - 4, cy + 16); ctx.fillText('B', ax - 4, cy - hPx - 8);
            // Image A'B'
            if (Math.abs(dp) < 120) {
              const apx = ox + dp * scale;
              const hpPx = hPx * k;
              const isVirt = dp < 0;
              if (isVirt) ctx.setLineDash([5, 4]);
              drawArrow(ctx, apx, cy, apx, cy - hpPx, '#c084fc', 3, 8);
              ctx.setLineDash([]);
              // Ray 1: parallel -> through F'
              ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 1.6;
              ctx.beginPath(); ctx.moveTo(ax, cy - hPx); ctx.lineTo(ox, cy - hPx);
              const fTargetX = isConv ? fx2 : fx1;
              const slope1 = (cy - (cy - hPx)) / (fTargetX - ox);
              ctx.lineTo(W - 14, (cy - hPx) + slope1 * (W - 14 - ox));
              ctx.stroke();
              // Ray 2: through O straight
              ctx.strokeStyle = '#fb923c'; ctx.lineWidth = 1.6;
              const slope2 = (cy - (cy - hPx)) / (ox - ax);
              ctx.beginPath(); ctx.moveTo(ax, cy - hPx); ctx.lineTo(W - 14, (cy - hPx) + slope2 * (W - 14 - ax)); ctx.stroke();
              if (isVirt) {
                ctx.setLineDash([4, 4]); ctx.strokeStyle = 'rgba(244,63,94,0.5)';
                ctx.beginPath(); ctx.moveTo(ox, cy - hPx); ctx.lineTo(apx, cy - hpPx); ctx.stroke(); ctx.setLineDash([]);
              }
              ctx.fillStyle = '#e9d5ff'; ctx.fillText("A'", apx - 5, cy + (hpPx > 0 ? 16 : -8));
            }
          }
        } else if (activeVlabId === 'vector_circle') {
          if (vlabParams.vcAutoSpin) {
            vlabParams.vcPhiDeg = ((vlabParams.vcPhiDeg + 1.5*dt + 180) % 360) - 180;
            updateVlabReadouts();
          }
          const cx = W * 0.44, cy = H * 0.52, R = vlabParams.vcA * 12;
          const rad = vlabParams.vcPhiDeg * Math.PI / 180;
          // Axes
          drawArrow(ctx, 24, cy, W - 24, cy, '#64748b', 1.5, 7);
          drawArrow(ctx, cx, H - 20, cx, 20, '#64748b', 1.5, 7);
          // Circle
          ctx.setLineDash([5, 4]); ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 1.6;
          ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke(); ctx.setLineDash([]);
          // Vector & projection
          const vx = cx + R * Math.cos(rad), vy = cy - R * Math.sin(rad);
          drawArrow(ctx, cx, cy, vx, vy, '#38bdf8', 3, 9);
          ctx.setLineDash([4, 4]); ctx.strokeStyle = '#34d399'; ctx.lineWidth = 1.8;
          ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(vx, cy); ctx.stroke(); ctx.setLineDash([]);
          ctx.fillStyle = '#34d399'; ctx.beginPath(); ctx.arc(vx, cy, 5.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif';
          ctx.fillText(`+A (${vlabParams.vcA})`, cx + R + 6, cy + 16);
          ctx.fillText(`−A`, cx - R - 22, cy + 16);
          ctx.fillText(`x = ${(vlabParams.vcA * Math.cos(rad)).toFixed(2)}`, vx - 18, cy + 20);
        } else if (activeVlabId === 'ch3_coulomb') {
          const cy = H / 2, mode = vlabParams.fieldMode, nL = vlabParams.fieldCount;
          if (mode === 'plates') {
            ctx.fillStyle = '#f43f5e'; ctx.fillRect(110, 34, 10, H - 68);
            ctx.fillStyle = '#38bdf8'; ctx.fillRect(W - 120, 34, 10, H - 68);
            for (let i = 0; i < nL; i++) {
              const y = 46 + (i * (H - 92)) / Math.max(1, nL - 1);
              drawArrow(ctx, 130, y, W - 130, y, '#fb923c', 1.8, 7);
            }
            ctx.fillStyle = '#fda4af'; ctx.font = 'bold 14px "Be Vietnam Pro", sans-serif'; ctx.fillText('+Q', 80, cy + 5);
            ctx.fillStyle = '#7dd3fc'; ctx.fillText('−Q', W - 102, cy + 5);
          } else if (mode === 'magnet') {
            ctx.fillStyle = '#ef4444'; ctx.fillRect(W / 2 - 75, cy - 22, 75, 44);
            ctx.fillStyle = '#3b82f6'; ctx.fillRect(W / 2, cy - 22, 75, 44);
            ctx.fillStyle = '#fff'; ctx.font = 'bold 18px "Be Vietnam Pro", sans-serif';
            ctx.fillText('N', W / 2 - 46, cy + 6); ctx.fillText('S', W / 2 + 32, cy + 6);
            const rings = Math.max(2, Math.floor(nL / 3));
            for (let i = 1; i <= rings; i++) {
              const hOff = 36 + i * 24;
              ctx.strokeStyle = 'rgba(251, 146, 60, 0.7)'; ctx.lineWidth = 1.6;
              ctx.beginPath(); ctx.moveTo(W / 2 - 75, cy - 10); ctx.bezierCurveTo(W / 2 - 140, cy - hOff, W / 2 + 140, cy - hOff, W / 2 + 75, cy - 10); ctx.stroke();
              ctx.beginPath(); ctx.moveTo(W / 2 - 75, cy + 10); ctx.bezierCurveTo(W / 2 - 140, cy + hOff, W / 2 + 140, cy + hOff, W / 2 + 75, cy + 10); ctx.stroke();
            }
          } else if (mode === 'pos' || mode === 'neg') {
            const cx = W / 2;
            for (let i = 0; i < nL; i++) {
              const ang = (2 * Math.PI * i) / nL;
              const r1 = 22, r2 = 116;
              const x1 = cx + r1 * Math.cos(ang), y1 = cy + r1 * Math.sin(ang);
              const x2 = cx + r2 * Math.cos(ang), y2 = cy + r2 * Math.sin(ang);
              if (mode === 'pos') drawArrow(ctx, x1, y1, x2, y2, '#fb923c', 1.8, 7);
              else drawArrow(ctx, x2, y2, x1, y1, '#fb923c', 1.8, 7);
            }
            ctx.fillStyle = mode === 'pos' ? '#ef4444' : '#3b82f6';
            ctx.beginPath(); ctx.arc(cx, cy, 18, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fff'; ctx.font = 'bold 20px "Be Vietnam Pro", sans-serif';
            ctx.fillText(mode === 'pos' ? '+' : '−', cx - 6, cy + 7);
          } else {
            const x1 = W * 0.34, x2 = W * 0.66;
            const isDipole = mode === 'dipole';
            const half = Math.max(2, Math.floor(nL / 2));
            for (let i = -half; i <= half; i++) {
              const off = i * 24;
              ctx.strokeStyle = 'rgba(251, 146, 60, 0.72)'; ctx.lineWidth = 1.6;
              ctx.beginPath();
              if (isDipole) {
                ctx.moveTo(x1, cy); ctx.quadraticCurveTo(W / 2, cy + off * 1.9, x2, cy);
              } else {
                ctx.moveTo(x1, cy); ctx.quadraticCurveTo(W / 2 - 20, cy + off * 2.1, W / 2 - 14, off >= 0 ? H - 10 : 10);
                ctx.moveTo(x2, cy); ctx.quadraticCurveTo(W / 2 + 20, cy + off * 2.1, W / 2 + 14, off >= 0 ? H - 10 : 10);
              }
              ctx.stroke();
            }
            ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(x1, cy, 16, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = isDipole ? '#3b82f6' : '#ef4444'; ctx.beginPath(); ctx.arc(x2, cy, 16, 0, Math.PI * 2); ctx.fill();
            ctx.fillStyle = '#fff'; ctx.font = 'bold 18px "Be Vietnam Pro", sans-serif';
            ctx.fillText('+', x1 - 5, cy + 6); ctx.fillText(isDipole ? '−' : '+', x2 - 5, cy + 6);
          }
        } else if (activeVlabId === 'free_body') {
          drawFreeBody(ctx,W,H);
        } else if (activeVlabId === 'ch1_spring') {
          const w = Math.sqrt(vlabParams.k / vlabParams.m) * 0.28;
          const pxAmp = vlabParams.amp * 6.2;
          const xDisp = pxAmp * Math.cos(w * vlabTime);
          const cy = 78, bx = 185 + xDisp;
          ctx.strokeStyle = '#64748b'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(30, cy - 30); ctx.lineTo(30, cy + 30); ctx.stroke();
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(30, cy);
          for (let i = 1; i <= 12; i++) {
            const sx = 30 + ((bx - 48) * i) / 12;
            const sy = cy + (i === 12 ? 0 : (i % 2 === 0 ? -14 : 14));
            ctx.lineTo(sx, sy);
          }
          ctx.stroke();
          ctx.fillStyle = '#10b981'; ctx.fillRect(bx - 18, cy - 18, 36, 36);
          ctx.fillStyle = '#052e16'; ctx.font = 'bold 13px "Be Vietnam Pro", sans-serif'; ctx.fillText('m', bx - 5, cy + 5);
          const gy = 200;
          ctx.strokeStyle = '#475569'; ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(30, gy); ctx.lineTo(W - 24, gy); ctx.stroke();
          ctx.strokeStyle = '#34d399'; ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let px = 0; px <= W - 64; px += 3) {
            const yy = gy - (pxAmp * 0.72) * Math.cos(w * (vlabTime - px * 0.015));
            if (px === 0) ctx.moveTo(36 + px, yy); else ctx.lineTo(36 + px, yy);
          }
          ctx.stroke();
        } else if (activeVlabId === 'ch2_wave') {
          const cy = H * 0.55;
          const kWave = (2 * Math.PI) / vlabParams.wLambda;
          const omega = 2 * Math.PI * vlabParams.wFreq;
          drawArrow(ctx, 24, cy, W - 18, cy, '#64748b', 1.5, 7);
          drawArrow(ctx, 36, H - 24, 36, 36, '#64748b', 1.5, 7);
          if (vlabParams.wDir === 1) {
            drawArrow(ctx, W * 0.36, 22, W * 0.64, 22, '#fbbf24', 3, 9);
            ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif'; ctx.fillText('Chiều truyền sóng v', W * 0.66, 26);
          } else {
            drawArrow(ctx, W * 0.64, 22, W * 0.36, 22, '#fbbf24', 3, 9);
            ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif'; ctx.fillText('Chiều truyền sóng v', W * 0.1, 26);
          }
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
          ctx.beginPath();
          for (let x = 36; x <= W - 26; x += 3) {
            const phase = omega * vlabTime - vlabParams.wDir * kWave * (x - 36);
            const y = cy - vlabParams.wAmp * Math.sin(phase);
            if (x === 36) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
          const mx = 240, mPhase = omega * vlabTime - vlabParams.wDir * kWave * (mx - 36);
          const my = cy - vlabParams.wAmp * Math.sin(mPhase), vy = -Math.cos(mPhase);
          drawArrow(ctx, mx, my, mx, my + (vy < 0 ? -38 : 38), vy < 0 ? '#34d399' : '#fb7185', 3, 9);
          ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(mx, my, 7, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fef08a'; ctx.font = 'bold 13px "Be Vietnam Pro", sans-serif';
          ctx.fillText(`M (${vy < 0 ? 'LÊN ↑' : 'XUỐNG ↓'})`, mx + 12, my - 10);
        } else if (activeVlabId === 'ch2_young') {
          const col = wavelengthToRgb(vlabParams.lambdaNm);
          const iMm = ((vlabParams.lambdaNm / 1000) * vlabParams.distD) / vlabParams.slitA;
          const slitSep = 16 + vlabParams.slitA * 10;
          const s1y = H / 2 - slitSep / 2, s2y = H / 2 + slitSep / 2;
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(78, 16); ctx.lineTo(78, s1y - 4); ctx.moveTo(78, s1y + 4); ctx.lineTo(78, s2y - 4); ctx.moveTo(78, s2y + 4); ctx.lineTo(78, H - 16); ctx.stroke();
          [s1y, s2y].forEach(sy => {
            for (let r = (vlabTime * 45) % 24; r < 290; r += 24) {
              ctx.strokeStyle = col; ctx.globalAlpha = Math.max(0.06, 0.45 - r / 340); ctx.lineWidth = 1.5;
              ctx.beginPath(); ctx.arc(78, sy, r, -Math.PI / 2.5, Math.PI / 2.5); ctx.stroke();
            }
          });
          ctx.globalAlpha = 1;
          const screenX = 370, iPx = Math.max(12, Math.min(54, iMm * 22));
          ctx.fillStyle = '#020617'; ctx.fillRect(screenX, 16, 128, H - 32);
          for (let y = 18; y < H - 18; y += 2) {
            ctx.fillStyle = col; ctx.globalAlpha = Math.pow(Math.cos((Math.PI * (y - H / 2)) / iPx), 2);
            ctx.fillRect(screenX + 2, y, 124, 2);
          }
          ctx.globalAlpha = 1;
        } else if (activeVlabId === 'ch4_ohm') {
          const I = vlabParams.emf / (vlabParams.rOut + vlabParams.rIn);
          const P = vlabParams.rOut * I * I;
          const l = 76, r = W - 76, top = 56, bot = H - 56;
          ctx.strokeStyle = '#64748b'; ctx.lineWidth = 3; ctx.strokeRect(l, top, r - l, bot - top);
          const glow = Math.min(1, P / 25);
          ctx.fillStyle = `rgba(251, 191, 36, ${0.12 + glow * 0.55})`;
          ctx.beginPath(); ctx.arc(W / 2, top, 24 + glow * 16, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#1e293b'; ctx.fillRect(W / 2 - 36, top - 13, 72, 26);
          ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 2; ctx.strokeRect(W / 2 - 36, top - 13, 72, 26);
          ctx.fillStyle = '#fef08a'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif'; ctx.fillText(`R = ${vlabParams.rOut}Ω`, W / 2 - 26, top + 4);
          ctx.fillStyle = '#0f172a'; ctx.fillRect(W / 2 - 22, bot - 14, 44, 28);
          ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(W / 2 - 8, bot - 16); ctx.lineTo(W / 2 - 8, bot + 16); ctx.stroke();
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(W / 2 + 8, bot - 9); ctx.lineTo(W / 2 + 8, bot + 9); ctx.stroke();
          const perim = 2 * ((r - l) + (bot - top)), speed = Math.min(260, 25 + I * 38);
          for (let i = 0; i < 16; i++) {
            const d = (vlabTime * speed + i * (perim / 16)) % perim;
            const wLen = r - l, hLen = bot - top;
            let ex = l, ey = top;
            if (d < wLen) { ex = l + d; ey = top; }
            else if (d < wLen + hLen) { ex = r; ey = top + (d - wLen); }
            else if (d < 2 * wLen + hLen) { ex = r - (d - wLen - hLen); ey = bot; }
            else { ex = l; ey = bot - (d - 2 * wLen - hLen); }
            ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(ex, ey, 4.2, 0, Math.PI * 2); ctx.fill();
          }
        } else if (activeVlabId === 'v_water_inter') {
          // 2D Water Ripple Interference Tank (fast 5px grid)
          const tankX = 16, tankY = 14, tankW = W - 32, tankH = H - 28;
          const lamPx = (30 / vlabParams.wiFreq) * 26;
          const distPx = vlabParams.wiDist * 26;
          const s1x = W / 2 - distPx / 2, s2x = W / 2 + distPx / 2, sy = 76;
          const kW = (2 * Math.PI) / lamPx;
          const step = 6;
          for (let y = tankY; y < tankY + tankH; y += step) {
            for (let x = tankX; x < tankX + tankW; x += step) {
              const r1 = Math.hypot(x - s1x, y - sy);
              const r2 = Math.hypot(x - s2x, y - sy);
              const val = Math.sin(kW * r1 - vlabTime * 4) + Math.sin(kW * r2 - vlabTime * 4);
              const b = Math.round(135 + val * 52);
              ctx.fillStyle = `rgb(${Math.max(25, b - 65)}, ${Math.max(60, b - 15)}, ${Math.min(255, b + 45)})`;
              ctx.fillRect(x, y, step, step);
            }
          }
          // Hyperbolic antinodal lines (k = -2..2)
          if (vlabParams.wiShowHyper) {
            const maxK = Math.min(3, Math.floor(vlabParams.wiDist / (30 / vlabParams.wiFreq)));
            ctx.strokeStyle = 'rgba(244, 63, 94, 0.85)';
            ctx.setLineDash([5, 4]); ctx.lineWidth = 1.6;
            for (let k = -maxK; k <= maxK; k++) {
              ctx.beginPath();
              if (k === 0) {
                ctx.moveTo(W / 2, tankY); ctx.lineTo(W / 2, tankY + tankH);
              } else {
                const aH = (k * lamPx) / 2;
                const cH = distPx / 2;
                const bH = Math.sqrt(Math.max(1, cH * cH - aH * aH));
                for (let dy = -60; dy <= tankH - 60; dy += 6) {
                  const hx = W / 2 + aH * Math.sqrt(1 + (dy * dy) / (bH * bH));
                  if (dy === -60) ctx.moveTo(hx, sy + dy); else ctx.lineTo(hx, sy + dy);
                }
              }
              ctx.stroke();
            }
            ctx.setLineDash([]);
          }
          // Sources S1, S2
          [s1x, s2x].forEach((sx, idx) => {
            ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(sx, sy, 6, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 2; ctx.stroke();
            ctx.fillStyle = '#fef08a'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif'; ctx.fillText(idx === 0 ? 'S₁' : 'S₂', sx - 8, sy - 10);
          });
        } else if (activeVlabId === 'v_resonance') {
          const f = vlabParams.resFreq, f0 = 1.0, g = vlabParams.resDamp;
          const A = Math.min(11.5, 1.4 / Math.sqrt(Math.pow(f0 * f0 - f * f, 2) + Math.pow(g * f, 2)));
          // Left: Motor + vertical spring + mass + ruler
          const mx = 105, topY = 30;
          ctx.fillStyle = '#38bdf8'; ctx.beginPath(); ctx.arc(mx, topY, 12, 0, Math.PI * 2); ctx.fill();
          const crankY = topY + 7 * Math.sin(vlabTime * f * 4.5);
          const massY = 148 + (A * 5.2) * Math.sin(vlabTime * f * 4.5);
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(mx, crankY);
          for (let i = 1; i <= 10; i++) {
            const sy = crankY + ((massY - 18 - crankY) * i) / 10;
            ctx.lineTo(mx + (i === 10 ? 0 : (i % 2 === 0 ? -10 : 10)), sy);
          }
          ctx.stroke();
          ctx.fillStyle = '#10b981'; ctx.fillRect(mx - 18, massY - 18, 36, 36);
          // Ruler
          ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(154, 70); ctx.lineTo(154, 230); ctx.stroke();
          ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(mx + 18, massY); ctx.lineTo(154, massY); ctx.stroke();
          // Right: Live Resonance Curve A(f)
          const gx0 = 225, gy0 = 225, gw = 265, gh = 175;
          drawArrow(ctx, gx0, gy0, gx0 + gw, gy0, '#94a3b8', 1.5, 7);
          drawArrow(ctx, gx0, gy0, gx0, gy0 - gh, '#94a3b8', 1.5, 7);
          ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 11px "Be Vietnam Pro", sans-serif';
          ctx.fillText('A (cm)', gx0 - 16, gy0 - gh - 6); ctx.fillText('f (Hz)', gx0 + gw - 20, gy0 + 16);
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let ff = 0.2; ff <= 2.0; ff += 0.03) {
            const aa = Math.min(12, 1.4 / Math.sqrt(Math.pow(1 - ff * ff, 2) + Math.pow(g * ff, 2)));
            const px = gx0 + ((ff / 2.1) * (gw - 15));
            const py = gy0 - (aa / 12.5) * (gh - 15);
            if (ff === 0.2) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          // Current dot on curve
          const curX = gx0 + ((f / 2.1) * (gw - 15));
          const curY = gy0 - (A / 12.5) * (gh - 15);
          ctx.fillStyle = '#f43f5e'; ctx.beginPath(); ctx.arc(curX, curY, 6, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke();
        } else if (activeVlabId === 'v_standing') {
          const xStart = 95, xEnd = W - 75, cy = H * 0.48;
          const kB = Math.max(1, Math.round(vlabParams.stFreq / 5));
          // Vibrator box left
          ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
          ctx.fillRect(30, cy - 26, 60, 52); ctx.strokeRect(30, cy - 26, 60, 52);
          ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 11px "Be Vietnam Pro", sans-serif'; ctx.fillText('Cần rung', 36, cy + 4);
          // Pulley & weight right
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(xEnd, cy + 8, 10, 0, Math.PI * 2); ctx.stroke();
          ctx.beginPath(); ctx.moveTo(xEnd + 10, cy + 8); ctx.lineTo(xEnd + 10, cy + 78); ctx.stroke();
          ctx.fillStyle = '#64748b'; ctx.fillRect(xEnd, cy + 78, 20, 26);
          // Standing wave envelope (faint) + live vibrating string
          const Lpx = xEnd - xStart;
          const amp = 46;
          [1, -1].forEach(sign => {
            ctx.strokeStyle = 'rgba(244, 63, 94, 0.25)'; ctx.setLineDash([4, 4]); ctx.lineWidth = 1.5;
            ctx.beginPath();
            for (let i = 0; i <= Lpx; i += 3) {
              const y = cy - sign * amp * Math.sin((kB * Math.PI * i) / Lpx);
              if (i === 0) ctx.moveTo(xStart + i, y); else ctx.lineTo(xStart + i, y);
            }
            ctx.stroke();
          });
          ctx.setLineDash([]);
          const osc = Math.cos(vlabTime * 4.5);
          ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 3;
          ctx.beginPath();
          for (let i = 0; i <= Lpx; i += 3) {
            const y = cy - amp * osc * Math.sin((kB * Math.PI * i) / Lpx);
            if (i === 0) ctx.moveTo(xStart + i, y); else ctx.lineTo(xStart + i, y);
          }
          ctx.stroke();
          // Nodes dots
          for (let n = 0; n <= kB; n++) {
            const nx = xStart + (n * Lpx) / kB;
            ctx.fillStyle = '#facc15'; ctx.beginPath(); ctx.arc(nx, cy, 4.5, 0, Math.PI * 2); ctx.fill();
          }
        } else if (activeVlabId === 'v_sound_tube') {
          const tubeX = 86, tubeY = 34, tubeW = 380, tubeH = 44;
          const lamCm = 34000 / vlabParams.sndFreq;
          const n1 = lamCm / 4, n2 = 3 * lamCm / 4;
          // Speaker
          ctx.fillStyle = '#334155'; ctx.fillRect(28, tubeY + 6, 26, 32);
          ctx.beginPath(); ctx.moveTo(54, tubeY + 6); ctx.lineTo(74, tubeY - 4); ctx.lineTo(74, tubeY + tubeH + 4); ctx.lineTo(54, tubeY + 38); ctx.closePath(); ctx.fill();
          // Tube
          ctx.fillStyle = 'rgba(186, 230, 253, 0.14)'; ctx.fillRect(tubeX, tubeY, tubeW, tubeH);
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2; ctx.strokeRect(tubeX, tubeY, tubeW, tubeH);
          // Piston at sndL (2..80 cm)
          const pistX = tubeX + (vlabParams.sndL / 80) * (tubeW - 14);
          ctx.fillStyle = '#64748b'; ctx.fillRect(pistX, tubeY + 2, 12, tubeH - 4);
          ctx.fillRect(pistX + 12, tubeY + tubeH / 2 - 4, tubeX + tubeW - pistX + 16, 8);
          // Sound standing waves inside air column
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
          ctx.beginPath();
          for (let x = 0; x <= pistX - tubeX; x += 4) {
            const phase = (2 * Math.PI * x) / ((lamCm / 80) * (tubeW - 14));
            const yy = tubeY + tubeH / 2 + 12 * Math.cos(phase) * Math.sin(vlabTime * 6);
            if (x === 0) ctx.moveTo(tubeX + x, yy); else ctx.lineTo(tubeX + x, yy);
          }
          ctx.stroke();
          // Loudness Graph below
          const gx = 86, gy = 235, gw = 380, gh = 110;
          drawArrow(ctx, gx, gy, gx + gw + 10, gy, '#94a3b8', 1.5, 6);
          drawArrow(ctx, gx, gy, gx, gy - gh - 10, '#94a3b8', 1.5, 6);
          ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 11px "Be Vietnam Pro", sans-serif'; ctx.fillText('Độ to', gx - 38, gy - gh); ctx.fillText('L (cm)', gx + gw - 18, gy + 18);
          ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 2.4;
          ctx.beginPath();
          for (let L = 2; L <= 80; L += 1) {
            const d1 = Math.abs(L - n1), d2 = Math.abs(L - n2);
            const val = Math.max(Math.exp(-(d1 * d1) / 14), Math.exp(-(d2 * d2) / 14));
            const px = gx + (L / 80) * gw, py = gy - val * gh;
            if (L === 2) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          // Vertical cursor for current L
          const cxL = gx + (vlabParams.sndL / 80) * gw;
          ctx.strokeStyle = '#facc15'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(cxL, gy); ctx.lineTo(cxL, gy - gh); ctx.stroke(); ctx.setLineDash([]);
        } else if (activeVlabId === 'v_rc_cap') {
          vlabParams.rcClock = Math.min(14, vlabParams.rcClock + 0.045*dt);
          const tau = (vlabParams.rcR * 1000) * (vlabParams.rcC * 1e-6);
          const E = 6.0;
          const t = vlabParams.rcClock;
          const U = vlabParams.rcSwitch === 1 ? E * (1 - Math.exp(-t / tau)) : E * Math.exp(-t / tau);
          const I = (E / vlabParams.rcR) * Math.exp(-t / tau) * (vlabParams.rcSwitch === 1 ? 1 : -1);
          // Left: Circuit schematic (Battery 6V, Switch K, R, C, Meters)
          ctx.strokeStyle = '#f43f5e'; ctx.lineWidth = 2.2;
          ctx.strokeRect(36, 44, 200, 178);
          // Battery
          ctx.fillStyle = '#0284c7'; ctx.fillRect(20, 100, 34, 62);
          ctx.fillStyle = '#fff'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif'; ctx.fillText('6V', 28, 135);
          // Capacitor plates on right branch
          ctx.fillStyle = '#0f172a'; ctx.fillRect(220, 138, 32, 24);
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3.5;
          ctx.beginPath(); ctx.moveTo(214, 142); ctx.lineTo(258, 142); ctx.moveTo(214, 158); ctx.lineTo(258, 158); ctx.stroke();
          // Live meters
          ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 11px "Be Vietnam Pro", sans-serif';
          ctx.fillText(`U = ${U.toFixed(2)} V`, 148, 134);
          ctx.fillStyle = '#34d399'; ctx.fillText(`I = ${I.toFixed(2)} mA`, 104, 34);
          ctx.fillStyle = '#e2e8f0'; ctx.fillText(vlabParams.rcSwitch === 1 ? 'Khóa K: NẠP (1)' : 'Khóa K: PHÓNG (2)', 68, 240);
          // Right Top: U(t) graph
          const gx = 290, gw = 205, gh = 86;
          drawArrow(ctx, gx, 114, gx + gw, 114, '#94a3b8', 1.4, 6);
          drawArrow(ctx, gx, 114, gx, 22, '#94a3b8', 1.4, 6);
          ctx.fillStyle = '#38bdf8'; ctx.font = 'bold 11px "Be Vietnam Pro", sans-serif'; ctx.fillText('U (V)', gx + 6, 26);
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.4;
          ctx.beginPath();
          for (let tt = 0; tt <= t; tt += 0.2) {
            const uu = vlabParams.rcSwitch === 1 ? E * (1 - Math.exp(-tt / tau)) : E * Math.exp(-tt / tau);
            const px = gx + (tt / 14) * (gw - 12), py = 114 - (uu / 6.5) * gh;
            if (tt === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          // Right Bottom: I(t) graph
          drawArrow(ctx, gx, 200, gx + gw, 200, '#94a3b8', 1.4, 6);
          drawArrow(ctx, gx, 246, gx, 144, '#94a3b8', 1.4, 6);
          ctx.fillStyle = '#fb7185'; ctx.fillText('I (mA)', gx + 6, 150);
          ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2.4;
          ctx.beginPath();
          for (let tt = 0; tt <= t; tt += 0.2) {
            const ii = (E / vlabParams.rcR) * Math.exp(-tt / tau) * (vlabParams.rcSwitch === 1 ? 1 : -1);
            const px = gx + (tt / 14) * (gw - 12), py = 200 - (ii / 13) * 44;
            if (tt === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          if (Math.floor(vlabTime * 10) % 4 === 0) updateVlabReadouts();
        } else if (activeVlabId === 'v_archimedes') {
          const rhoO = vlabParams.archRhoObj, rhoL = vlabParams.archRhoLiq;
          const ratio = Math.min(1, rhoO / rhoL);
          const tankX = 135, tankY = 55, tankW = 230, tankH = 185;
          const baseWaterY = 120 - ratio * 16;
          // Liquid body
          ctx.fillStyle = rhoL > 1100 ? 'rgba(14,165,233,0.45)' : 'rgba(56,189,248,0.34)';
          ctx.fillRect(tankX + 3, baseWaterY, tankW - 6, tankY + tankH - baseWaterY - 3);
          // Tank walls
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(tankX, tankY); ctx.lineTo(tankX, tankY + tankH); ctx.lineTo(tankX + tankW, tankY + tankH); ctx.lineTo(tankX + tankW, tankY); ctx.stroke();
          // Block position
          const boxSize = 54;
          const bob = Math.sin(vlabTime * 2.5) * (rhoO < rhoL ? 2.5 : 0);
          let boxY;
          if (rhoO < rhoL) boxY = baseWaterY - boxSize * (1 - ratio) + bob;
          else if (rhoO === rhoL) boxY = baseWaterY + 35 + bob;
          else boxY = tankY + tankH - boxSize - 4;
          const bx = tankX + tankW / 2 - boxSize / 2;
          ctx.fillStyle = rhoO > rhoL ? '#64748b' : '#f59e0b';
          ctx.fillRect(bx, boxY, boxSize, boxSize);
          ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.strokeRect(bx, boxY, boxSize, boxSize);
          ctx.fillStyle = '#0f172a'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif'; ctx.fillText(`${rhoO}`, bx + 12, boxY + 32);
          // Force arrows P (down) and FA (up)
          const cx = bx + boxSize / 2, cy = boxY + boxSize / 2;
          drawArrow(ctx, cx - 10, cy, cx - 10, cy + 48, '#f43f5e', 2.5, 7);
          ctx.fillStyle = '#fb7185'; ctx.font = 'bold 11px "Be Vietnam Pro", sans-serif'; ctx.fillText('P', cx - 24, cy + 45);
          const faLen = Math.min(54, Math.max(16, 48 * (rhoL / rhoO) * ratio));
          drawArrow(ctx, cx + 10, cy, cx + 10, cy - faLen, '#34d399', 2.5, 7);
          ctx.fillStyle = '#34d399'; ctx.fillText('FA', cx + 18, cy - faLen + 8);
          ctx.fillStyle = '#e2e8f0'; ctx.fillText(`Mực chất lỏng: ρ = ${rhoL} kg/m³`, tankX + 20, tankY - 12);
        } else if (activeVlabId === 'v_lever') {
          const M1 = vlabParams.levF1 * vlabParams.levD1;
          const M2 = vlabParams.levF2 * vlabParams.levD2;
          const tilt = Math.max(-0.32, Math.min(0.32, (M2 - M1) / 140));
          const ox = 250, oy = 155;
          // Fulcrum triangle
          ctx.fillStyle = '#f59e0b';
          ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox - 24, oy + 58); ctx.lineTo(ox + 24, oy + 58); ctx.closePath(); ctx.fill();
          ctx.fillStyle = '#94a3b8'; ctx.fillRect(100, oy + 58, 300, 8);
          // Rotating beam
          ctx.save();
          ctx.translate(ox, oy);
          ctx.rotate(tilt);
          ctx.fillStyle = Math.abs(M1 - M2) < 0.1 ? '#10b981' : '#38bdf8';
          ctx.fillRect(-190, -7, 380, 14);
          // Scale ticks
          ctx.fillStyle = '#0f172a';
          for (let d = -3; d <= 3; d++) ctx.fillRect(d * 58 - 1, -7, 2, 14);
          // Left weight & arrow
          const x1 = -vlabParams.levD1 * 58;
          ctx.fillStyle = '#0284c7'; ctx.fillRect(x1 - 18, -36, 36, 28);
          ctx.fillStyle = '#fff'; ctx.font = 'bold 11px "Be Vietnam Pro", sans-serif'; ctx.fillText(`${vlabParams.levF1}N`, x1 - 13, -18);
          // Right weight & arrow
          const x2 = vlabParams.levD2 * 58;
          ctx.fillStyle = '#e11d48'; ctx.fillRect(x2 - 18, -36, 36, 28);
          ctx.fillStyle = '#fff'; ctx.fillText(`${vlabParams.levF2}N`, x2 - 13, -18);
          ctx.restore();
          ctx.fillStyle = Math.abs(M1 - M2) < 0.1 ? '#34d399' : '#fbbf24';
          ctx.font = 'bold 13px "Be Vietnam Pro", sans-serif';
          ctx.fillText(Math.abs(M1 - M2) < 0.1 ? '✅ ĐÒN BẨY CÂN BẰNG (F₁d₁ = F₂d₂)' : `M₁ = ${M1.toFixed(1)} N·m  vs  M₂ = ${M2.toFixed(1)} N·m`, 125, 34);
        } else if (activeVlabId === 'v_projectile') {
          const g = 10, rad = vlabParams.projAng * Math.PI / 180;
          const vx = vlabParams.projV0 * Math.cos(rad), vy = vlabParams.projV0 * Math.sin(rad);
          const tTotal = (vy + Math.sqrt(vy * vy + 2 * g * vlabParams.projH0)) / g;
          const range = Math.max(10, vx * tTotal);
          const hMax = Math.max(10, vlabParams.projH0 + (vy * vy) / (2 * g));
          const ox = 46, oy = 228, pw = 420, ph = 185;
          const scaleX = pw / Math.max(range * 1.15, 40);
          const scaleY = ph / Math.max(hMax * 1.25, 25);
          // Ground & axes
          ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(ox, oy); ctx.lineTo(ox + pw + 10, oy); ctx.moveTo(ox, oy); ctx.lineTo(ox, oy - ph - 10); ctx.stroke();
          // Parabolic path
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.5; ctx.setLineDash([5, 4]);
          ctx.beginPath();
          for (let i = 0; i <= 60; i++) {
            const tt = (i / 60) * tTotal;
            const px = ox + vx * tt * scaleX;
            const py = oy - (vlabParams.projH0 + vy * tt - 0.5 * g * tt * tt) * scaleY;
            if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke(); ctx.setLineDash([]);
          // Animated projectile ball
          const curT = (vlabTime * 1.2) % (tTotal + 0.6);
          const ct = Math.min(curT, tTotal);
          const bx = ox + vx * ct * scaleX;
          const by = oy - (vlabParams.projH0 + vy * ct - 0.5 * g * ct * ct) * scaleY;
          ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(bx, by, 7, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 11px "Be Vietnam Pro", sans-serif';
          ctx.fillText(`Tầm xa L = ${range.toFixed(1)} m`, ox + pw - 125, oy - 10);
          ctx.fillText(`H_max = ${hMax.toFixed(1)} m`, ox + 8, oy - ph + 6);
        } else if (activeVlabId === 'v_ideal_gas') {
          const V = vlabParams.gasV, T = vlabParams.gasT;
          const n = 0.2, R = 0.082;
          const pAtm = (n * R * T) / V;
          // Left: Cylinder with moving gas molecules
          const cx = 36, cy = 40, cw = 180, chMax = 190;
          const pistonY = cy + chMax - (V / 8.0) * (chMax - 20) - 16;
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
          ctx.strokeRect(cx, cy, cw, chMax);
          ctx.fillStyle = '#334155'; ctx.fillRect(cx + 2, pistonY - 12, cw - 4, 12);
          ctx.fillStyle = '#cbd5e1'; ctx.fillRect(cx + cw / 2 - 5, cy - 16, 10, pistonY - cy + 4);
          // Animated gas molecules
          const speed = Math.sqrt(T / 300) * 3.2;
          const gasTop = pistonY + 6, gasH = Math.max(18, cy + chMax - gasTop - 6);
          ctx.fillStyle = T > 420 ? '#fb7185' : (T < 260 ? '#38bdf8' : '#34d399');
          for (let i = 0; i < 24; i++) {
            const sx = (Math.sin(i * 12.7 + vlabTime * speed * (1 + (i % 3) * 0.2)) * 0.5 + 0.5) * (cw - 18) + cx + 9;
            const sy = (Math.cos(i * 7.3 + vlabTime * speed * (0.9 + (i % 4) * 0.15)) * 0.5 + 0.5) * gasH + gasTop;
            ctx.beginPath(); ctx.arc(sx, sy, 3.6, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 11px "Be Vietnam Pro", sans-serif';
          ctx.fillText(`V = ${V.toFixed(1)} L  •  T = ${T} K`, cx + 18, cy + chMax + 18);
          // Right: p-V Isotherm Hyperbola
          const gx = 268, gy = 225, gw = 205, gh = 175;
          drawArrow(ctx, gx, gy, gx + gw, gy, '#94a3b8', 1.5, 6);
          drawArrow(ctx, gx, gy, gx, gy - gh, '#94a3b8', 1.5, 6);
          ctx.fillStyle = '#cbd5e1'; ctx.fillText('p (atm)', gx + 6, gy - gh + 10); ctx.fillText('V (L)', gx + gw - 30, gy + 16);
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2.4;
          ctx.beginPath();
          for (let vv = 1.5; vv <= 8.0; vv += 0.2) {
            const pp = (n * R * T) / vv;
            const px = gx + ((vv - 1) / 7.5) * (gw - 15);
            const py = gy - Math.min(gh - 8, (pp / 6.5) * gh);
            if (vv === 1.5) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          // Current state dot
          const curX = gx + ((V - 1) / 7.5) * (gw - 15);
          const curY = gy - Math.min(gh - 8, (pAtm / 6.5) * gh);
          ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(curX, curY, 6, 0, Math.PI * 2); ctx.fill();
        } else if (activeVlabId === 'v_faraday') {
          const spd = vlabParams.farSpeed, N = vlabParams.farTurns;
          const phase = vlabTime * spd * 1.8;
          const magX = 110 + Math.sin(phase) * 70;
          const emf = Math.cos(phase) * spd * N * 0.45; // derivative of flux
          // Solenoid coil
          const coilX = 240, coilY = 125;
          ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 3;
          for (let i = 0; i < N; i++) {
            ctx.beginPath(); ctx.ellipse(coilX + i * 11, coilY, 9, 40, 0, 0, Math.PI * 2); ctx.stroke();
          }
          // Moving bar magnet
          ctx.fillStyle = '#ef4444'; ctx.fillRect(magX, coilY - 16, 46, 32);
          ctx.fillStyle = '#3b82f6'; ctx.fillRect(magX - 46, coilY - 16, 46, 32);
          ctx.fillStyle = '#fff'; ctx.font = 'bold 13px "Be Vietnam Pro", sans-serif';
          ctx.fillText('N', magX + 18, coilY + 5); ctx.fillText('S', magX - 28, coilY + 5);
          // Galvanometer dial at top right
          const gx = 425, gy = 95, gr = 42;
          ctx.fillStyle = '#1e293b'; ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 2; ctx.stroke();
          const ang = -Math.PI / 2 + Math.max(-1.1, Math.min(1.1, emf / 10));
          ctx.strokeStyle = '#fb7185'; ctx.lineWidth = 2.5;
          ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + Math.cos(ang) * 32, gy + Math.sin(ang) * 32); ctx.stroke();
          ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 11px "Be Vietnam Pro", sans-serif'; ctx.fillText('Điện kế G', gx - 28, gy + gr + 16);
          // Bulb glow proportional to |emf|
          const glow = Math.min(1, Math.abs(emf) / 8);
          ctx.fillStyle = `rgba(250,204,21,${0.15 + glow * 0.85})`;
          ctx.beginPath(); ctx.arc(425, 195, 18, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#fde047'; ctx.stroke();
          ctx.fillStyle = '#e2e8f0'; ctx.fillText(`e_c = ${emf.toFixed(2)} V`, 390, 232);
        } else if (activeVlabId === 'v_radioactive') {
          vlabParams.radClock = Math.min(vlabParams.radHalfLife * 4, vlabParams.radClock + 0.035*dt);
          const T = vlabParams.radHalfLife, t = vlabParams.radClock;
          const remainFrac = Math.pow(2, -t / T);
          const remainCount = Math.round(remainFrac * 100);
          // Left: 10x10 grid of nuclei (deterministic pseudo-random decay order)
          for (let i = 0; i < 100; i++) {
            const col = i % 10, row = Math.floor(i / 10);
            const rank = (i * 37 + 13) % 100;
            const alive = rank < remainCount;
            ctx.fillStyle = alive ? '#10b981' : '#475569';
            ctx.beginPath(); ctx.arc(38 + col * 18, 42 + row * 18, 6.5, 0, Math.PI * 2); ctx.fill();
          }
          ctx.fillStyle = '#34d399'; ctx.font = 'bold 11px "Be Vietnam Pro", sans-serif'; ctx.fillText(`Còn lại: ${remainCount}/100 hạt`, 45, 235);
          // Right: Exponential decay curve N(t)
          const gx = 258, gy = 220, gw = 215, gh = 170;
          drawArrow(ctx, gx, gy, gx + gw, gy, '#94a3b8', 1.5, 6);
          drawArrow(ctx, gx, gy, gx, gy - gh, '#94a3b8', 1.5, 6);
          ctx.fillStyle = '#cbd5e1'; ctx.fillText('N (%)', gx + 6, gy - gh + 10); ctx.fillText('t (s)', gx + gw - 25, gy + 16);
          ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 2.5;
          ctx.beginPath();
          for (let tt = 0; tt <= t; tt += 0.15) {
            const px = gx + (tt / (T * 4)) * (gw - 15);
            const py = gy - Math.pow(2, -tt / T) * (gh - 12);
            if (tt === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.stroke();
          if (Math.floor(vlabTime * 10) % 4 === 0) updateVlabReadouts();
        } else if (activeVlabId === 'v_density') {
          const rho = vlabParams.densityMass / vlabParams.densityVol;
          const scaleY = 192;
          ctx.fillStyle = '#334155'; ctx.fillRect(46, scaleY, 150, 12);
          ctx.fillStyle = '#64748b'; ctx.fillRect(95, 78, 52, 112);
          ctx.fillStyle = '#94a3b8'; ctx.fillRect(84, 74, 74, 7);
          ctx.fillStyle = '#f59e0b'; ctx.fillRect(102, 91, 38, 38);
          ctx.fillStyle = '#0f172a'; ctx.font = 'bold 11px "Be Vietnam Pro", sans-serif'; ctx.fillText(`${vlabParams.densityMass} g`, 106, 115);
          ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif'; ctx.fillText('CÂN ĐO KHỐI LƯỢNG', 36, 226);
          const bx = 310, by = 52, bw = 136, bh = 170;
          ctx.fillStyle = 'rgba(56,189,248,0.28)'; ctx.fillRect(bx + 4, by + 72, bw - 8, bh - 76);
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3; ctx.strokeRect(bx, by, bw, bh);
          for (let i = 0; i < 7; i++) {
            const ty = by + 84 + i * 16;
            ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 1;
            ctx.beginPath(); ctx.moveTo(bx + 5, ty); ctx.lineTo(bx + (i % 2 ? 22 : 32), ty); ctx.stroke();
          }
          ctx.fillStyle = rho <= 1 ? '#34d399' : '#f59e0b';
          const sampleY = rho <= 1 ? by + 52 : by + 132;
          ctx.fillRect(bx + 49, sampleY, 38, 38);
          ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif';
          ctx.fillText('ỐNG ĐONG • MẪU VẬT', 282, 244);
          ctx.fillStyle = '#7dd3fc'; ctx.fillText(`V = ${vlabParams.densityVol} cm³`, bx + 24, by + bh + 20);
          ctx.fillStyle = rho <= 1 ? '#34d399' : '#fbbf24';
          ctx.fillText(rho <= 1 ? 'Vật nổi (ρ < ρ nước)' : 'Vật chìm (ρ > ρ nước)', 322, 30);
        } else if (activeVlabId === 'v_sound_vibration') {
          const cy = 140, amplitude = vlabParams.soundAmp * 0.65;
          const cycles = 1.5 + (vlabParams.soundFreq / 1000) * 5;
          ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.arc(56, cy, 34, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#0f172a'; ctx.beginPath(); ctx.arc(56, cy, 12, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#64748b'; ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(20, 200); ctx.lineTo(W - 20, 200); ctx.stroke();
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 3;
          ctx.beginPath();
          for (let x = 105; x <= W - 24; x += 2) {
            const phase = ((x - 105) / (W - 130)) * cycles * Math.PI * 2 - vlabTime * 4;
            const y = cy - amplitude * Math.sin(phase);
            if (x === 105) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.stroke();
          ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif';
          ctx.fillText(`${vlabParams.soundFreq} Hz • ${vlabParams.soundAmp}% biên độ`, 156, 228);
          for (let i = 0; i < 3; i++) {
            const radius = 48 + ((vlabTime * 30 + i * 28) % 86);
            ctx.strokeStyle = `rgba(56,189,248,${Math.max(0.12, 0.55 - radius / 240)})`;
            ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(56, cy, radius, -0.75, 0.75); ctx.stroke();
          }
        } else if (activeVlabId === 'v_liquid_pressure') {
          const tankX = 96, tankY = 28, tankW = 212, tankH = 220;
          ctx.fillStyle = 'rgba(14,165,233,0.32)'; ctx.fillRect(tankX + 4, tankY + 8, tankW - 8, tankH - 12);
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3; ctx.strokeRect(tankX, tankY, tankW, tankH);
          ctx.fillStyle = '#7dd3fc'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif'; ctx.fillText(`ρ = ${vlabParams.liquidRho} kg/m³`, tankX + 28, tankY + 22);
          const pointY = tankY + 30 + (vlabParams.liquidDepth / 5) * 160;
          const centerY = tankY + 30;
          ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(tankX + 92, pointY, 7, 0, Math.PI * 2); ctx.fill();
          ctx.strokeStyle = '#fbbf24'; ctx.setLineDash([4, 4]); ctx.beginPath(); ctx.moveTo(tankX + 101, pointY); ctx.lineTo(400, pointY); ctx.stroke(); ctx.setLineDash([]);
          const arrowLen = 20 + vlabParams.liquidDepth * 10;
          for (let i = 0; i < 3; i++) {
            const y = pointY - 18 + i * 18;
            drawArrow(ctx, tankX + tankW + 12, y, tankX + tankW + 12 + arrowLen, y, '#fb7185', 2.2, 7);
          }
          ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif';
          ctx.fillText(`h = ${vlabParams.liquidDepth.toFixed(1)} m`, 330, Math.max(34, pointY - 8));
          ctx.fillStyle = '#fda4af'; ctx.fillText(`p = ${(vlabParams.liquidRho * 10 * vlabParams.liquidDepth / 1000).toFixed(1)} kPa`, 330, Math.min(H - 16, pointY + 28));
          ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.moveTo(tankX - 18, centerY); ctx.lineTo(tankX - 18, pointY); ctx.stroke();
          drawArrow(ctx, tankX - 18, centerY, tankX - 18, pointY, '#38bdf8', 1.5, 6);
        } else if (activeVlabId === 'v_series_parallel') {
          const top = 60, bottom = 218, left = 74, right = 456;
          ctx.strokeStyle = '#94a3b8'; ctx.lineWidth = 3;
          ctx.beginPath();
          if (vlabParams.circuitMode === 'series') {
            ctx.moveTo(left, bottom); ctx.lineTo(left, top); ctx.lineTo(172, top);
            ctx.moveTo(228, top); ctx.lineTo(292, top);
            ctx.moveTo(348, top); ctx.lineTo(right, top); ctx.lineTo(right, bottom); ctx.lineTo(left, bottom);
          } else {
            ctx.moveTo(left, bottom); ctx.lineTo(left, top); ctx.lineTo(178, top);
            ctx.moveTo(left, bottom); ctx.lineTo(178, bottom);
            ctx.moveTo(right, top); ctx.lineTo(right, bottom);
            ctx.moveTo(234, top); ctx.lineTo(234, bottom);
            ctx.moveTo(400, top); ctx.lineTo(400, bottom);
            ctx.moveTo(234, top); ctx.lineTo(right, top);
            ctx.moveTo(234, bottom); ctx.lineTo(right, bottom);
          }
          ctx.stroke();
          ctx.strokeStyle = '#fbbf24'; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.moveTo(left - 8, 128); ctx.lineTo(left + 8, 128); ctx.moveTo(left - 14, 150); ctx.lineTo(left + 14, 150); ctx.stroke();
          ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif'; ctx.fillText(`${vlabParams.circuitVoltage} V`, 30, 116);
          const drawResistor = (x, y, label, value) => {
            ctx.fillStyle = '#1e293b'; ctx.strokeStyle = '#38bdf8'; ctx.lineWidth = 2;
            ctx.fillRect(x, y, 56, 32); ctx.strokeRect(x, y, 56, 32);
            ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 11px "Be Vietnam Pro", sans-serif'; ctx.fillText(`${label} ${value}Ω`, x + 5, y + 20);
          };
          if (vlabParams.circuitMode === 'series') {
            drawResistor(172, top - 16, 'R₁', vlabParams.circuitR1);
            drawResistor(292, top - 16, 'R₂', vlabParams.circuitR2);
            ctx.fillStyle = '#a7f3d0'; ctx.font = 'bold 13px "Be Vietnam Pro", sans-serif'; ctx.fillText('Dòng điện như nhau trên mọi phần tử', 115, 252);
          } else {
            drawResistor(206, 84, 'R₁', vlabParams.circuitR1);
            drawResistor(372, 84, 'R₂', vlabParams.circuitR2);
            ctx.fillStyle = '#a7f3d0'; ctx.font = 'bold 13px "Be Vietnam Pro", sans-serif'; ctx.fillText('Hiệu điện thế hai nhánh bằng nhau', 135, 252);
          }
          ctx.fillStyle = '#fda4af'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif'; ctx.fillText(vlabParams.circuitMode === 'series' ? 'MẠCH NỐI TIẾP' : 'MẠCH SONG SONG', 195, 32);
        } else if (activeVlabId === 'v_newton2') {
          const acceleration = vlabParams.newtonForce / vlabParams.newtonMass;
          const t = (vlabTime % 3);
          const cartX = 44 + Math.min(350, 0.5 * acceleration * t * t * 9);
          const cartY = 180;
          ctx.strokeStyle = '#64748b'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(22, cartY + 34); ctx.lineTo(W - 20, cartY + 34); ctx.stroke();
          ctx.fillStyle = '#0f172a'; ctx.fillRect(22, cartY + 35, W - 42, 28);
          ctx.fillStyle = '#38bdf8'; ctx.fillRect(cartX, cartY, 94, 34);
          ctx.fillStyle = '#e0f2fe'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif'; ctx.fillText(`m = ${vlabParams.newtonMass.toFixed(1)} kg`, cartX + 9, cartY + 21);
          ctx.fillStyle = '#0f172a';
          [cartX + 20, cartX + 74].forEach(wx => { ctx.beginPath(); ctx.arc(wx, cartY + 38, 10, 0, Math.PI * 2); ctx.fill(); });
          drawArrow(ctx, cartX + 94, cartY + 16, cartX + 94 + Math.min(125, 22 + vlabParams.newtonForce * 4), cartY + 16, '#fbbf24', 3, 10);
          ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif'; ctx.fillText(`F = ${vlabParams.newtonForce} N`, 48, 42);
          ctx.fillStyle = '#a7f3d0'; ctx.fillText(`a = ${acceleration.toFixed(2)} m/s²`, 330, 42);
          ctx.fillStyle = '#94a3b8'; ctx.font = '11px "Be Vietnam Pro", sans-serif'; ctx.fillText('Mặt phẳng không ma sát', 190, 248);
        } else if (activeVlabId === 'v_doppler') {
          const sourceX = 230, sourceY = 132;
          for (let i = 1; i <= 6; i++) {
            const radius = i * 23;
            const pastX = sourceX - (vlabParams.dopSourceSpeed / 340) * radius;
            ctx.strokeStyle = `rgba(56,189,248,${0.72 - i * 0.07})`;
            ctx.lineWidth = 2; ctx.beginPath(); ctx.arc(pastX, sourceY, radius, 0, Math.PI * 2); ctx.stroke();
          }
          ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(sourceX, sourceY, 17, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.font = 'bold 11px "Be Vietnam Pro", sans-serif'; ctx.fillText('🚑', sourceX - 10, sourceY + 4);
          drawArrow(ctx, sourceX + 18, sourceY - 28, sourceX + 92, sourceY - 28, '#fbbf24', 2.5, 9);
          ctx.fillStyle = '#fbbf24'; ctx.font = 'bold 11px "Be Vietnam Pro", sans-serif'; ctx.fillText('Nguồn tiến về phía trước', sourceX - 60, 34);
          ctx.fillStyle = '#34d399'; ctx.beginPath(); ctx.arc(474, sourceY, 12, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 11px "Be Vietnam Pro", sans-serif'; ctx.fillText('Người nghe', 438, 166);
          ctx.fillStyle = '#7dd3fc'; ctx.fillText(`Phía trước: ${(vlabParams.dopFreq * (340 + vlabParams.dopObserverSpeed) / (340 - vlabParams.dopSourceSpeed)).toFixed(0)} Hz`, 24, 226);
          ctx.fillStyle = '#c4b5fd'; ctx.fillText(`Phía sau: ${(vlabParams.dopFreq * (340 - vlabParams.dopObserverSpeed) / (340 + vlabParams.dopSourceSpeed)).toFixed(0)} Hz`, 284, 226);
        } else if (activeVlabId === 'v_photoelectric') {
          const lambda = vlabParams.photoLambda, energy = 1240 / lambda;
          const emits = energy > vlabParams.photoWorkFn;
          const beamColor = wavelengthToRgb(lambda);
          ctx.fillStyle = '#334155'; ctx.fillRect(356, 44, 18, 184);
          ctx.fillStyle = '#cbd5e1'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif'; ctx.fillText('KIM LOẠI', 326, 244);
          const photonCount = Math.round(vlabParams.photoIntensity / 14);
          for (let i = 0; i < photonCount; i++) {
            const y = 62 + i * (156 / Math.max(1, photonCount - 1));
            ctx.strokeStyle = beamColor; ctx.lineWidth = 1.5;
            ctx.beginPath(); ctx.moveTo(36, y); ctx.lineTo(348, y); ctx.stroke();
            const px = 36 + ((vlabTime * 95 + i * 44) % 300);
            ctx.fillStyle = beamColor; ctx.beginPath(); ctx.arc(px, y, 4, 0, Math.PI * 2); ctx.fill();
            if (emits) {
              const travel = (vlabTime * 70 + i * 35) % 125;
              ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(374 + travel, y + Math.sin(vlabTime * 4 + i) * 8, 3.5, 0, Math.PI * 2); ctx.fill();
            }
          }
          ctx.fillStyle = emits ? '#34d399' : '#fb7185'; ctx.font = 'bold 13px "Be Vietnam Pro", sans-serif';
          ctx.fillText(emits ? 'Photon đủ năng lượng → electron bật ra' : 'Photon chưa đủ năng lượng để bật electron', 60, 30);
          ctx.fillStyle = '#e2e8f0'; ctx.font = 'bold 12px "Be Vietnam Pro", sans-serif';
          ctx.fillText(`λ = ${lambda} nm  •  ε = ${energy.toFixed(2)} eV  •  A = ${vlabParams.photoWorkFn.toFixed(1)} eV`, 56, 254);
        }

        ctx.restore();
        if(activeVlabId!=='free_body')vlabAnimId = requestAnimationFrame(tick);
        else vlabAnimId=null;
      }
      tick();
    }

    document.getElementById('openLabBtn').addEventListener('click', () => {
      const grade=['6','7'].includes(selectedGrade)?'6-7':(selectedGrade||'11');
      lab.classList.remove('hidden');
      const initial=grade===activeVlabGrade?activeVlabId:getVlabFlatIdsForGrade(grade)[0];
      selectLab(initial,grade);
    });
    ui('closeLabBtn').onclick=()=>{
      stopVlabAnim();
      lab.classList.add('hidden');
      expandLab(false);
      const url=new URL(location.href);
      if(url.searchParams.has('lab')){
        url.searchParams.delete('lab');url.searchParams.delete('grade');
        history.replaceState(history.state,'',url);
      }
    };

    // Theme toggle (Light default, optional Dark)


// =========================================================================
// PHASE 2: CÂU HỎI GỢI MỞ QUAN SÁT (BÁM SÁT CT GDPT 2018 - VẬT LÝ 11)
// =========================================================================
const VLAB_OBSERVATION_GUIDES = {
  g11_shm_graphs: [
    'So sánh pha giữa x(t) và v(t): khi li độ x = 0 thì vận tốc |v| đạt giá trị nào?',
    'So sánh pha giữa a(t) và x(t): khi x đạt biên dương (+A) thì gia tốc a mang dấu gì?',
    'Quan sát cột Wđ và Wt: tổng cơ năng W có thay đổi theo thời gian không?'
  ],
  ch1_spring: [
    'Tăng khối lượng m lên 4 lần (giữ nguyên k): chu kì T thay đổi bao nhiêu lần?',
    'Khi tăng biên độ A nhưng giữ nguyên k và m, chu kì T có thay đổi không?'
  ],
  vector_circle: [
    'Khi pha φ đi từ 0° đến 90°, hình chiếu li độ x trên trục Ox chuyển động theo chiều nào?',
    'Ở góc φ nào thì li độ x có độ lớn bằng A/2?'
  ],
  v_resonance: [
    'Điều chỉnh tần số ngoại lực f tiến về f₀ = 1 Hz: biên độ dao động thay đổi ra sao?',
    'Tăng lực cản môi trường thì đỉnh cộng hưởng nhọn hơn hay tù đi?'
  ],
  v_standing: [
    'Tăng dần tần số f để quan sát số bó sóng trên dây: hai nút liên tiếp cách nhau bao nhiêu bước sóng?',
    'Điều chỉnh f sao cho trên dây xuất hiện đúng 3 bụng sóng (k = 3) và đọc lại tần số tương ứng.'
  ],
  ch2_wave: [
    'Đổi chiều truyền sóng và quan sát mũi tên vận tốc tại điểm M: phần tử dây đi theo sóng hay dao động tại chỗ?',
    'Khi tăng bước sóng λ (giữ f), tốc độ truyền sóng v = λ·f thay đổi như thế nào?'
  ],
  ch2_young: [
    'Tăng bước sóng λ từ tím (400 nm) lên đỏ (700 nm): khoảng vân i giãn ra hay co lại?',
    'Khi tăng khoảng cách hai khe a hoặc giảm D, khoảng vân i thay đổi ra sao theo công thức i = λD/a?'
  ],
  v_sound_tube: [
    'Kéo pít-tông qua hai vị trí cộng hưởng liên tiếp L₁ và L₂: hiệu |L₂ − L₁| liên hệ thế nào với bước sóng λ?',
    'Từ λ và tần số f của âm thoa, tính tốc độ truyền âm v = λ·f trong không khí.'
  ],
  ch4_ohm: [
    'Thay đổi biến trở R tiến dần về bằng điện trở trong r: công suất tiêu thụ mạch ngoài đạt cực đại khi nào?',
    'Khi R giảm về gần 0 (đoản mạch), cường độ dòng điện I thay đổi ra sao?'
  ],
  v_rc_cap: [
    'Gạt khóa K sang vị trí Nạp điện: hiệu điện thế U trên tụ và dòng điện I biến thiên ngược chiều nhau ra sao?',
    'Khi gạt sang Phóng điện, tụ điện giải phóng năng lượng điện trường đã tích trữ như thế nào?'
  ]
};

function renderVlabObservationGuide() {
  const gBox = document.getElementById('vlabGuideBox');
  if (!gBox) return;
  const tips = VLAB_OBSERVATION_GUIDES[activeVlabId];
  if (!tips || !tips.length) {
    gBox.classList.add('hidden');
    gBox.innerHTML = '';
    return;
  }
  gBox.classList.remove('hidden');
  gBox.innerHTML = `
    <div>Gợi ý quan sát</div>
    <ul class="list-disc pl-4 space-y-1 text-[11.5px] leading-relaxed text-slate-300">
      ${tips.map(t => `<li>${typeof escapeHtmlSafe === 'function' ? escapeHtmlSafe(t) : t}</li>`).join('')}
    </ul>
  `;
}

// Wrap renderVlabControls once to automatically refresh #vlabGuideBox
if (typeof renderVlabControls === 'function') {
  const _origRenderVlabControls = renderVlabControls;
  renderVlabControls = function() {
    _origRenderVlabControls();
    renderVlabObservationGuide();
  };
}

// Direct links open an existing lesson without changing the learner's home grade.
document.addEventListener('DOMContentLoaded',()=>{
  const params=new URLSearchParams(location.search);
  const experiment=params.get('lab');
  if(!VLAB_EXPS.some(e=>e.id===experiment))return;
  const grade=VLAB_GRADE_GROUPS.find(g=>g.id===params.get('grade'))?.id||'all';
  lab.classList.remove('hidden');
  selectLab(experiment,getVlabFlatIdsForGrade(grade).includes(experiment)?grade:'all');
});
