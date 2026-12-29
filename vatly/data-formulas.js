// Sổ tay • Nhóm theo lớp và chủ đề. Dấu | đầu tiên ngăn tên và mã toán.
window.VLFormulas = (() => {
  const data = String.raw`
#6|Đo lường
Đổi nhiệt độ Celsius sang Kelvin|T\,(\mathrm K)=t\,(^\circ\mathrm C)+273{,}15
Đổi nhiệt độ Celsius sang Fahrenheit|t_F=1{,}8t_C+32
Thể tích vật chìm trong bình chia độ|V=V_2-V_1
#6|Lực
Trọng lượng gần mặt đất|P\approx 10m
Độ giãn của lò xo|\Delta l=l-l_0
Độ giãn và khối lượng treo trong giới hạn đàn hồi|\frac{\Delta l_1}{\Delta l_2}=\frac{m_1}{m_2}
#6|Năng lượng
Năng lượng có ích và hao phí|E_{\text{cung cấp}}=E_{\text{ích}}+E_{\text{hao phí}}
#7|Tốc độ
Tốc độ trung bình|v=\frac{s}{t}
Quãng đường khi tốc độ không đổi|s=vt
Thời gian chuyển động đều|t=\frac{s}{v}
Đổi đơn vị tốc độ|1\,\mathrm{m/s}=3{,}6\,\mathrm{km/h}
#7|Âm thanh
Tần số dao động|f=\frac{N}{t}
Khoảng cách đến vật phản xạ âm (tiếng vang)|s=\frac{vt}{2}
#7|Ánh sáng
Định luật phản xạ ánh sáng|i'=i
Khoảng cách ảnh và vật tới gương phẳng|d'=d
#8|Khối lượng riêng và áp suất
Khối lượng riêng|D=\frac{m}{V}
Trọng lượng riêng|d=\frac{P}{V}\approx 10D
Áp suất trên bề mặt|p=\frac{F}{S}
Áp suất do cột chất lỏng|p=dh
Lực đẩy Archimedes (V là thể tích chìm)|F_A=dV
Áp suất khí quyển tiêu chuẩn|p_0=76\,\mathrm{cmHg}\approx1{,}013\cdot10^5\,\mathrm{Pa}
#8|Tác dụng làm quay của lực
Moment lực, cánh tay đòn d|M=Fd
Đòn bẩy cân bằng với hai lực|F_1d_1=F_2d_2
#8|Điện
Cường độ dòng điện nối tiếp|I=I_1=I_2
Hiệu điện thế nối tiếp|U=U_1+U_2
Cường độ dòng điện song song|I=I_1+I_2
Hiệu điện thế song song|U=U_1=U_2
#9|Cơ năng, công và công suất
Động năng|W_{\text{đ}}=\frac{1}{2}mv^2
Thế năng trọng trường|W_t=Ph\approx10mh
Cơ năng|W=W_{\text{đ}}+W_t
Công khi lực cùng hướng chuyển động|A=Fs
Công suất trung bình|\mathcal P=\frac{A}{t}
Hiệu suất|H=\frac{A_{\text{ích}}}{A_{\text{toàn phần}}}\cdot100\%
#9|Ánh sáng
Chiết suất tuyệt đối|n=\frac{c}{v}
Khúc xạ từ không khí vào môi trường chiết suất n|\frac{\sin i}{\sin r}\approx n
Góc tới hạn phản xạ toàn phần ra không khí|\sin i_{\text{th}}\approx\frac{1}{n}
Thấu kính mỏng (khoảng cách có dấu)|\frac{1}{f}=\frac{1}{d}+\frac{1}{d'}
Tỉ số chiều cao ảnh và vật|\frac{h'}{h}=\left|\frac{d'}{d}\right|
Số bội giác kính lúp (f tính bằng cm)|G=\frac{25}{f}
#9|Điện
Định luật Ohm|I=\frac{U}{R}
Điện trở dây dẫn|R=\rho\frac{l}{S}
Mạch nối tiếp|R=R_1+R_2,\quad I=I_1=I_2
Chia điện áp nối tiếp|U=U_1+U_2,\quad\frac{U_1}{U_2}=\frac{R_1}{R_2}
Điện trở song song|\frac1R=\frac1{R_1}+\frac1{R_2}
Mạch song song|I=I_1+I_2,\quad U=U_1=U_2
Chia dòng điện song song|\frac{I_1}{I_2}=\frac{R_2}{R_1}
Năng lượng điện tiêu thụ|W=UIt=\mathcal P t
Công suất trên điện trở|\mathcal P=UI=I^2R=\frac{U^2}{R}
Đổi đơn vị điện năng|1\,\mathrm{kWh}=3{,}6\cdot10^6\,\mathrm J
#10|Sai số phép đo
Giá trị trung bình|\overline A=\frac{A_1+A_2+\cdots+A_n}{n}
Sai số tuyệt đối từng lần đo|\Delta A_i=|\overline A-A_i|
Sai số tuyệt đối trung bình|\overline{\Delta A}=\frac{\sum_{i=1}^n\Delta A_i}{n}
Sai số tuyệt đối của phép đo|\Delta A=\overline{\Delta A}+\Delta A_{\text{dc}}
Sai số tỉ đối|\delta A=\frac{\Delta A}{|\overline A|}\cdot100\%
Ghi kết quả đo|A=\overline A\pm\Delta A
Sai số của tổng, hiệu|F=X\pm Y\Rightarrow\Delta F=\Delta X+\Delta Y
Sai số tích, thương (m, n, k dương)|F=\frac{X^mY^n}{Z^k}\Rightarrow\delta F\approx m\delta X+n\delta Y+k\delta Z
#10|Động học
Tốc độ trung bình|v_{\text{tb}}=\frac{s}{t}
Vận tốc trung bình|\vec v_{\text{tb}}=\frac{\vec d}{\Delta t}
Cộng vận tốc|\vec v_{13}=\vec v_{12}+\vec v_{23}
Gia tốc trung bình|a_{\text{tb}}=\frac{\Delta v}{\Delta t}
Vận tốc khi gia tốc không đổi|v=v_0+at
Độ dịch chuyển khi gia tốc không đổi|d=v_0t+\frac{1}{2}at^2
Liên hệ vận tốc, gia tốc và độ dịch chuyển|v^2-v_0^2=2ad
Rơi tự do từ trạng thái nghỉ|v=gt,\quad h=\frac{gt^2}{2}
Ném ngang (trục Oy hướng xuống)|x=v_0t,\quad y=\frac{gt^2}{2}
Thời gian và tầm xa khi ném ngang|t=\sqrt{\frac{2h}{g}},\quad L=v_0t
Ném xiên, độ cao cực đại so với điểm ném|H=\frac{v_0^2\sin^2\alpha}{2g}
Ném xiên, tầm xa khi hạ cùng độ cao|L=\frac{v_0^2\sin 2\alpha}{g}
#10|Động lực học
Định luật II Newton|\sum\vec F=m\vec a
Định luật III Newton|\vec F_{AB}=-\vec F_{BA}
Trọng lực|\vec P=m\vec g
Lực ma sát trượt|F_{\text{mst}}=\mu N
Tổng hợp hai lực đồng quy|F^2=F_1^2+F_2^2+2F_1F_2\cos\alpha
Lực đẩy Archimedes|F_A=\rho gV_{\text{chìm}}
Moment lực|M=Fd
Quy tắc moment lực khi cân bằng|\sum M_{\text{thuận}}=\sum M_{\text{ngược}}
Moment ngẫu lực (d là khoảng cách hai giá)|M=Fd
Trượt xuống mặt nghiêng có ma sát|a=g(\sin\alpha-\mu\cos\alpha)
#10|Năng lượng, công và công suất
Công của lực không đổi|A=Fs\cos\alpha
Công suất trung bình và tức thời|\mathcal P_{\text{tb}}=\frac{A}{t},\quad\mathcal P=Fv\cos\alpha
Động năng|W_{\text{đ}}=\frac12mv^2
Định lí động năng|A_{\text{tổng}}=W_{\text{đ}2}-W_{\text{đ}1}
Thế năng trọng trường|W_t=mgh
Bảo toàn cơ năng khi chỉ có trọng lực|W=W_{\text{đ}}+W_t=\mathrm{const}
Hiệu suất|H=\frac{E_{\text{ích}}}{E_{\text{cung cấp}}}\cdot100\%
#10|Động lượng
Động lượng|\vec p=m\vec v
Xung lượng của hợp lực không đổi|\vec F\Delta t=\Delta\vec p
Bảo toàn động lượng hệ kín|\vec p_1+\vec p_2=\vec p'_1+\vec p'_2
Va chạm mềm|\vec v=\frac{m_1\vec v_1+m_2\vec v_2}{m_1+m_2}
#10|Chuyển động tròn đều
Góc quét tính theo radian|\theta=\frac{s}{r}
Tốc độ góc|\omega=\frac{\Delta\theta}{\Delta t}=\frac{2\pi}{T}=2\pi f
Tốc độ dài|v=\omega r
Gia tốc hướng tâm|a_{\text{ht}}=\frac{v^2}{r}=\omega^2r
Lực hướng tâm|F_{\text{ht}}=m\frac{v^2}{r}=m\omega^2r
#10|Biến dạng và áp suất chất lỏng
Định luật Hooke|F_{\text{đh}}=k|\Delta l|
Khối lượng riêng|\rho=\frac mV
Áp suất|p=\frac FS
Áp suất ở độ sâu h|p=p_0+\rho gh
Chênh lệch áp suất|\Delta p=\rho g\Delta h
#11|Dao động
Phương trình dao động điều hòa|x=A\cos(\omega t+\varphi)
Vận tốc|v=-\omega A\sin(\omega t+\varphi)
Tốc độ cực đại|v_{\max}=\omega A
Gia tốc|a=-\omega^2x,\quad |a|_{\max}=\omega^2A
Tần số góc, chu kì và tần số|\omega=\frac{2\pi}{T}=2\pi f
Li độ, vận tốc và biên độ|A^2=x^2+\frac{v^2}{\omega^2}
Con lắc lò xo|\omega=\sqrt{\frac{k}{m}},\quad T=2\pi\sqrt{\frac{m}{k}}
Con lắc đơn góc nhỏ|\omega=\sqrt{\frac{g}{l}},\quad T=2\pi\sqrt{\frac{l}{g}}
Động năng và thế năng dao động điều hòa|W_{\text{đ}}=\frac12 mv^2,\quad W_t=\frac12 m\omega^2x^2
Cơ năng dao động điều hòa|W=\frac12m\omega^2A^2
Độ lệch pha hai dao động cùng tần số|\Delta\varphi=\varphi_2-\varphi_1
Độ lớn độ lệch pha theo thời gian||\Delta\varphi|=2\pi\frac{|\Delta t|}{T}
#11|Sóng
Bước sóng|\lambda=vT=\frac{v}{f}
Cường độ sóng|I=\frac{E}{St}=\frac{\mathcal P}{S}
Độ lệch pha theo phương truyền sóng|\Delta\varphi=\frac{2\pi d}{\lambda}
Giao thoa cực đại, hai nguồn cùng pha|d_2-d_1=k\lambda
Giao thoa cực tiểu, hai nguồn cùng pha|d_2-d_1=\left(k+\frac12\right)\lambda
Khoảng vân giao thoa ánh sáng|i=\frac{\lambda D}{a}
Vị trí vân sáng và vân tối|x_s=ki,\quad x_t=\left(k+\frac12\right)i
Sóng dừng, hai đầu cố định|l=k\frac{\lambda}{2},\quad k\ge1
Sóng dừng, một đầu tự do và một đầu cố định|l=(2k+1)\frac{\lambda}{4},\quad k\ge0
Sóng điện từ trong chân không|c=\lambda f
#11|Điện trường
Định luật Coulomb|F=k\frac{|q_1q_2|}{\varepsilon_r r^2}
Hằng số Coulomb|k\approx9\cdot10^9\,\mathrm{N\,m^2/C^2}
Cường độ điện trường|\vec E=\frac{\vec F}{q}
Điện trường của điện tích điểm|E=k\frac{|Q|}{\varepsilon_r r^2}
Điện trường đều giữa hai bản song song|E=\frac{|U|}{d}
Công của lực điện trong điện trường đều|A=qEd
Điện thế|V_M=\frac{A_{M\infty}}{q}
Hiệu điện thế|U_{MN}=V_M-V_N=\frac{A_{MN}}{q}
Điện dung|C=\frac{Q}{U}
Tụ ghép nối tiếp|\frac1{C_b}=\frac1{C_1}+\frac1{C_2}+\cdots
Tụ ghép song song|C_b=C_1+C_2+\cdots
Năng lượng tụ điện|W=\frac12 QU=\frac12 CU^2=\frac{Q^2}{2C}
#11|Dòng điện và mạch điện
Cường độ dòng điện trung bình|I=\frac{\Delta q}{\Delta t}
Mật độ hạt tải điện và tốc độ trôi|I=Sn|q|v
Điện trở|R=\frac UI=\rho\frac lS
Điện trở suất theo nhiệt độ|\rho=\rho_0[1+\alpha(t-t_0)]
Suất điện động|\mathcal E=\frac{A_{\text{lạ}}}{q}
Định luật Ohm toàn mạch|I=\frac{\mathcal E}{R+r}
Hiệu điện thế mạch ngoài khi nguồn phát điện|U=\mathcal E-Ir
Ghép hai nguồn nối tiếp cùng chiều|\mathcal E_b=\mathcal E_1+\mathcal E_2,\quad r_b=r_1+r_2
Ghép n nguồn giống nhau song song cùng cực|\mathcal E_b=\mathcal E,\quad r_b=\frac rn
Năng lượng và công suất điện|A=UIt,\quad\mathcal P=UI
Định luật Joule – Lenz|Q=I^2Rt
Công suất và hiệu suất của nguồn phát|\mathcal P_{\text{ng}}=\mathcal E I,\quad H=\frac{U}{\mathcal E}
#12|Vật lí nhiệt
Nhiệt độ tuyệt đối|T\,(\mathrm K)=t\,(^\circ\mathrm C)+273{,}15
Định luật I nhiệt động lực học (A và Q nhận vào)|\Delta U=A+Q
Nhiệt lượng khi nhiệt độ thay đổi|Q=mc\Delta t
Nhiệt nóng chảy|Q=\lambda m
Nhiệt hóa hơi|Q=Lm
Cân bằng nhiệt trong hệ cô lập|Q_{\text{tỏa}}=Q_{\text{thu}}
#12|Khí lí tưởng
Định luật Boyle, đẳng nhiệt|p_1V_1=p_2V_2
Định luật Charles, đẳng áp|\frac{V_1}{T_1}=\frac{V_2}{T_2}
Quá trình đẳng tích|\frac{p_1}{T_1}=\frac{p_2}{T_2}
Phương trình trạng thái lượng khí xác định|\frac{p_1V_1}{T_1}=\frac{p_2V_2}{T_2}
Phương trình Clapeyron|pV=nRT,\quad R\approx8{,}31\,\mathrm{J/(mol\,K)}
Số mol|n=\frac{N}{N_A}=\frac{m}{M}
Áp suất theo thuyết động học phân tử|p=\frac13\rho\,\overline{v^2}
Động năng tịnh tiến trung bình|\overline W_{\text{đ}}=\frac32 kT,\quad k=\frac R{N_A}
#12|Từ trường
Lực từ tác dụng lên dây dẫn thẳng|F=BIl\sin\theta
Cảm ứng từ khi dây vuông góc đường sức|B=\frac{F}{Il}
Từ thông qua một vòng dây|\Phi=BS\cos\alpha
Định luật Faraday, suất điện động cảm ứng trung bình|e_c=-N\frac{\Delta\Phi}{\Delta t}
Dòng điện xoay chiều hình sin|i=I_0\cos(\omega t+\varphi)
Giá trị hiệu dụng của dòng điện và điện áp hình sin|I=\frac{I_0}{\sqrt2},\quad U=\frac{U_0}{\sqrt2}
Máy biến áp lí tưởng|\frac{U_1}{U_2}=\frac{N_1}{N_2}
#12|Vật lí hạt nhân
Số khối|A=Z+N
Bán kính hạt nhân|R\approx1{,}2\cdot10^{-15}A^{1/3}\,\mathrm m
Độ hụt khối|\Delta m=Zm_p+(A-Z)m_n-m_X
Năng lượng liên kết|W_{\text{lk}}=\Delta m\,c^2
Năng lượng liên kết riêng|W_{\text{lkr}}=\frac{W_{\text{lk}}}{A}
Hệ thức Einstein|E=mc^2,\quad1\,\mathrm u\approx931{,}5\,\mathrm{MeV}/c^2
Năng lượng tỏa ra của phản ứng hạt nhân|Q=(m_{\text{trước}}-m_{\text{sau}})c^2
Định luật phóng xạ|N=N_0\,2^{-t/T},\quad m=m_0\,2^{-t/T}
Hằng số phóng xạ|\lambda=\frac{\ln 2}{T}
Độ phóng xạ (Bq)|H=\lambda N=H_0\,2^{-t/T}
`;
  let grade, topic;
  const formulas=[];
  for(const line of data.trim().split('\n')){
    const i=line.indexOf('|'), name=line.slice(0,i), tex=line.slice(i+1);
    if(name.startsWith('#')){grade=Number(name.slice(1));topic=tex}
    else formulas.push({grade,topic,name,tex});
  }
  return formulas;
})();

VLFormulas[0].note="0 °C ứng với 273,15 K. Khoảng tăng 1 °C cũng là khoảng tăng 1 K.";
VLFormulas[1].note="Hai mốc đóng băng và sôi của nước cách nhau 180 °F, tương ứng 100 °C. Vì thế mỗi độ C bằng 1,8 độ F về độ chênh lệch.";
VLFormulas[2].note="Chỉ dùng khi vật chìm hoàn toàn, không hút nước và không có bọt khí bám trên vật.";
VLFormulas[3].note="Gần mặt đất, mỗi kilôgam có trọng lượng khoảng 10 N. P tính bằng N, m tính bằng kg.";
VLFormulas[4].note="Đo chiều dài tự nhiên trước khi treo vật rồi lấy chiều dài sau trừ đi chiều dài ban đầu.";
VLFormulas[5].note="Lò xo treo thẳng đứng, đứng yên. Gấp đôi khối lượng thì độ giãn gấp đôi nếu chưa vượt giới hạn đàn hồi.";
VLFormulas[6].note="Năng lượng hao phí vẫn tồn tại, thường dưới dạng nhiệt hoặc âm thanh.";
VLFormulas[7].note="Lấy tổng quãng đường chia tổng thời gian, kể cả thời gian dừng nếu xét cả hành trình.";
VLFormulas[8].note="Mỗi giây đi v mét thì sau t giây đi vt mét.";
VLFormulas[9].note="Lấy quãng đường chia tốc độ. Đổi km sang m nếu tốc độ tính theo m/s.";
VLFormulas[10].note="Một giờ có 3 600 giây, một kilômét có 1 000 mét. Hệ số đổi là 3 600/1 000.";
VLFormulas[11].note="Đếm N dao động trọn vẹn trong t giây. Tần số đo bằng héc, kí hiệu Hz.";
VLFormulas[12].note="Âm truyền cả lượt đi và lượt về nên quãng đường gấp đôi khoảng cách tới vách.";
VLFormulas[13].note="Hai góc cùng đo từ pháp tuyến ở điểm tới. Góc với mặt gương là góc phụ của góc tới.";
VLFormulas[14].note="Vật và ảnh đối xứng qua gương. Đo dọc theo đường vuông góc với mặt gương.";
VLFormulas[15].note="D tính bằng kg/m³ nếu m theo kg và V theo m³. Một lít bằng 0,001 m³.";
VLFormulas[16].note="Chia trọng lượng cho thể tích, dùng P ≈ 10m để suy ra d ≈ 10D. Đơn vị là N/m³.";
VLFormulas[17].note="F là áp lực vuông góc bề mặt. Giữ lực không đổi và giảm diện tích còn một nửa thì áp suất tăng gấp đôi.";
VLFormulas[18].note="Đây là áp suất riêng do chất lỏng gây ra. h là độ sâu thẳng đứng, d là trọng lượng riêng.";
VLFormulas[19].note="Lực đẩy bằng trọng lượng chất lỏng bị chiếm chỗ. Với vật nổi, chỉ lấy thể tích phần ngập.";
VLFormulas[20].note="Đây là áp suất tiêu chuẩn. Áp suất khí quyển thực tế thay đổi theo độ cao và thời tiết.";
VLFormulas[21].note="Khoảng cách d được đo vuông góc từ trục tới giá của lực. Đơn vị moment là N·m.";
VLFormulas[22].note="Hai lực phải gây quay theo chiều ngược nhau. Lực nhỏ cần cánh tay đòn dài hơn.";
VLFormulas[23].note="Điện tích không tích tụ trong dây ở trạng thái ổn định. Dòng qua mỗi phần tử nối tiếp bằng nhau.";
VLFormulas[24].note="Độ giảm điện thế từ đầu đến cuối mạch bằng tổng các độ giảm trên từng đoạn.";
VLFormulas[25].note="Điện tích đi vào nút bằng điện tích đi ra trong cùng khoảng thời gian.";
VLFormulas[26].note="Hai nhánh nối chung hai đầu nên chúng cùng hiệu điện thế.";
VLFormulas[27].note="Khi tốc độ tăng gấp đôi, động năng tăng bốn lần. Khối lượng tính bằng kg và tốc độ bằng m/s.";
VLFormulas[28].note="Phải chọn mốc độ cao. Đưa vật lên cao h cần công thắng trọng lực bằng Ph.";
VLFormulas[29].note="Động năng và thế năng có thể chuyển hóa qua lại. Tổng của chúng là cơ năng.";
VLFormulas[30].note="Lực không đổi và cùng hướng chuyển động. Một niutơn trên một mét tương ứng một jun.";
VLFormulas[31].note="Một oát là một jun trong một giây. Cùng công nhưng hoàn thành sớm hơn thì công suất lớn hơn.";
VLFormulas[32].note="Chia công có ích cho công toàn phần rồi nhân với 100 khi viết dưới dạng phần trăm.";
VLFormulas[33].note="c là tốc độ ánh sáng trong chân không, v là tốc độ trong môi trường đang xét.";
VLFormulas[34].note="Từ định luật khúc xạ và chiết suất không khí xấp xỉ 1. Đo cả i và r so với pháp tuyến.";
VLFormulas[35].note="Cho góc khúc xạ bằng 90° trong định luật khúc xạ. Phải truyền từ môi trường chiết suất lớn sang nhỏ.";
VLFormulas[36].note="Theo quy ước này, ảnh ảo có d′ âm và thấu kính phân kì có f âm. Dùng cùng đơn vị độ dài.";
VLFormulas[37].note="Từ hai tam giác đồng dạng tạo bởi tia qua quang tâm, lấy trị tuyệt đối khi chỉ xét kích thước.";
VLFormulas[38].note="Lấy khoảng cực cận quy ước 25 cm chia cho tiêu cự tính bằng cm khi ngắm chừng ở vô cực.";
VLFormulas[39].note="Với điện trở không đổi, tăng gấp đôi điện áp thì dòng tăng gấp đôi. Vôn chia ôm được ampe.";
VLFormulas[40].note="Dây đồng chất có điện trở tăng theo chiều dài và giảm theo tiết diện. Dùng m² nếu ρ tính bằng Ω·m.";
VLFormulas[41].note="Cùng dòng điện chạy qua từng điện trở. Thay U = IR vào tổng điện áp để suy ra tổng điện trở.";
VLFormulas[42].note="Cùng cường độ dòng điện nên tỉ số hai điện áp chính là tỉ số hai điện trở.";
VLFormulas[43].note="Chia tổng dòng điện cho điện áp chung. Điện trở tương đương nhỏ hơn từng điện trở thành phần dương.";
VLFormulas[44].note="Các nhánh có chung hai đầu, dòng mạch chính bằng tổng dòng qua các nhánh.";
VLFormulas[45].note="Thay I = U/R cho từng nhánh, điện áp chung triệt tiêu khi lập tỉ số.";
VLFormulas[46].note="Nhân công suất với thời gian. Dùng W và s để được J, hoặc kW và h để được kWh.";
VLFormulas[47].note="Thay U = IR hoặc I = U/R vào P = UI để chọn dạng phù hợp với dữ kiện.";
VLFormulas[48].note="Nhân 1 000 W với 3 600 s. Một số điện bằng 3,6 triệu jun.";
VLFormulas[49].note="Cộng tất cả số đo cùng đơn vị rồi chia số lần đo n.";
VLFormulas[50].note="Dùng trị tuyệt đối để độ lệch hai phía không triệt tiêu khi tính trung bình.";
VLFormulas[51].note="Lấy trung bình các độ lệch tuyệt đối, không lấy trị tuyệt đối của tổng độ lệch.";
VLFormulas[52].note="Cộng phần sai số do phép đo lặp với phần do dụng cụ theo quy ước ước lượng ở phổ thông.";
VLFormulas[53].note="Tỉ số này so sánh độ lớn sai số với giá trị trung bình khác 0.";
VLFormulas[54].note="Làm tròn giá trị trung bình đến cùng hàng với chữ số cuối của sai số và ghi đơn vị.";
VLFormulas[55].note="Trong ước lượng biên, kể cả khi lấy hiệu, sai số tuyệt đối của hai đại lượng vẫn cộng.";
VLFormulas[56].note="Với sai số nhỏ, nhân từng sai số tỉ đối với độ lớn số mũ rồi cộng, kể cả đại lượng ở mẫu số.";
VLFormulas[57].note="Tổng quãng đường không âm. Đừng dùng độ lớn độ dịch chuyển khi có quay đầu.";
VLFormulas[58].note="Độ dịch chuyển nối điểm đầu đến điểm cuối. Về điểm xuất phát thì vận tốc trung bình bằng 0.";
VLFormulas[59].note="Cộng vectơ vận tốc tương đối và vận tốc kéo theo. Cần xác định rõ ba vật làm mốc.";
VLFormulas[60].note="Lấy độ biến thiên vận tốc chia khoảng thời gian. Dấu phụ thuộc chiều dương đã chọn.";
VLFormulas[61].note="Từ định nghĩa gia tốc không đổi, v − v₀ = at. Các vận tốc đều có dấu.";
VLFormulas[62].note="Diện tích đại số dưới đồ thị vận tốc theo thời gian bằng phần hình chữ nhật cộng phần tam giác.";
VLFormulas[63].note="Khử t giữa hai phương trình vận tốc và độ dịch chuyển của chuyển động biến đổi đều.";
VLFormulas[64].note="Chọn chiều dương xuống dưới, đặt v₀ = 0 và a = g. Bỏ qua lực cản không khí.";
VLFormulas[65].note="Theo phương ngang vật chuyển động đều, theo phương đứng vật rơi tự do từ trạng thái nghỉ theo phương đó.";
VLFormulas[66].note="Tìm thời gian từ h = gt²/2, sau đó nhân với vận tốc ngang.";
VLFormulas[67].note="Ở đỉnh quỹ đạo, vận tốc thẳng đứng bằng 0. Áp dụng hệ thức độc lập thời gian cho thành phần này.";
VLFormulas[68].note="Nhân thời gian bay 2v₀sinα/g với vận tốc ngang v₀cosα. Tầm xa lớn nhất ở 45° nếu bỏ qua cản.";
VLFormulas[69].note="Cộng các lực theo vectơ, sau đó chia hợp lực cho khối lượng để tìm gia tốc.";
VLFormulas[70].note="Hai lực cùng giá, ngược chiều, cùng độ lớn và tác dụng lên hai vật khác nhau.";
VLFormulas[71].note="Trọng lực cùng hướng với gia tốc trọng trường. Khối lượng không đổi khi chuyển sang hành tinh khác.";
VLFormulas[72].note="N là độ lớn phản lực pháp tuyến, không phải lúc nào cũng bằng trọng lượng.";
VLFormulas[73].note="Bình phương độ lớn tổng hai vectơ rồi dùng tích vô hướng. α là góc giữa hai lực khi đặt chung gốc.";
VLFormulas[74].note="Nhân thể tích chất lỏng bị chiếm chỗ với khối lượng riêng chất lỏng và gia tốc trọng trường.";
VLFormulas[75].note="Dùng khoảng cách ngắn nhất từ trục quay đến đường tác dụng lực.";
VLFormulas[76].note="Chọn chiều quay dương và cộng moment có dấu. Ở trạng thái cân bằng tổng này bằng 0.";
VLFormulas[77].note="Hai lực song song ngược chiều có cùng độ lớn. Khoảng cách d đo giữa hai giá lực.";
VLFormulas[78].note="Chiếu trọng lực xuống dốc rồi trừ ma sát trượt hướng lên dốc. Vật đang trượt xuống.";
VLFormulas[79].note="Chỉ thành phần lực song song độ dời sinh công. Góc lớn hơn 90° cho công âm.";
VLFormulas[80].note="Tại từng thời điểm dùng tích vô hướng giữa lực và vận tốc. Công suất trung bình xét cả khoảng thời gian.";
VLFormulas[81].note="Động năng là đại lượng vô hướng, phụ thuộc hệ quy chiếu.";
VLFormulas[82].note="Công của hợp lực bằng phần tăng động năng. Công âm làm vật chậm đi.";
VLFormulas[83].note="Gần mặt đất có thể xem g không đổi. h là độ cao đại số tính từ mốc đã chọn.";
VLFormulas[84].note="Thay phần giảm thế năng bằng phần tăng động năng nếu không có công của lực cản hay ngoại lực khác.";
VLFormulas[85].note="Dùng cùng đơn vị cho năng lượng có ích và năng lượng đầu vào.";
VLFormulas[86].note="Động lượng cùng hướng với vận tốc. Đơn vị kg·m/s tương đương N·s.";
VLFormulas[87].note="Với khối lượng không đổi, nhân hai vế định luật II Newton với khoảng thời gian tác dụng lực.";
VLFormulas[88].note="Khi tổng xung lượng ngoại lực bằng 0, các xung lượng nội lực triệt tiêu theo cặp.";
VLFormulas[89].note="Sau va chạm hai vật có cùng vận tốc. Đặt vận tốc chung ra ngoài ngoặc trong biểu thức động lượng.";
VLFormulas[90].note="Cả độ dài cung và bán kính cần cùng đơn vị. Một vòng tròn ứng với 2π rad.";
VLFormulas[91].note="Một vòng quét 2π rad trong thời gian T. Tần số là nghịch đảo của chu kì.";
VLFormulas[92].note="Nhân tốc độ góc tính theo rad/s với bán kính tính theo mét.";
VLFormulas[93].note="Vectơ vận tốc thay đổi hướng liên tục. Thay v = ωr để đổi giữa hai dạng.";
VLFormulas[94].note="Đây là hợp lực hướng tâm hoặc thành phần hướng tâm của hợp lực, không cộng thêm một lực mới.";
VLFormulas[95].note="Trong giới hạn đàn hồi, lực đàn hồi ngược hướng biến dạng. Công thức cho độ lớn.";
VLFormulas[96].note="Khối lượng trên một đơn vị thể tích. Dùng khối lượng chất, trừ bì trước khi tính.";
VLFormulas[97].note="Lấy thành phần lực vuông góc bề mặt chia cho diện tích chịu lực.";
VLFormulas[98].note="Cộng áp suất mặt thoáng p₀ với áp suất do cột chất lỏng ở độ sâu h.";
VLFormulas[99].note="Trừ áp suất ở hai độ sâu trong cùng chất lỏng đứng yên để loại p₀.";
VLFormulas[100].note="A là biên độ, ω là tần số góc và φ là pha lúc t = 0. Dùng radian cho pha.";
VLFormulas[101].note="Lấy đạo hàm li độ theo thời gian. Vận tốc sớm pha π/2 so với li độ.";
VLFormulas[102].note="Độ lớn của sin không vượt quá 1. Tốc độ cực đại đạt được khi qua vị trí cân bằng.";
VLFormulas[103].note="Lấy đạo hàm vận tốc. Gia tốc luôn hướng về vị trí cân bằng và lớn nhất về độ lớn ở biên.";
VLFormulas[104].note="Trong một chu kì pha tăng 2π rad. Chia cho T để tìm tốc độ biến thiên pha.";
VLFormulas[105].note="Bình phương x/A và v/(ωA) rồi cộng, áp dụng sin² + cos² = 1.";
VLFormulas[106].note="Từ định luật Hooke và định luật II Newton, gia tốc bằng −kx/m. So với a = −ω²x.";
VLFormulas[107].note="Với góc nhỏ, sin của góc xấp xỉ chính góc đo bằng radian. Khi đó ω² = g/l.";
VLFormulas[108].note="Tính thế năng từ vị trí cân bằng. Động năng và thế năng biến thiên với tần số gấp đôi tần số dao động.";
VLFormulas[109].note="Ở biên, vận tốc bằng 0 và thế năng cực đại, bằng cơ năng nếu bỏ qua ma sát.";
VLFormulas[110].note="Hai dao động cùng tần số góc có hiệu pha không phụ thuộc thời gian.";
VLFormulas[111].note="Chênh lệch thời gian bằng một phần tư chu kì tương ứng độ lệch pha π/2.";
VLFormulas[112].note="Trong một chu kì, trạng thái dao động truyền đi quãng đường bằng một bước sóng.";
VLFormulas[113].note="Năng lượng truyền qua diện tích vuông góc với phương truyền trong một giây, tính trên mỗi mét vuông.";
VLFormulas[114].note="Hai điểm cách nhau một bước sóng theo phương truyền thì lệch pha 2π.";
VLFormulas[115].note="Hai nguồn cùng pha tăng cường nhau khi hiệu đường đi bằng số nguyên lần bước sóng.";
VLFormulas[116].note="Hiệu đường đi là số bán nguyên lần bước sóng khiến hai sóng cùng tần số từ nguồn cùng pha đến ngược pha.";
VLFormulas[117].note="Trong thí nghiệm Young, a là khoảng cách hai khe, D là khoảng cách đến màn. Dùng cùng đơn vị.";
VLFormulas[118].note="Vân sáng trung tâm ứng với k = 0. Vân tối nằm giữa hai vân sáng kề nhau.";
VLFormulas[119].note="Hai đầu đều là nút. Mỗi bó sóng chiếm nửa bước sóng.";
VLFormulas[120].note="Một đầu là nút và đầu kia là bụng. Chiều dài dây bằng số lẻ lần một phần tư bước sóng.";
VLFormulas[121].note="Trong chân không, tốc độ sóng điện từ xấp xỉ 300 triệu m/s.";
VLFormulas[122].note="Độ lớn lực giữa hai điện tích điểm giảm bốn lần khi khoảng cách tăng gấp đôi.";
VLFormulas[123].note="Dùng giá trị gần đúng trong hệ SI với khoảng cách tính theo mét và điện tích theo culông.";
VLFormulas[124].note="Chia vectơ lực điện cho điện tích thử có dấu. Điện tích âm chịu lực ngược chiều điện trường.";
VLFormulas[125].note="Lấy độ lớn lực Coulomb chia độ lớn điện tích thử. Vectơ hướng ra khỏi điện tích nguồn dương.";
VLFormulas[126].note="Giữa hai bản phẳng song song, bỏ qua hiệu ứng mép và lấy d theo phương vuông góc với bản.";
VLFormulas[127].note="d là hình chiếu có dấu của độ dịch chuyển lên hướng điện trường đều.";
VLFormulas[128].note="Chọn mốc điện thế ở vô cực cho điện trường của hệ điện tích hữu hạn.";
VLFormulas[129].note="Hiệu điện thế cho biết công lực điện trên một đơn vị điện tích khi dịch chuyển từ M tới N.";
VLFormulas[130].note="Q là độ lớn điện tích trên một bản tụ, U là độ lớn điện áp giữa hai bản. Điện dung đo bằng fara.";
VLFormulas[131].note="Tụ nối tiếp ban đầu chưa tích điện có cùng độ lớn điện tích. Cộng các điện áp Q/C để suy ra hệ thức.";
VLFormulas[132].note="Các tụ song song có cùng điện áp. Cộng điện tích trên từng tụ rồi chia cho điện áp chung.";
VLFormulas[133].note="Trong quá trình nạp, điện áp tăng tuyến tính theo điện tích. Diện tích dưới đường biểu diễn bằng QU/2.";
VLFormulas[134].note="Đếm điện lượng qua tiết diện dây trong khoảng thời gian xét, một ampe bằng một culông trên giây.";
VLFormulas[135].note="Trong thời gian t, các hạt đi qua tiết diện S nằm trong thể tích Svt. n là mật độ hạt tải điện.";
VLFormulas[136].note="Đối với dây đồng chất ở nhiệt độ không đổi, điện trở phụ thuộc điện trở suất và hình dạng dây.";
VLFormulas[137].note="α là hệ số nhiệt điện trở. Công thức tuyến tính chỉ gần đúng trong khoảng nhiệt độ thích hợp.";
VLFormulas[138].note="Đo công lực lạ thực hiện trên mỗi culông điện tích dương đi qua nguồn.";
VLFormulas[139].note="Tính cả điện trở trong r của nguồn khi lập tổng điện trở của mạch kín.";
VLFormulas[140].note="Khi nguồn phát điện, một phần suất điện động bị giảm trên điện trở trong.";
VLFormulas[141].note="Nối tiếp cùng chiều thì suất điện động cộng lại. Điện trở trong cũng cộng.";
VLFormulas[142].note="Các nguồn giống nhau mắc song song cùng cực giữ nguyên suất điện động và giảm điện trở trong.";
VLFormulas[143].note="Công điện bằng điện lượng It nhân hiệu điện thế. Chia thời gian để được công suất.";
VLFormulas[144].note="Đối với điện trở thuần, thay U = IR vào A = UIt để tính nhiệt lượng tỏa ra.";
VLFormulas[145].note="Chia công suất ở mạch ngoài UI cho công suất toàn nguồn để được hiệu suất.";
VLFormulas[146].note="Cộng 273,15 khi đổi giá trị nhiệt độ Celsius sang kelvin. Chênh lệch nhiệt độ có cùng trị số.";
VLFormulas[147].note="Theo quy ước nhận vào dương, A là công hệ nhận và Q là nhiệt lượng hệ nhận.";
VLFormulas[148].note="Áp dụng khi chất không chuyển thể, c gần như không đổi và Δt là độ biến thiên nhiệt độ.";
VLFormulas[149].note="λ là nhiệt nóng chảy riêng. Chất rắn kết tinh đã ở nhiệt độ nóng chảy.";
VLFormulas[150].note="L là nhiệt hóa hơi riêng ở điều kiện đang xét. Đơn vị J/kg.";
VLFormulas[151].note="Trong hệ cách nhiệt, tổng nhiệt lượng các vật nóng tỏa ra bằng tổng nhiệt lượng phần còn lại thu vào.";
VLFormulas[152].note="Lượng khí cố định ở nhiệt độ không đổi có tích pV không đổi. Dùng áp suất tuyệt đối.";
VLFormulas[153].note="Khi áp suất không đổi, thể tích tỉ lệ thuận với nhiệt độ tuyệt đối. Luôn đổi sang kelvin.";
VLFormulas[154].note="Với lượng khí và thể tích không đổi, tỉ số giữa áp suất tuyệt đối và nhiệt độ tuyệt đối không đổi.";
VLFormulas[155].note="Tính pV/T ở hai trạng thái của cùng lượng khí lí tưởng.";
VLFormulas[156].note="Dùng áp suất Pa, thể tích m³, nhiệt độ K và lượng chất mol khi lấy R theo hệ SI.";
VLFormulas[157].note="N là số phân tử, M là khối lượng mol. Hai khối lượng m và M cần thống nhất đơn vị khối lượng.";
VLFormulas[158].note="Áp suất xuất phát từ trao đổi động lượng với thành bình. ρ là khối lượng riêng của khí.";
VLFormulas[159].note="Động năng tịnh tiến trung bình mỗi phân tử chỉ phụ thuộc nhiệt độ tuyệt đối.";
VLFormulas[160].note="θ là góc giữa hướng dòng điện và từ trường. Lực bằng 0 khi hai hướng song song.";
VLFormulas[161].note="Đặt dây vuông góc từ trường để sinθ bằng 1, rồi chia lực cho tích Il.";
VLFormulas[162].note="α đo từ pháp tuyến mặt khung, không phải từ mặt phẳng khung.";
VLFormulas[163].note="Dấu âm thể hiện định luật Lenz. Nhân với N khi từ thông đã cho tính cho một vòng.";
VLFormulas[164].note="Đại lượng tức thời biến thiên tuần hoàn với chu kì 2π/ω. I₀ là biên độ dòng điện.";
VLFormulas[165].note="Bình phương trung bình hàm sin hoặc cos qua một chu kì bằng 1/2. Lấy căn để được giá trị hiệu dụng.";
VLFormulas[166].note="Cùng từ thông biến thiên qua mỗi vòng nên tỉ số điện áp tỉ lệ với tỉ số số vòng dây.";
VLFormulas[167].note="Z là số proton, N là số neutron. Số khối là số nguyên, không có đơn vị.";
VLFormulas[168].note="Thể tích hạt nhân gần tỉ lệ với số nucleon, do đó bán kính tỉ lệ với căn bậc ba của A.";
VLFormulas[169].note="Dùng khối lượng hạt nhân, phân biệt với khối lượng nguyên tử có cả electron.";
VLFormulas[170].note="Nhân độ hụt khối với bình phương tốc độ ánh sáng để tính năng lượng cần tách hạt nhân.";
VLFormulas[171].note="Chia năng lượng liên kết cho số nucleon, kết quả thường tính bằng MeV/nucleon.";
VLFormulas[172].note="Đây là năng lượng nghỉ. Một đơn vị khối lượng nguyên tử tương ứng khoảng 931,5 MeV năng lượng nghỉ.";
VLFormulas[173].note="Lấy tổng khối lượng trước trừ tổng khối lượng sau. Q dương cho biết phản ứng tỏa năng lượng.";
VLFormulas[174].note="Sau mỗi chu kì bán rã, số hạt nhân mẹ còn lại trung bình giảm một nửa.";
VLFormulas[175].note="Đặt t = T trong định luật phân rã mũ, khi đó exp(−λT) = 1/2.";
VLFormulas[176].note="Độ phóng xạ là số phân rã trung bình mỗi giây. Một becquerel ứng với một phân rã mỗi giây.";
