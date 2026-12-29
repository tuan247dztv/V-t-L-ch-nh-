// Bài đọc và dữ kiện cho các mô hình. Đơn vị hiển thị được ghi ở từng thanh điều chỉnh.
const VLBooks = (()=>{
 const lessons=[];
 function add(code,g,c,title,ask,body,tex,example,params){
   const chapter=(g===11?'':'g'+g+'_')+'ch'+c;
   lessons.push({id:'book_'+code,code,grade:String(g),c,chapter,title,ask,body,tex,example,
     params:params.map(p=>{const [label,unit,min,max,step,value]=p;return {label,unit,min,max,step,value}})});
 }
 add('scale',6,1,'Cân bằng lực kế','Cùng một vật sẽ kéo giãn lò xo thế nào trên Mặt Trăng?',
 'Lực kế lò xo cho biết độ lớn của lực. Khi vật treo đứng yên, lực đàn hồi cân bằng với trọng lực. Khối lượng đo bằng kilôgam, còn trọng lượng đo bằng niutơn. Kéo thanh gia tốc trọng trường về 1,6 để mô phỏng Mặt Trăng.',
 'P=mg','Vật 0,5 kg nặng khoảng 5 N trên Trái Đất nếu lấy g = 10 N/kg. Trên Mặt Trăng vật vẫn có khối lượng 0,5 kg nhưng chỉ nặng khoảng 0,8 N.',
 [['Khối lượng','kg',.1,1,.1,.5],['Gia tốc trọng trường','N/kg',1.6,10,.1,9.8]]);
 add('moon',6,2,'Các pha của Mặt Trăng','Vì sao ta có thể thấy trăng khuyết dù Mặt Trời vẫn chiếu sáng một nửa Mặt Trăng?',
 'Mặt Trăng phản chiếu ánh sáng Mặt Trời. Khi nó chuyển động quanh Trái Đất, phần sáng mà người quan sát thấy thay đổi. Hình bên trái nhìn từ phía trên quỹ đạo, bên phải là phần đĩa sáng nhìn từ Trái Đất. Mô hình bỏ qua hiện tượng thực.',
 'T\\approx29{,}53\\ \\text{ngày}','Từ trăng mới đến trăng tròn mất khoảng nửa chu kì, tức gần 14,8 ngày. Hai thời điểm thượng huyền và hạ huyền đều thấy nửa đĩa sáng.',
 [['Ngày từ trăng mới','ngày',0,29.53,.01,8]]);
 add('race',7,1,'Cuộc đua trên đường thẳng','Hai xe xuất phát cùng lúc. Xe nào đến đích sớm hơn?',
 'Tốc độ cho biết quãng đường đi được trong một đơn vị thời gian. Trên cùng đường đua 100 m, thời gian về đích tỉ lệ nghịch với tốc độ nếu mỗi xe chuyển động đều. Hãy thử đặt tốc độ xe thứ hai gấp đôi xe thứ nhất.',
 't=\\frac{s}{v}','Xe đi 5 m/s cần 20 giây để đi hết 100 m. Xe đi 10 m/s chỉ cần 10 giây.',
 [['Tốc độ xe A','m/s',2,20,1,10],['Tốc độ xe B','m/s',2,20,1,8]]);
 add('echo',7,2,'Đo khoảng cách bằng tiếng vang','Tại sao phải chia đôi quãng đường âm đã đi?',
 'Một xung âm đi từ nguồn đến vách rồi phản xạ về nguồn. Thời gian đo được bao gồm cả hai lượt. Trong một môi trường đồng nhất, quãng đường âm đi được bằng hai lần khoảng cách từ nguồn tới vách.',
 'd=\\frac{v\\Delta t}{2}','Nếu âm truyền với tốc độ 340 m/s và quay lại sau 0,4 s thì vách ở cách 68 m.',
 [['Khoảng cách','m',10,170,1,68],['Tốc độ âm','m/s',300,380,1,340]]);
 add('mirror',7,3,'Tia sáng và pháp tuyến','Góc phản xạ được đo từ mặt gương hay từ pháp tuyến?',
 'Tại điểm tới, dựng đường vuông góc với gương. Đường này là pháp tuyến. Tia tới và tia phản xạ nằm ở hai phía của pháp tuyến và tạo với nó hai góc bằng nhau. Góc tới càng lớn thì tia sáng càng gần mặt gương.',
 "i'=i",'Tia tới hợp mặt gương một góc 30° thì góc tới bằng 60°. Hai tia tạo thành góc 120°.',
 [['Góc tới','°',0,80,1,40]]);
 add('press',8,1,'Máy ép thủy lực','Một lực nhỏ có thể nâng vật nặng bằng cách nào?',
 'Áp suất tăng thêm trong chất lỏng kín được truyền đi theo mọi hướng. Với hai pít-tông cùng độ cao, lực tác dụng trên mỗi pít-tông tỉ lệ với diện tích của nó. Máy ép lí tưởng được lợi về lực nhưng thiệt về đường đi.',
 'F_2=F_1\\frac{S_2}{S_1}','Khi diện tích pít-tông lớn gấp 5 lần, lực 60 N tạo lực nâng 300 N. Để nâng 1 cm, pít-tông nhỏ phải đi xuống 5 cm.',
 [['Lực ép','N',10,200,5,60],['Tỉ số diện tích','lần',1,9,1,5]]);
 add('wrench',8,2,'Xoay cờ lê','Cùng một lực, kéo theo hướng nào giúp vặn ốc dễ nhất?',
 'Cánh tay đòn là khoảng cách vuông góc từ trục quay đến giá của lực. Nếu lực dọc theo cán cờ lê thì cánh tay đòn bằng 0. Khi lực vuông góc với cán, cánh tay đòn lớn nhất và bằng chiều dài cán.',
 'M=Fd','Cán dài 0,3 m, kéo vuông góc với lực 20 N thì moment bằng 6 N·m. Đổi góc thành 30° thì cánh tay đòn chỉ còn 0,15 m.',
 [['Chiều dài cán','cm',10,40,1,30],['Góc kéo','°',0,180,1,70],['Lực kéo','N',5,50,1,20]]);
 add('mix',8,3,'Trộn nước nóng và lạnh','Nhiệt độ cuối có luôn bằng trung bình cộng hai nhiệt độ?',
 'Nước nóng truyền năng lượng sang nước lạnh cho tới khi nhiệt độ hai phần bằng nhau. Giả sử bình cách nhiệt và bỏ qua nhiệt dung của bình. Nhiệt độ cân bằng nghiêng về phía phần nước có khối lượng lớn hơn.',
 'Q_{\\text{tỏa}}=Q_{\\text{thu}}','Trộn 200 g nước 80 °C với 400 g nước 20 °C, nhiệt độ cân bằng là 40 °C. Nếu hai phần cùng khối lượng thì kết quả là 50 °C.',
 [['Nước nóng','g',50,500,10,200],['Nước lạnh','g',50,500,10,400],['Nhiệt độ nóng','°C',40,95,1,80]]);
 add('track',9,1,'Bảo toàn cơ năng','Xe trượt nhanh nhất ở đâu trên đường ray?',
 'Thả xe không vận tốc ban đầu từ độ cao h. Càng xuống thấp, thế năng của xe càng giảm và động năng càng tăng. Trên đường ray không ma sát, tổng hai dạng năng lượng này không đổi. Chọn mốc thế năng ở đáy và lấy g = 10 m/s².',
 'mgh=mgz+\\frac12mv^2','Xe xuất phát ở độ cao 5 m có tốc độ 10 m/s tại đáy. Thay đổi khối lượng làm thay đổi năng lượng nhưng không làm đổi tốc độ tại đáy.',
 [['Độ cao thả','m',1,10,.5,5],['Khối lượng','kg',1,20,1,4]]);
 add('tir',9,2,'Góc giới hạn và sợi quang','Khi nào tia khúc xạ biến mất?',
 'Chiếu ánh sáng từ môi trường chiết suất n lớn hơn 1 ra không khí. Góc khúc xạ lớn hơn góc tới khác 0. Tại góc giới hạn, tia khúc xạ đi sát mặt phân cách. Vượt góc này xảy ra phản xạ toàn phần, nguyên lí dẫn sáng trong sợi quang.',
 'i_{\\mathrm{gh}}=\\arcsin(1/n)','Từ thủy tinh có n = 1,5 ra không khí, góc giới hạn xấp xỉ 41,8°. Thử so sánh các góc tới 40° và 45°.',
 [['Góc tới','°',0,80,.1,45],['Chiết suất','',1.1,2.5,.01,1.5]]);
 add('wire',9,3,'Điện trở của dây dẫn','Dây dài gấp đôi và tiết diện lớn gấp đôi thì điện trở thay đổi thế nào?',
 'Điện trở suất phụ thuộc vật liệu và nhiệt độ. Ở nhiệt độ xác định, điện trở của dây đồng chất tăng theo chiều dài và giảm khi tăng diện tích tiết diện. Ở đây điện trở suất tính bằng Ω·mm²/m để dùng trực tiếp với tiết diện mm².',
 'R=\\rho\\frac{l}{S}','Với ρ = 0,017 Ω·mm²/m, dây dài 100 m và tiết diện 1 mm² có R = 1,7 Ω. Nếu cùng nhân đôi l và S thì R giữ nguyên.',
 [['Chiều dài','m',10,200,5,100],['Tiết diện','mm²',.5,5,.1,1],['Điện trở suất','Ω·mm²/m',.017,1.1,.001,.017]]);
 add('meter',9,3,'Công tơ điện gia đình','Công suất lớn hơn có luôn tốn nhiều điện hơn?',
 'Điện năng tiêu thụ còn phụ thuộc thời gian sử dụng. Trên công tơ điện, một số điện tương ứng với 1 kWh. Hãy đổi công suất sang kW trước khi nhân với số giờ hoạt động.',
 'E=\\mathcal P t','Ấm 2 000 W đun trong 15 phút tiêu thụ 0,5 kWh, bằng bóng 50 W thắp liên tục 10 giờ.',
 [['Công suất','W',50,3000,50,2000],['Thời gian','phút',5,600,5,15]]);
 add('fall',10,1,'Rơi tự do trên các hành tinh','Trong chân không, vật rơi trên Mặt Trăng hay Trái Đất nhanh hơn?',
 'Khi chỉ còn trọng lực, một vật được thả từ trạng thái nghỉ có vận tốc tăng đều theo thời gian. Chọn chiều dương xuống dưới. Các dấu chấm cách nhau những khoảng thời gian bằng nhau cho thấy quãng đường tăng nhanh dần.',
 'h=\\frac12gt^2,\\quad v=gt','Từ độ cao 20 m với g = 10 m/s², thời gian rơi bằng 2 s và tốc độ chạm đất bằng 20 m/s.',
 [['Độ cao','m',5,100,1,20],['Gia tốc g','m/s²',1.6,25,.1,9.8]]);
 add('atwood',10,2,'Ròng rọc Atwood','Phải thay đổi khối lượng nào để đảo chiều chuyển động?',
 'Hai vật nối bằng sợi dây nhẹ không dãn vắt qua ròng rọc lí tưởng. Độ lớn gia tốc của hai vật bằng nhau. Lấy chiều đi xuống của vật thứ hai làm chiều dương cho hệ. Hiệu trọng lượng kéo cả hai vật chuyển động.',
 'a=\\frac{m_2-m_1}{m_1+m_2}g','Khi hai vật nặng bằng nhau và ban đầu đứng yên, hệ cân bằng. Với 2 kg và 3 kg, lấy g = 9,8 m/s², gia tốc bằng 1,96 m/s².',
 [['Khối lượng trái','kg',1,10,.5,2],['Khối lượng phải','kg',1,10,.5,3]]);
 add('impact',10,3,'Va chạm mềm','Sau khi dính vào nhau, hai xe sẽ đi theo chiều nào?',
 'Xe thứ nhất chuyển động đến xe thứ hai đang đứng yên. Trong thời gian va chạm ngắn, bỏ qua ngoại lực theo phương ngang. Động lượng của hệ bảo toàn nhưng một phần động năng chuyển thành nội năng, âm thanh và năng lượng biến dạng.',
 'v=\\frac{m_1v_1}{m_1+m_2}','Nếu hai xe cùng khối lượng, vận tốc chung bằng một nửa vận tốc ban đầu và động năng còn một nửa.',
 [['Xe đang chạy','kg',1,6,1,2],['Xe đứng yên','kg',1,6,1,2],['Tốc độ ban đầu','m/s',1,10,1,5]]);
 add('orbit',10,4,'Chuyển động tròn đều','Tốc độ không đổi, tại sao vẫn có gia tốc?',
 'Vectơ vận tốc luôn tiếp tuyến với quỹ đạo và đổi hướng liên tục. Gia tốc hướng vào tâm làm đổi hướng vận tốc. Mũi tên xanh biểu diễn vận tốc, mũi tên vàng biểu diễn hướng gia tốc.',
 'v=\\omega r,\\quad a_{\\mathrm{ht}}=\\omega^2r','Giữ bán kính và tăng gấp đôi tốc độ góc. Tốc độ dài tăng gấp đôi nhưng gia tốc hướng tâm tăng gấp bốn.',
 [['Bán kính','m',.5,3,.1,2],['Tốc độ góc','rad/s',.5,5,.1,2]]);
 add('error',10,1,'Sai số phép đo','Kết quả đo nào nằm xa giá trị trung bình nhất?',
 'Đo chiều dài ba lần rồi lấy giá trị trung bình. Sai số tuyệt đối của mỗi lần đo là độ lệch tuyệt đối so với giá trị đó. Tại đây chỉ tính sai số ngẫu nhiên trung bình, chưa cộng sai số dụng cụ.',
 '\\overline{\\Delta l}=\\frac{1}{3}\\sum_{i=1}^3|l_i-\\bar l|','Với ba số đo 9,8 cm, 10 cm và 10,2 cm, trung bình bằng 10 cm. Sai số ngẫu nhiên trung bình xấp xỉ 0,13 cm.',
 [1,2,3].map((n,i)=>['Lần đo '+n,'cm',9,11,.1,[9.8,10,10.2][i]]));
 add('pendulum',11,1,'Con lắc đơn','Chiều dài dây tác động thế nào đến nhịp đung đưa?',
 'Khi góc lệch nhỏ, thành phần tiếp tuyến của trọng lực kéo vật về vị trí cân bằng và gần tỉ lệ với li độ. Bỏ qua ma sát, chu kì phụ thuộc chiều dài dây và gia tốc trọng trường. Đồ thị bên phải biểu diễn góc lệch theo thời gian.',
 'T=2\\pi\\sqrt{\\frac{l}{g}}','Tăng chiều dài từ 0,4 m lên 1,6 m làm chu kì tăng gấp đôi. Thay đổi góc ban đầu trong giới hạn nhỏ gần như không ảnh hưởng đến chu kì.',
 [['Chiều dài dây','m',.2,2,.05,1],['Góc ban đầu','°',2,10,1,8],['Gia tốc g','m/s²',1.6,12,.1,9.8]]);
 add('beats',11,2,'Phách âm','Vì sao hai âm gần tần số tạo ra những nhịp to nhỏ luân phiên?',
 'Hai dao động cùng biên độ có lúc tăng cường, có lúc triệt tiêu nhau. Bao biên độ của tổng thay đổi chậm hơn dao động thành phần. Hai tần số càng gần nhau thì khoảng thời gian giữa hai lần âm to liên tiếp càng dài.',
 'f_{\\text{phách}}=|f_1-f_2|','Hai âm 440 Hz và 443 Hz tạo 3 phách mỗi giây. Hình vẽ dùng tần số thấp để thấy rõ từng chu kì.',
 [['Tần số thứ nhất','Hz',10,24,1,15],['Tần số thứ hai','Hz',10,24,1,17]]);
 add('plates',11,3,'Điện trường giữa hai bản','Tăng khoảng cách hai bản khi giữ điện áp thì điện trường thay đổi thế nào?',
 'Hai bản phẳng tích điện trái dấu tạo ra điện trường gần đều trong khoảng giữa, xa mép bản. Đường sức hướng từ bản dương sang bản âm. Lực tác dụng lên hạt mang điện âm có chiều ngược với điện trường.',
 'E=\\frac{U}{d},\\quad \\vec F=q\\vec E','Hiệu điện thế 120 V đặt vào hai bản cách nhau 4 cm tạo điện trường 3 000 V/m. Đổi dấu điện tích để quan sát lực đổi chiều.',
 [['Hiệu điện thế','V',20,300,10,120],['Khoảng cách','cm',1,10,.5,4],['Điện tích','nC',-5,5,1,2]]);
 add('joule',11,4,'Đốt nóng bằng dòng điện','Vì sao dây điện nóng nhanh khi tăng cường độ dòng điện?',
 'Electron truyền năng lượng cho mạng tinh thể khi chuyển động có hướng trong dây dẫn. Ở điện trở không đổi, nhiệt lượng tỏa ra tỉ lệ với bình phương cường độ dòng điện và thời gian. Màu dây minh họa công suất tỏa nhiệt.',
 'Q=I^2Rt','Giữ R = 5 Ω và t = 10 s, tăng dòng điện từ 2 A lên 4 A làm nhiệt lượng tăng từ 200 J lên 800 J.',
 [['Cường độ dòng điện','A',0,6,.1,2],['Điện trở','Ω',1,20,1,5],['Thời gian','s',1,60,1,10]]);
 add('heat',12,1,'Từ nước đá đến hơi nước','Tại sao nhiệt độ đứng yên trong lúc vẫn cấp nhiệt?',
 'Ở áp suất khí quyển tiêu chuẩn, nước đá tinh khiết nóng chảy ở 0 °C và nước sôi ở 100 °C. Trong lúc chuyển thể, năng lượng làm thay đổi liên kết giữa các phân tử. Mô hình bắt đầu với đá ở 0 °C và bỏ qua thất thoát nhiệt.',
 'Q_{\\text{nc}}=m\\lambda,\\quad Q_{\\text{hh}}=mL','Để biến 1 kg đá ở 0 °C thành nước ở 100 °C cần khoảng 334 + 420 = 754 kJ. Hóa hơi hoàn toàn còn cần thêm khoảng 2 260 kJ.',
 [['Nhiệt lượng đã cấp','kJ',0,3014,1,600],['Khối lượng đá','kg',.25,1,.05,1]]);
 add('gas',12,2,'Chuyển động nhiệt phân tử','Nhiệt độ tuyệt đối liên hệ thế nào với tốc độ phân tử?',
 'Trong khí lí tưởng, các phân tử chuyển động hỗn loạn. Khi nhiệt độ tăng, động năng tịnh tiến trung bình tăng cùng tỉ lệ. Hình minh họa chuyển động trong hai chiều, số liệu bên dưới tính cho khí ba chiều.',
 '\\overline W_{\\text{đ}}=\\frac32 kT','Với cùng chất khí, tăng nhiệt độ từ 200 K lên 800 K làm động năng trung bình tăng 4 lần và tốc độ hiệu dụng tăng 2 lần.',
 [['Nhiệt độ','K',100,900,10,300],['Khối lượng mol','g/mol',2,44,2,28]]);
 add('flux',12,3,'Từ thông qua khung dây','Khi nào có nhiều đường sức xuyên qua khung nhất?',
 'Từ thông phụ thuộc diện tích chiếu của khung lên mặt phẳng vuông góc với từ trường. Góc α được đo giữa vectơ cảm ứng từ và pháp tuyến đã chọn của khung. Hình biểu diễn khung nhìn nghiêng.',
 '\\Phi=BS\\cos\\alpha','Khung rộng 0,02 m² trong từ trường 0,5 T có từ thông cực đại 0,01 Wb. Khi α = 90°, từ thông bằng 0.',
 [['Góc pháp tuyến','°',0,180,1,35],['Từ trường','T',.1,1,.1,.5],['Diện tích','cm²',50,400,10,200]]);
 add('transform',12,3,'Máy biến áp lí tưởng','Tăng số vòng dây thứ cấp thì điện áp thay đổi ra sao?',
 'Dòng điện xoay chiều ở cuộn sơ cấp tạo từ thông biến thiên trong lõi. Mỗi vòng dây nhận cùng suất điện động cảm ứng. Bỏ qua tổn hao và sụt áp, tỉ số điện áp hiệu dụng bằng tỉ số số vòng.',
 '\\frac{U_2}{U_1}=\\frac{N_2}{N_1}','Máy có 500 vòng sơ cấp và 100 vòng thứ cấp biến điện áp xoay chiều 220 V thành 44 V. Số vòng trên hình chỉ minh họa tỉ lệ.',
 [['Điện áp vào','V',10,240,10,220],['Vòng sơ cấp','vòng',100,1000,50,500],['Vòng thứ cấp','vòng',100,1000,50,100]]);
 add('ac',12,3,'Máy phát điện xoay chiều','Vì sao khung dây quay đều tạo ra điện áp hình sin?',
 'Từ thông qua cuộn dây quay biến thiên theo hàm cos. Theo định luật Faraday, suất điện động bằng tốc độ biến thiên từ thông lấy dấu âm. Vì vậy khi từ thông đạt cực trị thì suất điện động tức thời bằng 0.',
 'e=NBS\\omega\\sin(\\omega t)','Với N = 100, B = 0,5 T, S = 0,02 m² và tốc độ góc 10 rad/s, biên độ suất điện động là 10 V.',
 [['Tốc độ góc','rad/s',1,15,.5,10],['Số vòng','vòng',10,200,10,100],['Cảm ứng từ','T',.1,1,.1,.5]]);
 add('binding',12,4,'Độ hụt khối và năng lượng','Khối lượng thay đổi liên hệ với năng lượng liên kết ra sao?',
 'Tổng khối lượng các nucleon riêng lẻ lớn hơn khối lượng hạt nhân liên kết. Phần chênh lệch tương ứng với năng lượng cần để tách hạt nhân thành các nucleon. Mô hình minh họa phép đổi đơn vị, các giá trị tùy chỉnh không đại diện cho đồng vị cụ thể.',
 'E_{\\text{lk}}=\\Delta m c^2','Độ hụt khối 0,03 u tương ứng khoảng 27,945 MeV. Chia cho số nucleon A để tính năng lượng liên kết riêng.',
 [['Độ hụt khối','u',.001,.2,.001,.03],['Số nucleon','',2,30,1,4]]);
 add('calor',12,1,'So sánh nhiệt dung riêng','Cấp cùng nhiệt lượng, chất nào tăng nhiệt độ nhanh hơn?',
 'Nhiệt dung riêng cho biết năng lượng cần để làm 1 kg chất tăng nhiệt độ 1 K. Hai mẫu cùng khối lượng và nhận cùng năng lượng sẽ có độ tăng nhiệt độ khác nhau nếu nhiệt dung riêng khác nhau. Mẫu A là nước, mẫu B có thể điều chỉnh.',
 'Q=mc\\Delta T','Cấp 4 200 J cho 1 kg nước làm nước tăng khoảng 1 K. Cùng điều kiện, mẫu có c = 420 J/(kg·K) tăng 10 K.',
 [['Nhiệt lượng','J',1000,10000,100,4200],['Khối lượng','kg',.5,2,.1,1],['Nhiệt dung riêng B','J/(kg·K)',400,4200,20,900]]);

 add('phase',11,1,'Dao động điều hòa','Một vật đi lên, đi xuống. Vì sao đồ thị li độ lại có dạng hình sin?',
 'Chọn gốc O ở vị trí cân bằng, chiều dương hướng lên. Ghi li độ ở những thời điểm cách đều nhau. Khi vật đi từ biên trên qua O đến biên dưới, các điểm lần lượt đi từ đỉnh xuống đáy của đường hình sin.',
 'x=A\\cos(\\omega t+\\varphi)','Nếu thả vật ở biên dương với biên độ 8 cm thì sau một phần tư chu kì, vật qua O theo chiều âm. Sau nửa chu kì, vật ở vị trí −8 cm.',
 [['Biên độ A','cm',2,10,.5,8],['Tần số góc ω','rad/s',.5,6,.1,2],['Pha ban đầu φ','°',-180,180,1,0]]);
 // Số bài tham khảo theo Kết nối tri thức. Dấu + chỉ phần vận dụng mở rộng.
 const sections=String.raw`
phase|1–2|Đồ thị li độ theo thời gian|Phương trình dao động|$A$ là độ lớn li độ cực đại. Góc $\omega t+\varphi$ là pha tại thời điểm $t$, còn $\varphi$ là pha lúc bắt đầu. Điểm M quay đều một vòng trong thời gian $T=\frac{2\pi}{\omega}$.|Kéo điểm M hoặc quả nặng. Quan sát ba điểm luôn cùng độ cao.|Cho $x=2\cos(4\pi t+\frac{\pi}{2})$ (cm), $t$ tính bằng giây. Xác định biên độ, pha ban đầu và li độ ở $t=2$ s.|$+2$ cm|$0$ cm|$-2$ cm|1|Đối chiếu với dạng chuẩn, ta có $A=2$ cm, $\varphi=\frac{\pi}{2}$ rad, $\omega=4\pi$ rad/s.|Pha ở giây thứ hai bằng $8\pi+\frac{\pi}{2}=\frac{17\pi}{2}$ rad. Sau bốn vòng trọn vẹn, $\cos(\frac{17\pi}{2})=0$ nên vật ở vị trí cân bằng.
scale|42–43|Vạch chia trên lực kế|Trọng lượng và khối lượng|$m$ đo bằng kg. Hệ số $g$ cho biết mỗi kilôgam chịu lực hút bao nhiêu niutơn. Lực kế chỉ đúng trọng lượng khi vật treo đứng yên.|Kéo g từ 10 về 1,6 N/kg. Đại lượng nào không đổi?|Một vật có khối lượng 0,4 kg. Trên Mặt Trăng với $g=1{,}6$ N/kg, lực kế chỉ bao nhiêu?|4 N|0,4 N|0,64 N|2|Khối lượng vẫn bằng 0,4 kg khi chuyển vật lên Mặt Trăng.|Nhân khối lượng với cường độ trọng trường tại đó, $P=0{,}4\times1{,}6=0{,}64$ N.
moon|53|Nửa sáng của Mặt Trăng|Chu kì lặp lại của pha|Mặt Trăng không tự phát sáng. Chu kì pha là thời gian giữa hai lần trăng mới liên tiếp, dài hơn một vòng quỹ đạo so với các sao xa.|Tua tới ngày thứ 7,4 rồi tới ngày thứ 14,8. So sánh hai hình bên phải.|Khoảng một tuần sau trăng mới, ta nhìn thấy bao nhiêu phần đĩa Mặt Trăng được chiếu sáng?|Khoảng một nửa|Toàn bộ|Gần như không có|0|Một tuần xấp xỉ một phần tư chu kì pha. Khi đó hướng nhìn từ Trái Đất gần vuông góc với hướng chiếu sáng.|Một nửa đĩa trăng nhìn thấy sáng lên. Đây là pha thượng huyền.
race|8–10|Hai xe cùng xuất phát|Thời gian về đích|Khi quãng đường $s$ cố định, thời gian $t$ tỉ lệ nghịch với tốc độ $v$. Dùng mét và mét trên giây để nhận kết quả theo giây.|Giữ B ở 8 m/s rồi tăng A từ 8 lên 16 m/s.|Xe A chạy 10 m/s, xe B chạy 8 m/s trên đường dài 100 m. A về sớm bao lâu?|2 s|2,5 s|5 s|1|Tính riêng thời gian mỗi xe, $t_A=100/10=10$ s và $t_B=100/8=12{,}5$ s.|Độ chênh bằng $12{,}5-10=2{,}5$ s. Hiệu hai tốc độ không phải hiệu hai thời gian.
echo|14|Đường đi của âm|Từ thời gian đến khoảng cách|$\Delta t$ là thời gian từ khi phát đến khi nhận lại âm. Quãng đường đi và về bằng hai lần khoảng cách tới vách.|Thay đổi khoảng cách tới vách và theo dõi mặt sóng đổi hướng.|Sau 0,6 s ta nghe tiếng vang. Biết âm truyền với tốc độ 340 m/s, vách cách ta bao xa?|204 m|56,7 m|102 m|2|Âm đi được $340\times0{,}6=204$ m trong cả hành trình.|Chia đôi quãng đường vì người phát và người nghe ở cùng vị trí. Khoảng cách là 102 m.
mirror|16|Tia tới và tia phản xạ|Cách đo góc|Dựng pháp tuyến vuông góc với gương tại điểm tới. Hai tia nằm về hai phía pháp tuyến và tạo với nó hai góc bằng nhau.|Kéo góc tới về 0° để hai tia trùng đường đi.|Tia tới hợp với mặt gương góc 30°. Góc phản xạ bằng bao nhiêu?|60°|30°|90°|0|Góc tới đo từ pháp tuyến nên $i=90^\circ-30^\circ=60^\circ$.|Theo định luật phản xạ, góc phản xạ bằng góc tới, tức 60°.
press|16 +|Truyền áp suất|Tỉ số lực và diện tích|Bỏ qua ma sát và chênh lệch độ cao. Áp suất tăng thêm truyền nguyên vẹn trong chất lỏng kín. Pít-tông lớn đi quãng đường ngắn hơn.|Tăng tỉ số diện tích, so sánh độ dịch chuyển của hai pít-tông.|Pít-tông lớn có diện tích gấp 6 lần pít-tông nhỏ. Lực ép 50 N tạo ra lực nâng bao nhiêu?|56 N|300 N|8,33 N|1|Áp suất tăng thêm ở hai bên bằng nhau, $F_1/S_1=F_2/S_2$.|Suy ra $F_2=50\times6=300$ N. Cái lợi về lực đi kèm quãng dịch chuyển nhỏ hơn.
wrench|18–19|Tác dụng làm quay|Cánh tay đòn|$d$ là khoảng cách vuông góc từ trục quay tới giá của lực. Khi kéo dọc cán, giá lực đi qua trục nên moment bằng 0.|Giữ lực cố định rồi quét góc kéo từ 0° đến 180°.|Cờ lê dài 25 cm. Kéo vuông góc ở đầu cán với lực 20 N thì moment bằng bao nhiêu?|500 N·m|0,8 N·m|5 N·m|2|Kéo vuông góc nên cánh tay đòn bằng chiều dài cán, $d=0{,}25$ m.|Moment bằng $20\times0{,}25=5$ N·m.
mix|26, 28 +|Dòng truyền nhiệt|Cân bằng nhiệt|Nước nóng tỏa nhiệt, nước lạnh thu nhiệt. Nếu bỏ qua bình chứa và thất thoát, phần nước có khối lượng lớn hơn làm nhiệt độ cuối gần nhiệt độ ban đầu của nó hơn.|Đặt hai lượng nước bằng nhau rồi tăng riêng lượng nước lạnh.|Trộn 100 g nước 80 °C với 300 g nước 20 °C. Bỏ qua thất thoát, nhiệt độ cuối là bao nhiêu?|35 °C|50 °C|65 °C|0|Hai phần nước có cùng nhiệt dung riêng. Cân bằng nhiệt cho $100(80-t)=300(t-20)$.|Thu gọn được $140=4t$, suy ra $t=35$ °C, gần phía nước lạnh hơn.
track|2–3|Từ trên cao xuống đáy|Chuyển hóa cơ năng|Chọn đáy làm mốc thế năng. Nếu không có ma sát, phần thế năng giảm đi đúng bằng phần động năng tăng lên.|So sánh hai cột năng lượng khi xe qua đáy và khi lên cao.|Thả xe từ độ cao 3,2 m, bỏ qua ma sát, lấy $g=10$ m/s². Tốc độ ở đáy bằng bao nhiêu?|32 m/s|8 m/s|6,4 m/s|1|Tại đáy, toàn bộ thế năng ban đầu đã chuyển thành động năng, $mgh=mv^2/2$.|Khử khối lượng và lấy căn dương, $v=\sqrt{2\times10\times3{,}2}=8$ m/s.
tir|5–6|Tia sáng đi ra không khí|Ngưỡng phản xạ toàn phần|Ánh sáng đi từ môi trường chiết suất cao sang thấp. Đúng tại góc giới hạn, tia khúc xạ đi sát mặt phân cách. Vượt ngưỡng này mới có phản xạ toàn phần.|Đặt n bằng 1,5 rồi kéo chậm từ 40° đến 45°.|Từ thủy tinh có $n=1{,}5$ ra không khí, tia tới tạo góc 50° với pháp tuyến. Điều gì xảy ra?|Tia khúc xạ đi sát mặt phân cách|Tia truyền thẳng|Phản xạ toàn phần|2|Góc giới hạn thỏa mãn $\sin i_{gh}=1/1{,}5$, nên $i_{gh}\approx41{,}8^\circ$.|Góc tới 50° vượt góc giới hạn và tia đi từ môi trường chiết suất lớn sang nhỏ.
wire|11|Hình dạng dây dẫn|Điện trở suất|Với cùng vật liệu và nhiệt độ, dây dài cản dòng điện nhiều hơn. Tiết diện lớn làm điện trở nhỏ hơn. Đơn vị của $\rho$ phải phù hợp với đơn vị chiều dài và tiết diện.|Nhân đôi chiều dài rồi nhân đôi tiết diện. Theo dõi điện trở.|Chiều dài dây tăng gấp ba và tiết diện tăng gấp đôi. Vật liệu, nhiệt độ không đổi. Điện trở thay đổi ra sao?|Gấp 1,5 lần|Gấp 6 lần|Còn một nửa|0|Điện trở tỉ lệ thuận với chiều dài và tỉ lệ nghịch với tiết diện.|Thay hai hệ số vào tỉ số $R'/R=3/2=1{,}5$.
meter|13|Số điện trên công tơ|Công suất và thời gian|Dùng kW và giờ để tính kWh. Một số điện tương ứng với 1 kWh, tức 3,6 triệu joule.|So sánh 1 000 W trong 30 phút với 500 W trong 60 phút.|Bếp 1 500 W hoạt động liên tục 20 phút dùng bao nhiêu điện?|30 kWh|0,5 kWh|3 kWh|1|Đổi công suất thành 1,5 kW và thời gian thành $1/3$ giờ.|Điện năng bằng $1{,}5\times1/3=0{,}5$ kWh.
error|3|Lặp lại phép đo|Độ lệch tuyệt đối|Lấy trị tuyệt đối trước khi tính trung bình để các độ lệch trái dấu không triệt tiêu nhau. Sai số dụng cụ cần được xét riêng.|Kéo một kết quả ra xa hai số còn lại và quan sát đường trung bình.|Ba lần đo được 9,7 cm, 10,0 cm và 10,3 cm. Sai số ngẫu nhiên trung bình bằng bao nhiêu?|0 cm|0,3 cm|0,2 cm|2|Trung bình là 10,0 cm. Các độ lệch tuyệt đối lần lượt là 0,3 cm, 0 cm và 0,3 cm.|Trung bình của ba độ lệch là $(0{,}3+0+0{,}3)/3=0{,}2$ cm.
fall|10|Quãng đường rơi|Gia tốc trọng trường|Vật bắt đầu từ trạng thái nghỉ và chỉ chịu trọng lực. Với $g$ gần như không đổi, quãng đường tăng theo bình phương thời gian.|Đổi g từ 9,8 xuống 1,6 m/s² và theo dõi thời gian chạm đất.|Vật thả từ 45 m, lấy $g=10$ m/s². Sau bao lâu vật chạm đất?|3 s|4,5 s|9 s|0|Từ $h=gt^2/2$ suy ra $t^2=2h/g=9$ s².|Thời gian là nghiệm dương nên $t=3$ s.
atwood|15, 17 +|Hai vật nối qua ròng rọc|Chọn chiều dương|Chọn chiều vật bên phải đi xuống là dương. Dây nhẹ không giãn và ròng rọc lí tưởng cho hai vật cùng độ lớn gia tốc.|Đặt hai vật bằng nhau rồi đổi bên vật nặng hơn. Theo dõi dấu gia tốc.|Hai vật bên trái và phải lần lượt nặng 2 kg và 3 kg. Lấy $g=9{,}8$ m/s². Gia tốc bằng bao nhiêu?|9,8 m/s²|1,96 m/s²|4,9 m/s²|1|Hiệu trọng lượng kéo hệ chuyển động là $(3-2)g=9{,}8$ N.|Chia cho tổng khối lượng 5 kg được $a=1{,}96$ m/s². Vật phải đi xuống.
impact|29|Hai xe dính vào nhau|Bảo toàn động lượng|Nếu xung lượng ngoại lực không đáng kể, động lượng toàn hệ được bảo toàn. Một phần động năng chuyển thành nội năng và năng lượng biến dạng.|Tăng khối lượng xe đang đứng yên và theo dõi vận tốc chung.|Xe 2 kg chạy 6 m/s va chạm mềm với xe 4 kg đang đứng yên. Vận tốc chung bằng bao nhiêu?|6 m/s|3 m/s|2 m/s|2|Động lượng ban đầu bằng $2\times6=12$ kg·m/s.|Sau va chạm, hai xe cùng vận tốc nên $v=12/(2+4)=2$ m/s.
orbit|31–32|Vận tốc tiếp tuyến|Gia tốc hướng tâm|Vectơ vận tốc đổi hướng liên tục. Gia tốc hướng vào tâm, vuông góc với vận tốc. Khi bán kính cố định, gia tốc tăng theo bình phương tốc độ góc.|Giữ bán kính cố định và tăng tốc độ góc gấp đôi.|Một vật quay với bán kính 2 m và tốc độ góc 3 rad/s. Gia tốc hướng tâm là bao nhiêu?|18 m/s²|6 m/s²|12 m/s²|0|Tốc độ dài bằng $v=\omega r=6$ m/s.|Dùng $a_{ht}=v^2/r=36/2=18$ m/s².

pendulum|1–2 +|Góc lệch nhỏ|Nhịp dao động|Với góc nhỏ tính bằng radian, $\sin\alpha\approx\alpha$. Khi ấy chu kì gần như không phụ thuộc vào biên độ góc hay khối lượng quả nặng.|So sánh hai chiều dài 0,4 m và 1,6 m ở cùng một nơi.|Muốn tăng chu kì lên ba lần ở cùng một nơi, cần tăng chiều dài dây bao nhiêu lần?|3 lần|9 lần|6 lần|1|Giữ nguyên $g$, ta có $T'/T=\sqrt{l'/l}$.|Bình phương hai vế được $l'/l=3^2=9$. 
beats|12 +|Chồng chất hai sóng âm|Nhịp phách|Khi hai dao động lúc cùng pha, lúc ngược pha, biên độ tổng hợp thay đổi tuần hoàn. Khoảng cách giữa hai lần âm to liên tiếp là một chu kì phách.|Đưa hai tần số lại gần nhau. Quan sát khoảng cách giữa các đỉnh của đường bao.|Hai âm 440 Hz và 444 Hz tạo bao nhiêu phách mỗi giây?|442|884|4|2|Tần số phách là độ lớn hiệu hai tần số, $444-440=4$ Hz.|Mỗi giây có bốn lần âm to, cách nhau 0,25 s.
plates|18|Đường sức song song|Lực điện và dấu điện tích|Ở xa mép bản, điện trường gần đều, hướng từ bản dương sang bản âm. Điện tích âm chịu lực ngược chiều điện trường.|Đổi điện tích từ dương sang âm và theo dõi mũi tên trên hạt.|Hai bản cách nhau 3 cm, hiệu điện thế 90 V. Cường độ điện trường có độ lớn bao nhiêu?|3 000 V/m|30 V/m|270 V/m|0|Đổi $3$ cm thành $0{,}03$ m trước khi thay số.|Ta được $E=90/0{,}03=3\,000$ V/m.
joule|25|Dây điện trở tỏa nhiệt|Nhiệt lượng trên dây|Với điện trở thuần, điện năng tiêu thụ chuyển thành nhiệt. Giữ điện trở và thời gian cố định, nhiệt lượng tỉ lệ với bình phương cường độ dòng điện.|Tăng dòng điện từ 1 A lên 3 A và so sánh công suất.|Dòng điện 2 A chạy qua điện trở 4 Ω trong 5 s. Nhiệt lượng tỏa ra là bao nhiêu?|40 J|80 J|16 J|1|Công suất tỏa nhiệt $P=I^2R=2^2\times4=16$ W.|Trong 5 giây, $Q=Pt=16\times5=80$ J.
heat|1, 5–6|Các đoạn nằm ngang|Nhiệt chuyển thể|$\lambda$ là nhiệt nóng chảy riêng, $L$ là nhiệt hóa hơi riêng. Khi tăng nhiệt độ của nước lỏng, dùng $Q=mc\Delta T$ thay cho công thức chuyển thể.|Giữ khối lượng 1 kg. Kéo nhiệt lượng qua các mốc 334 và 754 kJ.|Cần bao nhiêu nhiệt để làm tan hết 0,5 kg nước đá ở 0 °C? Lấy $\lambda=334$ kJ/kg.|668 kJ|334 kJ|167 kJ|2|Đá đã ở nhiệt độ nóng chảy nên chỉ cần nhiệt để chuyển thể.|Thay số $Q=m\lambda=0{,}5\times334=167$ kJ.
calor|4|Hai mẫu cùng nhận nhiệt|Độ tăng nhiệt độ|Nhiệt dung riêng $c$ càng lớn, cùng một lượng nhiệt càng khó làm mẫu nóng lên. Công thức áp dụng khi mẫu không chuyển thể.|Chỉnh nhiệt dung riêng mẫu B bằng 4 200 J/(kg·K) và so sánh với nước.|Mẫu kim loại 0,5 kg nhận 4 500 J. Biết $c=900$ J/(kg·K), nhiệt độ tăng bao nhiêu?|10 K|5 K|20 K|0|Năng lượng để mẫu tăng 1 K là $mc=0{,}5\times900=450$ J/K.|Độ tăng nhiệt độ $\Delta T=4\,500/450=10$ K.
gas|8, 12|Chuyển động hỗn loạn|Nhiệt độ tuyệt đối|Hằng số Boltzmann $k$ nối thang nhiệt độ với năng lượng của một phân tử. Ở cùng nhiệt độ, phân tử nhẹ có tốc độ hiệu dụng lớn hơn.|Giữ nhiệt độ 300 K và thay đổi khối lượng mol. Quan sát hai số đo.|Khi nhiệt độ khí tăng từ 200 K lên 800 K, động năng tịnh tiến trung bình thay đổi thế nào?|Gấp 2|Gấp 4|Gấp 16|1|Động năng tịnh tiến trung bình tỉ lệ thuận với nhiệt độ tính theo kelvin.|Tỉ số bằng $800/200=4$. Tốc độ hiệu dụng của cùng loại phân tử chỉ tăng gấp đôi.
flux|16|Mặt phẳng khung dây|Góc với pháp tuyến|Góc $\alpha$ đo giữa vectơ cảm ứng từ và pháp tuyến đã chọn. Đảo pháp tuyến làm đổi dấu từ thông qua cùng một diện tích.|Quay pháp tuyến từ 0° qua 90° đến 180°. Theo dõi dấu của từ thông.|Khung 200 cm² trong từ trường 0,5 T. Pháp tuyến hợp với từ trường góc 60°. Từ thông bằng bao nhiêu?|10 mWb|0 mWb|5 mWb|2|Đổi diện tích thành $0{,}02$ m². Hệ số chiếu $\cos60^\circ=0{,}5$.|Từ thông $\Phi=0{,}5\times0{,}02\times0{,}5=0{,}005$ Wb, tức 5 mWb.
ac|17|Khung dây quay đều|Biên độ suất điện động|Từ thông qua cuộn thay đổi nhanh nhất khi pháp tuyến vuông góc với từ trường. Biên độ suất điện động tỉ lệ với tốc độ góc.|Giữ số vòng và cảm ứng từ, tăng tốc độ góc từ 5 đến 10 rad/s.|Cuộn có 100 vòng, mỗi vòng 0,02 m², quay với 10 rad/s trong từ trường 0,5 T. Trục quay vuông góc từ trường và nằm trong mặt phẳng khung. Biên độ là bao nhiêu?|10 V|1 V|100 V|0|Biên độ từ thông móc vòng bằng $NBS=100\times0{,}5\times0{,}02=1$ Wb.|Nhân với tốc độ góc, $E_0=NBS\omega=10$ V.
transform|18|Hai cuộn dây chung lõi|Tỉ số biến áp|Từ thông biến thiên trong lõi gây suất điện động trên mỗi vòng. Trong máy lí tưởng, tỉ số điện áp hiệu dụng bằng tỉ số số vòng.|Đổi số vòng thứ cấp từ ít hơn sang nhiều hơn số vòng sơ cấp.|Máy lí tưởng có 800 vòng sơ cấp và 200 vòng thứ cấp. Đặt vào sơ cấp điện áp xoay chiều hiệu dụng 220 V. Đầu ra là bao nhiêu?|880 V|55 V|110 V|1|Tỉ số vòng dây $N_2/N_1=200/800=1/4$. Đây là máy hạ áp.|Điện áp thứ cấp $U_2=220/4=55$ V.
binding|22|Khối lượng của hệ liên kết|Năng lượng trên một nuclôn|Độ hụt khối là hiệu giữa tổng khối lượng các nuclôn riêng lẻ và khối lượng hạt nhân. Chia năng lượng liên kết cho số nuclôn để so sánh theo từng hạt.|Đặt số nuclôn bằng 4, độ hụt khối bằng 0,03 u. Đối chiếu hai giá trị năng lượng.|Một hạt nhân có 4 nuclôn và năng lượng liên kết 28 MeV. Năng lượng liên kết riêng bằng bao nhiêu?|112 MeV/nuclôn|28 MeV/nuclôn|7 MeV/nuclôn|2|Năng lượng liên kết 28 MeV là giá trị cho toàn hạt nhân.|Chia cho số nuclôn, $28/4=7$ MeV/nuclôn.
`;
 for(const row of sections.trim().split('\n').filter(Boolean)){
   const [code,ref,first,second,why,tryIt,q,...a]=row.split('|');
   Object.assign(lessons.find(x=>x.code===code),{ref,first,second,why,tryIt,q,choices:a.slice(0,3),answer:+a[3],steps:a.slice(4)});
 }
 return lessons.sort((a,b)=>a.grade-b.grade||parseInt(a.ref)-parseInt(b.ref)||(a.code==="phase"?-1:b.code==="phase"?1:0));
})();
