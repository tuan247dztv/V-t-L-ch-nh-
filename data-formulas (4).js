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
