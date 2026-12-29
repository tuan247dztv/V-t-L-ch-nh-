(()=>{
'use strict';
const fmt=(v,n=2)=>typeof v==='number'?v.toLocaleString('vi-VN',{maximumFractionDigits:n}):v;
const pi=Math.PI,rad=pi/180,{sin,cos,sqrt}=Math;
const missions=[
['water','Đo thể tích vật rắn','Dùng mực nước dâng lên để đo thể tích vật đặc, không thấm nước.','Chọn mẫu','A B C','Mẫu|Ban đầu|Sau khi thả',i=>['ABC'[i],'60 mL',80+i*10+' mL'],
['jug|Bình nước|Rót nước đến vạch 60 mL.','sample|Mẫu vật|Thả nhẹ mẫu vật vào ống, để chìm hoàn toàn.','meter|Ống chia độ|Đọc ở ngang mặt nước khi đã ổn định.'],
'Thể tích của mẫu đo lần đầu là bao nhiêu?',i=>[20+i*10+' cm³',80+i*10+' cm³','60 cm³'],'Vật đẩy ra một lượng nước bằng thể tích phần chìm. V = V₂ − V₁. Mỗi mL tương ứng 1 cm³.','V = V₂ − V₁'],
['spring','Lò xo và quả nặng','So sánh độ giãn của lò xo khi thay đổi khối lượng treo.','Khối lượng','50g 100g 150g','m|Chiều dài|Độ giãn',i=>[(i+1)*50+' g',12+2*i+' cm',2+2*i+' cm'],
['stand|Giá treo|Móc lò xo dài 10 cm vào giá.','sample|Quả nặng|Treo quả nặng rồi chờ lò xo ngừng dao động.','meter|Thước|Đọc chiều dài từ đầu cố định đến móc treo.'],
'Trong giới hạn đàn hồi, khi tăng gấp đôi khối lượng thì độ giãn thế nào?',()=>['Tăng gấp đôi','Giảm một nửa','Giữ nguyên'],'Cứ thêm 50 g, lò xo này dài thêm 2 cm. Độ giãn được tính từ chiều dài tự nhiên 10 cm.','Δℓ = ℓ − ℓ₀'],
['track','Đường đua tốc độ','Cùng quãng đường 1 m, thử xem xe nào về đích nhanh hơn.','Chế độ xe','Chậm Vừa Nhanh','Chế độ|Quãng đường|Thời gian',i=>[['Chậm','Vừa','Nhanh'][i],'1 m',[4,2,1][i]+' s'],
['car|Xe đua|Đưa xe về vạch xuất phát.','meter|Đồng hồ|Đặt lại đồng hồ ở cổng đích.','switch|Nút chạy|Cho xe chạy đều. Đồng hồ tự dừng ở cổng đích.'],
'Tốc độ trung bình của lần đầu là bao nhiêu?',i=>[fmt([.25,.5,1][i])+' m/s','2 m/s','4 m/s'],'Lấy quãng đường 1 m chia cho số giây đã đo. Cùng quãng đường, thời gian càng ngắn thì tốc độ càng lớn.','v = s / t'],
['mirror','Tìm tia phản xạ','Khám phá quan hệ giữa góc tới và góc phản xạ trên gương phẳng.','Góc tới','25° 45° 60°','Góc tới|Phản xạ|Hai tia',i=>[25,45,60].slice(i,i+1).flatMap(a=>[a+'°',a+'°',2*a+'°']),
['plate|Gương|Đặt gương trùng đường kính ngang của đĩa.','source|Đèn tia|Bật tia tới hướng vào tâm thước.','meter|Thước góc|Đo hai góc so với pháp tuyến nét đứt.'],
'Xoay tia tới xa pháp tuyến thêm 10° thì góc phản xạ thay đổi thế nào?',()=>['Tăng 10°','Giảm 10°','Tăng 20°'],'Tia tới và tia phản xạ đối xứng qua pháp tuyến. Góc giữa hai tia bằng hai lần góc tới.','i′ = i'],
['density','Nhận diện kim loại','Đo hai mẫu cùng vật liệu để tìm khối lượng riêng.','Chọn mẫu','A B C','Mẫu|Khối lượng|Nước dâng',i=>['ABC'[i],54+27*i+' g',20+10*i+' mL'],
['meter|Cân điện tử|Bật cân và đưa số chỉ về 0.','sample|Mẫu vật|Đặt khối kim loại lên đĩa cân.','tank|Ống chia độ|Chuyển mẫu từ cân vào 60 mL nước, đọc phần thể tích tăng thêm.'],
'Mẫu kim loại phù hợp với vật liệu nào?',()=>['Nhôm · 2,7 g/cm³','Sắt · 7,8 g/cm³','Đồng · 8,9 g/cm³'],'Chia khối lượng (g) cho số mL nước dâng lên. Hai mẫu khác kích thước nhưng đều có D = 2,7 g/cm³.','D = m / V'],
['lever','Đòn bẩy cân bằng','Cân vật 200 g bằng một quả 100 g. Mỗi vạch cách nhau 5 cm.','Tay đòn trái','5cm 10cm 15cm','Tay trái|Tay phải|Trạng thái',i=>[5+5*i+' cm',10+10*i+' cm','Cân bằng'],
['sample|Vật 200 g|Móc vật nặng vào tay đòn bên trái.','weight|Quả 100 g|Gắn quả đối trọng bên phải, cách trục 5 cm.','bar|Thanh đòn|Chọn vị trí bên phải rồi bấm thanh đòn để thử cân bằng.'],
'Để cân bằng vật nặng gấp đôi, tay đòn của quả nhẹ cần thế nào?',()=>['Dài gấp đôi','Dài bằng nhau','Ngắn một nửa'],'Khi cân bằng, hai mômen lực đối nhau có độ lớn bằng nhau. Quả nhẹ cần đặt xa trục hơn.','F₁d₁ = F₂d₂'],
['glass','Tia sáng qua thủy tinh','So sánh hướng tia khi ánh sáng đi từ không khí vào thủy tinh có chiết suất 1,5.','Góc tới','25° 45° 60°','Góc tới|Góc khúc xạ|Chiết suất',i=>[([25,45,60][i])+'°',fmt(Math.asin(sin([25,45,60][i]*rad)/1.5)/rad,1)+'°','1,50'],
['plate|Bán trụ kính|Đặt mặt phẳng của khối kính qua tâm thước.','source|Đèn tia|Chiếu tia sáng vào tâm mặt phẳng.','meter|Thước góc|Đọc góc của tia trong kính so với pháp tuyến.'],
'Khi đi từ không khí vào kính với góc tới 45°, tia khúc xạ đi thế nào?',()=>['Gần pháp tuyến hơn','Xa pháp tuyến hơn','Không đổi hướng'],'Tỉ số sin i / sin r xấp xỉ 1,5. Tia tới xiên đi vào môi trường chiết suất lớn hơn sẽ lệch về phía pháp tuyến.','sin i = n sin r'],
['ohm','Truy tìm điện trở','Đặt cùng hiệu điện thế 6 V vào các điện trở khác nhau.','Điện trở','10Ω 20Ω 30Ω','R|U|I',i=>[10*(i+1)+' Ω','6 V',fmt(.6/(i+1))+' A'],
['res|Điện trở|Cắm điện trở vào hai đầu nối.','supply|Nguồn|Bật nguồn 6 V trong khi khóa còn mở.','switch|Khóa K|Đóng khóa để đọc ampe kế mắc nối tiếp.'],
'Giữ U không đổi, nếu R tăng gấp đôi thì I thế nào?',()=>['Giảm một nửa','Tăng gấp đôi','Không đổi'],'Theo định luật Ohm, I tỉ lệ nghịch với R nếu U không đổi. Kiểm tra bằng cách nhân R với I ở mỗi lần đo.','I = U / R'],
['accel','Xe tăng tốc','Cho xe khởi hành từ nghỉ với gia tốc không đổi 0,5 m/s². Dời cổng quang để đo thời gian.','Vị trí cổng','0,25m 0,64m 1m','s|t|Tốc độ cuối',i=>[fmt([.25,.64,1][i])+' m',fmt([1,1.6,2][i])+' s',fmt([.5,.8,1][i])+' m/s'],
['meter|Cổng quang|Đặt cổng ở vị trí đã chọn.','car|Xe|Đưa xe về vị trí 0, đầu xe trùng vạch.','switch|Bộ điều khiển|Khởi động xe, quan sát khoảng cách tăng theo thời gian.'],
'Từ trạng thái nghỉ, thời gian tăng gấp đôi làm quãng đường tăng mấy lần?',()=>['4 lần','2 lần','8 lần'],'Xe chuyển động nhanh dần đều từ nghỉ nên s = at²/2. Thử lấy 2s chia t² từ hai lần đo.','s = ½at²'],
['hooke','Đo độ cứng lò xo','Tìm hệ số đàn hồi của lò xo có chiều dài tự nhiên 10 cm. Lấy g = 10 m/s².','Khối lượng','50g 100g 150g','m|Lực kéo|Độ giãn',i=>[(i+1)*50+' g',fmt((i+1)/2)+' N',2+2*i+' cm'],
['stand|Giá treo|Gắn lò xo và xác định vị trí ban đầu.','sample|Quả nặng|Treo vật theo phương thẳng đứng, đợi cân bằng.','meter|Thước|Lấy chiều dài sau khi treo trừ đi 10 cm.'],
'Độ cứng của lò xo này bằng bao nhiêu?',()=>['25 N/m','0,25 N/m','50 N/m'],'Đổi độ giãn từ cm sang m rồi chia lực kéo cho độ giãn. Ví dụ 0,5 N / 0,02 m = 25 N/m.','F = k Δℓ'],
['pend','Đo chu kì con lắc','Thử hai chiều dài dây. Đo thời gian của 3 dao động nhỏ để tìm chu kì.','Chiều dài dây','25cm 50cm 75cm','Dây|3 dao động|Chu kì',i=>{let t=2*pi*sqrt(.25*(i+1)/9.81);return [25*(i+1)+' cm',fmt(3*t)+' s',fmt(t)+' s']},
['stand|Giá treo|Gắn dây vào chốt ngang của giá.','sample|Quả cầu|Móc quả cầu và kéo lệch một góc nhỏ 9°.','meter|Đồng hồ|Bấm để thả quả cầu và đo 3 dao động toàn phần.'],
'Giữ biên độ góc nhỏ, thay dây bằng dây dài gấp 4 thì chu kì thay đổi thế nào?',()=>['Tăng gấp đôi','Tăng gấp bốn','Giảm một nửa'],'Với g = 9,81 m/s² và góc nhỏ, chu kì tỉ lệ với căn bậc hai chiều dài dây. Số đo dùng mô hình lí tưởng.','T ≈ 2π√(ℓ/g)'],
['volt','Đặc tuyến dòng điện','Khảo sát dòng điện qua điện trở 20 Ω khi thay đổi điện áp nguồn lí tưởng.','Điện áp','3V 6V 9V','U|I|U / I',i=>[3*(i+1)+' V',fmt(.15*(i+1))+' A','20 Ω'],
['res|Điện trở|Gắn điện trở 20 Ω vào mạch hở.','supply|Nguồn DC|Đặt điện áp nguồn theo mức đã chọn.','switch|Khóa K|Đóng mạch và đọc dòng điện. Giả sử nhiệt độ không đổi.'],
'Trên đồ thị I theo U, hệ số góc của đường thẳng bằng gì?',()=>['1/R','R','U × I'],'Từ I = U/R, độ dốc là ΔI/ΔU = 0,05 A/V. Đường thẳng đi qua gốc tọa độ.','I = U / R'],
['gas','Nén khí đẳng nhiệt','Giữ nhiệt độ không đổi. Khí ban đầu ở 100 kPa và 60 mL.','Thể tích cuối','30mL 40mL 50mL','V|p|pV',i=>[30+i*10+' mL',fmt(6000/(30+10*i))+' kPa','6 J'],
['valve|Van|Khóa van để cô lập lượng khí.','piston|Pít-tông|Ấn chậm pít-tông đến thể tích đã chọn.','meter|Áp kế|Khi nhiệt độ ổn định, đọc áp suất tuyệt đối.'],
'Giảm thể tích một nửa khi nhiệt độ không đổi thì áp suất thế nào?',()=>['Tăng gấp đôi','Giảm một nửa','Không đổi'],'Với cùng lượng khí ở nhiệt độ không đổi, pV = 6 000 kPa·mL = 6 J. Đây là định luật Boyle.','pV = const'],
['coil','Dòng điện cảm ứng','Kéo nam châm qua lại. So sánh độ sáng của đèn và chiều lệch kim khi đổi tốc độ hoặc đảo cực.','Số vòng tương đối','N 2N 3N','Cuộn|Đỉnh đo|Khi dừng',i=>[['Chậm','Vừa','Nhanh'][i],2+2*i+' vạch','0 vạch'],
['meter|Điện kế|Đặt kim về 0 trước khi nối dây.','coil|Cuộn dây|Nối hai đầu cuộn dây với điện kế.','magnet|Nam châm|Đẩy nam châm về phía cuộn rồi dừng, theo dõi độ lệch lớn nhất.'],
'Nam châm đứng yên cạnh cuộn dây đứng yên, kim chỉ bao nhiêu?',()=>['0 vạch','6 vạch','Phụ thuộc khoảng cách'],'Không có biến thiên từ thông thì không có suất điện động cảm ứng. Số vạch là quy ước minh họa, bỏ qua tự cảm và quán tính của kim.','e = −N ΔΦ/Δt']
].map(([id,title,goal,setting,values,cols,row,steps,ask,choices,why,formula])=>({id,title,goal,setting,opts:values.split(' '),cols:cols.split('|'),row,steps:steps.map(s=>s.split('|')),ask,choices,why,formula}));
const kits=[
['length','Đo chiều dài','Thước','Thanh gỗ','Chiều dài|Đầu trái|Đầu phải','cm|cm|cm',x=>[x*5,2,2+x*5],'ℓ = b − a','Nếu đầu trái ở 2 cm và đầu phải ở 17 cm, thanh dài bao nhiêu?','15 cm|17 cm|19 cm','Đọc cả hai đầu rồi lấy hiệu. Dịch cả thanh không làm thay đổi chiều dài.'],
['mass','Cân và trừ bì','Cân','Khay mẫu','Số khối|Cả khay|Mẫu','|g|g',x=>[x,100+50*x,50*x],'m = M − 100 g','Khay rỗng 100 g. Muốn biết khối lượng mẫu cần làm gì?','Trừ 100 g|Cộng 100 g|Chia đôi','Cân đo cả khay. Mỗi khối thêm vào làm số chỉ tăng 50 g.'],
['weight','Khối lượng và trọng lượng','Cân','Vật mẫu','Số khối|Khối lượng|Trọng lượng','|g|N',x=>[x,100*x,x],'P ≈ 10m','Vật 300 g có trọng lượng gần bằng bao nhiêu khi g = 10 m/s²?','3 N|30 N|300 N','Đổi gam sang kilôgam trước khi nhân với gia tốc trọng trường.'],
['compass','La bàn cạnh nam châm','La bàn','Nam châm','Khoảng cách|Trường tương đối|Góc lệch','cm||°',x=>[10*x,8/x**3,Math.atan(8/x**3)/rad],'tan θ = Bₘ/B₀','Khi đưa cực Bắc lại gần, góc lệch thay đổi ra sao?','Tăng|Giảm|Không đổi','Kim định hướng theo tổng hai từ trường vuông góc. Đây là mô hình lưỡng cực gần đúng, bỏ qua ma sát.'],
['shadow','Kích thước bóng tối','Màn','Vật chắn','Đèn → vật|Đèn → màn|Bóng cao','cm|cm|cm',x=>[10*x,40,20/x],'H = hD/d','Đưa vật gần nguồn sáng điểm hơn thì bóng trên màn thế nào?','Lớn hơn|Nhỏ hơn|Không đổi','Hai tam giác đồng dạng cho tỉ số chiều cao bằng tỉ số khoảng cách. Vật cao 5 cm.'],
['image','Ảnh trong gương phẳng','Gương','Vật sáng','Vật → gương|Ảnh → gương|Vật → ảnh','cm|cm|cm',x=>[5*x,5*x,10*x],'d′ = d','Dịch vật ra xa gương 5 cm, khoảng cách vật tới ảnh tăng bao nhiêu?','10 cm|5 cm|0 cm','Ảnh ảo đối xứng với vật qua gương. Hình mờ phía sau đánh dấu vị trí ảnh.'],
['pressure','Áp suất trên mặt bàn','Bàn đo','Khối ép','Diện tích|Lực ép|Áp suất','cm²|N|Pa',x=>[10*x,12,12000/x],'p = F/S','Tăng diện tích lên ba lần với cùng lực ép thì áp suất thế nào?','Còn một phần ba|Gấp ba|Không đổi','Đổi diện tích sang m². Cùng lực 12 N được phân bố trên diện tích lớn hơn.'],
['depth','Áp suất trong nước','Bể nước','Đầu dò','Độ sâu|Trọng lượng riêng|Áp suất','cm|N/m³|Pa',x=>[10*x,10000,1000*x],'p = dh','Đầu dò sâu thêm 10 cm thì áp suất do nước tăng bao nhiêu?','1 000 Pa|100 Pa|10 Pa','Tính riêng phần áp suất do cột nước. Độ sâu đo từ mặt thoáng theo phương thẳng đứng.'],
['float','Lực đẩy Archimedes','Bể nước','Trụ đặc','Phần chìm|Lực đẩy|Lực treo','cm³|N|N',x=>[50*x,.5*x,3-.5*x],'Fₐ = dV','Khi nhúng chìm thêm 50 cm³ trong nước, lực treo thế nào?','Giảm 0,5 N|Tăng 0,5 N|Giữ nguyên','Trụ nặng 3 N. Mỗi 50 cm³ chìm thêm làm lực đẩy tăng 0,5 N với d = 10 000 N/m³.'],
['series','Mạch nối tiếp','Nguồn DC','Cặp điện trở','Điện áp|R tổng|Dòng điện','V|Ω|A',x=>[3*x,30,x/10],'R = R₁ + R₂','Mắc nối tiếp 10 Ω và 20 Ω cho điện trở nào?','30 Ω|10 Ω|6,67 Ω','Cùng dòng điện đi qua cả hai điện trở, điện áp toàn mạch bằng tổng hai điện áp thành phần.'],
['parallel','Mạch song song','Nguồn DC','Cặp điện trở','Điện áp|R tổng|Dòng tổng','V|Ω|A',x=>[3*x,20/3,.45*x],'I = I₁ + I₂','Ở 6 V, dòng tổng qua hai nhánh 10 Ω và 20 Ω bằng bao nhiêu?','0,9 A|0,3 A|0,2 A','Hai nhánh có chung điện áp. Dòng tổng bằng 0,6 A cộng 0,3 A.'],
['power','Công suất điện','Nguồn DC','Điện trở','Điện áp|Dòng điện|Công suất','V|A|W',x=>[3*x,.3*x,.9*x*x],'P = UI','Tăng điện áp gấp đôi trên cùng điện trở thì công suất thế nào?','Gấp bốn|Gấp đôi|Không đổi','Với R = 10 Ω không đổi, P = U²/R.'],
['friction','Ma sát trượt','Mặt trượt','Xe trượt','Số khối|Áp lực|Ma sát','|N|N',x=>[x,5*x,1.5*x],'Fₘₛ = μN','Hệ số ma sát của cặp bề mặt bằng bao nhiêu?','0,3|3|1,5','Kéo đều trên mặt ngang. Chia lực kéo ngang cho áp lực để tìm hệ số ma sát trượt.'],
['work','Công của lực kéo','Đường trượt','Xe trượt','Độ dịch chuyển|Lực kéo|Công','m|N|J',x=>[x,4,4*x],'A = Fs','Lực kéo 4 N cùng hướng chuyển động trên 3 m thực hiện công bao nhiêu?','12 J|4 J|7 J','Lực không đổi và song song với độ dịch chuyển. Diện tích dưới đồ thị lực theo quãng đường bằng công.'],
['energy','Thế năng trọng trường','Trụ nâng','Quả nặng','Độ cao|Trọng lượng|Thế năng','m|N|J',x=>[x,5,5*x],'Wₜ = Ph','Nâng vật nặng 5 N lên thêm 2 m thì thế năng tăng bao nhiêu?','10 J|2 J|5 J','Chọn mốc ở chân trụ. Độ tăng thế năng chỉ phụ thuộc vào độ tăng độ cao khi trọng lượng không đổi.'],
['cap','Tích điện cho tụ','Nguồn DC','Tụ điện','Điện áp|Điện dung|Điện tích','V|µF|µC',x=>[3*x,4,12*x],'Q = CU','Tụ 4 µF nối với nguồn 6 V có điện tích bao nhiêu?','24 µC|10 µC|1,5 µC','Độ lớn điện tích trên mỗi bản tỉ lệ thuận với điện áp khi điện dung cố định.'],
['field','Điện trường đều','Bản dương','Bản âm','Khoảng cách|Điện áp|Cường độ','cm|V|V/m',x=>[x,6,600/x],'E = U/d','Giữ U cố định và tăng gấp đôi khoảng cách hai bản thì E thế nào?','Giảm một nửa|Tăng gấp đôi|Không đổi','Bỏ qua hiệu ứng mép. Đổi khoảng cách giữa hai bản sang mét.'],
['emf','Đo suất điện động','Pin','Biến trở','Điện trở ngoài|Dòng điện|Điện áp cực','Ω|A|V',x=>[x*2,6/(2*x+1),6-6/(2*x+1)],'U = ℰ − Ir','Pin có điện trở trong 1 Ω. Tính U + I × 1 Ω.','6 V|4 V|3 V','Đo các cặp U, I và ngoại suy đến I = 0 để tìm suất điện động.'],
['charles','Khí ở áp suất không đổi','Xi lanh','Pít-tông','Nhiệt độ|Áp suất|Thể tích','K|kPa|mL',x=>[250+50*x,100,50+10*x],'V/T = const','Từ 300 K lên 400 K, thể tích ban đầu 60 mL thành bao nhiêu?','80 mL|45 mL|100 mL','Pít-tông trượt tự do. Với một lượng khí cố định ở áp suất không đổi, thể tích tỉ lệ với nhiệt độ tuyệt đối.'],
['iso','Khí trong bình kín cứng','Xi lanh','Nắp cố định','Nhiệt độ|Thể tích|Áp suất','K|mL|kPa',x=>[250+50*x,60,(250+50*x)/3],'p/T = const','Giữ V không đổi, tăng T tuyệt đối gấp đôi thì p thế nào?','Tăng gấp đôi|Giảm một nửa|Không đổi','Phân tử chuyển động nhanh hơn làm áp suất lên thành bình tăng. Dùng áp suất tuyệt đối.'],
['heat','Đo nhiệt dung riêng','Cốc nước','Điện trở đun','Thời gian|Năng lượng|Tăng nhiệt','s|J|°C',x=>[10*x,420*x,x],'Q = mcΔT','Với 100 g nước tăng 1 °C khi nhận 420 J, c bằng bao nhiêu?','4 200 J/(kg·K)|420 J/(kg·K)|42 J/(kg·K)','Công suất 42 W. Bỏ qua mất nhiệt và nhiệt dung của cốc. Dùng khối lượng theo kg.']
];
kits.forEach(([id,title,a,b,cols,units,calc,formula,ask,answers,why],j)=>{
 const row=i=>calc(i+1).map((v,k)=>fmt(v)+' '+units.split('|')[k]);
 missions.splice(5*Math.floor(j/3)+2+j%3,0,{id,title,goal:'Khảo sát '+cols.split('|')[2].toLowerCase()+' khi thay đổi '+cols.split('|')[0].toLowerCase()+'.',setting:cols.split('|')[0],opts:[0,1,2].map(i=>row(i)[0]),cols:cols.split('|'),row,steps:[['first',a,'Đặt '+a.toLowerCase()+' lên đế xanh.'],['second',b,'Lắp '+b.toLowerCase()+' vào bộ đo.'],['measure','Đo','Kéo dụng cụ hoặc thanh điều chỉnh rồi bấm Đo để chốt số liệu.']],ask,choices:()=>answers.split('|'),why,formula,kit:true})
});

let engine;
function load3(){
 if(window.THREE)return Promise.resolve();
 if(!engine)engine=new Promise((res,rej)=>{let s=document.createElement('script');s.src='./three160.js?v=31';s.onload=res;s.onerror=()=>{engine=null;rej()};document.head.append(s)});
 return engine;
}



// 3 bài bổ sung mỗi lớp. Số bài dùng để tra cứu chủ đề Kết nối tri thức.
const extension=[
['time',7,'Đồng hồ và nhịp dao động','Đếm nhiều nhịp của con lắc có chu kì 1,2 s.','Số nhịp|Thời gian|Một nhịp',n=>[n*2,fmt(2.4*n)+' s','1,2 s'],'T = t/N','Tại sao đo nhiều nhịp?','Giảm ảnh hưởng của sai số bấm giờ|Làm đồng hồ nhanh hơn|Làm tăng chu kì','Cùng sai số bấm giờ, chia thời gian cho nhiều chu kì làm sai số cho mỗi chu kì nhỏ hơn.'],
['temp',8,'Đo nhiệt độ nước','Lắp nhiệt kế sao cho bầu ngập trong nước. Chờ cột chất lỏng ổn định.','Cốc|Ban đầu|Ổn định',n=>['ABC'[n-1],'20 °C',20+n*10+' °C'],'Δt = t₂ − t₁','Đọc nhiệt kế khi nào?','Khi số chỉ ổn định|Ngay khi nhúng|Khi bầu chạm đáy','Nhiệt kế cần trao đổi nhiệt với nước trước khi chỉ đúng nhiệt độ của nước.'],
['slide',44,'Bề mặt và ma sát','Kéo cùng một khối theo phương ngang với tốc độ không đổi trên ba bề mặt mẫu.','Mặt|Khối lượng|Lực kéo',n=>[['Trơn','Vải','Nhám'][n-1],'500 g',fmt(n*.5)+' N'],'Fₖ = Fₘₛ','Khi vật trượt đều, lực kéo ngang có độ lớn thế nào?','Bằng lực ma sát trượt|Bằng không|Luôn bằng trọng lượng','Lực kéo cân bằng lực ma sát trượt. Các giá trị ở đây là của ba mẫu giả định.'],
['sound',13,'Độ cao của âm','Dùng máy hiện sóng quan sát số chu kì trong 10 ms.','Tần số|Cửa sổ|Số chu kì',n=>[n*200+' Hz','10 ms',n*2],'f = N/t','Sáu chu kì trong 10 ms tương ứng với tần số nào?','600 Hz|60 Hz|6 Hz','Sáu dao động chia cho 0,01 s bằng 600 Hz. Tần số cao hơn cho âm cao hơn.'],
['echo',14,'Định vị bằng tiếng vang','Phát xung âm tới vách và đo thời gian khứ hồi. Tốc độ truyền âm là 340 m/s.','Vách|Khứ hồi|Khoảng cách',n=>['ABC'[n-1],n*100+' ms',17*n+' m'],'d = vt/2','Vì sao cần chia quãng đường cho hai?','Âm đi đến vách rồi trở về|Có hai nguồn âm|Vách làm giảm tốc độ âm một nửa','Mỗi chặng đi và về dài bằng khoảng cách đến vách.'],
['solenoid',20,'Nam châm điện','Lắp mạch điện với cuộn dây lõi sắt. Giữ dòng 0,5 A và thay đổi số vòng.','Số vòng|Dòng điện|N × I',n=>[n*50,'0,5 A',25*n+' A·vòng'],'NI','Giữ dòng không đổi, quấn thêm vòng có tác dụng gì trong mô hình này?','Tăng tác dụng từ|Làm mất từ trường|Đảo hai cực từ','Ở cùng dòng điện và hình học lõi, tăng số vòng làm tăng sức từ động. Minh họa bỏ qua bão hòa lõi.'],
['lamp',22,'Lắp mạch đèn và khóa K','Nối bóng đèn với nguồn và khóa. Thử ngắt rồi đóng mạch để quan sát độ sáng.','Nguồn|Dòng điện|Công suất',n=>[n*1.5+' V',fmt(.15*n)+' A',fmt(.225*n*n,3)+' W'],'P = UI','Điều gì xảy ra khi mở khóa?','Đèn tắt|Đèn sáng hơn|Đèn vẫn sáng','Mạch hở không có dòng qua đèn. Bài dùng đèn mô hình có điện trở không đổi 10 Ω.'],
['av',25,'Mắc ampe kế và vôn kế','Đo dòng qua điện trở 10 Ω và hiệu điện thế hai đầu nó.','Nguồn|Ampe kế|Vôn kế',n=>[n*2+' V',fmt(.2*n)+' A',n*2+' V'],'U = IR','Cách mắc đúng là gì?','Ampe kế nối tiếp, vôn kế song song tải|Cả hai nối tiếp|Cả hai song song','Ampe kế lí tưởng có điện trở rất nhỏ, vôn kế lí tưởng có điện trở rất lớn.'],
['expand',29,'Sự nở dài của kim loại','Đo độ nở của thanh dài 1 m. Chuyển động đầu đo được phóng đại.','Tăng nhiệt|Ban đầu|Độ nở',n=>[n*20+' °C','1 m',fmt(.24*n)+' mm'],'Δℓ = αℓ₀ΔT','Khi độ tăng nhiệt gấp đôi thì độ nở dài xấp xỉ thế nào?','Gấp đôi|Giảm một nửa|Không đổi','Trong khoảng khảo sát hệ số nở dài của mẫu là 0,012 mm trên mỗi mét và mỗi độ C.'],
['lens',9,'Đo tiêu cự thấu kính','Tạo ảnh thật bằng thấu kính hội tụ. Kéo màn đến khi thấy mũi tên ngược rõ nét.','Vật → kính|Kính → ảnh|Tiêu cự',n=>[15+5*n+' cm',fmt(10*(15+5*n)/(5+5*n))+' cm','10 cm'],'1/f = 1/d + 1/d′','Khi vật và ảnh cách kính cùng 20 cm, tiêu cự bằng bao nhiêu?','10 cm|20 cm|40 cm','Vật ở 2f cho ảnh thật ngược chiều, cùng kích thước và cũng ở 2f.'],
['prism',7,'Tán sắc qua lăng kính','So sánh độ lệch ở góc lệch cực tiểu của từng màu qua lăng kính có góc chiết quang 60°.','Màu|Chiết suất|Độ lệch',n=>[['Đỏ','Lục','Tím'][n-1],fmt(1.49+.01*n),fmt(2*Math.asin((1.49+.01*n)/2)/rad-60,1)+'°'],'n = sin[(A + δ)/2] / sin(A/2)','Màu nào lệch nhiều nhất trong mẫu kính này?','Tím|Lục|Đỏ','Chiết suất tăng từ đỏ đến tím trong mẫu. Hình tia phóng đại sự khác biệt.'],
['dynamo',14,'Máy phát điện xoay chiều','Nối hai đầu máy phát với điện áp kế xoay chiều. Thay đổi tốc độ quay.','Vòng/s|Tần số|U hiệu dụng',n=>[n,n+' Hz',fmt(n*1.5)+' V'],'f = n','Khung quay nhanh gấp đôi trong từ trường đều thì tần số thế nào?','Gấp đôi|Không đổi|Còn một nửa','Mô hình có một đôi cực, một vòng quay tương ứng một chu kì điện áp.'],
['fall',11,'Đo gia tốc rơi tự do','Lắp giá thả và cảm biến. Đo thời gian rơi từ nghỉ, bỏ qua sức cản.','Độ cao|Thời gian|Gia tốc',n=>[fmt(.2*n*n)+' m',fmt(.2*n)+' s','10 m/s²'],'g = 2h/t²','Từ 0,8 m vật rơi trong 0,4 s. Gia tốc bằng bao nhiêu?','10 m/s²|2 m/s²|5 m/s²','Chia hai lần độ cao cho bình phương thời gian. Ghi số liệu theo thời gian mô hình.'],
['throw',12,'Ném ngang','Phóng bi ngang từ độ cao 1,25 m. Lấy g = 10 m/s² và bỏ qua lực cản.','Vận tốc|Thời gian|Tầm xa',n=>[n*2+' m/s','0,5 s',n+' m'],'L = v₀t','Tăng vận tốc ngang thì thời gian rơi thế nào?','Không đổi|Tăng|Giảm','Thời gian rơi chỉ phụ thuộc độ cao và g khi vận tốc ban đầu theo phương đứng bằng 0.'],
['crash',30,'Va chạm mềm','Hai xe 0,5 kg trên đệm khí dính vào nhau sau va chạm. Xe thứ hai ban đầu đứng yên.','Tốc độ đầu|Tốc độ sau|Động lượng',n=>[n+' m/s',fmt(n/2)+' m/s',fmt(n/2)+' kg·m/s'],'Σp = const','Đại lượng bảo toàn trong va chạm mềm của hệ cô lập là gì?','Động lượng toàn hệ|Động năng|Tốc độ từng xe','Hai xe có cùng khối lượng nên tốc độ chung sau va chạm bằng nửa tốc độ xe thứ nhất.'],
['young',12,'Giao thoa ánh sáng · Young','Chiếu laser qua khe đôi. Quan sát hệ vân và đo khoảng cách từ tâm đến vân sáng bậc 4.','Bước sóng|4 khoảng|Khoảng vân',n=>[wave[n-1]+' nm',fmt(4*spacing(n))+' mm',fmt(spacing(n))+' mm'],'i = λD/a','Giữ bước sóng và khoảng cách hai khe, đưa màn ra xa gấp đôi thì khoảng vân thế nào?','Gấp đôi|Còn một nửa|Không đổi','Ở góc nhỏ, khoảng vân tỉ lệ thuận với bước sóng và khoảng cách tới màn, tỉ lệ nghịch với khoảng cách hai khe.'],
['standing',13,'Sóng dừng trên dây','Hai đầu dây dài 1,2 m là nút. Tốc độ truyền sóng là 24 m/s. Đếm các bụng khi cộng hưởng.','Tần số|Bụng sóng|Bước sóng',n=>[10*n+' Hz',n,fmt(2.4/n)+' m'],'ℓ = kλ/2','Ở 30 Hz trên dây có bao nhiêu nút kể cả hai đầu?','4|3|6','Mỗi bụng dài nửa bước sóng. Ba bụng được giới hạn bởi bốn nút.'],
['ripple',12,'Giao thoa sóng nước','Hai đầu rung cùng pha cách nhau 12 cm. Tốc độ truyền sóng bằng 24 cm/s.','Tần số|Bước sóng|Trung trực',n=>[n*4+' Hz',fmt(6/n)+' cm','Cực đại'],'Δd = kλ','Vì sao đường trung trực là cực đại?','Hiệu đường đi bằng 0|Hai nguồn ngược pha|Sóng không tới được đó','Hai sóng cùng pha đến điểm cách đều với cùng quãng đường, chúng tăng cường nhau.'],
['forceB',15,'Lực từ lên dây dẫn','Đo lực lên đoạn dây 0,2 m đặt vuông góc với từ trường 0,5 T. Độ lệch được phóng đại.','Dòng điện|Cảm ứng từ|Lực từ',n=>[n+' A','0,5 T',fmt(.1*n)+' N'],'F = BIℓ sin α','Khi dòng điện tăng gấp đôi, giữ các yếu tố khác thì lực từ thế nào?','Gấp đôi|Không đổi|Giảm một nửa','Ở góc 90°, lực từ bằng tích B, I và chiều dài đoạn dây trong từ trường.'],
['flux',16,'Từ thông qua khung dây','Quay khung 200 cm² trong từ trường 0,1 T. Đọc góc giữa pháp tuyến và từ trường.','Góc|Diện tích|Từ thông',n=>[[0,60,90][n-1]+'°','200 cm²',[2,1,0][n-1]+' mWb'],'Φ = BS cos α','Khi mặt khung song song đường sức, từ thông bằng bao nhiêu?','0|2 mWb|1 mWb','Pháp tuyến lúc này vuông góc với từ trường nên cos α = 0.'],
['decay',23,'Mô hình chu kì bán rã','Dùng bảng 64 đèn để biểu diễn số hạt còn lại theo giá trị kì vọng. Mỗi chu kì dài 2 giờ.','Thời gian|Còn lại|Đã phân rã',n=>[n*2+' h',64/2**n,64-64/2**n],'N = N₀ · 2⁻ᵗᐟᵀ','Sau ba chu kì, tỉ lệ hạt còn lại theo lí thuyết là bao nhiêu?','1/8|1/3|1/6','Mỗi chu kì làm giảm một nửa số hạt còn lại theo kì vọng. Từng phân rã riêng lẻ diễn ra ngẫu nhiên.']
];
const wave=[450,532,650];
let D=1.5,slits=.5;
function spacing(n){return wave[n-1]*D/slits/1000}
const refs=[5,42,5,6,43,8,16,19,15,17,14,18,15,16,17,11,5,12,12,13,8,33,18,23,25,1,23,21,18,26,9,16,10,12,4];
missions.forEach((m,j)=>{m.ref=refs[j];m.grade=6+Math.floor(j/5)});
extension.forEach(([id,ref,title,goal,columns,fn,formula,ask,answers,why],j)=>{
 const row=k=>fn(k+1).map(String),cols=columns.split('|');
 missions.push({id,grade:6+Math.floor(j/3),ref,title,goal,cols,row,setting:cols[0],opts:[0,1,2].map(k=>row(k)[0]),formula,ask,choices:()=>answers.split('|'),why})
});
const circuits='ohm volt series parallel power cap emf lamp av solenoid heat forceB field coil dynamo'.split(' ');
const has=(id,ids)=>ids.split(' ').includes(id);



// Các nhóm cọc cách nhau bằng dấu | là các nút đẳng thế của sơ đồ.
function network(id){
 if(id==='coil')return 'L1 G+|G- B1|B2 L2';
 if(id==='dynamo')return 'D1 V1|D2 V2';
 const common='E+ K1|K2 ';
 if(id==='series')return common+'A+|A- R1|R2 B1|B2 E-';
 if(id==='parallel')return common+'A+|A- R1 B1|R2 B2 E-';
 if(has(id,'av emf'))return common+'A+|A- R1 V+|R2 E- V-';
 if(has(id,'lamp solenoid heat forceB'))return common+'L1|L2 E-';
 if(has(id,'cap field'))return common+'C+|C- E-';
 return common+'A+|A- R1|R2 E-'
}
function inspect(plan,leads){
 const nodes=plan.split('|').map(n=>n.split(' ')),pins=nodes.flat(),needed=pins.length-nodes.length;
 const parent=Object.fromEntries(pins.map(k=>[k,k])),root=k=>parent[k]===k?k:root(parent[k]);
 let loop=false;
 for(let [a,b] of leads){
   if(root(a)===root(b))loop=true;
   else parent[root(a)]=root(b)
 }
 const same=(a,b)=>pins.includes(a)&&pins.includes(b)&&root(a)===root(b);
 if(same('E+','E-'))return 'Hai cực nguồn đang nối tắt. Hãy tháo dây nối sai.';
 if(same('A+','A-'))return 'Dây nối đã đi tắt qua ampe kế.';
 if(same('K1','K2'))return 'Hai cọc khóa K đang bị nối tắt.';
 if(loop||leads.length>needed)return 'Có dây nối thừa. Hãy tháo bớt dây.';
 if(leads.length<needed)return 'Mạch còn hở. Cần nối thêm '+(needed-leads.length)+' dây.';
 const error='Sai đường nối hoặc cực tính. Đối chiếu sơ đồ, tháo dây sai rồi nối lại.';
 // Both AC and galvanometer leads can be reversed.
 if(pins.includes('G+')){
   if(new Set(leads.flat()).size!==6||leads.some(([p,q])=>p[0]===q[0]))return 'Mắc nối tiếp ba dụng cụ. Mỗi cọc dùng đúng một đầu dây, tránh nối tắt đèn và điện kế.';
   return ''
 }
 if(!pins.includes('E+')){
   const [a,b,c,d]=pins;
   return same(a,b)&&same(c,d)||same(a,d)&&same(c,b)?'':error
 }
 // Trace a complete path from + to −, independent of series component order.
 const branch=(x,y)=>same(x+'1',y+'1')&&same(x+'2',y+'2')||same(x+'1',y+'2')&&same(x+'2',y+'1');
 const parallel=nodes.some(n=>n.includes('R1')&&n.includes('B1'));
 if(parallel&&!branch('R','B'))return 'Mắc song song cần nối hai đầu mỗi điện trở vào cùng hai nút.';
 const remaining=['K','A','R','B','C','L'].filter(k=>!(parallel&&k==='B')&&(pins.includes(k+'1')||pins.includes(k+'+')));
 let end='E+';
 while(remaining.length){
   const ways=[];
   for(const k of remaining){
     const polarized=pins.includes(k+'+'),a=k+(polarized?'+':'1'),b=k+(polarized?'-':'2');
     if(same(a,b))return 'Hai đầu của '+k+' đang bị nối tắt.';
     if(same(end,a))ways.push([k,a,b]);
     if(!polarized&&same(end,b))ways.push([k,b,a])
   }
   if(ways.length!==1||same(end,'E-'))return error;
   const [k,input,output]=ways[0];
   if(k==='R'&&pins.includes('V+')&&!(same(input,'V+')&&same(output,'V-')))return 'Kiểm tra cực và cách mắc vôn kế song song với điện trở.';
   remaining.splice(remaining.indexOf(k),1);end=output
 }
 return same(end,'E-')?'':error
}
const hints=plan=>plan.split('|').map(r=>r.split(' ').map(pin=>'<b>'+pin.replace('-','−')+'</b>').join(' ─ ')).join('　');

const C34={lambda:450};
function spectral(w){
 // sRGB display approximation for monochromatic sources
 const colors=[[400,145,65,255],[435,106,83,255],[460,61,120,255],[482,0,211,255],[505,1,246,170],[532,97,248,48],[565,199,250,20],[585,255,218,28],[605,255,129,21],[640,255,47,32],[700,234,21,43]];
 const j=colors.findIndex(c=>c[0]>=w);
 if(j<=0)return colors[j===0?0:colors.length-1].slice(1);
 const l=colors[j-1],r=colors[j];
 return l.slice(1).map((v,k)=>Math.round(v+(r[k+1]-v)*(w-l[0])/(r[0]-l[0])))
}
const spectrumKey=()=>C34.lambda+'/'+slits+'/'+D;
const opticalGap=()=>C34.lambda*D/(1000*slits);
function opticsPanel(){
 const slider=(id,label,value,unit,min,max,step)=>`<label class="rail34"><span>${label}<output id="out${id}">${fmt(value)} ${unit}</output></span>
  <input id="${id}" type="range" min="${min}" max="${max}" step="${step}" value="${value}" data-unit="${unit}" aria-label="${label}"></label>`;
 return `<div class="optics34">${slider('lambda34','Bước sóng λ',C34.lambda,'nm',400,700,1)}
 <div class="preset34">${wave.map((w,i)=>`<button data-light="${w}" aria-pressed="${w===C34.lambda}"><i style="background:rgb(${spectral(w)})"></i>${w} nm</button>`).join('')}</div>
 ${slider('slits33','Khoảng cách hai khe a',slits,'mm',.4,.8,.01)}
 ${slider('distance33','Từ khe tới màn D',D,'m',1,2,.01)}</div>`
}


// Each instrument reports SI quantities or the units printed on its scale.
// A second trace represents the first trial. The pointer samples the model, never the answer key.
function measurement36(b,level=b.idx){
 const id=b.m.id,n=b.state36?.n??(level+1),A=[25,45,60][level],theta=A*rad;
 const g=9.81,L=n*.25,T=2*pi*sqrt(L/g),dur=[4,2,1][level],height=.2*n*n;
 const U=3*n,state=b.state36||{},p=b.clock36??(b.ready?1:0);
 const axis=(title,xlabel,ylabel,xmax,ymax,fn,now=xmax,xmin=0,ymin=0,alt=null)=>({title,xlabel,ylabel,xmax,ymax,fn,now,xmin,ymin,alt});
 const eff=state.inc??A,pos=state.fraction??(level/2),current=1+2*pos;
 const refraction=x=>Math.asin(sin(x*rad)/1.5)/rad;
 const ripple=x=>Math.abs(cos(pi*(Math.hypot(x+6,5)-Math.hypot(x-6,5))/(6/n)));
 switch(id){
  case 'water':return axis('Mực nước','Thể tích đã nhúng (mL)','V (mL)',40,110,x=>60+x,(n+1)*10*(state.submerged??p),0,50);
  case 'density':return axis('Khối lượng theo thể tích','V (cm³)','m (g)',40,115,x=>2.7*x,(n+1)*10*(state.submerged??p));
  case 'spring':return axis('Chiều dài lò xo','m (g)','ℓ (cm)',160,18,x=>10+.04*x,50*n,0,9);
  case 'hooke':return axis('Đường đàn hồi','Δℓ (cm)','F (N)',7,1.8,x=>.25*x,2*n);
  case 'length':return axis('Đọc hai đầu thước','Vạch cuối b (cm)','ℓ (cm)',20,20,x=>x-(state.offset??2),5*n+(state.offset??2),state.offset??2);
  case 'mass':return axis('Trước và sau khi trừ bì','Khối lượng mẫu (g)','Cân (g)',160,270,x=>x+100,50*n,0,0,x=>x);
  case 'weight':return axis('Lực kế thẳng đứng','m (g)','P (N)',350,3.5,x=>x*.01,100*n);
  case 'time':return axis('Đếm nhịp qua vị trí cân bằng','t (s)','Góc (°)',2.4*n,12,t=>10*cos(2*pi*t/1.2),2.4*n*p,0,-12);
  case 'temp':return axis('Nhiệt kế và nước','Tiến trình (%)','t (°C)',100,55,x=>20+10*n*(1-Math.exp(-x*.05))/(1-Math.exp(-5)),100*p,0,15);
  case 'slide':return axis('Lực kéo đều','μ','F (N)',.4,2,x=>5*x,.1*n);
  case 'track':return axis('Quãng đường theo thời gian','t (s)','s (m)',dur,1,t=>t/dur,p*dur);
  case 'mirror':return axis('Góc phản xạ','Góc tới (°)','i′ (°)',85,85,x=>x,eff);
  case 'glass':return axis('Định luật khúc xạ','Góc tới (°)','r (°)',85,85,refraction,eff,0,0,x=>x);
  case 'compass':return axis('Độ lệch của kim','d (cm)','θ (°)',30,90,x=>Math.atan(8000/x**3)/rad,current*10,10);
  case 'shadow':return axis('Độ cao bóng trên màn','Đèn – vật (cm)','H (cm)',30,22,x=>200/x,current*10,10);
  case 'image':return axis('Khoảng cách vật và ảnh','d (cm)','d + d′ (cm)',15,30,x=>2*x,current*5);
  case 'sound':return axis('Máy hiện sóng','t (ms)','Tín hiệu',10,1,t=>sin(.4*pi*n*t),p*10,0,-1);
  case 'echo':return axis('Xung phát và xung phản xạ','t (ms)','Biên độ',330,1.1,t=>Math.exp(-(t*t)/26)+.65*Math.exp(-((t-100*n)**2)/33),p*100*n);
  case 'solenoid':return axis('Sức từ động','Số vòng','NI (A·vòng)',160,80,x=>x*.5,n*50);
  case 'lever':return axis('Mômen hai bên trục','Tay phải (cm)','M (N·cm)',30,32,x=>x,10*b.value,0,0,()=>10*n);
  case 'pressure':return axis('Áp suất tiếp xúc','S (cm²)','p (kPa)',30,12,x=>120/x,current*10,10);
  case 'depth':return axis('Áp suất do nước','h (cm)','p (kPa)',35,3.5,x=>.1*x,current*10);
  case 'float':return axis('Lực treo và lực đẩy','V chìm (cm³)','F (N)',150,3,x=>3-x/100,50*current,0,0,x=>x/100);
  case 'expand':return axis('Đồng hồ so','ΔT (°C)','Δℓ (mm)',65,.8,x=>.012*x,20*n*p);
  case 'lamp':return axis('Bóng đèn điện trở 10 Ω','U (V)','P (W)',4.5,2.1,x=>x*x/10,n*1.5);
  case 'av':return axis('Số chỉ hai đồng hồ','U (V)','I (A)',6,.6,x=>x/10,n*2);
  case 'ohm':return axis('Dòng điện ở 6 V','R (Ω)','I (A)',30,.6,x=>6/x,n*10,10);
  case 'series':return axis('Sụt áp trên R₁ và R₂','U nguồn (V)','U₁ (V)',9,6,x=>x/3,U,0,0,x=>2*x/3);
  case 'parallel':return axis('Dòng qua từng nhánh','U (V)','I₁ (A)',9,.9,x=>x/10,U,0,0,x=>x/20);
  case 'power':return axis('Công suất tỏa nhiệt','U (V)','P (W)',9,8.2,x=>x*x/10,U);
  case 'lens':return axis('Hội tụ qua thấu kính','Vật – kính (cm)','Ảnh – kính (cm)',35,31,x=>10*x/(x-10),15+5*n,15);
  case 'prism':return axis('Góc lệch cực tiểu','Chiết suất n','δ (°)',1.53,40,x=>2*Math.asin(x/2)/rad-60,1.49+.01*n,1.49,36);
  case 'dynamo':return axis('Điện áp tức thời','t (s)','u (V)',2,6.5,t=>1.5*n*sqrt(2)*sin(2*pi*n*t),p*2,0,-6.5);
  case 'accel':return axis('Gia tốc 0,5 m/s²','t (s)','s (m)',2,1,t=>.25*t*t,[1,1.6,2][level]*p);
  case 'friction':return axis('Ma sát trượt','Áp lực (N)','F (N)',15,4.5,x=>.3*x,5*n);
  case 'work':return axis('Công của lực kéo','s (m)','A (J)',3,12,x=>4*x,n*b.value);
  case 'energy':return axis('Thế năng so với chân trụ','h (m)','Wₜ (J)',3,15,x=>5*x,current);
  case 'fall':return axis('Quãng đường rơi','t (s)','s (m)',.2*n,height,t=>5*t*t,.2*n*p);
  case 'throw':return axis('Quỹ đạo ném ngang','Tầm ngang (m)','h (m)',n,1.25,x=>Math.max(0,1.25-5*(x/(2*n))**2),p*n);
  case 'crash':return axis('Vận tốc xe A và xe B','t (s)','v (m/s)',2/n,3,t=>t<1/n?n:n/2,p*2/n,0,0,t=>t<1/n?0:n/2);
  case 'pend':return axis('Li độ góc của con lắc','t (s)','Góc (°)',3*T,12,t=>(state.angle??9)*cos(2*pi*t/T),p*3*T,0,-12);
  case 'volt':return axis('Đặc tuyến của điện trở','U (V)','I (A)',9,.45,x=>x/20,U);
  case 'cap':return axis(state.draining?'Xả qua điện trở 100 kΩ':'Nạp qua điện trở 100 kΩ','t (s)','Q (µC)',3,36,t=>4*U*(state.draining?Math.exp(-t/.4):1-Math.exp(-t/.4)),3*p);
  case 'field':return axis('Độ lớn điện trường','d (cm)','E (V/m)',3,600,x=>600/x,n,1);
  case 'emf':return axis('Đường đặc trưng của pin','I (A)','U (V)',2.2,6,x=>6-x,6/(2*n+1));
  case 'standing':return axis('Dạng dây và đường bao','x (m)','Li độ',1.2,1,x=>sin(pi*n*x/1.2)*sin(p*pi*4.5),state.cursor??.6,0,-1,x=>Math.abs(sin(pi*n*x/1.2)));
  case 'ripple':return axis('Biên độ trên lát cắt y = 5 cm','x (cm)','A / Aₘₐₓ',15,1,ripple,state.cursor??0,-15);
  case 'gas':return axis('Đường đẳng nhiệt','V (mL)','p (kPa)',60,200,x=>6000/x,60-(40-10*n)*b.value,30,90);
  case 'charles':return axis('Đường đẳng áp','T (K)','V (mL)',400,80,x=>.2*x,250+50*n*p,250,48);
  case 'iso':return axis('Đường đẳng tích','T (K)','p (kPa)',400,140,x=>x/3,250+50*n*p,250,75);
  case 'heat':return axis('Nhiệt lượng và độ tăng nhiệt','t (s)','ΔT (°C)',30,3,x=>x/10,10*n*p);
  case 'forceB':return axis('Lực từ vuông góc với dây','I (A)','F (N)',3,.3,x=>.1*x,n);
  case 'flux':return axis('Góc giữa B và pháp tuyến','α (°)','Φ (mWb)',90,2,x=>2*cos(x*rad),90*b.value);
  case 'decay':return axis('Số hạt còn lại kì vọng','t (giờ)','N',6,64,t=>64*2**(-t/2),2*n*p);
 }
}


window.VLStudio=function(body,grade,state,save,tools){
 const all=missions.filter(m=>m.grade===grade),$=s=>body.querySelector(s),stats=state.practical31??={};
 let m,slot=0,scene,disposed=false,guided=true,idx,measurements,choice,won,miss,stars,answer,reportNote,records;
 tools.innerHTML='<select aria-label="Bài thực hành" id="missionPick"></select><span id="labScore"></span>';
 const pick=tools.firstChild;
 all.forEach((x,j)=>pick.add(new Option(x.title,j)));
 function score(){
   tools.lastChild.textContent='★ '+missions.reduce((n,x)=>n+(stats[x.id]?.stars||0),0)+' / '+missions.length*3;
   all.forEach((x,j)=>pick.options[j].textContent=(stats[x.id]?'✓ ':'')+(j+1)+'. '+x.title);
 }
 body.innerHTML=`<div class="workshop"><section class="room"><div id="playArea"><div class="preparing">Đang mở phòng thực hành…</div></div>
 <div class="roomHud"><span>LỚP ${grade} <i></i> BÀI <em id="ref33"></em></span><div><button id="minus3" title="Thu nhỏ" aria-label="Thu nhỏ">−</button><button id="plus3" title="Phóng to" aria-label="Phóng to">+</button><button id="home3" title="Đặt lại góc nhìn" aria-label="Đặt lại góc nhìn">⌂</button></div></div>
 <div class="roomBottom"><span id="reading3" role="status"></span><button id="guide3" aria-pressed="true">Gợi ý bật</button></div>
 </section><section class="instructor"></section></div>`;
 const host=$('#playArea'),panel=$('.instructor'),reading=$('#reading3'),guide=$('#guide3');
 for(let [a,b] of [['plus',1],['minus',-1],['home',0]])$('#'+a+'3').onclick=()=>scene?.zoom(b);
 guide.onclick=()=>{guided=!guided;guide.setAttribute('aria-pressed',guided);guide.textContent=guided?'Gợi ý bật':'Gợi ý tắt';scene?.guide(guided);render()};
 function enter(j){
   slot=j;pick.value=j;m=all[j];idx=0;D=1.5;slits=.5;C34.lambda=450;panel.scrollTop=0;body.scrollTop=0;measurements=[];records=[];won=false;miss=0;choice=Math.floor(Math.random()*3);
   $('#ref33').textContent=m.ref;score();start(0)
 }
 function start(i,keep=false){
   idx=i;scene?.build(m,i,keep);render();
 }
 pick.onchange=()=>enter(+pick.value);
 function render(){
   if(disposed)return;
   const status=scene?.status(),complete=records.length===2;
   const opts=m.opts.map((s,i)=>`<button data-opt="${i}" aria-pressed="${i===(scene?.key36()??idx)}" ${measurements.includes(i)?'disabled':''}>${s}</button>`).join('');
   const table=records.length?`<div class="notes3"><b>Sổ thực hành</b><table><thead><tr>${m.cols.map(t=>'<th>'+t+'</th>').join('')}</tr></thead><tbody>${records.map(row=>'<tr>'+row.map(t=>'<td>'+t+'</td>').join('')+'</tr>').join('')}</tbody></table></div>`:'';
   const choices=m.choices(measurements[0]??0);
   panel.innerHTML=`<div class="missionHead"><strong>BÀI ${m.ref} · ${won?'HOÀN THÀNH':complete?'KẾT LUẬN':status?.title||'CHUẨN BỊ'}</strong><button id="redo3">↺ Làm lại</button></div>
    <h3>${m.title}</h3>
    <div class="labProgress">${Array.from({length:9},(_,j)=>'<i class="'+(j<(won?9:records.length*4+(complete?0:status?.progress||0))?'filled':'')+'"></i>').join('')}</div>
    ${complete?table+(won?`<div class="finish3"><strong>${'★'.repeat(stars)}${'☆'.repeat(3-stars)}</strong><h4>${m.formula}</h4><p>${m.why}</p><small>${reportNote}</small></div><div class="routeLinks"><button id="report3">Tải báo cáo</button><button class="learnPrimary" id="next3">Bài khác →</button></div>`:'<h4>'+m.ask+'</h4>'+choices.map((_,j)=>'<button class="answer3" data-answer="'+((j+choice)%3)+'">'+choices[(j+choice)%3]+'</button>').join('')+'<div id="tip3" role="status"></div>'):`
     <p>${m.goal}</p>
     ${m.id==='young'?opticsPanel():`<div class="settings3"><b>${m.setting}</b><div>${opts}</div></div>`}
     ${status?.html||''}
     ${table}
     <details class="keys33"><summary>Điều khiển & phím tắt</summary><p>Kéo từ khay vào vị trí lắp. Kéo khoảng trống để xoay. Dùng phím Tab chọn vật hoặc cọc, nhấn cách để cầm, di chuyển bằng phím mũi tên, nhấn Enter để thả. Esc hủy. Giữ Shift để di chuyển nhanh, Alt để chỉnh từng điểm ảnh.</p></details>`}`;
   scene?.instrumentPanel();if(complete)panel.scrollTop=0
 }

 function tune(e){
   const slider=e.target;
   if(disposed||m.id!=='young'||records.length===2||!slider?.matches('.optics34 input'))return;
   const v=+slider.value;
   if(slider.id==='lambda34')C34.lambda=v;else if(slider.id==='slits33')slits=v;else D=v;
   $('#out'+slider.id).textContent=fmt(v)+' '+slider.dataset.unit;
   panel.querySelectorAll('[data-light]').forEach(k=>k.setAttribute('aria-pressed',+k.dataset.light===C34.lambda));
   const old=panel.querySelector('.task3');
   scene?.tune();
   if(old&&scene&&old.querySelector('#record3,.fault33')){
     const temp=document.createElement('template');temp.innerHTML=scene.status().html;
     old.replaceWith(temp.content.querySelector('.task3'))
   }
 }
 panel.oninput=tune;

 panel.onclick=e=>{
   const b=e.target.closest('button');if(!b||disposed)return;
   const d=b.dataset;
   if(b.id==='redo3')return enter(slot);
   if(!scene)return;
   if(d.light!=null){const e=$('#lambda34');e.value=+d.light;return tune({target:e})}
   if(d.opt!=null)return start(+d.opt,true);
   if(d.action)return scene.command(d.action);
   if(b.id==='record3'&&scene.status().ready&&records.length<2){
     const condition=m.id==='young'?spectrumKey():scene.key36()??idx;
     if(measurements.includes(condition)){reading.textContent='Hãy đổi điều kiện trước khi đo lại.';return}
     const row=scene.result()||m.row(idx);
     if(m.id==='young')row[0]+=' · a='+fmt(slits)+' mm · D='+fmt(D)+' m';
     measurements.push(condition);records.push(row);
     if(records.length===1&&m.id==='young'){
       scene.reference();C34.lambda=C34.lambda<515?532:C34.lambda<600?650:450;
       scene.tune();render();reading.textContent='Đo lần hai · Đường nét đứt là lần đầu';
     }else if(records.length===1)start((Number.isInteger(condition)?condition+1:idx+1)%3,true);else{scene.lock();render()}
   }
   if(d.answer!=null){
    if(+d.answer){miss++;b.disabled=true;$('#tip3').textContent='Thử lại với '+m.formula+'.';return}
    won=true;stars=miss?2:3;
    stats[m.id]={stars:Math.max(stars,stats[m.id]?.stars||0),last:measurements.slice(),rows:records};
    reportNote=save()?'Đã ghi thành tích trên thiết bị này.':'Chưa lưu được thành tích.';
    reading.textContent='✓ Hoàn thành';score();render()
   }
   if(b.id==='next3')enter((slot+1)%all.length);
   if(b.id==='report3'){
    const txt=['VẬT LÝ '+grade+'  •  THỰC HÀNH 3D',m.title,'Số liệu mô phỏng',m.goal,'',m.cols.join('\t'),...records.map(r=>r.join('\t')),'',m.ask,m.choices(measurements[0])[0],m.why].join('\r\n');
    const link=document.createElement('a');link.href=URL.createObjectURL(new Blob(['\ufeff',txt],{type:'text/plain;charset=utf-8'}));link.download='VatLy'+grade+'-'+m.id+'.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),3000)
   }
 };
 enter(grade===11?7:0);
 load3().then(()=>{
  if(disposed)return;
  scene=makeRoom(host,grade,render,reading,i=>{idx=i;panel.querySelectorAll('[data-opt]').forEach(b=>b.setAttribute('aria-pressed',+b.dataset.opt===idx))});
  scene.guide(guided);start(idx)
 }).catch(e=>{
   if(disposed)return;
   console.error(e);scene?.destroy();scene=null;host.innerHTML='<div class="preparing">Chưa mở được đồ họa 3D. Kiểm tra tệp three160.js và bật WebGL trong trình duyệt, sau đó mở lại phòng.</div>';render()
 });
 return ()=>{disposed=true;scene?.destroy()};
};


function makeRoom(host,grade,hit,reading,onLevel){
 let live,timer;
 const T=window.THREE,V=T.Vector3,world=new T.Scene(),camera=new T.PerspectiveCamera(35,1,.12,100);
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'low-power'});
 const canvas=renderer.domElement;
 renderer.setPixelRatio(Math.min(2,Math.max(1.2,devicePixelRatio||1)));
 renderer.shadowMap.enabled=true;renderer.shadowMap.type=T.PCFSoftShadowMap;
 world.background=new T.Color(0xcce8ff);
 host.replaceChildren(canvas);
 let marker=document.createElement('button');marker.className='point3';host.append(marker);
 const blue=0x3966e5,steel=0x91accc,dark=0x223451,ink=0x101f39,gold=0xffae17,red=0xef4655,teal=0x08b3b2,ivory=0xfffdf4,green=0x1d9879,wood=0xd48850;
 function group(p=world,x=0,y=0,z=0,id=''){
  let obj=new T.Group();p.add(obj);obj.position.set(x,y,z);if(id)obj.userData.id=id;return obj;
 }
 function mesh(p,geo,c,x,y,z,shine=35){
  const mat=c?.isMaterial?c:new T.MeshPhongMaterial({color:c,shininess:shine,specular:0x393945});
  const o=new T.Mesh(geo,mat);p.add(o);o.position.set(x,y,z);o.castShadow=!mat.transparent;o.receiveShadow=true;return o
 }
 const box=(p,c,x,y,z,w,h,d)=>mesh(p,new T.BoxGeometry(w,h,d),c,x,y,z);
 const cyl=(p,c,x,y,z,r,h,b=r,n=40)=>mesh(p,new T.CylinderGeometry(r,b,h,n),c,x,y,z);
 function ball(p,c,x,y,z,r,ys=1,xs=1){let o=mesh(p,new T.SphereGeometry(r,32,21),c,x,y,z,75);o.scale.set(xs,ys,1);return o}
 function rod(p,c,a,b,r=.035){
  const A=new V(...a),B=new V(...b),M=A.clone().lerp(B,.5);
  const o=cyl(p,c,M.x,M.y,M.z,r,A.distanceTo(B),r,12);o.quaternion.setFromUnitVectors(new V(0,1,0),B.sub(A).normalize());return o
 }
 function wire(p,c,list,r=.028){
  let path=new T.CatmullRomCurve3(list.map(v=>new V(...v)));
  return mesh(p,new T.TubeGeometry(path,Math.max(32,list.length*2),r,8,false),c,0,0,0)
 }
 function tex(w,h,paint){
  const el=document.createElement('canvas');el.width=w;el.height=h;paint(el.getContext('2d'),w,h);
  const map=new T.CanvasTexture(el);map.colorSpace=T.SRGBColorSpace;map.anisotropy=4;return map
 }
 function sheet(p,map,x,y,z,w,h,floor=false){
  const o=mesh(p,new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map,transparent:true,side:T.DoubleSide}),x,y,z);
  if(floor)o.rotation.x=-pi/2;return o
 }
 function tag(p,str,x,y,z,w,h,bg='#132742',fg='#80fff7',floor=false){
   const t=tex(512,128,()=>{}),o=sheet(p,t,x,y,z,w,h,floor);
   let last;
   o.label=s=>{if(last===s)return;last=s;const ctx=t.image.getContext('2d');ctx.clearRect(0,0,512,128);ctx.fillStyle=bg;ctx.fillRect(0,0,512,128);ctx.fillStyle=fg;ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='bold 92px Arial,sans-serif';ctx.save();ctx.translate(256,70);ctx.scale(Math.min(4,4*h/w),1);ctx.fillText(s,0,0,476/Math.min(4,4*h/w));ctx.restore();t.needsUpdate=true};o.label(str);return o
 }
 const glass=(color,opacity=.32)=>new T.MeshPhongMaterial({color,transparent:true,opacity,depthWrite:false,shininess:100,specular:0xffffff});
 function base(p,x,z,w,d,c=blue){
  const o=group(p,x,0,z);box(o,ink,0,.065,0,w-.1,.12,d-.1);box(o,c,0,.16,0,w,.14,d);
  for(let s of [-1,1])for(let k of [-1,1])cyl(o,steel,s*(w/2-.13),.24,k*(d/2-.12),.046,.024);
  return o
 }
 function gauge(p,x,z,title,unit,id='meter'){
  const o=group(p,x,0,z,id);base(o,0,0,1.95,1.18,dark);
  box(o,ivory,0,.72,0,1.82,1.06,.88);box(o,dark,0,.78,.45,1.62,.59,.06);
  const screen=tag(o,'—',0,.78,.484,1.54,.51);
  tag(o,title,0,1.15,.448,1.25,.16,'#fffdf4','#1a3358');
  for(let i=0;i<3;i++)box(o,[red,teal,gold][i],-.54+.32*i,.36,.45,.25,.1,.1);
  cyl(o,blue,.55,.37,.47,.108,.16).rotation.x=pi/2;
  return v=>screen.label(v==='—'?v:fmt(v)+' '+unit)
 }
 const hemi=new T.HemisphereLight(0xf5faff,0xffe4d4,1.87);world.add(hemi);
 let sun=new T.DirectionalLight(0xfff3dc,2.14);world.add(sun);sun.position.set(-6,10,4);sun.castShadow=true;
 Object.assign(sun.shadow.camera,{left:-9,right:9,top:8,bottom:-8,near:1,far:32});sun.shadow.mapSize.set(1536,1536);sun.shadow.normalBias=.014;sun.shadow.bias=-.00023;sun.shadow.radius=3;
 const rim=new T.DirectionalLight(0xafdfff,1.3);rim.position.set(3,5,-6);world.add(rim);

 const room=group();
 const atmospheric=group(room);
 const desk=group(room);
 const chrome=(color=0x9eabbc,shine=105)=>new T.MeshPhongMaterial({color,shininess:shine,specular:0xe2ecff});
 let dim=false;
 const panes=[];
 function lightRoom(){
   world.background.setHex(dim?0x151f30:0xcce8ff);
   hemi.intensity=dim?.75:1.56;sun.intensity=dim?1.2:1.83;rim.intensity=dim?1.68:1.19;
   for(const pane of panes)pane.material.color.setHex(dim?0x405573:0xffffff);
   board.material.color.setHex(dim?0x86a2bf:0xffffff);
 }
 box(atmospheric,0xb1ccdc,0,3,-5.08,40,18,.22);
 box(atmospheric,0x6299aa,0,.05,-4.9,40,2.55,.1);box(atmospheric,ivory,0,1.34,-4.8,40,.09,.16);
 // Cửa sổ, mây và sân trường
 const view=tex(800,660,(g,w,h)=>{
  g.fillStyle='#91dafa';g.fillRect(0,0,w,h);
  for(let i=0;i<7;i++)for(let j=0;j<3;j++){g.fillStyle='#effbff';g.beginPath();g.ellipse((i*237)%w+44*j,(i*177)%330+64,64,26+j%2*19,0,0,7);g.fill()}
  for(let i=0;i<12;i++){let y=390+44*sin(i*4);g.fillStyle=['#bbcfef','#a6c6eb','#e3ecfa'][i%3];g.fillRect(i*72,y,70,300);for(let j=0;j<5;j++){g.fillStyle='#7db2d4';g.fillRect(i*72+8,y+18+j*26,48,12)}}
  for(let i=0;i<23;i++){g.fillStyle=['#67bba6','#8bd6b2','#64ada5'][i%3];g.beginPath();g.arc(i*40,535+26*sin(i),60,0,7);g.fill()}
 });
 for(let x of [-6.6,9]){
  panes.push(sheet(atmospheric,view,x,4.16,-4.72,7,5.3));
  for(let j of [-1,0,1])box(atmospheric,ivory,x+3.45*j,4.16,-4.65,.14,5.48,.17);
  for(let j of [1.5,5.12,6.8])box(atmospheric,ivory,x,j,-4.6,7.2,.14,.26)
 }
 box(atmospheric,wood,.48,3.74,-4.78,6.38,3.95,.18);
 box(atmospheric,0x165467,.48,3.74,-4.66,6.13,3.7,.1);
 const board=sheet(atmospheric,tex(1024,590,()=>{}),.48,3.74,-4.59,5.95,3.55);
 function chalk(m){
  // Keep the board behind the optical rail at its oblique starting angle.
  atmospheric.position.x=m.id==='young'?2.7:0;
  lightRoom();
  const map=board.material.map,g=map.image.getContext('2d');g.clearRect(0,0,1024,590);
  g.fillStyle='#8be4da';g.font='bold 40px Arial';g.fillText('VẬT LÝ    /    '+grade,60,88);
  g.fillStyle='#ffffff';g.font='italic 93px Georgia,serif';const highView=circuits.includes(m.id);g.fillText(m.formula,highView?162:54,highView?506:245,650);
  g.save();if(highView)g.translate(0,-166);g.strokeStyle='#c4eeff';g.lineWidth=4;g.beginPath();g.moveTo(64,300);g.lineTo(64,465);g.lineTo(560,465);g.stroke();
  g.beginPath();g.strokeStyle='#fddd7f';for(let j=0;j<500;j++)g.lineTo(70+j,384-62*sin(j*.032));g.stroke();
  g.restore();g.strokeStyle='#fddd7f';g.lineWidth=4;g.translate(820,226);for(let j=0;j<3;j++){g.rotate(pi/3);g.beginPath();g.ellipse(0,0,144,54,0,0,2*pi);g.stroke()}g.resetTransform();
  g.fillStyle='#ff976d';g.beginPath();g.arc(820,226,23,0,7);g.fill();map.needsUpdate=true;
 }
 box(atmospheric,wood,.5,1.75,-4.5,6.55,.14,.5);
 for(let x of [6.24,-10.85]){
  for(let j=0;j<4;j++){
   const y=1+j*1.48;box(atmospheric,wood,x,y,-4,4.2,.12,1.25);
   for(let i=0;i<7;i++)box(atmospheric,[teal,red,gold,blue,ivory][(i+j)%5],x-.04+i*.26,y+.5,-4.01,.23,.92+.15*sin(i),.8);
   for(let i=0;i<3;i++)flask(atmospheric,x-1.68+i*.59,y+.06,-4,[red,teal,blue][(j+i)%3],.54)
  }
  for(let k of [-1,1])box(atmospheric,dark,x+2*k,2.7,-4,.1,6,1.25)
 }
 function plant(x,z){
  cyl(room,ivory,x,.44,z,.52,.88,.38);cyl(room,0x613f3b,x,.88,z,.46,.03);
  for(let i=0;i<15;i++){const a=i*2.4,o=group(room,x,.87,z);o.rotation.y=a;let l=ball(o,[green,0x6fb83a,0x17b58a][i%3],.16+.31*(i%4)/3,.4+.4*cos(i*1.7),0,.18,3,.75);l.rotation.z=-.24-.25*(i%5)}
 }
 plant(-5.61,-2.49);plant(5.62,-2.49);
 flask(room,5.39,0,-.91,teal,1);flask(room,6.04,0,-.26,red,.8);
 for(let j=0;j<3;j++){let o=group(room,-6.08,.09+j*.21,-.24);o.rotation.y=.1*j-.4;box(o,[blue,gold,red][j],0,0,0,1.53,.2,1.98);box(o,ivory,0,0,.01,1.51,.142,2)}


 const woodGrain=tex(1536,800,(g,w,h)=>{
   g.fillStyle='#b89b79';g.fillRect(0,0,w,h);
   let seed=8;const rand=()=>((seed=seed*16807%2147483647)/2147483647);
   for(let i=0;i<5100;i++){
    let y=rand()*h,x=rand()*w;
    g.fillStyle=rand()<.53?'#41271814':'#f5d7b521';
    g.fillRect(x-115,y,32+rand()*383,rand()*1.8)
   }
 });
 box(desk,0x2a3445,0,-.41,0,20,.39,10.8);
 box(desk,new T.MeshPhongMaterial({map:woodGrain,shininess:15,specular:0x15171b}),0,-.15,0,20,.24,10.8);
 const stock=tex(1600,930,(g,w,h)=>{
   g.fillStyle='#334256';g.fillRect(0,0,w,h);
   for(let j=18;j<h;j+=31)for(let i=13;i<w;i+=31){
    g.beginPath();g.fillStyle='#63748a';g.arc(i,j+1,3.7,0,pi*2);g.fill();
    g.beginPath();g.fillStyle='#1c2a3b';g.arc(i,j,3.3,0,pi*2);g.fill()
   }
   g.lineWidth=2;g.strokeStyle='#8193ac';g.strokeRect(9,8,w-18,h-16);
   for(let i=0;i<151;i++)g.fillRect(50+i*10,h-27,1.4,i%5?8:15)
 });
 box(desk,0x171e29,0,-.017,0,10.1,.025,5.87);
 box(desk,new T.MeshPhongMaterial({map:stock,shininess:24,specular:0x212933}),0,-.006,0,10.03,.014,5.82);
 const glowTex=tex(160,160,(g,w,h)=>{
   const grd=g.createRadialGradient(80,80,0,80,80,80);
   grd.addColorStop(0,'#fff');grd.addColorStop(.15,'#ffffffdf');grd.addColorStop(.38,'#ffffff50');grd.addColorStop(.75,'#ffffff12');grd.addColorStop(1,'#ffffff00');
   g.fillStyle=grd;g.fillRect(0,0,w,h)
 });
 function aura(p,x,y,z,w,col){
   const o=new T.Sprite(new T.SpriteMaterial({map:glowTex,color:col,transparent:true,blending:T.AdditiveBlending,depthWrite:false}));
   o.position.set(x,y,z);o.scale.set(w,w,1);p.add(o);return o
 }

 function flask(p,x,y,z,col,sc){
   let o=group(p,x,y,z);
   cyl(o,glass(0xc5efff),0,.52,0,.19,1,.52);
   cyl(o,glass(0xe6ffff,.58),0,1.26,0,.19,.53);
   cyl(o,ivory,0,1.53,0,.22,.07);cyl(o,col,0,.31,0,.33,.54,.48);
   for(let i=0;i<3;i++)box(o,ivory,0,.28+i*.12,.446-i*.04,.21,.028,.026);
   o.scale.setScalar(sc)
 }
 let rig,model,frame=0,marks,tilt,az=.12,el=.34,zoom=1,drag,dead=false,guided=true,serial=0;

 let slow=false,paused=false,aim=new V(),preset='bench';
 const tools34=document.createElement('div');
 const btn34=(id,name,ico,tip=name)=>`<button type="button" data-cam="${id}" aria-label="${tip}" title="${tip}">${ico?'<svg aria-hidden="true" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.9"><path d="'+ico+'"/></svg>':''}${name}</button>`;
 tools34.className='view34';
 tools34.innerHTML=btn34('bench','Bàn 3D','M12 2 2 7v10l10 5 10-5V7zM2 7l10 5 10-5M12 12v10')+
   btn34('over','Từ trên','M3 9V4h5m8 0h5v5m0 6v5h-5m-8 0H3v-5M8 12h8M12 8v8')+
   btn34('screen','Nhìn vào màn','M2 3h20v14H2zM12 17v4M8 21h8')+
   btn34('lamp','','M9 17v-2a6.6 6.6 0 1 1 6 0v2ZM10 21h4','Đổi ánh sáng phòng')+
   btn34('slow','0,25×','','Xem chuyển động chậm')+btn34('pause','Dừng','','Tạm dừng');
 host.parentNode.append(tools34);
 function toolbar(){
   const b=model;if(!b)return;
   const armed=b.parts.every(p=>p.fixed);
   const onScreen=b.scope&&b.showScreen;
   host.parentNode.classList.toggle('observing34',!!onScreen);
   for(const el of tools34.children){
     const k=el.dataset.cam;if(!k)continue;
     el.hidden=k==='screen'?!(b.scope&&armed&&!b.locked):k==='slow'?!b.canSlow:k==='pause'?!b.busy:false;
     el.setAttribute('aria-pressed',!!(k==='lamp'?dim:k==='slow'?slow:k==='pause'?paused:k==='screen'?onScreen:(!onScreen&&preset===k)));
     if(k==='pause'){el.textContent=paused?'Tiếp tục':'Dừng';el.setAttribute('aria-label',el.textContent)}
     if(k==='screen')el.classList.toggle('invite34',!onScreen)
   }
 }
 tools34.onclick=e=>{
   const k=e.target.closest('[data-cam]')?.dataset.cam,b=model;
   if(!k||!b||drag)return;
   if(k==='lamp'){dim=!dim;lightRoom()}
   else if(k==='slow')slow=!slow;
   else if(k==='pause'){paused=!paused;if(!paused)b.resume?.()}
   else if(k==='screen'){if(b.scope){b.showScreen=true;b.openScreen?.();placeUI();hit()}}
   else{
     if(b.showScreen){b.showScreen=false;b.handle=null;b.info='Chọn Nhìn vào màn để tiếp tục đo.';placeUI();hit()}
     home(0);
     if(k==='over'){preset='over';el=1.45;az=0;aim.set(0,.58,0)}
   }
   toolbar();placeUI();draw()
 };
 host.addEventListener('wheel',e=>{
    if(drag||!model||model.showScreen||e.ctrlKey)return;
    e.preventDefault();home(e.deltaY<0?1:-1)
 },{passive:false});
 function focusPart(j){
   const b=model,p=b.parts[j];
   if(!p||!p.fixed||b.showScreen)return;
   const bounds=new T.Box3().setFromObject(p.wrap);
   if(bounds.isEmpty())return;
   const size=bounds.getSize(new V());
   aim.copy(bounds.getCenter(new V()));
   if(b.m.id==='young'&&p.name==='Màn hứng'&&b.scope)return command('screen');
   el=b.wiring&&b.m.id!=='coil'?.39:.17;az=b.m.id==='young'&&j>0?-1.19:.04;
   const ordinary=Math.max(b.wiring?8.6:9.95,17.8/camera.aspect);
   const fit=Math.max(3.2,size.y*2.3,(size.x+.36)*2.3/camera.aspect)+size.z*.48;
   preset='detail';zoom=Math.min(4,Math.max(.83,ordinary/fit));toolbar();placeUI();draw();
   reading.textContent=p.name+' · Bấm Bàn 3D để trở lại'
 }


 let nextDraw=0;
 function requestDraw(){if(!nextDraw)nextDraw=requestAnimationFrame(()=>{nextDraw=0;draw()})}
 const ray=new T.Raycaster();
 marker.remove();
 const ui=document.createElement('div');ui.className='pins33';host.append(ui);
 const tray=document.createElement('div');tray.className='tray33';host.parentNode.append(tray);
 const loose=document.createElementNS('http://www.w3.org/2000/svg','svg');
 loose.setAttribute('class','loose33');host.append(loose);
 const cursor=document.createElement('i');cursor.className='cursor33';cursor.hidden=true;host.append(cursor);
 const local=(x,y)=>{const b=host.getBoundingClientRect();return [x-b.left,y-b.top]};
 const pixel=v=>{const p=v.clone().project(camera);return [(1+p.x)*host.clientWidth*.5,(1-p.y)*host.clientHeight*.5]};
 const point=a=>pixel(new V(...a));
 const project=(x,y,ref)=>new V(x*2/host.clientWidth-1,1-2*y/host.clientHeight,ref.clone().project(camera).z).unproject(camera);
 const dist=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const clamp=t=>Math.min(1,Math.max(0,t)),mix=(a,b,t)=>a+(b-a)*t,ease=t=>t*t*(3-2*t);
 function fly(o,a,b,t,h=1.35){const u=ease(t);o.position.set(...a.map((v,j)=>mix(v,b[j],u)+(j===1?h*sin(t*pi):0)))}
 function clear(node){
  if(!node)return;
  node.traverse(o=>{o.geometry?.dispose();o.material?.map?.dispose();o.material?.dispose()});node.removeFromParent()
 }
 // Fan out nearby target circles without moving the apparatus.
 function spreadTargets(){
  const slots=Array.from(ui.querySelectorAll('[data-slot]'));
  for(const el of slots)model.parts[el.dataset.slot].target=point(el.pos);
  for(let k=0;k<8;k++){
   let moved=false;
   for(let i=0;i<slots.length;i++)for(let j=0;j<i;j++){
     const a=model.parts[slots[i].dataset.slot].target,c=model.parts[slots[j].dataset.slot].target;
     const distance=dist(a,c),limit=host.clientWidth<600?38:46;
     if(distance>=limit-.1)continue;
     const u=distance?(a[0]-c[0])/distance:1,v=distance?(a[1]-c[1])/distance:0,t=.501*(limit-distance);
     a[0]+=t*u;a[1]+=t*v;c[0]-=t*u;c[1]-=t*v;moved=true
   }
   if(!moved)break
  }
  for(const el of slots){
    const [x,y]=model.parts[el.dataset.slot].target;
    el.style.left=x+'px';el.style.top=y+'px'
  }
 }
 function draw(){
  if(dead||!host.clientWidth||!host.clientHeight)return;
  let h=model?.wiring?1.08:1.64;
  const radius=Math.max(model?.wiring?8.6:9.95,17.8/camera.aspect)/zoom;
  if(model?.showScreen&&model.scope){positionRule();return}
  camera.position.set(radius*sin(az)*cos(el),radius*sin(el),radius*cos(az)*cos(el)).add(aim);
  camera.lookAt(aim);renderer.render(world,camera);drawInstrument();
  for(const pin of ui.children){ if(!pin.pos)continue;
   const [x,y]=point(pin.pos);
   pin.style.left=x+'px';pin.style.top=y+'px';
  }
  if(model?.scope)positionRule();
  if(model&&model.parts.some(p=>!p.fixed))spreadTargets();
 }
 function resize(){
  const w=host.clientWidth,h=host.clientHeight;if(!h||!w||dead)return;
  renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix();draw();if(model?.showScreen)paintScope()
 }

 // Low-overhead instruments. The bench remains mounted while the plot is enlarged.
 const lab=host.parentElement.parentElement,side=lab.querySelector('.instructor');
 const dial=document.createElement('section'),expand=document.createElement('button');
 expand.type='button';expand.className='inspect36';expand.hidden=true;expand.textContent='Quan sát';
 tools34.insertBefore(expand,tools34.querySelector('[data-cam=lamp]'));
 dial.className='dial36';dial.hidden=true;
 dial.innerHTML=`<div class="top36"><strong></strong><button class="enlarge36" type="button">Mở rộng</button></div><div class="read36"></div><canvas tabindex="0" role="slider" aria-label="Kéo để đọc giá trị, dùng mũi tên để chỉnh"></canvas><div class="base36"><span></span><button class="pin36" type="button">Giữ mốc</button><button type="button" class="reset36">Về điểm đo</button></div>`;
 const chart=dial.querySelector('canvas'),ctx=chart.getContext('2d'),out=dial.querySelector('.read36');
 let instrumentOpen=false,guidePin=null,hover=null,trackpad=null,labTone=null;
 const own=b=>b&&!['young','coil'].includes(b.m.id);
 function instrumentAvailable(b){
  return own(b)&&!b.locked&&b.parts.every(p=>p.fixed)&&(!b.plan||b.valid)
 }
 function instrumentPanel(){
   const b=model,ready=instrumentAvailable(b);
   expand.hidden=!ready;
   if(!ready){dial.remove();dial.hidden=true;instrumentOpen=false;return}
   const slot=side.querySelector('.monitor36');
   dial.hidden=false;
   if(instrumentOpen)host.parentElement.append(dial);
   else if(slot)slot.append(dial);
   else dial.remove();
   dial.classList.toggle('large36',instrumentOpen);
   dial.querySelector('.enlarge36').textContent=instrumentOpen?'Về bàn 3D':'Mở rộng';
   drawInstrument()
 }
 function toggleScope(){if(instrumentAvailable(model)){instrumentOpen=!instrumentOpen;instrumentPanel()}}
 expand.onclick=toggleScope;dial.querySelector('.enlarge36').onclick=toggleScope;
 dial.querySelector('.pin36').onclick=()=>{
   const a=measurement36(model),x=hover??a.now;
   guidePin=guidePin?null:{x,y:a.fn(x)};
   drawInstrument()
 };
 dial.querySelector('.reset36').onclick=()=>{hover=null;drawInstrument()};
 function probeAt(e){
   if(!trackpad)return;
   const rect=chart.getBoundingClientRect(),r=trackpad;
   hover=mix(r.xmin,r.xmax,clamp((e.clientX-rect.left-r.l)/r.width));drawInstrument()
 }
 chart.onpointerdown=e=>{chart.setPointerCapture(e.pointerId);probeAt(e)};
 chart.onpointermove=e=>{if(chart.hasPointerCapture(e.pointerId))probeAt(e)};
 chart.onkeydown=e=>{
    if(!['ArrowRight','ArrowLeft','Home','End'].includes(e.key))return;
    e.preventDefault();e.stopPropagation();const a=measurement36(model);
    const u=clamp(((hover??a.now)-a.xmin)/(a.xmax-a.xmin)+(e.key==='ArrowRight'?1:-1)*(e.shiftKey?.1:.01));
    hover=mix(a.xmin,a.xmax,e.key==='Home'?0:e.key==='End'?1:u);drawInstrument()
 };
 function drawInstrument(){
   const b=model;if(!own(b))return;
   const timeBar=side.querySelector('#time36');if(timeBar&&b.busy)timeBar.value=b.clock36*1000;
   if(dial.hidden||!dial.isConnected||!instrumentAvailable(b))return;
   const w=chart.clientWidth,h=chart.clientHeight;if(!w||!h)return;
   const a=measurement36(b),{title,xmin,xmax,ymin,ymax,fn,alt}=a;
   const px=Math.min(2.5,Math.max(1.6,window.devicePixelRatio||1));
   if(chart.width!==Math.round(w*px)||chart.height!==Math.round(h*px)){chart.width=Math.round(w*px);chart.height=Math.round(h*px)}
   const big=w>480,fs=big?14:10.5,l=big?59:40,r=w-(big?32:19),t=big?29:22,base=h-(big?39:27);
   const X=x=>l+(x-xmin)*(r-l)/(xmax-xmin),Y=y=>base-(y-ymin)*(base-t)/(ymax-ymin);
   trackpad={l,width:r-l,xmin,xmax};
   const g=ctx;g.setTransform(px,0,0,px,0,0);g.clearRect(0,0,w,h);
   const fg='#a6bada',lite='#56ebc9',accent='#ffe178',pink='#ff99be';
   function line(c,x,y,u,v,dash=[],weight=1){
     g.beginPath();g.strokeStyle=c;g.lineWidth=weight;g.setLineDash(dash);g.moveTo(x,y);g.lineTo(u,v);g.stroke();g.setLineDash([])
   }
   function label(str,x,y,align='center',color=fg){g.font='600 '+fs+'px system-ui';g.fillStyle=color;g.textAlign=align;g.fillText(str,x,y)}
   function dot(c,x,y,size=4){g.beginPath();g.fillStyle=c;g.arc(x,y,size,0,pi*2);g.fill()}
   for(let i=0;i<=4;i++){
     const x=mix(l,r,i/4),y=mix(base,t,i/4);
     line('#223854',x,t,x,base);line('#223854',l,y,r,y);
     label(fmt(mix(xmin,xmax,i/4),2),x,base+fs+3);
     if(big||i%2===0)label(fmt(mix(ymin,ymax,i/4),2),l-7,y+3,'right')
   }
   if(ymin<0)line('#60769a',l,Y(0),r,Y(0));
   label(a.ylabel,l,t-9,'left',lite);label(a.xlabel,r,t-9,'right');
   const curve=(fun,col,wid)=>{
     g.strokeStyle=col;g.lineWidth=wid;g.beginPath();
     const count=big?560:250;
     for(let j=0;j<=count;j++){const x=mix(xmin,xmax,j/count);g.lineTo(X(x),Y(fun(x)))}g.stroke()
   };
   if(alt)curve(alt,pink,1.75);
   curve(fn,lite,big?2.7:2);
   const pin=guidePin;
   if(pin&&pin.x>=xmin&&pin.x<=xmax&&pin.y>=ymin&&pin.y<=ymax){
     line('#c0b6ff',X(pin.x),base,X(pin.x),Y(pin.y),[4,4]);dot('#bdabff',X(pin.x),Y(pin.y),4.5)
   }
   const real=Math.max(xmin,Math.min(xmax,a.now));
   const x=hover==null?real:Math.min(xmax,Math.max(xmin,hover)),y=fn(x);
   line(accent,X(x),t,X(x),base,[3,3]);dot(lite,X(real),Y(fn(real)),4.5);dot(accent,X(x),Y(y),4);
   if(alt)dot(pink,X(x),Y(alt(x)),3.5);
   const units=s=>s.match(/\((.+)\)$/)?.[1]||'',f=v=>fmt(Math.abs(v)<1e-8?0:v,3);
   const legend=({series:'U₂',parallel:'I₂',lever:'M trái',float:'F đẩy',standing:'Biên',crash:'Xe B',mass:'Mẫu',glass:'Góc tới'})[b.m.id];
   out.innerHTML=`<b>${f(x)} ${units(a.xlabel)}</b> <span>→</span> <strong>${f(y)} ${units(a.ylabel)}</strong>${alt?' <em>'+legend+' '+f(alt(x))+' '+units(a.ylabel)+'</em>':''}`;
   dial.querySelector('.top36 strong').textContent=title;
   dial.querySelector('.base36 span').textContent=pin?'Mốc '+f(pin.x)+' → '+f(pin.y):hover!==null?'Đang dò':'Kéo vạch vàng';
   dial.querySelector('.pin36').textContent=pin?'Bỏ mốc':'Giữ mốc';
   chart.setAttribute('aria-valuenow',f(x));chart.setAttribute('aria-valuemin',xmin);chart.setAttribute('aria-valuemax',xmax);
   chart.setAttribute('aria-valuetext',out.textContent)
 }
 const chartResize=new ResizeObserver(()=>drawInstrument());chartResize.observe(chart);
 function extraUI(b){
   if(!instrumentAvailable(b))return '';
   const btn=(key,label)=>`<button data-action="${key}" type="button">${label}</button>`;
   const signal=b.axis36,history=b.trace36;
   return `<div class="extra36">${signal?`<label>${signal.title}<output id="rval36">${fmt(signal.value,2)} ${signal.unit}</output>
    <input type="range" id="scale36" min="${signal.min}" max="${signal.max}" step="${signal.step}" value="${signal.value}" aria-label="${signal.title}" ${b.busy?'disabled':''}></label>`:''}
    ${b.actions36?Object.entries(b.actions36).map(([k,v])=>btn(k,v[0])).join(''):''}
    ${history&&(b.ready||b.busy)?`<label>Xem lại chuyển động<input type="range" id="time36" aria-label="Tua lại chuyển động" min="0" max="1000" step="1" value="${1000*(b.clock36??1)}" ${b.busy?'disabled':''}></label>`:''}</div>`
 }
 function inputScene(e){
   const b=model;if(!instrumentAvailable(b)||b.busy)return;
   if(e.target.id==='time36'&&b.trace36){
     b.clock36=+e.target.value/1000;b.trace36(b.clock36);hover=null;draw();
     reading.textContent='Xem lại '+fmt(100*b.clock36,1)+'% · Sổ giữ số đo cuối';
   }
   if(e.target.id==='scale36'&&b.axis36){
     const slider=b.axis36;
     slider.value=+e.target.value;side.querySelector('#rval36').textContent=fmt(slider.value,2)+' '+slider.unit;
     slider.input(slider.value);
     const pin=ui.querySelector('.handle33');if(pin&&b.handle)pin.pos=b.handle;
     hover=null;draw()
   }
 }
 function commit36(e){if(e.target.id==='scale36'&&!model?.busy)model?.commit36?.()}
 side.addEventListener('change',commit36);
 side.addEventListener('input',inputScene);
 function stopTone(){
   if(labTone){try{labTone.close()}catch{}labTone=null}
 }
 function tone(hz,delay=null){
   stopTone();const AC=window.AudioContext||window.webkitAudioContext;
   if(!AC){reading.textContent='Trình duyệt không hỗ trợ âm thanh';return}
   const ac=labTone=new AC();ac.resume();
   for(const d of delay?[0,delay]:[0]){
    const o=ac.createOscillator(),gain=ac.createGain(),t=ac.currentTime+.02+d,len=delay?.032:.7;
    o.frequency.value=hz;gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(d?.028:.052,t+.008);
    gain.gain.setValueAtTime(d?.028:.052,t+len-.014);gain.gain.linearRampToValueAtTime(0,t+len);
    o.connect(gain);gain.connect(ac.destination);o.start(t);o.stop(t+len+.002)
   }
 }


 const ro=new ResizeObserver(resize);ro.observe(host);resize();
 function pick(x,y){
  ray.setFromCamera({x:2*x/host.clientWidth-1,y:1-2*y/host.clientHeight},camera);
  for(const info of ray.intersectObjects(rig.children,true)){
   let o=info.object;
   while(o&&o!==rig){if(!o.visible)break;if(o.userData.id&&o.parent?.visible)return o.userData.id;o=o.parent}
  }
 }
 function home(n){
  if(model?.showScreen&&model.scope){
    const s=model.scope;s.span=n?(n>0?Math.max(Math.ceil(8.5*s.gap/4)*4,8,s.span-4):Math.min(48,s.span+4)):Math.max(24,Math.ceil(8.5*s.gap/4)*4);
    model.value=(model.measured||0)*2/s.span;paintScope();return
  }
  if(n)zoom=Math.min(4,Math.max(.68,zoom+n*.16));
  else{
   preset='bench';zoom=1;const id=model?.m.id;
   az=id==='young'?-.54:model?.wiring?0:.12;
   el=id==='ripple'?.71:id==='young'?.255:id==='coil'?.54:model?.wiring?.65:.34;
   aim.set(0,id==='ripple'?1.06:id==='coil'?1.2:id==='young'?1.73:model?.wiring?1.08:1.64,0)
  }
  toolbar();draw()
 }
 // Render each piece from its actual geometry into a tray thumbnail.
 function thumbnails(parts){
  const s=new T.Scene(),view=new T.OrthographicCamera(-1,1,.75,-.75,.01,40);
  view.position.set(0,0,12);s.add(new T.HemisphereLight(0xffffff,0xffedda,2.15));
  const key=new T.DirectionalLight(0xfff8ed,2.45);key.position.set(-3,6,4);s.add(key);
  const c=document.createElement('canvas');c.width=208;c.height=156;
  const ctx=c.getContext('2d'),old=renderer.shadowMap.enabled;
  renderer.shadowMap.enabled=false;renderer.setClearColor(0xeeeeff,0);renderer.setSize(208,156,false);
  for(const p of parts){
    const obj=p.wrap.clone();obj.visible=true;
    const g=group(s);g.add(obj);obj.position.copy(p.center).negate();
    g.rotation.set(.28,model.m.id==='young'&&p.name!=='Laser'?.96:-.3,0);
    const b=new T.Box3().setFromObject(g),size=b.getSize(new V());
    const scale=Math.min(1.86/size.x,1.36/size.y);
    g.position.copy(b.getCenter(new V())).multiplyScalar(-scale);g.scale.setScalar(scale);
    renderer.render(s,view);
    ctx.clearRect(0,0,c.width,c.height);ctx.drawImage(canvas,0,0,c.width,c.height);
    p.icon=c.toDataURL();g.removeFromParent()
  }
  renderer.shadowMap.enabled=old;
 }
 function pin(pos,text,cls,attrs=''){
  const n=document.createElement(cls==='target33'?'span':'button');
  n.className=cls;n.textContent=text;n.pos=pos;
  if(attrs)n.title=attrs;
  ui.append(n);return n
 }
 function placeUI(){
  const b=model;ui.replaceChildren();toolbar();
  if(!b||b.locked)return;
  if(b.parts.some(p=>!p.fixed)){
    for(const [j,p] of b.parts.entries())if(!p.fixed){
      const key=pin(p.pos,String(j+1),'target33');key.dataset.slot=j;
      if(guided&&drag?.part===p)key.classList.add('lit')
    }
    return
  }
  if(!(b.wiring&&b.valid))for(const [k,v] of Object.entries(b.ports)){
    const button=pin(v,k.replace('-','−'),'post33',k+' · Kéo dây từ cọc này');
    button.dataset.port=k;button.classList.toggle('negative',k.endsWith('-')||k.endsWith('2'));
    button.classList.toggle('joined',b.wires.some(pair=>pair.includes(k)))
  }
  if(b.scope&&b.showScreen)scopePanel();
  if(b.shiftScreen&&!b.showScreen){
    const btn=pin([1.17+D,.47,1.94],'↔ D = '+fmt(D)+' m','shift34','Kéo màn theo ray');btn.dataset.slide='true'
  }
  if(b.monitor&&b.valid)b.monitor();
  if(b.control&&!b.showScreen&&(!b.busy||b.runAlways)){
    const btn=pin(b.control,b.on?'Tắt':b.button,'push33');btn.dataset.run='true';btn.onclick=()=>command('go')
  }
  if(b.handle&&b.operable()&&!b.busy){
    const btn=pin(b.handle,b.dragText,'handle33');btn.dataset.handle='true';if(b.showScreen)btn.classList.add('ruler33')
  }
 }
 function refresh(msg,redraw=true){
  for(const p of model.parts)if(p.ghost)p.ghost.visible=guided&&!p.fixed;
  const b=model,empty=b.parts.some(p=>!p.fixed);
  host.parentNode.classList.toggle('staging33',empty);
  if(empty)tray.innerHTML=b.parts.map((p,j)=>`<button data-item="${j}" draggable="false" ${p.fixed?'disabled':''} aria-label="${p.name}"><img draggable="false" alt="" src="${p.icon}"><span>${p.fixed?'✓ ':''}${p.name}</span></button>`).join('');
  else tray.replaceChildren();
  placeUI();resize();if(msg)reading.textContent=msg;if(redraw)hit()
 }
 function redrawCables(){
   const b=model;
   clear(b.cables);b.cables=group(rig);
   b.wires.forEach(([a,k],j)=>{
    const A=new V(...b.ports[a]),B=new V(...b.ports[k]),q=A.clone().lerp(B,.5);
    const bend= (j%2?1:-1)*(.42+.1*(j%3));
    q.z+=bend;q.y=Math.max(.25,q.y-.22)+j*.034;
    if(Math.abs(A.x-B.x)<1.4)q.x+=bend;
    const lead=group(b.cables,0,0,0,'wire'+j);
    if(b.m.id==='coil'){
      // Route each cord around the winding and the sliding carrier.
      const cableColor=[0xf43d4c,0x29b8de,0xffaa31][j%3];
      const start=A.z>B.z?A:B,end=start===A?B:A;
      const via=(p,n)=>[p.x,p.y+.06,p.z+n];
      let path;
      if(!a.startsWith('L')&&!k.startsWith('L')){
        path=[start.toArray(),via(start,.25),[2,.15,.68],[1.21,.17,-.31],[-.9,.24,-.72],via(end,.24),end.toArray()]
      }else if(end.x>0){
        path=[start.toArray(),via(start,.25),[1.55,.17,2.35],[2.08,.14,1.05],via(end,.32),end.toArray()]
      }else{
        path=[start.toArray(),via(start,.28),[-1.62,.16,2.44],[-4.64,.16,1.92],[-4.77,.16,.06],[-3.77,.14,-.71],via(end,.3),end.toArray()]
      }
      wire(lead,cableColor,path,.042);return
    }
    wire(lead,[0xf63355,0x20b6df,0xffb018,0x6443f7,0x00ab71,0xec5fd3][j%6],[A.toArray(),A.clone().lerp(q,.23).add(new V(0,.37,0)).toArray(),q.toArray(),B.clone().lerp(q,.23).add(new V(0,.37,0)).toArray(),B.toArray()],.045)
   })
 }
 function status(){
  if(!model)return;
  const b=model,left=b.parts.filter(p=>!p.fixed),goal=b.parts.length,ready=b.ready&&!b.busy;
  const button=(action,label,cls='')=>`<button data-action="${action}" class="${cls}">${label}</button>`;
  const sequence=left.length?'Lắp dụng cụ':b.plan&&!b.valid?'Nối dây':ready?'Ghi nhận':'Thao tác';
  let html=`<div class="task3"><b>${sequence}</b>`;
  if(left.length){
    html+=`<p>Kéo từng vật từ khay dưới bàn vào đúng vị trí đánh số. Thả tay khi vòng tròn chuyển xanh.</p><ol class="parts33">${b.parts.map((p,j)=>`<li class="${p.fixed?'ok':''}"><i>${p.fixed?'✓':j+1}</i>${p.name}</li>`).join('')}</ol>`;
  }else{
    if(b.m.id==='coil'&&b.valid)html+=button('reverse','⇄ Đảo cực nam châm');
    if(b.plan){
      if(b.valid)html+='<details class="cables34"><summary>Mạch kín · '+b.wires.length+' dây nối</summary>';
      html+=`<p>${b.valid?'Đã kiểm tra đường nối.': 'Kéo từ cọc này sang cọc khác để nối dây. Chạm dây để tháo.'}</p>`;
      if(guided)html+=`<div class="wiring33">${hints(b.plan)}</div><small>Các cọc cùng một nhóm phải thông nhau. Có thể nối nhiều dây vào một cọc.</small>`;
      html+=`<div class="leads33">${b.wires.map(([a,c],j)=>button('remove'+j,a+' – '+c+' ×')).join('')}</div>`;
      if(b.wires.length)html+=button('clear','Tháo hết dây');
      if(b.valid)html+=((b.monitor||b.wiring)?button('rewire','Sửa dây'):'')+'</details>';
    }
    if(b.showScreen)html+=button('bench','‹ Xem bàn quang học');
    else if(b.scope)html+=button('screen','Nhìn vào màn','learnPrimary');
    html+=`<p>${b.info}</p>`;
    html+=extraUI(b);
    if(b.error)html+=`<div class="fault33" role="alert">${b.error}</div>`;
    if(b.control&&!b.busy)html+=button('go',b.on?(b.scope?'Tắt laser':'Ngắt mạch'):b.button,'learnPrimary');
    if(b.handle&&b.operable()&&!b.busy)html+=`<small class="move33">↔ ${b.dragText}</small>`;
    if(ready)html+=`<div class="numbers33">${(b.result||b.m.row(b.idx)).map((v,j)=>'<div><small>'+b.m.cols[j]+'</small><strong>'+v+'</strong></div>').join('')}</div><button id="record3" class="learnPrimary">+ Ghi số liệu</button>`;
  }
  html+='</div>';
  if(!left.length&&instrumentAvailable(b))html+='<div class="monitor36"></div><div class="views36">'+button('top36','Từ trên')+button('front36','Bàn 3D')+button('dim36','Đèn phòng')+'</div>';
  if(!left.length&&!b.showScreen)html+='<div class="focus34"><b>Cận cảnh</b><div>'+b.parts.map((p,j)=>button('focus'+j,p.name)).join('')+'</div>';
  if(left.length<goal)html+=button('back','↶ Tháo vật vừa lắp','unmount33');
  return {title:(goal-left.length)+' / '+goal+' DỤNG CỤ',html,ready,progress:left.length?1-left.length/goal:ready?4:b.valid?3:2}
 }
 function stopRun(){
   const b=model;
   cancelAnimationFrame(frame);clearTimeout(timer);b.busy=b.ready=b.valid=b.on=false;b.result=null;b.error='';b.trace36=null;b.clock36=0;paused=false;stopTone();
   b.reset?.()
 }
 function command(act){
   const b=model;if(!b||b.locked)return;
   if(['top36','front36','dim36'].includes(act))return tools34.querySelector('[data-cam="'+({top36:'over',front36:'bench',dim36:'lamp'})[act]+'"]').click();
   if(b.actions36?.[act]&&!b.busy)return b.actions36[act][1]();
   if(act.startsWith('focus'))return focusPart(+act.slice(5));
   if(act==='reverse')return b.reverse?.();
   if(act==='screen'||act==='bench')return tools34.querySelector('[data-cam="'+act+'"]').click();
   if(act==='rewire'){stopRun();home(0);return refresh('Tháo hoặc nối lại dây rồi kiểm tra mạch')}
   if(act==='back'){
     if(!b.order.length)return;if(preset==='detail'||b.showScreen){b.showScreen=false;home(0)}
     stopRun();b.wires=[];redrawCables();
     const part=b.parts[b.order.pop()];part.fixed=false;part.wrap.visible=false;
     return refresh('Đã tháo '+part.name)
   }
   if(b.parts.some(p=>!p.fixed))return;
   if(act==='clear'||act.startsWith('remove')){
     stopRun();
     if(act==='clear')b.wires=[];else b.wires.splice(+act.slice(6),1);
     redrawCables();return refresh('Đã ngắt và tháo dây')
   }
   if(b.busy)return;
   if(b.on){stopRun();return refresh(b.m.id==='young'?'Đã tắt laser':'Đã ngắt mạch')}
   if(b.plan){
    if(preset==='detail')home(0);
    b.error=inspect(b.plan,b.wires);
    if(b.error)return refresh('Chưa thể chạy · kiểm tra dây');
    b.valid=true
   }
   b.error='';b.run()
 }
 function addWire(a,c){
   const b=model;
   if(!c||c===a||b.wires.some(w=>w.includes(a)&&w.includes(c))){reading.textContent='Hãy nối hai cọc khác nhau, chưa có dây nối trực tiếp.';return}
   stopRun();b.wires.push([a,c]);redrawCables();refresh('Đã nối '+a+' → '+c)
 }
 function abort(){
   if(drag?.part){
     drag.part.wrap.position.set(0,0,0);drag.part.wrap.visible=drag.part.fixed
   }
   drag=null;loose.replaceChildren();cursor.hidden=true;
   if(model){placeUI();draw()}
 }
 function begin(e,key=false){
   if(!model||drag||dead)return;
   const b=model,btn=e.target.closest('[data-item],[data-port],[data-handle],[data-slide]');
   if(e.target.closest('[data-run]')||b.showScreen&&!btn?.dataset.handle)return;
   const [x,y]=local(e.clientX,e.clientY),id=btn?null:pick(x,y);
   const d={id:e.pointerId,x,y,px:x,py:y,key,a:az,b:el,picked:id};
   if(btn?.dataset.item!=null){
     const part=b.parts[+btn.dataset.item];
     if(part.fixed||b.locked)return;
     d.part=part;d.goal=part.target;part.wrap.visible=true;
     reading.textContent='Đang cầm · '+part.name
   }else if(b.shiftScreen&&(btn?.dataset.slide||id==='screen')&&!b.locked&&!b.parts.some(p=>!p.fixed)){
     d.slide=true;d.startD=D;
     const a=point([2.17,1.8,0]),c=point([3.17,1.8,0]);d.vx=c[0]-a[0];d.vy=c[1]-a[1]
   }else if(btn?.dataset.port&&!b.locked&&!b.busy){
     d.port=btn.dataset.port;[d.x,d.y]=point(b.ports[d.port]);reading.textContent='Nối từ '+d.port+' đến cọc thứ hai'
   }else if((btn?.dataset.handle||b.touch?.includes(id))&&b.handle&&b.operable()&&!b.busy&&!b.locked&&!b.parts.some(p=>!p.fixed)){
     d.adjust=true;d.initial=b.value||0
   }else if(key)return;
   drag=d;
   if(!key){e.currentTarget.setPointerCapture(e.pointerId);e.preventDefault()}
   if(d.part){const node=ui.querySelector('[data-slot="'+b.parts.indexOf(d.part)+'"]');if(node&&guided)node.classList.add('lit')}
   if(key)sync(x,y)
 }
 function sync(x,y){
   const d=drag,b=model;if(!d)return;
   const dx=x-d.x,dy=y-d.y;d.px=x;d.py=y;
   if(d.key){cursor.hidden=false;cursor.style.left=x+'px';cursor.style.top=y+'px'}
   if(Math.hypot(dx,dy)<(d.adjust?1:4)&&!d.moved&&!d.key)return;
   d.moved=true;
   if(d.part){
     const p=d.part;
     p.wrap.position.copy(project(x,y,p.center)).sub(p.center);
     const closest=b.parts.filter(v=>!v.fixed).sort((a,c)=>dist([x,y],a.target)-dist([x,y],c.target))[0];
     d.ok=closest===p&&dist([x,y],d.goal)<Math.max(28,Math.min(58,host.clientWidth*.07));
     ui.querySelector('[data-slot="'+b.parts.indexOf(p)+'"]')?.classList.toggle('over',d.ok);
     draw()
   }else if(d.port){
     const pins=Object.keys(b.ports).filter(k=>k!==d.port).map(k=>[k,dist([x,y],point(b.ports[k]))]).sort((a,c)=>a[1]-c[1]);
     d.end=pins[0]?.[1]<27?pins[0][0]:null;
     for(const n of ui.querySelectorAll('[data-port]'))n.classList.toggle('receive',n.dataset.port===d.end);
     loose.innerHTML=`<path d="M${d.x},${d.y} Q${(d.x+x)/2},${(d.y+y)/2+28} ${x},${y}" fill="none" stroke="#ffe045" stroke-width="5"/>`
   }else if(d.slide){
     const shift=(dx*d.vx+dy*d.vy)/Math.max(225,d.vx*d.vx+d.vy*d.vy);
     b.shiftScreen(Math.round(100*(1+clamp(d.startD-1+shift)))/100)
   }else if(d.adjust){
     b.adjust(dx,dy,d.initial);
     if(b.handle&&ui.querySelector('.handle33'))ui.querySelector('.handle33').pos=b.handle;
     draw()
   }else{
     az=Math.max(-1.32,Math.min(1.32,d.a-dx*.007));el=Math.max(.08,Math.min(1.47,d.b+dy*.007));draw()
   }
 }
 function end(){
   const d=drag,b=model;if(!d)return;
   drag=null;cursor.hidden=true;loose.replaceChildren();
   if(d.part){
     const p=d.part;p.wrap.position.set(0,0,0);p.wrap.visible=!!d.ok;
     if(!d.ok){placeUI();draw();reading.textContent='Kéo '+p.name+' đến đúng vòng tròn';return}
     p.fixed=true;b.order.push(b.parts.indexOf(p));
     const full=b.parts.every(o=>o.fixed);
     if(full)b.assembled?.();
     refresh(full?(b.plan?'Kéo dây giữa các cọc':'Đã lắp đủ dụng cụ'):'Đã lắp '+p.name)
   }else if(d.port){
     ui.querySelectorAll('.receive').forEach(o=>o.classList.remove('receive'));if(d.moved)addWire(d.port,d.end)
   }else if(d.slide){
     if(!d.moved&&b.scope)command('screen')
   }else if(d.adjust){if(d.moved)b.release?.()}
   else if(!d.moved&&d.picked&&!b.locked&&b.parts.every(p=>p.fixed)){
     if(d.picked.startsWith('wire'))command('remove'+d.picked.slice(4));
     else if(b.scope&&d.picked==='screen')command('screen');
     else if(b.control&&b.triggers.includes(d.picked))command('go')
   }
 }
 for(const root of [tray,host]){
   root.onpointerdown=e=>{if(e.button===0)begin(e)};
   root.onpointermove=e=>{if(drag?.id===e.pointerId)sync(...local(e.clientX,e.clientY))};
   root.onpointerup=e=>{if(drag?.id===e.pointerId){if(!drag.adjust&&(drag.moved||Math.hypot(e.clientX-host.getBoundingClientRect().left-drag.x,e.clientY-host.getBoundingClientRect().top-drag.y)>6))sync(...local(e.clientX,e.clientY));end()}};
   root.onpointercancel=abort;
   root.onkeydown=e=>{
    if(!drag&&['Enter',' '].includes(e.key)&&e.target.closest('[data-item],[data-port],[data-handle],[data-slide]')){
     const r=e.target.getBoundingClientRect();e.preventDefault();begin({target:e.target,clientX:r.x+r.width/2,clientY:r.y+r.height/2},true);return
    }
    if(!drag?.key)return;
    const dx=+(e.key==='ArrowRight')-(e.key==='ArrowLeft'),dy=+(e.key==='ArrowDown')-(e.key==='ArrowUp');
    if(dx||dy){e.preventDefault();sync(drag.px+dx*(e.shiftKey?32:e.altKey?1:7),drag.py+dy*(e.shiftKey?32:e.altKey?1:7))}
    if(e.key==='Enter'){e.preventDefault();end()}
    if(e.key==='Escape'||e.key==='Tab'){abort();e.stopPropagation()}
   }
 }



 // Two coherent narrow slits. Constant horizontal scale is essential when varying λ.
 function irradiance(x,gap){
   const r=pi*x/gap,u=r*.104;
   return cos(r)**2*(u?sin(u)/u:1)**2
 }
 function paintLight(canvas,span,gap,rgb){
   const g=canvas.getContext('2d'),w=canvas.width,h=canvas.height;
   g.fillStyle='#020610';g.fillRect(0,0,w,h);
   const column=g.createLinearGradient(0,0,0,h);
   for(const [t,a] of [[0,0],[.07,.19],[.28,.82],[.5,1],[.72,.82],[.93,.19],[1,0]])column.addColorStop(t,'rgba('+rgb+','+a+')');
   g.fillStyle=column;
   for(let x=0;x<w;x++){
     const u=(x+.5-w/2)*span/w;
     g.globalAlpha=(.025+irradiance(u,gap)*.974)**.93;
     g.fillRect(x,0,1,h)
   }
   g.globalAlpha=1;
   g.globalCompositeOperation='lighter';
   const hLight=g.createLinearGradient(0,0,0,h);
   for(const [y,a] of [[0,0],[.28,0],[.5,.34],[.72,0],[1,0]])hLight.addColorStop(y,'rgba(213,236,250,'+a+')');
   g.fillStyle=hLight;
   for(let x=0;x<w;x++){
     g.globalAlpha=irradiance((x+.5-w/2)*span/w,gap)**2;g.fillRect(x,0,1,h)
   }
   g.globalCompositeOperation='source-over';g.globalAlpha=1
 }
 function positionRule(){
  const b=model,h=ui.querySelector('.handle33');
  if(!h||!b.scope||!b.showScreen)return;
  h.textContent='Kéo';h.style.left=(50+44*b.value)+'%';h.style.top='79%';
  const marker=ui.querySelector('.cursorLine34');if(marker)marker.style.left=(50+50*b.value)+'%';
 }
 function scopePanel(){
  const frame=document.createElement('div');frame.className='screen34';
  frame.innerHTML=`<div class="screenHead34"><b>Màn hứng</b><span></span><button data-run="true" id="pin34">Giữ vân</button></div>
    <div class="plate34"><canvas class="pattern34" width="1280" height="256" aria-label="Hệ vân sáng và tối"></canvas>
    <canvas class="trace34" width="1200" height="480" aria-label="Cường độ tương đối và thước đo tính bằng milimét"></canvas><div class="cursorLine34" data-handle="true"></div></div>
    <div class="caption34"></div>`;
  ui.append(frame);
  frame.querySelector('button').onclick=()=>model.pinRef();
  paintScope()
 }
 function paintScope(){
   const b=model,s=b?.scope,frame=ui.querySelector('.screen34');
   if(!s||!frame||!b.showScreen)return;
   const {gap,span,color,reference:ref}=s;
   const pin=frame.querySelector('#pin34');
   pin.textContent=ref?'Bỏ mốc':'Giữ vân';pin.setAttribute('aria-pressed',!!ref);
   frame.querySelector('.screenHead34 span').textContent=C34.lambda+' nm';
   frame.querySelector('.caption34').textContent=ref?'Mốc nét đứt · '+ref.label:'Cường độ tương đối · Vị trí x (mm)';
   const layer=frame.querySelector('.trace34'),panel=layer.parentNode;
   const w=panel.offsetWidth,h=panel.offsetHeight;
   if(!w||!h)return;
   const scale=Math.min(2.5,Math.max(1.5,devicePixelRatio||1));
   layer.width=Math.round(w*scale);layer.height=Math.round(h*scale);
   const g=layer.getContext('2d');g.scale(scale,scale);
   paintLight(frame.querySelector('.pattern34'),span,gap,color);
   const X=mm=>w*(.5+mm/span),small=w<500,fs=small?10:13;
   g.textAlign='center';g.fillStyle='#f6faff';g.font='600 '+fs+'px monospace';
   const zero=.86*h;
   g.strokeStyle='#97aec8';g.lineWidth=1;
   g.beginPath();
   for(let k=-span*2;k<=span*2;k++){
     const x=X(k/4);if(small&&k%2)continue;
     g.moveTo(x,zero);g.lineTo(x,zero+(k%4?3:7));
     if(x>12&&x<w-12&&k%(small?16:8)===0)g.fillText(k/4,x,h-2)
   }
   g.moveTo(0,zero);g.lineTo(w,zero);g.stroke();
   function plot(d,reference=false){
     g.beginPath();
     for(let j=0;j<=w;j++){
       const x=(j/w-.5)*span;
       g.lineTo(j,zero-3-h*.235*irradiance(x,d))
     }
     g.setLineDash(reference?[4,4]:[]);
     g.strokeStyle=reference?'#f1eef9':'rgb('+color+')';g.lineWidth=reference?1.4:2;
     g.stroke();g.setLineDash([])
   }
   if(ref)plot(ref.gap,true);
   plot(gap);
   for(let j=-4;j<=4;j++){
     const x=X(j*gap);
     if(j!==0&&Math.abs(j)!==4&&w*gap/span<21)continue;
     g.fillStyle=j===4?'#ffe26e':'#eef2ff';g.fillText((j>0?'+':'')+j,x,fs+2);
     g.fillRect(x-.7,fs+5,1.4,6)
   }
   g.strokeStyle='#ffffff61';g.setLineDash([3,4]);g.beginPath();g.moveTo(w/2,fs+12);g.lineTo(w/2,zero);g.stroke();
   positionRule()
 }

 function build(m,i,keep=false){
   cancelAnimationFrame(frame);clearTimeout(timer);drag=null;loose.replaceChildren();cursor.hidden=true;
   const old=keep&&model?.m===m?model:null;
   hover=null;stopTone();if(!old){guidePin=null;instrumentOpen=false}
   if(old?.ready&&own(old)){
      const a=measurement36(old);
      guidePin={x:a.now,y:a.fn(a.now)}
   }
   paused=false;if(!old)slow=false;
   ui.replaceChildren();clear(rig);rig=group();marks={};tilt=null;live=null;chalk(m);
   const id=m.id,z=i+1,parts=[],ports={},X=(...ids)=>ids.includes(id);
   const b=model={m,idx:i,parts,ports,order:[],wires:[],wiring:circuits.includes(id),triggers:[],operable:()=>true,info:'',value:0};
   b.canSlow=X('charles','iso','spring','hooke','pend','track','accel','standing','ripple','sound','echo','time','fall','throw','crash','slide','temp','expand','water','density','dynamo','decay','heat');
   if(b.wiring)b.plan=network(id);
   const obj=(k,x=0,y=0,d=0,lift=0)=>{marks[k]=[x,y+lift,d];return group(rig,x,y,d,k)};
   const find=k=>rig.children.find(o=>o.userData.id===k);
   function mount(k,name,pos){
     const item=typeof k==='string'?find(k):k;
     if(!item)throw Error('Missing geometry '+k);
     const wrap=group(rig);wrap.add(item);
     const center=new T.Box3().setFromObject(wrap).getCenter(new V());
     const p={name,wrap,center,pos:pos||center.toArray(),fixed:false};
     {
       const ghost=item.clone(),mat=new T.MeshBasicMaterial({color:0x94ffff,transparent:true,opacity:.135,depthWrite:false});
       ghost.traverse(o=>{if(o.isMesh){o.material=mat;o.castShadow=false;o.receiveShadow=false}o.userData.id='';if(o.isSprite||o.isLight)o.visible=false});
       rig.add(ghost);p.ghost=ghost
     }
     parts.push(p)
   }
   function control(pos,text,info,run,targets=[]){b.control=pos;b.button=text;b.info=info;b.run=run;b.triggers=targets}
   function handle(pos,text,ids,adjust,release){b.handle=pos;b.dragText=text;b.touch=ids;b.adjust=adjust;b.release=release}
   function complete(row=null,msg='Đã đo · ghi vào sổ'){
     b.busy=false;b.ready=true;b.result=row;refresh(msg)
   }
   function play(ms,tick,finish=()=>complete()){
     if(b.busy)return;
     b.trace36=tick;b.clock36=0;hover=null;b.ready=false;b.busy=true;paused=false;refresh('Đang đo…');let start,elapsed=0;
     const loop=now=>{
       if(dead||b!==model||!b.busy)return;
       if(paused){start=null;return}
       if(start==null)start=now;
       elapsed+=(now-start)*(slow?.25:1);start=now;
       const t=clamp(elapsed/ms);b.clock36=t;tick(t);draw();
       if(t>=1){b.resume=null;finish()}else frame=requestAnimationFrame(loop)
     };
     b.resume=()=>{cancelAnimationFrame(frame);start=null;frame=requestAnimationFrame(loop)};
     frame=requestAnimationFrame(loop)
   }
   function port(p,k,x,y,z){
    const a=cyl(p,dark,x,y,z,.148,.10);a.rotation.x=pi/2;
    const h=cyl(p,k.endsWith('2')||k.endsWith('-')?ink:red,x,y,z+.08,.112,.17);h.rotation.x=pi/2;
    cyl(p,0xe9bd65,x,y,z+.17,.063,.036).rotation.x=pi/2;
    ports[k]=p.localToWorld(new V(x,y,z+.2)).toArray()
   }

   const state=b.state36={};
   const axis36=(title,min,max,step,value,unit,input)=>b.axis36={title,min,max,step,value,unit,input};
   const more=(key,label,run)=>{(b.actions36??={})[key]=[label,run]};
   const tube=(p,x,y,z,r,h,c=steel)=>cyl(p,chrome(c),x,y,z,r,h);
   const rim36=(p,x,y,z,r,w,c=steel)=>{const a=mesh(p,new T.TorusGeometry(r,w,8,40),chrome(c),x,y,z);a.rotation.x=pi/2;return a};
   const arrow36=(p,from,to,c,r=.027)=>{
     const start=new V(...from),end=new V(...to),direction=end.clone().sub(start).normalize();
     const a=group(p);rod(a,c,from,to,r);
     const h=cyl(a,c,...to,.001,r*7,r*3);h.quaternion.setFromUnitVectors(new V(0,1,0),direction);return a
   };
   const ruler36=(p,x,y,z,len,max,inc,vertical=false,unit='')=>{
     const w=1536,h=125;
     const map=tex(w,h,(g,w,h)=>{
       g.fillStyle='#f5e8bd';g.fillRect(0,0,w,h);
       g.fillStyle='#182239';g.font='bold 56px Arial';g.textAlign='center';
       const count=Math.round(max/inc);
       for(let j=0;j<=count;j++){
        const v=inc*j,u=36+j*(w-72)/count,major=j%Math.max(1,Math.ceil(count/10))===0;
        g.fillRect(u,0,major?5:3,major?49:24);
        if(major||j===count){g.save();g.translate(u,83);if(vertical)g.rotate(pi/2);g.fillText(fmt(v),0,15,vertical?67:110);g.restore()}
       }
     });
     const o=sheet(p,map,x,y,z,len*w/(w-72),.32);if(vertical)o.rotation.z=pi/2;return o
   };
   function sync36(v){
     if(!b.axis36)return;
     b.axis36.value=v;
     const bar=side.querySelector('#scale36');if(bar){bar.value=v;side.querySelector('#rval36').textContent=fmt(v,2)+' '+b.axis36.unit}
   }
   function invalidate(){
     b.ready=false;b.result=null;b.trace36=null;hover=null;
     for(let node of side.querySelectorAll('#record3,.numbers33,#time36'))node.hidden=true
   }
   function toolAction(label,fn){
     b.button=label;b.run=fn
   }
   function setCondition(v){
     b.idx=v;onLevel(v);invalidate()
   }


   function dialGauge36(p,x,y,z,max,unit){
     const dial=group(p,x,y,z);
     cyl(dial,dark,0,0,0,.87,.22).rotation.x=pi/2;
     const face=tex(480,480,(g,w,h)=>{
       g.translate(w/2,h/2);g.fillStyle='#fffbef';g.beginPath();g.arc(0,0,224,0,2*pi);g.fill();
       g.textAlign='center';g.font='bold 32px Arial';g.fillStyle='#143453';g.fillText(unit,0,124);
       for(let j=0;j<=40;j++){
         const a=1.5*pi*(j/40-.5);g.save();g.rotate(a);g.fillStyle=j>=36?'#f04b49':'#152543';
         g.fillRect(-2,-210,j%5?4:7,j%5?13:25);g.restore();
         if(!(j%5))g.fillText(fmt(max*j/40),151*sin(a),-151*cos(a)+12)
       }
     });
     sheet(dial,face,0,0,.119,1.74,1.74);
     const arm=group(dial,0,0,.142);box(arm,red,0,.257,0,.046,.779,.036);
     cyl(dial,steel,0,0,.174,.081,.072).rotation.x=pi/2;
     return v=>arm.rotation.z=(.5-clamp(v/max))*1.5*pi
   }


   const durations=[740,890,900];
   let update,attach,movable={};


  if(b.wiring){
   const pair=X('series','parallel'),meter=X('ohm','volt','series','parallel','av','power','emf'),Vmeter=X('av','emf');
   b.wiring=true;
   let lightPool,filamentLight,socketGlow,switchArm,meterA,meterV,meterU,bulb,field,armature,glow,coilTurns,change,screen;
   const kit={},labels={},charges=[],clips=[],fieldArrows=[];
   let knob,temperature,fluid,hot,mask,sourceMark;
   function device(code,title,x,d,kind,lead1,lead2,width=2.36){
     const unit=kit[code]=obj(code,x,0,d);
     const edge=width/2-.29;
     base(unit,0,0,width,1.42,kind==='source'?blue:dark);
     box(unit,ivory,0,.392,0,width-.07,.34,1.32);
     for(let s of [-1,1])port(unit,s<0?lead1:lead2,s*edge,.49,.681);
     tag(unit,code,0,.4,.687,.72,.215,'#f8fafc','#153156');
     if(['source','meter'].includes(kind)){
       box(unit,kind==='source'?blue:0x149295,0,.94,-.1,width-.12,.91,1.05);
       box(unit,ink,0,1,.439,width-.38,.53,.064);
       const lcd=tag(unit,'—',0,1,.48,width-.48,.46);
       tag(unit,title,0,1.34,.43,width-.34,.16,'#122439','#ffffff');
       for(let s of [-1,1])cyl(unit,s>0?gold:steel,s*.56,1.45,-.08,.14,.12);
       const label=t=>lcd.label(t);
       if(kind==='source'){
         knob=group(unit,0,1.47,0);cyl(knob,chrome(0x252d3f),0,0,0,.214,.24);box(knob,ivory,0,.127,-.115,.032,.021,.167);
         for(let h=-4;h<=4;h++)box(unit,ivory,.295*sin(h*.52),1.41,-.295*cos(h*.52),.023,.019,.046).rotation.y=-h*.52
       }
       if(kind==='source')meterU=label;else if(code==='A')meterA=label;else meterV=label
     }else if(kind==='switch'){
       for(let s of [-1,1])cyl(unit,gold,s*.67,.69,0,.155,.34);
       switchArm=group(unit,-.67,.87,0);box(switchArm,0xf3ae43,.67,0,0,1.5,.12,.28);cyl(switchArm,red,1.31,.2,0,.21,.35);
     }else if(kind==='lamp'){
       cyl(unit,dark,0,.75,0,.32,.4);for(let j=0;j<4;j++)cyl(unit,steel,0,.62+j*.08,0,.34,.034);
       bulb=ball(unit,new T.MeshPhongMaterial({color:0x9ac1d4,transparent:true,opacity:.65}),0,1.34,0,.53,1.13);
       lightPool=new T.PointLight(0xffb752,0,3.4,1.51);lightPool.position.set(0,1.53,1.04);unit.add(lightPool);
       socketGlow=aura(unit,0,1.36,.49,2.77,0xffbb48);socketGlow.material.opacity=0;
       filamentLight=new T.MeshBasicMaterial({color:0xa56c2a});
       wire(unit,filamentLight,[[-.1,.83,0],[-.17,1.46,0],[0,1.35,0],[.17,1.46,0],[.1,.83,0]],.028)
     }else if(kind==='cap'){
       const halfGap=id==='field'?.25*z:.45;
       for(let s of [-1,1]){box(unit,steel,s*halfGap,1.08,0,.09,1.12,.94);tag(unit,s<0?'+':'−',s*halfGap,1.33,.53,.32,.24)}
       field=group(unit);
       for(let j=0;j<4;j++)fieldArrows.push(arrow36(field,[-halfGap,.77+.22*j,0],[halfGap*.66,.77+.22*j,0],gold,.019));
       for(let side of [-1,1])for(let j=0;j<12;j++){
         const q=ball(field,new T.MeshBasicMaterial({color:side<0?0xff5431:0x3896ff}),side*halfGap,.695+Math.floor(j/3)*.235,(j%3-1)*.328,.061);
         charges.push(q)
       }
       sourceMark=tag(unit,'',0,1.99,0,1.97,.33);
     }else if(kind==='mag'){
       rod(unit,steel,[-1,.98,0],[1,.98,0],.25);
       const pts=[];for(let j=0;j<=300;j++)pts.push([-.7+1.4*j/300,.98+.34*sin(pi*j*z/25),.34*cos(pi*j*z/25)]);
       wire(unit,0xec711e,pts,.042);
       armature=group(unit);
       for(let j=0;j<3;j++){
        const clip=group(armature,.851+j*.14,.58,0);
        rod(clip,chrome(),[0,0,-.19],[.086,0,.18],.039);cyl(clip,steel,.086,0,.17,.074,.057);clips.push(clip)
       }
       field=group(unit);for(let side of [-1,1])for(let j=0;j<3;j++)wire(field,0x20d4cf,Array.from({length:29},(_,k)=>[1.01*cos(k*pi/28),1+(.59+.18*j)*sin(k*pi/28),side*(.21+.21*j)*sin(k*pi/28)]),.012);
       sourceMark=tag(unit,'',0,2.29,0,1.92,.35)
     }else if(kind==='heater'){
       cyl(unit,glass(0x8cdfff,.26),0,1.32,0,.68,1.52);
       glow=cyl(unit,glass(0x2dafff,.67),0,1.13,0,.65,1.06);
       wire(unit,red,[[-.5,1.97,0],[-.34,.85,0],[.33,.85,0],[.5,1.97,0]],.05);
       rim36(unit,0,2.08,0,.672,.034);
       tube(unit,.37,1.96,.227,.074,1.99);
       fluid=cyl(unit,red,.37,1.02,.308,.032,1);temperature=tag(unit,'20 °C',.47,3.085,.23,1.14,.32);
       for(let j=0;j<10;j++)box(unit,dark,.43,1.66+j*.125,.294,.085,.018,.022)
     }else if(kind==='force'){
       for(let j of [-1,1]){box(unit,j<0?red:blue,j*.85,1.02,0,.52,1.01,1);tag(unit,j<0?'N':'S',j*.85,1,.51,.34,.24)}
       armature=rod(unit,gold,[0,.98,-.68],[0,.98,.68],.065);
       field=group(unit);arrow36(field,[-.64,.916,0],[.536,.916,0],0x20dbc1,.02);
       sourceMark=tag(unit,'',0,2.364,0,1.84,.34);
       ruler36(unit,1.39,1.04,0,1.53,6,1,true)
     }else{
       for(let j of [-1,1]){cyl(unit,steel,j*edge,.78,0,.08,.42);rod(unit,steel,[j*edge,.97,0],[0,.97,0],.05)}
       cyl(unit,0xe8b37a,0,.97,0,.245,1.21).rotation.z=pi/2;
       for(let j=0;j<3;j++)cyl(unit,[red,ink,0x9e3919][j],-.42+.17*j,.97,0,.253,.086).rotation.z=pi/2;
       labels[code]=tag(unit,title,0,1.02,.27,1.16,.34);
       if(code==='R'){
         const slider=X('emf','ohm');
         for(let j=0;j<14;j++)cyl(unit,chrome(0xad773c),-.458+.069*j,.97,0,.262,.023).rotation.z=pi/2;
         if(slider){
           rod(unit,steel,[-.713,1.43,0],[.713,1.43,0],.038);
           for(let x of [-.688,.688])tube(unit,x,1.189,0,.038,.49);
           mask=group(unit);box(mask,red,0,1.43,0,.18,.26,.26);box(mask,steel,0,1.29,0,.08,.23,.11)
         }
         hot=aura(unit,0,1.11,.05,1.86,0xff6c28);hot.material.opacity=0
       }
     }
     mount(unit,title,[x,.87,d])
   }

   if(id==='coil'){
    const alloy=chrome(0xa1adbe),black=chrome(0x253048,48);
    const magnet=obj('magnet',-3.28,1.36,.77);
    base(rig,-1.99,.77,5.19,1.39,black);
    for(let j of [-1,1])rod(rig,alloy,[-4.48,.46,.77+j*.47],[.56,.46,.77+j*.47],.056);
    const slider=group(magnet),pole=group(magnet);
    box(slider,0x5d7385,-.74,-.83,0,.58,.19,1.23);
    cyl(slider,alloy,-.74,-.55,0,.091,.44);
    for(let side of [-1,1]){
      const paint=chrome(side>0?0xda2936:0x204eb4,38);
      box(pole,paint,.578*side,0,0,1.158,.63,.685);
      for(const k of [-1,1]){
       const n=tag(pole,side>0?'N':'S',.738*side,0,k*.346,.35,.31,'transparent','white');
       if(k<0)n.rotation.y=pi
      }
      tag(pole,side>0?'N':'S',.738*side,.32,0,.33,.33,'transparent','#fff',true)
    }
    const winding=obj('coil',.03,0,.77);base(winding,0,0,2.44,2.32,black);
    const insulator=chrome(0x1a263b);
    for(let j of [-1,1]){
      box(winding,insulator,j*.98,.51,0,.23,.56,1.05);
      const ring=new T.TorusGeometry(.778,.12,16,70);
      mesh(winding,ring,insulator,j*.98,1.36,0).rotation.y=pi/2;
      port(winding,j<0?'L1':'L2',j*.83,.365,1.083)
    }
    const tube=cyl(winding,glass(0xbce9ff,.16),0,1.36,0,.715,1.95,.715,52);
    tube.rotation.z=pi/2;
    const turns=10+7*i,pts=[];
    for(let j=0;j<=turns*24;j++){
      const a=j*pi/12;
      pts.push([-.92+j*1.84/(turns*24),1.36+.79*sin(a),.79*cos(a)])
    }
    const copper=chrome(0xdc6c23,66);
    wire(winding,copper,pts,[.068,.049,.036][i]);
    for(const j of [-1,1]) wire(winding,copper,[[j*.92,1.36,.79],[j*.98,.92,.92],[j*.83,.42,1.025]],.03);
    tag(winding,m.opts[i],0,.32,1.186,.66,.21);
    const gal=obj('gal',3.22,0,-.72);
    base(gal,0,0,2.41,1.77,black);
    box(gal,black,0,1.31,0,2.22,2.07,1.13);
    box(gal,alloy,0,1.48,.569,2.14,1.51,.042);
    const face=tex(768,520,(g,w,h)=>{
      g.fillStyle='#fcf7e8';g.fillRect(0,0,w,h);g.translate(w/2,426);g.lineWidth=4;
      g.strokeStyle='#2a374a';g.beginPath();g.arc(0,0,274,pi*1.21,pi*1.79);g.stroke();
      g.textAlign='center';g.font='bold 46px Arial';
      for(let k=-12;k<=12;k++){
        g.save();g.rotate(k*.075);g.fillStyle=k>0?'#c23a33':'#123e74';g.fillRect(-2,-274,4,k%2?15:28);
        if(k%4===0)g.fillText(k/2,0,-303);
        g.restore()
      }
      g.fillStyle='#253550';g.fillText('G',0,-106)
    });
    sheet(gal,face,0,1.49,.6,2.04,1.4);
    const needle=group(gal,0,1.047,.62);box(needle,0xee2b28,0,.37,0,.031,.776,.04);
    cyl(gal,black,0,1.047,.654,.115,.083).rotation.x=pi/2;
    port(gal,'G+',-.775,.47,.78);port(gal,'G-',.775,.47,.78);
    // A miniature incandescent indicator, connected in series with G.
    const lamp=obj('bulb',-2.19,0,-1.98);base(lamp,0,0,2.32,1.62,black);
    const shell=cyl(lamp,ivory,0,.465,0,.49,.47,.587);cyl(lamp,alloy,0,.749,0,.33,.27);
    for(let j=0;j<5;j++)cyl(lamp,0xab823e,0,.745+j*.066,0,.351,.039);
    const globe=new T.MeshPhongMaterial({color:0xd2efff,transparent:true,opacity:.33,depthWrite:false,specular:0xffffff,shininess:64,side:T.DoubleSide});
    const profile=[[.308,.965],[.33,1.15],[.43,1.32],[.585,1.47],[.67,1.7],[.67,1.89],[.614,2.09],[.476,2.26],[.25,2.371],[.008,2.409]].map(a=>new T.Vector2(...a));
    mesh(lamp,new T.LatheGeometry(profile,64),globe,0,0,0);
    for(let j of [-1,1])rod(lamp,alloy,[.095*j,.892,0],[.28*j,1.818,0],.025);
    const filament=new T.MeshBasicMaterial({color:0x956645});
    wire(lamp,filament,Array.from({length:81},(_,j)=>[j*.007-.28,1.814+.041*cos(j*pi/4),.041*sin(j*pi/4)]),.019);
    port(lamp,'B1',-.854,.369,.772);port(lamp,'B2',.854,.369,.772);
    const halo=aura(lamp,0,1.818,.038,3.46,0xffad36),core=aura(lamp,0,1.82,.1,1.69,0xffeda1);
    const warm=new T.PointLight(0xffaf40,0,5.4,1.65);warm.position.set(-2.19,1.86,-1.98);rig.add(warm);
    const flat=aura(rig,-2.19,.324,-1.98,4.1,0xffae3f);flat.material.depthTest=true;
    mount(winding,'Cuộn dây');mount(gal,'Điện kế');mount(lamp,'Bóng đèn');mount(magnet,'Nam châm');
    let last=0,peak=0,travel=0,sign=1,polarity=1,signal=0,brightness=0,activity=0,sampleAt=0;
    const plot=[];
    function meter(v,lum){
      needle.rotation.z=-v*.15;
      halo.material.opacity=.87*lum;core.material.opacity=lum;flat.material.opacity=.14*lum;
      warm.intensity=lum*4.3;
      globe.emissive.setRGB(lum*1.5,lum*.839,lum*.176);
      filament.color.setRGB(.23+lum,.09+lum,.025+lum*.63);
      const dom=ui.querySelector('.meter34');
      if(!dom)return;
      dom.querySelector('b').textContent=(v>.05?'+':'')+fmt(v,1)+' vạch';
      dom.querySelector('i').style.setProperty('--lamp',lum);
      dom.querySelector('em').textContent=lum>.1?'Đèn sáng':'Đèn tắt';
      const c=dom.querySelector('canvas'),g=c.getContext('2d');
      g.clearRect(0,0,c.width,c.height);
      g.strokeStyle='#8d9fbf';g.lineWidth=1.5;g.beginPath();g.moveTo(0,36);g.lineTo(420,36);g.stroke();
      g.beginPath();g.strokeStyle='#54edd1';g.lineWidth=3.5;
      for(let j=0;j<plot.length;j++)g.lineTo(417-4*(plot.length-1-j),36-plot[j]*5.2);
      g.stroke()
    }
    b.monitor=()=>{
      if(preset==='detail')return;
      const dom=document.createElement('div');dom.className='meter34';
      dom.innerHTML='<div><b>0 vạch</b><span><i></i><em>Đèn tắt</em></span></div><canvas width="420" height="72" aria-label="Độ lệch kim theo thời gian"></canvas>';
      ui.append(dom);meter(signal,brightness)
    };
    function settle(){
       if(model!==b||dead||!b.valid)return;
       const now=performance.now(),age=now-activity;
       if(age>115)signal*=.59;
       if(age>145)brightness*=.81;
       if(age>660||brightness<.016&&Math.abs(signal)<.04){brightness=0;signal=0}
       if(now-sampleAt>22){plot.push(signal);if(plot.length>105)plot.shift();sampleAt=now}
       meter(signal,brightness);
       if(age<660||!b.extinguished){draw();b.extinguished=!brightness&&!signal}
       if(age>=660&&b.ready)reading.textContent='Kim về 0 · Đỉnh '+fmt(peak,2)+' vạch';if(age<2450)timer=setTimeout(settle,32)
    }
    function resetReading(){
       clearTimeout(timer);plot.length=0;peak=last=travel=signal=brightness=0;
       b.ready=false;b.result=null;meter(0,0)
    }
    b.reverse=()=>{
       sign=-sign;pole.rotation.y=sign===1?0:pi;resetReading();refresh('Cực '+(sign>0?'Bắc':'Nam')+' hướng vào ống dây')
    };
    b.reset=()=>{
       b.value=0;magnet.position.x=-3.28;resetReading();
       b.handle=[-3.28,.3,1.93];b.control=[3.2,2.81,-.45];
       b.info='Nối cuộn dây, điện kế và bóng đèn thành một vòng kín. Kiểm tra mạch rồi kéo nam châm dọc theo ray.'
    };
    control([3.2,2.81,-.45],'Kiểm tra mạch','',()=>{
      const from=k=>b.wires.find(w=>w.includes(k)).find(n=>n!==k);
      let terminal=from('L1');
      if(terminal[0]==='B')terminal=from(terminal==='B1'?'B2':'B1');
      polarity=terminal==='G+'?1:-1;
      b.control=null;b.info='Đẩy nhanh rồi kéo lùi nam châm. Kim đổi chiều, đèn sáng ở cả hai chiều. Dừng tay để thấy kim về 0 và đèn tắt. Độ sáng được phóng đại.';
      refresh('Kéo nam châm dọc theo ray')
    });
    b.operable=()=>b.valid;
    handle([-3.28,.3,1.93],'Kéo nam châm',['magnet'],(dx,dy,start)=>{
      const a=point([-3.28,1.36,.77]),c=point([-.695,1.36,.77]),vx=c[0]-a[0],vy=c[1]-a[1];
      const u=clamp(start+(dx*vx+dy*vy)/Math.max(225,vx*vx+vy*vy));
      const now=performance.now(),dt=Math.max(12,Math.min(160,last?now-last:64)),delta=u-b.value;
      if(Math.abs(delta)<.00001)return;
      // Flux through a short winding, in relative units, sampled at the moving pole.
      const phi=x=>1/Math.sqrt(1+((1-x)*2.88)**2);
      const emf=polarity*sign*(phi(u)-phi(b.value))*z*530/dt;
      last=activity=now;b.extinguished=false;travel+=Math.abs(delta);b.value=u;magnet.position.x=-3.28+2.585*u;b.handle[0]=magnet.position.x;
      signal=6*Math.tanh(emf/6);peak=Math.max(peak,Math.abs(signal));
      brightness=Math.max(brightness*.55,1-Math.exp(-Math.abs(signal)*.83));
      reading.textContent=fmt(signal,1)+' vạch · '+(delta>0?'Tiến lại':'Kéo ra');
      clearTimeout(timer);plot.push(signal);if(plot.length>105)plot.shift();
      meter(signal,brightness);timer=setTimeout(settle,32)
    },()=>{
       if(travel>.44)complete([m.opts[i],fmt(peak,2)+' vạch','0 vạch'],'Đỉnh · '+fmt(peak)+' vạch');
       else refresh('Kéo xa hơn để ghi số liệu')
    });

   }else if(id==='dynamo'){
     const rotor=obj('rotor',-1.65,0,0);
     base(rotor,0,0,3.42,1.78);
     for(let s of [-1,1]){box(rotor,s<0?red:blue,s*1.37,1.45,0,.6,2.24,1);tag(rotor,s<0?'N':'S',s*1.37,1.7,.52,.4,.4);port(rotor,s<0?'D1':'D2',s*1.28,.38,.86)}
     const loop=group(rotor,0,1.53,0);
     wire(loop,gold,[[-.7,-.67,0],[-.7,.67,0],[.7,.67,0],[.7,-.67,0],[-.7,-.67,0]],.06);
     cyl(rotor,steel,0,1.45,0,.072,2.9);
     const crank=group(rotor,0,3.02,0);
     box(crank,steel,.45,0,0,1.08,.1,.13);cyl(crank,red,.91,.179,0,.117,.398);
     for(let j=0;j<2;j++)rim36(rotor,0,.312+.196*j,0,.23,.051,gold);
     for(let k=0;k<3;k++)wire(loop,chrome(0xba7636),[[-.66+k*.04,-.63,0],[-.66+k*.04,.63,0],[.66-k*.04,.63,0],[.66-k*.04,-.63,0],[-.66+k*.04,-.63,0]],.022);
     mount(rotor,'Máy phát');device('V','Vôn kế AC',2.05,0,'meter','V1','V2');
     b.reset=()=>{meterV('0 V');loop.rotation.y=crank.rotation.y=0};
     control([-1.65,3.72,0],'Quay khung','Nối hai đầu máy phát tới vôn kế xoay chiều rồi quay khung dây.',()=>play(2000,t=>{loop.rotation.y=crank.rotation.y=t*z*4*pi;meterV(m.row(i)[2]);reading.textContent='u = '+fmt(1.5*z*sqrt(2)*sin(t*z*4*pi),2)+' V · U hiệu dụng '+m.row(i)[2]}))
   }else{
    let U=id==='ohm'||id==='emf'||id==='field'?6:id==='av'?2*z:id==='lamp'?1.5*z:id==='heat'?12:id==='forceB'?z:id==='solenoid'?3:3*z;
    let R=id==='ohm'?z*10:id==='volt'?20:id==='emf'?2*z:10;
    const label={lamp:'Bóng đèn',cap:'Tụ 4 µF',field:'Hai bản',heat:'Cốc đun',solenoid:'Cuộn lõi sắt',forceB:'Dây dẫn',emf:'Biến trở'}[id]||R+' Ω';
    device('E',id==='emf'?'Pin':'Nguồn DC',-2.12,-1.58,'source','E+','E-');
    device('K','Khóa K',2.12,-1.58,'switch','K1','K2');
    const multi=pair||Vmeter;
    if(meter)device('A','Ampe kế',multi?3:2,.99,'meter','A+','A-');
    const kind={lamp:'lamp',solenoid:'mag',heat:'heater',field:'cap',cap:'cap',forceB:'force'}[id]||'res';
    const lead=kind==='res'?'R':kind==='cap'?'C':'L';
    device(lead,label,multi?0:meter?-2:0,1.02,kind,lead+(lead==='C'?'+':'1'),lead+(lead==='C'?'-':'2'),meter?2.4:3.02);
    if(pair)device('B','20 Ω',-3,1.02,'res','B1','B2');
    if(Vmeter)device('V','Vôn kế',-3,1.02,'meter','V+','V-');

    const variable=X('lamp','av','series','parallel','volt','ohm','power','field','emf','forceB');
    const scale=id==='lamp'?1.5:id==='ohm'?10:X('av','emf')?2:X('field','forceB')?1:3;
    const unit=id==='field'?'cm':id==='forceB'?'A':X('ohm','emf')?'Ω':'V';
    const sensed=tag(kit.E,'',0,1.87,.02,2.33,.342);
    const polarity=()=>b.wires.some(w=>w.includes('L1')&&w.includes('E-')||w.includes('L2')&&w.includes('E+'))?-1:1;
    const rigArrow=id==='forceB'?arrow36(kit.L,[0,0,.52],[0,.73,.52],0xff5123,.032):null;
    function thermal(t){
      const increase=z*t;
      glow.material.color.setRGB(.066+.236*increase,.49,.85-.182*increase);
      fluid.scale.y=.461+.399*increase;fluid.position.y=1.025+fluid.scale.y/2;
      temperature.label(fmt(20+increase,2)+' °C');
      sensed.label(fmt(420*increase,1)+' J');reading.textContent=fmt(increase*10,1)+' s · '+fmt(20+increase,2)+' °C'
    }
    function adjust(v){
      const f=state.n=v/scale;
      if(variable){b.value=f;sync36(v);hover=null}
      b.key36=Math.abs(f-Math.round(f))<1e-7?Math.round(f)-1:'v'+fmt(v,4);
      if(X('ohm','emf'))R=v;else if(variable&&id!=='field')U=v;
      const I=id==='emf'?6/(R+1):id==='series'?U/30:id==='parallel'?U*.15:id==='solenoid'?.5:id==='heat'?3.5:id==='forceB'?v:U/R;
      const loadU=id==='emf'?6-I:U,q=(v,u,d=3)=>fmt(v,d)+' '+u;
      const amps=q(I,'A'),volts=q(loadU,'V');
      meterU(id==='forceB'?amps:volts);meterA?.(amps);meterV?.(volts);
      knob.rotation.y=(2-f)*1.6;
      if(mask){mask.position.x=(f-2)*.56;labels.R.label(q(R,'Ω'))}
      if(hot)hot.material.opacity=Math.min(.65,(id==='parallel'?loadU**2/10:I*I*R)*.061);
      if(bulb){
        lightPool.intensity=.44*f*f;socketGlow.material.opacity=.29*f;filamentLight.color.setHex(0xfff8b4);
        bulb.material.emissive.setRGB(.10*f*f,.061*f*f,.003*f*f);bulb.material.opacity=.65
      }
      if(field)field.visible=true;
      if(id==='field'){
        const plates=kit.C.children.filter(o=>o.geometry?.type==='BoxGeometry'&&o.geometry.parameters.width===.09);
        plates.forEach(o=>o.position.x=Math.sign(o.position.x)*.25*f);
        kit.C.children.filter(o=>o.position.y===1.33).forEach(o=>o.position.x=Math.sign(o.position.x)*.25*f);
        field.scale.x=f/z;
        charges.forEach((o,j)=>{o.visible=(j%12)<Math.ceil(12/f);o.scale.x=z/f});
        sourceMark.label(q(600/f,'V/m',1))
      }
      if(id==='forceB'){
        const sign=polarity();armature.position.y=.98+sign*.14*f;
        rigArrow.position.y=armature.position.y;rigArrow.scale.y=sign*f*.35;
        sourceMark.label((sign>0?'↑ ':'↓ ')+q(.1*f,'N'))
      }
      if(id==='solenoid')sourceMark.label(25*z+' A·vòng');
      const data={
        lamp:[volts,amps,q(U*I,'W')],series:[volts,'30 Ω',amps],parallel:[volts,'6,67 Ω',amps],
        ohm:[q(R,'Ω'),volts,amps],emf:[q(R,'Ω'),amps,volts],power:[volts,amps,q(U*I,'W')],
        av:[volts,amps,volts],volt:[volts,amps,'20 Ω'],field:[q(f,'cm'),volts,q(600/f,'V/m')],
        forceB:[amps,'0,5 T',q(.1*f,'N')]
      };
      const message=id==='series'?'U₁ '+fmt(U/3)+' · U₂ '+fmt(2*U/3)+' V':
        id==='parallel'?'I₁ '+fmt(U/10,3)+' · I₂ '+fmt(U/20,3)+' A':
        X('power','lamp')?q(U*I,'W'):id==='field'?q(600/f,'V/m',1):id==='emf'?'r = 1 Ω':id==='heat'?'42 W':id==='cap'?'4 µF':amps;
      sensed.label(message);reading.textContent=message;
      b.result=data[id]||null;
      if(b.ready&&b.result){
        const cells=side.querySelectorAll('.numbers33 strong');cells.forEach((el,j)=>el.textContent=b.result[j])
      }
      if(variable)side.querySelectorAll('[data-opt]').forEach(o=>o.setAttribute('aria-pressed',+o.dataset.opt===b.key36))
    }
    if(variable)axis36(id==='field'?'Khoảng cách bản':X('emf','ohm')?'Biến trở':id==='forceB'?'Dòng qua dây':'Điện áp nguồn',scale,scale*3,scale/20,z*scale,unit,adjust);
    if(variable){
      const slider=X('emf','ohm'),key=slider?'R':id==='field'?'C':'E',at=kit[key].position;
      b.operable=()=>b.on&&b.valid;
      handle([at.x,slider?1.98:2.53,at.z],slider?'Dịch con chạy':id==='field'?'Dịch bản':'Chỉnh nguồn',[key],(dx,dy,u)=>{
        const v=1+2*clamp((u-1)/2+dx/(host.clientWidth*.26));
        adjust(scale*Math.round(20*v)/20)
      },()=>refresh(reading.textContent))
    }
    function charge(t,discharge=false){
       let fraction=1-Math.exp(-7.5*t);
       if(t===1)fraction=1;if(discharge)fraction=1-fraction;
       field.visible=fraction>0;
       charges.forEach((a,k)=>a.visible=(k%12)<Math.round(fraction*z*4));
       fieldArrows.forEach((a,k)=>a.visible=k<Math.ceil(fraction*4));
       sourceMark.label(fmt(fraction*12*z,2)+' µC');
       sensed.label('U tụ '+fmt(U*fraction,2)+' V');
       reading.textContent='t = '+fmt(3*t,2)+' s · Q = '+fmt(12*z*fraction,2)+' µC'
    }
    b.reset=()=>{
      meterU(id==='forceB'?'0 A':fmt(id==='emf'?6:U)+' V');meterA?.('0 A');meterV?.('0 V');switchArm.rotation.z=.77;
      state.draining=false;sensed.label('K mở');knob.rotation.y=(2-z)*1.6;
      if(field)field.visible=false;
      if(mask)mask.position.x=(z-2)*.56;
      if(sourceMark)sourceMark.label('—');
      if(hot)hot.material.opacity=0;
      if(bulb){lightPool.intensity=socketGlow.material.opacity=0;filamentLight.color.setHex(0xa56c2a);bulb.material.emissive.setHex(0);bulb.material.opacity=.65}
      if(rigArrow){rigArrow.scale.y=0;armature.position.y=.98}
      clips.forEach(o=>o.position.y=.58);
      if(glow)thermal(0)
    };
    const note={
      cap:'Nạp tụ qua điện trở bảo vệ 100 kΩ tích hợp. Đồ thị biểu diễn điện tích tiến đến giá trị giới hạn.',
      lamp:'Giữ mạch kín và kéo núm điện áp. So sánh độ sáng khi tăng điện áp gấp đôi. Đèn được coi là điện trở thuần.',
      solenoid:'Đóng khóa để hút các đinh sắt, ngắt khóa để nhả. Số đinh minh họa độ mạnh tương đối khi thay cuộn.',
      series:'So sánh sụt áp trên hai điện trở 10 Ω và 20 Ω khi điều chỉnh điện áp.',
      parallel:'Dò hai đường I₁ và I₂. So sánh tổng của chúng với ampe kế trên nhánh chính.',
      power:'Điều chỉnh nguồn. Quan sát công suất và quầng sáng minh họa điện trở nóng lên.',
      forceB:'Chọn cường độ dòng điện. Đảo hai dây L1, L2 để thấy lực từ đổi chiều. Độ lệch được phóng đại.',
      field:'Kéo thanh chỉnh để dịch hai bản. Quan sát chiều điện trường và mật độ điện tích.',
      heat:'Đun 100 g nước với công suất 42 W. Đọc nhiệt kế theo thời gian, bỏ qua nhiệt thất thoát.',
      emf:'Dịch con chạy biến trở. Dựa vào đồ thị U theo I để xác định suất điện động và điện trở trong.',
      av:'Đọc đồng thời I qua điện trở và U giữa hai đầu. So sánh tỉ số U/I ở hai mức điện áp.',
      volt:'Thay đổi điện áp và đối chiếu độ dốc của đường I theo U.',
      ohm:'Kéo con chạy biến trở trong khi giữ nguồn 6 V. Quan sát ampe kế thay đổi.'
    };
    if(id==='cap')more('drain','Xả tụ qua điện trở',()=>{
      if(!b.on||b.busy)return;
      state.draining=true;switchArm.rotation.z=.77;
      play(1650,t=>charge(t,true),()=>{stopRun();refresh('Đã xả tụ · Đóng K để nạp lại')})
    });
    control([2.22,2.32,-1.58],'Đóng K',note[id],()=>{
      switchArm.rotation.z=0;b.on=true;adjust(b.axis36?.value??scale*z);
      if(glow)return play(2800,thermal);
      if(id==='cap'){state.draining=false;return play(3000,charge)}
      if(id==='solenoid')return play(920,t=>clips.forEach((o,j)=>{o.position.y=.58+(j<z?.24:0)*ease(t)}));
      complete(b.result,'Mạch kín · '+(b.result||m.row(i))[2])
    },['K'])

   }
  }else 


  if(id==='young'){
    // Optical rail. Longitudinal coordinates are compressed for the desktop model.
    const laser=obj('src',-3.38,0,0),mask=obj('optics',-1.03,0,0),screen=obj('screen',1.17+D,0,0);
    const light=group(rig),signal=group(screen),tint=new T.Color(),H=2.13;
    const satin=chrome(0x8b9eb3),black=chrome(0x202b3a,54);
    for(let j of [-1,1]){
     box(rig,black,0,.18,j*.55,8.73,.32,.18);
     box(rig,satin,0,.354,j*.54,8.7,.045,.12);
     for(let x of [-4.13,4.13])cyl(rig,ink,x,.06,j*.5,.18,.12)
    }
    box(rig,0x273549,0,.19,0,8.61,.14,1.18);
    const ruler=tex(2048,66,(g,w,h)=>{
      g.fillStyle='#d9e0e8';g.fillRect(0,0,w,h);g.fillStyle='#152139';
      g.font='bold 30px Arial';g.textAlign='center';
      for(let x=0;x<=160;x++){
        g.fillRect(x*12.4+32,0,2,x%10?x%5?12:23:30);
        if(x%10===0)g.fillText(x/10,x*12.4+32,60)
      }
    });
    sheet(rig,ruler,0,.18,.646,8.61,.198);
    for(let thing of [laser,mask,screen]){
      box(thing,black,0,.41,0,.66,.15,1.48);box(thing,0x525d76,0,.51,0,.648,.088,1.42);
      cyl(thing,satin,0,1.23,0,.072,1.49);
      cyl(thing,black,0,.87,0,.152,.69);cyl(thing,satin,0,1.19,0,.158,.055);
      for(let y of [.434,.9]){
        const z=y<.5?.821:.216;
        cyl(thing,black,0,y,z,.109,.19).rotation.x=pi/2;cyl(thing,satin,0,y,z+.095,.064,.018).rotation.x=pi/2
      }
    }
    const barrel=(x,r,l,c)=>{const a=cyl(laser,c,x,H,0,r,l);a.rotation.z=pi/2;return a};
    barrel(0,.335,1.47,black);barrel(-.74,.349,.065,satin);barrel(.748,.224,.118,satin);
    for(let j=0;j<6;j++)barrel(.24+j*.082,.357,.041,black);
    const led=barrel(.816,.115,.03,new T.MeshBasicMaterial({color:0x152436}));
    const lamp=aura(light,-2.56,H,0,.81,0x569cff);
    const level=tag(laser,'',-.25,H,.344,.738,.23,'#0d1824','#f7ffff');
    cyl(laser,satin,-.24,H+.36,0,.133,.097);const key=cyl(laser,red,-.24,H+.443,0,.116,.09);
    box(mask,black,0,H,0,.095,1.69,1.94);
    box(mask,0x59677d,0,H,.98,.25,1.71,.051);
    const cut=[];
    for(let side of [-1,1]){
      const o=group(mask,0,H,0);cut.push(o);
      box(o,new T.MeshBasicMaterial({color:0xe9f2ff}),0,0,0,.101,1.16,.031)
    }
    const aTag=tag(mask,'',0,3.18,0,1.47,.31);
    b.shiftScreen=value=>{
      const slider=host.closest('.workshop').querySelector('#distance33');if(!slider||value===D)return;
      slider.value=value;slider.dispatchEvent(new Event('input',{bubbles:true}));
    };
    const board=group(screen,0,H,0);board.rotation.y=-pi/2;
    box(board,black,0,0,0,3.56,2.8,.121);
    box(board,ivory,0,0,.069,3.36,2.6,.027);
    for(let x of [-1.723,1.723])for(let y of [-1.338,1.338])cyl(board,satin,x,y,.066,.035,.029).rotation.x=pi/2;
    const pane=tex(1280,360,()=>{});
    const plate=sheet(board,pane,0,0,.09,3.36,2.60);
    // A thin line for the incident beam and two translucent fans after the mask.
    const beamMat=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.94});
    const nearMat=new T.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.075,side:T.DoubleSide,blending:T.AdditiveBlending,depthWrite:false});
    rod(light,beamMat,[-2.56,H,0],[-1.05,H,0],.017);rod(light,nearMat,[-2.55,H,0],[-1.05,H,0],.088);
    const fans=cut.map(()=>{
      const geo=new T.BufferGeometry();geo.setAttribute('position',new T.BufferAttribute(new Float32Array(9),3));
      const fan=mesh(light,geo,nearMat,0,0,0);fan.frustumCulled=false;
      return fan
    });
    const highlights=[-1,1].map(()=>aura(light,-1.07,H,0,.38,0xffaaaa));
    const markers=group(light);
    const paths=Array.from({length:18},()=>rod(markers,new T.MeshBasicMaterial({transparent:true,opacity:.48,blending:T.AdditiveBlending,depthWrite:false}),[0,0,0],[0,1,0],.007));
    const s={gap:opticalGap(),span:24,reference:null};
    const updateSource=()=>{
      const col=spectral(C34.lambda);tint.setRGB(...col.map(x=>x/255),T.SRGBColorSpace);
      s.gap=opticalGap();s.color=col;
      level.label(C34.lambda+' nm');aTag.label('a = '+fmt(slits)+' mm');const slide=ui.querySelector('.shift34');if(slide){slide.pos[0]=1.17+D;slide.textContent='↔ D = '+fmt(D)+' m'}
      key.position.y=H+(b.on?.381:.443);
      screen.position.x=1.17+D;
      if(!parts[2]?.fixed&&parts[2]){
        parts[2].ghost.position.x=screen.position.x;
        parts[2].center.x=screen.position.x;parts[2].pos[0]=screen.position.x
      }
      plate.visible=light.visible=b.on;
      beamMat.color.copy(tint);nearMat.color.copy(tint);
      led.material.color.copy(tint).multiplyScalar(b.on?1:.25);lamp.material.color.copy(tint);
      for(let [j,o] of cut.entries()){
        const z=(j?1:-1)*slits*.48;o.position.z=z;
        highlights[j].position.z=z;highlights[j].material.color.copy(tint);
        const x=screen.position.x-.102;
        const attr=fans[j].geometry.attributes.position;
        attr.array.set([-.97,H,z,x,H,-1.63,x,H,1.63]);attr.needsUpdate=true;
        for(let k=-4;k<=4;k++){
          const p=paths[j*9+k+4],a=new V(-.97,H,z),v=new V(x,H,k*s.gap*3.36/32).sub(a);
          p.position.copy(a).addScaledVector(v,.5);p.scale.y=v.length();
          p.quaternion.setFromUnitVectors(new V(0,1,0),v.normalize());
          p.material.color.copy(tint)
        }
      }
      if(b.on){
        paintLight(pane.image,32,s.gap,col);pane.needsUpdate=true;
        if(b.showScreen)paintScope()
      }
    };
    b.reset=()=>{
       b.on=false;b.showScreen=false;b.scope=null;b.handle=null;b.control=[-3.44,2.99,0];b.value=0;b.reference=null;
       b.info='Bật laser rồi chọn “Nhìn vào màn”. Kéo thanh bước sóng để quan sát vân ở hai phía của tâm.';
       updateSource()
    };
    control([-3.44,2.99,0],'Bật laser','',()=>{
       b.on=true;b.scope=s;b.control=[-3.44,2.99,0];
       b.info='Chọn “Nhìn vào màn” hoặc bấm trực tiếp vào màn hứng. Thay đổi λ, a, D và so sánh với vân cũ.';
       updateSource();refresh('Laser đang bật · Chọn Nhìn vào màn')
    },['src']);
    b.openScreen=()=>{
       b.info='Kéo vạch vàng từ tâm 0 đến vân sáng +4 rồi thả. Bấm “Giữ vân” trước khi thay đổi bước sóng để đối chiếu.';
       handle([0,0,0],'Đo 4 khoảng vân',[],(dx,dy,u)=>{
          b.value=clamp(u+dx/(host.clientWidth*.44));
          b.measured=s.span*.5*b.value;
          reading.textContent='Δx = '+fmt(b.measured,3)+' mm';positionRule()
       },()=>{
          const err=Math.abs(b.measured-4*s.gap);
          const tolerance=Math.min(.38*s.gap,Math.max(.155*s.gap,s.span*4/(host.clientWidth*.88)));
          if(!Number.isFinite(err)||err>tolerance){b.ready=false;b.error='Chưa đúng tâm vân +4. Căn theo số bậc trên màn, rồi thả vạch.';refresh('Chỉnh lại vạch vàng');return}
          b.error='';const l=Number(b.measured.toFixed(3));
          complete([C34.lambda+' nm',fmt(l,3)+' mm',fmt(l/4,3)+' mm'],'i đo được · '+fmt(l/4,3)+' mm')
       });
       reading.textContent='Kéo vạch vàng tới vân +4'
    };
    b.tune=()=>{
       if(b.locked)return;
       b.ready=false;b.error='';b.result=null;b.measured=0;b.value=0;
       if(s.span<8.6*opticalGap())s.span=32;
       updateSource();
       if(b.on)reading.textContent='λ = '+C34.lambda+' nm · a = '+fmt(slits)+' mm · D = '+fmt(D)+' m';
       requestDraw()
    };
    b.pinRef=()=>{
       s.reference=s.reference?null:{gap:s.gap,color:s.color.slice(),label:C34.lambda+' nm · '+fmt(slits)+' mm · '+fmt(D)+' m'};
       paintScope()
    };
    mount(laser,'Laser');mount(mask,'Khe đôi');mount(screen,'Màn hứng')
  }else

  if(X('prism','lens')){
    base(rig,0,0,8.4,1.72,ink);
    for(let j of [-1,1])box(rig,steel,0,.29,j*.56,8.1,.09,.095);
    for(let j=0;j<40;j++)box(rig,ivory,-3.9+j*.2,.25,.73,.014,.02,j%5?.09:.17);
    const lens=id==='lens',dist=15+5*z,focus=10*dist/(dist-10);
    const src=obj('src',lens?-dist*.132:-3.51,0,0),opt=obj('optics',lens?0:-.97,0,0),screen=obj('screen',3.1,0,0);
    const color=[0xff3030,0x00dc68,0xaa44ff][i];
    for(let o of [src,opt,screen]){
      box(o,blue,0,.42,0,.72,.22,1.36);
      cyl(o,steel,0,1.03,0,.065,1.19);cyl(o,gold,0,.71,0,.12,.28);
      cyl(o,dark,0,.47,.74,.11,.24).rotation.x=pi/2
    }
    if(!lens){
      cyl(src,dark,0,1.91,0,.29,1.4).rotation.z=pi/2;
      for(let j of [-.57,-.42,.53,.72])cyl(src,j>.6?color:steel,j,1.91,0,j>.6?.16:.305,.08).rotation.z=pi/2;
      cyl(src,red,0,2.22,0,.12,.12);tag(src,'LIGHT',0,1.91,.3,.72,.23)
    }else{
      rod(src,red,[0,1.9,0],[0,2.82,0],.056);cyl(src,red,0,2.85,0,.001,.27,.16);
      cyl(opt,blue,0,1.91,0,1.19,.13).rotation.z=pi/2;
      cyl(opt,glass(0x72f3ff,.81),0,1.91,0,1.1,.17).rotation.z=pi/2;
      opt.rotation.y=.42
    }
    if(id==='prism'){
     cyl(opt,glass(0xaadfff,.72),0,1.92,0,.99,1.46,.99,3).rotation.x=pi/2;
     box(opt,steel,0,1.43,0,1.87,.1,1.36)
    }
    const plate=group(screen,0,2,0);plate.rotation.y=-.77;
    box(plate,dark,0,0,0,2.48,2.95,.14);box(plate,ivory,0,0,.082,2.32,2.79,.02);
    const beams=group(rig),image=group(plate,0,0,.126);
    const rayLine=(a,c,col=color)=>{rod(beams,new T.MeshBasicMaterial({color:col}),a,c,.021);rod(beams,glass(col,.13),a,c,.083)};
    if(lens){
      const map=tex(480,560,()=>{}),ctx=map.image.getContext('2d');
      sheet(image,map,0,0,0,2.31,2.77);
      const x0=src.position.x;
      rayLine([x0,2.82,0],[0,2.82,0],0xff4545);rayLine([x0,2.82,0],[0,1.91,0],0x00beaa);
      const rays=[0xff4545,0x00beaa].map((color,j)=>{
        const g=group(beams,0,2.82-j*.91,0);
        rod(g,new T.MeshBasicMaterial({color}),[0,0,0],[1,0,0],.016);return g
      });
      const distance=tag(screen,'',0,3.7,0,1.52,.36);
      function focusAt(cm){
        invalidate();b.value=(27.7-cm)/16;sync36(cm);
        const x=cm*.132;screen.position.x=x;b.handle=[x,4.14,0];
        const error=Math.abs(cm-focus);image.visible=beams.visible=true;b.sharp=error<.5;
        distance.label('d′ = '+fmt(cm,1)+' cm');
        rays.forEach((g,j)=>{const h=-.91*cm/(j?dist:10);g.rotation.z=Math.atan2(h,x);g.scale.x=Math.hypot(h,x)});
        ctx.clearRect(0,0,480,560);ctx.save();ctx.filter='blur('+Math.min(58,error*6)+'px)';
        const h=298+182*cm/dist;
        ctx.fillStyle='#ed2149';ctx.fillRect(228,298,24,h-298-32);
        ctx.beginPath();ctx.moveTo(194,h-45);ctx.lineTo(286,h-45);ctx.lineTo(240,h+8);ctx.closePath();ctx.fill();ctx.restore();map.needsUpdate=true;
        reading.textContent=fmt(cm,1)+' cm · '+(b.sharp?'Ảnh rõ':'Ảnh mờ')
      }
      b.reset=()=>{focusAt(27.7);image.visible=beams.visible=false};
      b.info='Kéo màn tới khi ảnh mũi tên ngược rõ nét. Chỉnh tinh từng 1 mm, màn sẽ chốt ở tiêu điểm khi lệch dưới 5 mm.';
      b.commit36=()=>{if(b.sharp){focusAt(focus);complete()}else refresh('Dịch màn chậm để tìm ảnh rõ')};
      axis36('Vị trí màn d′',11.7,27.7,.1,27.7,'cm',focusAt);
      handle([3.66,4.14,0],'Dịch màn',['screen'],(dx,dy,u)=>focusAt(27.7-16*clamp(u-dx/(host.clientWidth*.22))),b.commit36)
    }else{
      const colors=[0xff251c,0xff8c16,0xffdb26,0x00cf64,0x00bfff,0x3b54ff,0x952fff];
      const ray=(a,c,color)=>rod(beams,new T.MeshBasicMaterial({color}),a,c,.023);
      const before=[ray([-2.82,1.91,0],[-1.39,2.15,0],color),ray([-1.39,2.15,0],[-.46,2.15,0],color)];
      const spectrum=colors.map((col,k)=>{
        let y=2.1-k*.21;
        const line=ray([-.46,2.15,0],[3.1,y,0],col),spot=box(image,line.material,0,y-2,0,1.17,.21,.012);
        return [line,spot]
      });
      function light(white){
       before.forEach(o=>o.material.color.setHex(white?0xffffff:color));
       spectrum.forEach((pair,k)=>pair.forEach(o=>o.visible=white||k===3*i));
       image.visible=beams.visible=true;
       if(white){invalidate();refresh('Ánh sáng trắng · đỏ lệch ít nhất, tím nhiều nhất')}
       else complete()
      }
      b.reset=()=>{image.visible=beams.visible=false};
      more('spectrum','Chiếu ánh sáng trắng',()=>light(true));
      control([-3.4,2.72,0],'Chiếu tia '+['đỏ','lục','tím'][i],'Xem dải màu trên màn trước, rồi chiếu riêng từng tia để đo. Hình phóng đại chênh lệch góc.',()=>light(false),['src'])
    }
    mount(src,lens?'Vật sáng':'Đèn màu');mount(opt,lens?'Thấu kính':'Lăng kính');mount(screen,'Màn hứng')
  }else if(id==='ripple'){
    const pool=obj('pool'),stand=obj('exciter'),slider=obj('probe');
    base(pool,0,0,6.94,4.53,0x164472);
    box(pool,0x086eb2,0,.26,0,6.43,.08,4.03);
    for(const k of [-1,1]){
      box(pool,glass(0x68dfff,.46),3.24*k,.58,0,.072,.62,4.13);
      box(pool,glass(0x60d4ff,.39),0,.58,2.04*k,6.43,.62,.072);
      box(pool,dark,3.25*k,.91,0,.112,.09,4.22);
      box(pool,steel,0,.91,2.05*k,6.45,.07,.088);
      for(const j of [-1,1]){tube(pool,k*3.26,.6,j*2.05,.091,.85);tube(pool,k*3.26,1.04,j*2.05,.098,.064,gold)}
    }
    const geo=new T.PlaneGeometry(6.4,4,160,100),pos=geo.attributes.position;
    const rgb=new T.BufferAttribute(new Float32Array(pos.count*3),3);
    geo.setAttribute('color',rgb);
    const surface=mesh(pool,geo,new T.MeshPhongMaterial({vertexColors:true,shininess:56,specular:0xbdefff,side:T.DoubleSide}),0,.69,0);
    surface.rotation.x=-pi/2;surface.castShadow=surface.receiveShadow=false;
    const paths=Array.from({length:pos.count},(_,j)=>{
      const x=5*pos.getX(j),y=5*pos.getY(j);
      return [Math.hypot(x-6,y),Math.hypot(x+6,y)].map(d=>d*z*pi/3)
    });
    base(stand,0,-2.35,2.09,.63,dark);
    tube(stand,0,1.25,-2.35,.107,2.02);
    rod(stand,steel,[0,2.21,-2.35],[0,2.21,0],.081);
    box(stand,teal,0,2.21,-1.41,1.5,.69,.91);
    tag(stand,4*z+' Hz',-.39,2.27,-.94,.59,.31);
    tube(stand,0,2.6,-1.39,.173,.18,red);
    const driver=group(stand);
    tube(driver,0,2,0,.119,.5);
    box(driver,dark,0,1.81,0,2.75,.15,.21);
    for(const k of [-1,1]){
      tube(driver,1.2*k,1.28,0,.046,1.08);
      tube(driver,1.2*k,1.8,0,.139,.25,gold);
      ball(driver,gold,1.2*k,.702,0,.128);
      tag(stand,k<0?'S₁':'S₂',1.2*k,1.36,.09,.38,.28)
    }
    ruler36(slider,0,.62,2.12,6,30,1);
    rod(slider,steel,[-3.19,1,1.09],[3.19,1,1.09],.023);
    const probe=group(slider),tip=ball(probe,red,0,.69,1,.115);
    tube(probe,0,1.12,1,.034,.8);box(probe,red,0,1,1.09,.25,.134,.19);
    const mark=tag(probe,'',0,1.47,1.1,1.44,.32,'#341b45','#ffe471');
    function sample(x){
      state.cursor=b.value=x;sync36(x);probe.position.x=x*.2;
      b.handle=[x*.2+.8,.96,1.82];
      const a=measurement36(b).fn(x);
      mark.label('A  '+fmt(100*a,1)+'%');
      reading.textContent='x = '+fmt(x,1)+' cm · '+(a>.98?'Cực đại':a<.025?'Gần nút sóng':'Biên độ '+fmt(100*a,1)+'%');
      tip.position.y=.69+pos.getZ(75*161+Math.round((x+16)*5))
    }
    function tick(t){
      const phase=8*z*pi*t,front=phase+(.5*pi);
      driver.position.y=t?.075*cos(phase):0;
      for(let j=0;j<pos.count;j++){
        const [a,c]=paths[j],v=t?.5*(cos(a-phase)*clamp((front-a)/pi)+cos(c-phase)*clamp((front-c)/pi)):0;
        pos.setZ(j,.078*v);
        const p=.5+.5*v;
        rgb.setXYZ(j,.005+.42*p**6,.075+.78*p*p,.21+.75*p)
      }
      rgb.needsUpdate=pos.needsUpdate=true;geo.computeVertexNormals();sample(state.cursor??0)
    }
    axis36('Đầu dò trên đường y = 5 cm',-15,15,.1,0,'cm',sample);
    handle(null,'Trượt đầu dò',['probe'],(dx,dy,u)=>sample(Math.round((clamp(.5+u/30+dx/(host.clientWidth*.55))-.5)*300)/10),()=>{});
    b.reset=()=>{state.cursor=0;tick(0)};
    mount(pool,'Bể nước',[2.32,.73,-.92]);mount(stand,'Bộ rung',[0,2.28,-.86]);mount(slider,'Đầu dò',[0,1.12,1.47]);
    control([0,3.12,-1.33],'Bật bộ rung','Kéo đầu dò qua lát cắt phía trước. So sánh biên độ ổn định tại tâm và hai bên. Thước có gốc ở trái, x = 0 tại vạch 15 cm.',()=>play(2600+z*950,tick),['exciter'])
  }else if(X('sound','standing','echo')){
    const left=obj('exciter',-3.31,0,0),right=obj('sensor',3.31,0,0),mid=obj('medium');
    const sound=id==='sound',echo=id==='echo';
    for(const o of [left,right]){
     base(o,0,0,1.25,1.68,dark);tube(o,0,.98,0,.083,1.49);tube(o,0,.5,0,.16,.41,teal)
    }
    box(left,teal,0,1.71,0,1.09,1.25,1.1);
    cyl(left,ink,0,1.72,.56,.481,.14).rotation.x=pi/2;
    const driver=group(left,0,1.72,.64);
    cyl(driver,steel,0,0,0,.27,.12,.39).rotation.x=pi/2;
    ball(driver,ink,0,0,.07,.22);
    tube(left,0,2.41,0,.158,.153,red);
    tag(left,echo?'XUNG':m.opts[i],0,.74,.33,1.23,.33);
    let tick;
    if(id==='standing'){
      box(right,dark,0,1.74,0,.24,1.26,.46);tube(right,0,2.41,0,.11,.16,gold);
      rod(left,steel,[.44,1.72,0],[.61,1.72,0],.077);
      const pts=Array.from({length:97},(_,j)=>new V((j/96-.5)*5.93+.275,1.72,0));
      const rope=new T.Line(new T.BufferGeometry().setFromPoints(pts),new T.LineBasicMaterial({color:0xffffff}));mid.add(rope);
      const beads=pts.map((v,j)=>{
        const node=!(j%(96/z)),antinode=!(Math.abs(j-48/z)%(96/z));
        if(node)tag(mid,'Nút',v.x,1.29,.22,.53,.24);
        if(antinode)tag(mid,'Bụng',v.x,3,.05,.79,.26);
        if(j%3===0)for(let k of [-1,1])ball(mid,teal,v.x,1.72+.9*k*sin(pi*z*j/96),0,.024);
        return ball(mid,node?red:antinode?ivory:gold,v.x,v.y,0,node||antinode?.099:.043)
      });
      ruler36(mid,.275,.42,.17,5.93,120,5);
      const pin=group(mid);rod(pin,red,[0,.58,0],[0,2.71,0],.014);
      const probe=ball(pin,blue,0,0,.05,.093);
      function sample(x){
        state.cursor=b.value=x;sync36(x);
        pin.position.x=.275+5.93*(x/1.2-.5);
        probe.position.y=1.72+.9*measurement36(b).fn(x);
        b.handle=[pin.position.x,.83,.21]
      }
      axis36('Vị trí trên dây',0,1.2,.01,.6,'m',sample);
      handle(null,'Dò trên dây',['medium'],(dx,dy,u)=>sample(clamp(u/1.2+dx/(host.clientWidth*.52))*1.2),()=>{});
      tick=t=>{beads.forEach((o,j)=>{o.position.y=1.72+.9*sin(pi*z*j/96)*sin(t*4.5*pi);rope.geometry.attributes.position.setY(j,o.position.y)});rope.geometry.attributes.position.needsUpdate=true;sample(state.cursor??.6)}
    }else if(echo){
      box(right,steel,0,1.67,0,.21,2.76,2.56);
      for(let j=0;j<9;j++)box(right,dark,-.121,.48+.3*j,0,.035,.03,2.56);
      tag(right,'Vách '+'ABC'[i],0,1.67,1.31,1.12,.31);
      base(mid,.19,0,5.83,.74);ruler36(mid,.19,.39,.31,5.83,z*17,1);
      const pulse=group(mid),bands=[0,1,2].map(j=>{
        const ring=rim36(pulse,-.18*j,0,0,.52-j*.105,.034,gold);ring.rotation.set(0,0,pi/2);return ring
      });
      const timer=tag(mid,'',0,2.92,0,1.86,.45);
      tick=t=>{
        pulse.position.set(3.15-5.86*Math.abs(1-2*t),1.71,0);pulse.rotation.y=t>.5?pi:0;
        bands.forEach(o=>o.material.color.setHex(t>.5?0x00efea:gold));
        timer.label(fmt(t*z*100,1)+' ms');driver.position.z=.64+.087*Math.exp(-20*t);
        reading.textContent=t<.5?'Xung tới':t===1?'Thu tín hiệu':'Xung phản xạ'
      };
      more('listen','Nghe xung và tiếng vang',()=>tone(780,.1*z))
    }else{
      cyl(right,steel,0,1.72,0,.21,.92).rotation.z=pi/2;
      ball(right,ink,-.46,1.72,0,.312);tag(right,'MIC',0,.74,.32,.79,.3);
      box(mid,dark,0,1.66,0,4.6,3.01,.33);
      const map=tex(760,442,()=>{});sheet(mid,map,0,1.67,.18,4.34,2.74);
      const g=map.image.getContext('2d');
      tick=t=>{
         g.fillStyle='#0c2549';g.fillRect(0,0,760,442);
         g.fillStyle='#24567d';for(let j=0;j<=20;j++){g.fillRect(30+j*35,52,2,330);g.fillRect(30,52+j*33,702,2)}
         g.fillStyle='#abc9e0';g.fillRect(30,217,702,2);g.font='bold 26px Arial';g.fillText('CH 1     '+200*z+' Hz',30,35);g.fillText('1 ms/div',611,35);
         for(let j=0;j<=10;j+=2)g.fillText(j+'',22+70*j,418);
         g.strokeStyle='#6bffd8';g.lineWidth=5;g.beginPath();for(let j=0;j<=700*t;j++)g.lineTo(30+j,217-127*sin(j/700*4*pi*z));g.stroke();
         driver.position.z=.64+.079*sin(t*4*pi*z);map.needsUpdate=true
      };
      more('listen','Nghe âm '+200*z+' Hz',()=>tone(200*z))
    }
    b.reset=()=>tick(0);
    mount(left,sound?'Loa':'Bộ phát');mount(right,echo?'Vách':sound?'Micro':'Chốt');mount(mid,echo?'Thước':sound?'Hiện sóng':'Dây');
    control([-3.28,2.96,0],'Phát tín hiệu',sound?'Đếm số chu kì trong 10 ms. Chọn nghe để so sánh độ cao của các âm.':echo?'Đo từ lúc phát tới khi nhận lại xung xanh. Nút nghe phát âm theo thời gian thực.':'Kéo vạch dò từ nút tới bụng. Đường chấm xanh đánh dấu biên độ hai phía.',()=>play(echo?z*1140:3200,tick),['exciter'])
  }else if(X('fall','throw','crash','time','slide')){
    const left=obj('launch',-3.05,0,0),end=obj('catcher',3.06,0,0),moving=obj('load');
    base(rig,0,0,8.34,1.44);
    base(left,0,0,1.15,1.1);base(end,0,0,1.23,1.08,teal);
    for(let j=0;j<=30;j++)box(rig,ivory,j*.2-3,.24,.58,.016,.015,j%5?.13:.24);
    const time=id==='time',fall=id==='fall',car=X('crash','slide');
    const height=time?3.98:fall?.57+z*z*.32:car?1.65:3.16;
    cyl(left,steel,0,height/2,0,.08,height);
    box(left,teal,0,height,0,.63,.44,.72);
    const display=gauge(rig,2.98,-1.36,id==='slide'?'LỰC KÉO':id==='crash'?'VẬN TỐC A':m.cols[1],'','timer33');
    if(!car&&!time)box(end,teal,0,.288,0,.81,.118,.82);
    if(time){tube(end,0,.6,0,.067,.8);tag(end,'T = 1,2 s',0,1.07,0,1.24,.37)}
    if(time)rod(left,dark,[0,height,0],[3.05,height,0],.068);
    const swing=group(moving,0,time?height:0,0);
    if(time)rod(swing,dark,[0,0,0],[0,-2.8,0],.027);
    if(car){
      box(swing,gold,0,0,0,1.16,.55,.72);
      if(id==='crash'){
       box(end,blue,0,.66,0,1.16,.55,.72);
       for(let s of [-1,1])for(let k of [-1,1]){
        cyl(swing,ink,s*.37,-.21,k*.38,.19,.09).rotation.x=pi/2;cyl(end,ink,s*.37,.44,k*.38,.19,.09).rotation.x=pi/2
       }
      }
    }else ball(swing,gold,0,time?-2.8:0,0,.21);
    const ticks=time?2*z:1;
    let sceneAt=()=>{};
    if(time){
      for(let j=-10;j<=10;j++)ball(left,j%5?teal:red,3.05+3.13*sin(j*rad),height-3.13*cos(j*rad),0,.035);
      for(let j=1;j<10;j++)box(left,blue,3.05,height-.28*j,-.18,.024,.15,.024);
      const count=tag(left,'',3.05,3.27,.27,1.76,.38);
      sceneAt=t=>count.label('Nhịp  '+Math.floor(t*ticks)+' / '+ticks)
    }else if(id==='crash'){
      left.position.x=-3.89;
      for(const o of [end,swing]){
       const dy=o===end?.66:0;
       tag(o,(dy?'B':'A')+' · 0,5 kg',0,dy,.373,1.06,.28);
       for(const k of [-1,1])cyl(o,steel,k*.37,dy-.21,.44,.105,.065).rotation.x=pi/2;
       box(o,ink,dy?-.56:.56,dy,0,.055,.24,.68)
      }
      const arrows=[swing,end].map((o,k)=>arrow36(o,[0,k?1.38:.72,0],[1.1,k?1.38:.72,0],k?blue:red,.04));
      sceneAt=t=>{arrows[0].scale.x=t>=.5?.5:1;arrows[1].visible=t>=.5;arrows[1].scale.x=.5;reading.textContent=t<.5?'Xe B đứng yên':'Hai xe dính nhau · '+fmt(z/2)+' m/s'}
    }else if(id==='slide'){
      const cover=tex(1024,172,(g,w,h)=>{
       g.fillStyle=['#a9d3df','#936fab','#bc7953'][i];g.fillRect(0,0,w,h);
       g.fillStyle='#30171f52';if(i===1){for(let j=0;j<w;j+=6)g.fillRect(j,0,2,h);for(let j=0;j<h;j+=6)g.fillRect(0,j,w,2)}
       if(i===2)for(let j=0;j<8500;j++)g.fillRect(j*795.4%w,j*j*161.21%h,4,3)
      });
      sheet(left,cover,3.05,.249,0,7.1,1.43,true);
      tag(left,m.opts[i],0,1.68,.38,1.18,.39);
      tag(moving,'500 g',0,0,.38,.75,.27);
      box(end,ivory,0,.55,0,1.76,.47,.49);
      cyl(end,steel,1,.55,0,.137,.36).rotation.z=pi/2;
      rim36(end,1.29,.55,0,.18,.042).rotation.x=pi/2;
      const cord=rod(end,ink,[-.88,.53,0],[-1.78,.53,0],.031),needle=box(end,red,-.72,.55,.279,.057,.43,.046);
      for(let j=0;j<=20;j++)box(end,ink,-.72+j*.072,.68,.26,.018,j%5?.07:.15,.026);
      tag(end,'0    0,5   1    1,5    2 N',0,.44,.262,1.58,.168,'#fffdf4','#1a3358');
      sceneAt=t=>{
       const extension=.11*z*clamp(t*10);end.position.set(moving.position.x+2.04+extension,0,0);
       cord.position.x=-1.17-extension/2;cord.scale.y=(.58+extension)/.9;
       needle.position.x=-.72+.36*z*clamp(10*t)
      }
    }else{
      rod(left,steel,[0,height+.32,0],[.56,height+.32,0],.06);
      tube(left,.56,height+.28,0,.164,.15,red);
      if(fall)ruler36(left,-.36,2.01,0,2.88,180,10,true);
      else{tag(left,2*z+' m/s',0,height,.37,.92,.33);ruler36(rig,.09,.34,.8,5.16,3,.2)}
      const dots=Array.from({length:11},(_,j)=>ball(rig,teal,-2.49+(fall?0:j*z*.172),.57+(height-.57)*(1-j*j*.01),0,.048));
      const lamp=ball(end,red,.39,.43,.41,.086);
      sceneAt=t=>{lamp.material.color.setHex(t===1?0x12f98a:red);dots.forEach((o,j)=>o.visible=j/10<t);reading.textContent='vᵧ ↓ '+fmt(t*(fall?2*z:5))+' m/s'}
    }

    function update(t){
      if(time)swing.rotation.z=10*rad*cos(t*ticks*2*pi);
      else if(id==='crash'){moving.position.set(-2.65+Math.min(t*2,1)*2.19+Math.max(0,t-.5)*2.19,.66,0);end.position.x=.7+Math.max(0,t-.5)*2.19}
      else if(id==='slide')moving.position.set(-2.23+3.23*t,.53,0);
      else{
       moving.position.set(-2.49+(fall?0:t*z*1.72),.57+(height-.57)*(1-t*t),0);
       end.position.x=fall?-2.49:-2.49+z*1.72
      }
      sceneAt(t);
      display(id==='crash'&&t>0?fmt(t<.5?z:z/2)+' m/s':id==='slide'?fmt(.5*z*t*10>z*.5?z*.5:.5*z*t*10)+' N':t===0?'—':t===1?m.row(i)[1]:time?fmt(t*ticks*1.2)+' s':fall?fmt(t*.2*z,3)+' s':car?'…':fmt(t*.5,3)+' s')
    }
    update(0);b.reset=()=>update(0);
    mount(left,time?'Giá treo':id==='slide'?'Mặt trượt':'Giá đỡ',id==='slide'?[-3.25,1.65,0]:undefined);mount(moving,time?'Con lắc':id==='crash'?'Xe A':car?'Khối gỗ':'Viên bi');mount(end,id==='crash'?'Xe B':id==='slide'?'Lực kế':time?'Mốc thời gian':'Cảm biến');mount('timer33','Bộ đo');
    if(id==='slide'){
      b.info='Kéo lực kế ngang sang phải. Đọc số chỉ khi khối trượt đều tới vạch cuối.';
      b.reset=()=>{b.value=0;update(0);b.handle=[.14,1.32,0]};
      handle(null,'Kéo lực kế',['catcher'],(dx,dy,u)=>{
       invalidate();b.value=clamp(u+dx/(host.clientWidth*.32));update(b.value);b.handle[0]=end.position.x+.26;
       reading.textContent='Lực kéo '+fmt(.5*z*clamp(10*b.value))+' N'
      },()=>b.value>.96?complete():refresh('Tiếp tục kéo sang phải'))
    }else control([2.98,1.96,-1.36],time?'Bắt đầu':fall?'Thả bi':id==='throw'?'Phóng bi':'Phóng xe A',time?'Đếm số lần quả trở về cùng biên.':'Quan sát chuyển động quay chậm và giá trị trên bộ đo.',()=>play(time?1200*ticks:car?4200/z:2050,update),['timer33','launch'])
  }else if(X('flux','decay')){
    const p=obj('base33'),q=obj('central');
    base(p,0,0,5.38,1.95);
    const show=gauge(rig,3.28,1.14,m.cols[2],'','meter');
    if(id==='flux'){
      for(let j of [-1,1]){box(p,j<0?red:blue,2.34*j,1.71,0,.72,3,2.08);tag(p,j<0?'N':'S',2.34*j,1.78,1.06,.53,.5)}
      q.position.y=1.81;wire(q,gold,[[0,-1,-1],[0,1,-1],[0,1,1],[0,-1,1],[0,-1,-1]],.067);
      arrow36(q,[0,0,0],[1.36,0,0],teal,.054);
      tag(q,'n',1.33,.23,0,.33,.26);
      const angleLabel=tag(p,'45°',0,.71,1.28,.82,.32);
      for(let j=0;j<=18;j++){
        const a=j*pi/36;
        tube(p,1.57*cos(a),.29,-1.57*sin(a),.035,j%3?.078:.19,j%3?steel:gold)
      }
      for(let y of [.74,1.36,2.18,2.81])arrow36(p,[-1.93,y,.09],[1.85,y,.09],0x4198ef,.021);
      tube(q,0,-1.26,0,.085,.59);
      const dial=group(p,0,.32,0);rim36(dial,0,0,0,1.57,.021);
      const angle=[0,60,90][i];
      handle([0,3.25,0],'Xoay khung',['central'],(dx,dy,u)=>{
       b.value=clamp(u+dx/(host.clientWidth*.29));q.rotation.y=b.value*pi/2;angleLabel.label(fmt(90*b.value,1)+'°');
       reading.textContent=fmt(90*b.value,1)+'°';show(fmt(2*cos(q.rotation.y),2)+' mWb')
      },()=>{if(Math.abs(b.value*90-angle)<3){b.value=angle/90;q.rotation.y=angle*rad;angleLabel.label(angle+'°');show(m.row(i)[2]);complete()}else{b.ready=false;refresh('Xoay tới '+angle+'°')}});
      b.reset=()=>{b.value=.5;q.rotation.y=pi/4;angleLabel.label('45°');show('—')};b.info='Kéo khung đến góc '+angle+'° giữa pháp tuyến xanh và chiều từ N tới S.'
    }else{
      box(p,dark,0,2,0,4.25,3.74,.31);
      const bulbs=Array.from({length:64},(_,j)=>ball(q,teal,(j%8-3.5)*.47,2+(Math.floor(j/8)-3.5)*.425,.22,.154));
      const order=bulbs.map((_,j)=>j);
      function permute(){
       for(let j=63;j>0;j--){let r=Math.floor(Math.random()*(j+1));[order[r],order[j]]=[order[j],order[r]]}
      }
      const readout=tag(p,'',0,4.08,0,3.72,.37);
      const tick=t=>{
        const exact=64/2**(t*z),n=Math.round(exact);
        bulbs.forEach((o,j)=>{
          const alive=order[j]<n,flash=!alive&&t!==1&&order[j]-exact<.74;
          o.material.color.setHex(alive?gold:flash?teal:ink);
          o.material.emissive.setHex(alive?0x603600:flash?0x14a3af:0);o.scale.setScalar(flash?1.22:alive?1:.77)
        });
        show(String(64-n));readout.label(fmt(2*t*z,2)+' h   ·   Còn '+n+' / 64')
      };
      b.reset=()=>tick(0);
      control([3.26,1.93,1.14],'Tua thời gian','Theo dõi số đèn sáng khi thời gian tăng. Thứ tự tắt ngẫu nhiên, số đèn sáng làm tròn theo giá trị kì vọng.',()=>{permute();play(2700*z,tick)},['meter'])
    }
    mount(p,id==='flux'?'Nam châm':'Bảng nền',[0,.47,0]);mount(q,id==='flux'?'Khung':'Ma trận đèn',[0,2,0]);mount('meter','Bộ đo')
  }else if(X('temp','expand')){
    const bath=obj('bath'),probe=obj('probe');
    base(bath,0,0,3.98,1.6);
    const show=gauge(rig,3.39,0,id==='temp'?'NHIỆT ĐỘ':'ĐỘ NỞ','','meter');
    let tick;
    if(id==='temp'){
      cyl(bath,glass(0x4eddef,.24),0,1.19,0,.93,1.88);cyl(bath,glass(0x34bcff,.61),0,.93,0,.9,1.34);
      rim36(bath,0,2.13,0,.933,.043);
      tag(bath,'Cốc '+'ABC'[i],0,.68,.94,1.08,.33);
      tube(bath,-1.46,2,0,.063,3.63);
      rod(bath,steel,[-1.46,3.48,0],[0,3.48,0],.05);
      cyl(probe,ivory,0,2.23,0,.15,2.84);ball(probe,red,0,.82,0,.17);
      const column=cyl(probe,red,0,1.72,.143,.052,1);
      ruler36(probe,.332,2.18,.163,2.52,60,2,true);
      tick=t=>{
        const T=20+10*z*(1-Math.exp(-5*t))/(1-Math.exp(-5));
        column.scale.y=.1+.042*T;column.position.y=.82+column.scale.y/2;show(fmt(T,1)+' °C')
      };
      b.info='Kéo nhiệt kế xuống cho bầu đỏ ngập nước. Giữ bầu cách đáy, chờ nhiệt độ ổn định.';
      function dip(u){
       b.value=u;probe.position.y=1.17-1.48*u;b.handle=[.78,3.22+probe.position.y,.25];
       reading.textContent=u<.46?'Bầu chưa ngập':u>.92?'Quá sát đáy':'Thả để đo nhiệt độ'
      }
      handle(null,'Nhúng nhiệt kế',['probe'],(dx,dy,u)=>dip(clamp(u+dy/(host.clientHeight*.34))),()=>{
        if(b.value<.46||b.value>.92)return refresh(b.value<.46?'Hạ thấp nhiệt kế':'Nhấc lên xa đáy');
        b.handle=null;play(3200,tick)
      });
      b.reset=()=>{dip(0);tick(0)}
    }else{
      box(bath,dark,-.53,.83,0,4.47,.79,1.3);
      const heater=Array.from({length:14},(_,j)=>{
       const bar=cyl(bath,red,-2.38+.28*j,1.26,0,.06,.9);bar.rotation.x=pi/2;return bar
      });
      const beam=box(probe,steel,-.6,1.48,0,3.8,.27,.57);
      box(bath,teal,-2.56,1.46,0,.21,.64,.78);
      const pointer=dialGauge36(bath,2.15,2.65,0,.8,'mm');
      tube(bath,2.15,1.08,0,.065,1.79);
      const gaugeHead=group(bath);
      box(gaugeHead,red,0,1.48,0,.083,.4,.32);
      rod(gaugeHead,steel,[0,1.48,0],[.92,1.48,0],.059);
      const dt=tag(bath,'',-.6,.83,.66,2.12,.4);
      tick=t=>{
        beam.scale.x=1+.069*z*t;beam.position.x=-.6+.1311*z*t;
        gaugeHead.position.x=1.34+.2622*z*t;
        pointer(.24*z*t);dt.label('ΔT = '+fmt(20*z*t,1)+' °C');
        heater.forEach(h=>h.material.emissive.setRGB(z*t*.31,z*t*.04,0));
        show(fmt(.24*z*t,3)+' mm')
      };
      b.reset=()=>tick(0);
      control([-.43,1.97,0],'Bật bếp','Quan sát đồng hồ so khi thanh kim loại đẩy đầu đo. Độ dịch chuyển trên bàn được phóng đại.',()=>play(3300,tick),['bath'])
    }
    mount(bath,id==='temp'?'Cốc nước':'Bếp nhiệt',[0,.77,0]);mount(probe,id==='temp'?'Nhiệt kế':'Thanh kim loại',[0,id==='temp'?2.97:1.71,0]);mount('meter','Cảm biến')

  }else 


  if(m.kit){
    const A=obj('first'),B=obj('second'),flex=X('compass','image','shadow','depth','float','energy','pressure');
    const meter=gauge(rig,3.32,-1.25,m.cols[2],'','measure');
    const buttonPos=[3.32,1.87,-1.25];
    let names=m.steps.map(s=>s[1]),targets=[],rev=1,shift,initial=0,atRight;
    function read(v){meter(v);reading.textContent=v}
    function level(x){
      const f=(x-1)/2;
      b.value=f;state.fraction=f;setCondition(Math.round(x)-1);shift(x)
    }
    if(id==='length'){
      base(A,0,0,6.3,1.38,dark);box(A,0xc9c9cc,0,.31,0,6.25,.14,1.04);
      ruler36(A,0,.39,.69,5.85,20,.5);
      const width=1.4625*z;
      box(B,0xd9984d,0,.65,0,width,.41,.76);box(B,0x8b5025,0,.843,0,width,.043,.76);
      for(let j of [-1,1])box(B,0xffc879,j*(width/2-.028),.65,0,.051,.41,.79);
      const tips=group(B);for(let j of [-1,1])arrow36(tips,[j*width/2,1.18,.78],[j*width/2,.57,.78],red,.017);
      function place(a){
        state.offset=Math.round(a*2)/2;b.value=state.offset/5;B.position.x=-2.925+.2925*state.offset+width/2;
        b.handle=[B.position.x,1.45,0];invalidate();sync36(state.offset);
        meter('—');reading.textContent='Vạch trái '+fmt(state.offset)+' cm · phải '+fmt(state.offset+5*z)+' cm'
      }
      handle(null,'Dịch thanh gỗ',['second'],(dx,dy,u)=>place(clamp(u+dx/(host.clientWidth*.14))*5),()=>refresh());
      axis36('Vạch đầu trái',0,5,.5,2,'cm',place);
      b.reset=()=>place(2);
      control(buttonPos,'Đọc hai đầu','Kéo thanh dọc thước để thay đổi vạch đầu. Lấy số ở mũi tên phải trừ số ở mũi tên trái.',()=>{
        const a=state.offset;meter(5*z+' cm');complete([5*z+' cm',fmt(a)+' cm',fmt(a+5*z)+' cm'])
      },['measure'])
    }else if(id==='mass'){
      names=['Cân điện tử và khay','Bộ quả cân'];
      base(A,-.7,0,3.36,2.12,blue);box(A,ivory,-.7,.47,0,3.26,.44,2.03);
      cyl(A,chrome(),-.7,.82,0,1.06,.22);rim36(A,-.7,.969,0,1.04,.061);
      const lcd=tag(A,'100 g',-1.07,.48,1.024,1.67,.32);
      box(A,teal,.37,.48,1.03,.8,.28,.052);tag(A,'TARE',.37,.48,1.07,.72,.19,'#0d8682','#ffffff');
      for(let j=0;j<z;j++){
        const x=(j-(z-1)/2)*.58;
        tube(B,x,.24,0,.257,.47,0xc9a762);tube(B,x,.521,0,.135,.12,0xbd9244);tag(B,'50 g',x,.25,.267,.44,.137)
      }
      const start=[-3.37,.05,.26],end=[-.7,.96,0];
      function tare(){
        state.tare=true;meter('0 g');lcd.label('0 g');b.control=null;b.info='Kéo bộ quả cân vào giữa khay đã trừ bì.';refresh('Cân đã về 0')
      }
      handle([-3.37,1,.26],'Đặt lên cân',['second'],(dx,dy,u)=>{
        b.value=clamp(u+dx/(host.clientWidth*.216));fly(B,start,end,b.value,.87);b.handle=[B.position.x,B.position.y+1,0]
      },()=>{
        if(b.value<.8){b.value=0;B.position.set(...start);b.handle=[-3.37,1,.26];return refresh('Đặt quả cân ở giữa khay')}
        B.position.set(...end);b.handle=null;lcd.label(50*z+' g');meter(50*z+' g');complete()
      });
      b.operable=()=>state.tare;
      const info='Khay rỗng nặng 100 g. Bấm TARE rồi kéo bộ quả cân vào khay.';
      control([-.65,1.8,0],'TARE · Trừ bì',info,tare,['first']);
      b.reset=()=>{b.value=0;state.tare=false;b.info=info;b.control=[-.65,1.8,0];B.position.set(...start);b.handle=[-3.37,1,.26];lcd.label('100 g');meter('100 g')}
    }else if(id==='weight'){
      names=['Lực kế lò xo','Bộ quả nặng'];
      base(A,-1.06,0,2.74,1.54,dark);tube(A,-1.97,2,0,.074,3.92);rod(A,steel,[-2.1,3.92,0],[-.28,3.92,0],.074);
      cyl(A,glass(0xcdeaff,.35),-.45,2.824,0,.34,2.12);cyl(A,blue,-.45,3.78,0,.37,.17);
      ruler36(A,-.88,2.86,.361,1.41,3,.25,true).rotation.z=-pi/2;
      const cord=group(A,-.45,3.58,0);wire(cord,chrome(),Array.from({length:145},(_,j)=>[.165*cos(j*pi/6),-j/144,.165*sin(j*pi/6)]),.026);
      const index=box(A,red,-.61,0,.31,.59,.054,.093);
      for(let j=0;j<z;j++){tube(B,0,-.156-j*.291,0,.45,.257,0xce9432);tag(B,'100 g',0,-.16-j*.291,.46,.613,.16)}
      rod(B,dark,[0,0,0],[0,.5,0],.04);
      const pose=t=>{const delta=z*.47*t;cord.scale.y=.1+delta;index.position.y=3.56-delta;B.position.set(-.45,2.98-delta,0);meter(fmt(z*t)+' N')};
      pose(0);b.reset=()=>pose(0);
      control(buttonPos,'Thả nhẹ','Thả tải, chờ lực kế ổn định rồi đối chiếu trọng lượng với khối lượng.',()=>play(1950,t=>pose(t===1?1:1-Math.exp(-5*t)*cos(11*t))),['measure','second'])
    }else if(X('depth','float','charles','iso')){
      const gas=X('charles','iso'),x=-.69;
      base(A,x,0,3.09,2.55,dark);
      cyl(A,glass(0x95d4ff,.2),x,1.94,0,1.08,3.38);
      rim36(A,x,3.62,0,1.08,.035);rim36(A,x,.28,0,1.08,.052);
      if(gas){
        const head=cyl(B,chrome(0x54627c),0,0,0,1.04,.131);
        for(let s of [-1,1])rim36(B,0,s*.077,0,1.02,.037,ink);
        if(id==='charles'){tube(B,0,.485,0,.066,1.05);cyl(B,gold,0,.965,0,.432,.11)}
        else for(let k of [-1,1])tube(A,x+k*1.15,1.78,0,.066,3.15);
        const bank=group(A,x,0,0);
        const glow=box(bank,red,0,.28,0,1.74,.071,1.32);
        const dots=Array.from({length:45},(_,j)=>ball(bank,j%3?0x31bcff:gold,0,1,0,.066));
        const tmp=tag(A,'250 K',x,.29,1.3,1.17,.28);
        ruler36(A,x-1.18,1.675,.84,2.74,80,4,true);
        const tick=t=>{
          const T=250+50*z*t,v=id==='charles'?T/5:60,h=v*.03425;
          B.position.set(x,.31+h,0);glow.material.emissive.setRGB(.1+.28*z*t,.04,0);
          dots.forEach((o,j)=>{const a=t*(9+j%6)*sqrt(T/250);o.position.set(.9*sin(j*7+a)*cos(j),.42+(h-.23)*(.5+.5*sin(j*1.65+a)),.9*sin(j)*cos(j+a))});
          meter(id==='iso'?fmt(T/3)+' kPa':fmt(v)+' mL');tmp.label(fmt(T,0)+' K')
        };
        tick(0);b.reset=()=>tick(0);
        control(buttonPos,'Cấp nhiệt',id==='iso'?'Quan sát nắp cố định. So sánh áp suất ở hai nhiệt độ tuyệt đối.':'Quan sát pít-tông nâng lên trong khi áp suất được giữ ở 100 kPa.',()=>play(3200,tick),['measure'])
      }else{
        cyl(A,glass(0x1fa4ed,.53),x,1.56,0,1.04,2.55);
        rim36(A,x,2.84,0,1.035,.018,0x72e6ff);
        if(id==='depth'){
          for(let k=0;k<=6;k++){
            const y=2.84-k*.365;box(A,ivory,x-.67,y,.87,k%2?.2:.32,.02,.03);
            if(!(k%2))tag(A,String(k*5),x-.94,y,.7,.276,.166)
          }
          ball(B,red,0,0,0,.18);tube(B,0,1.42,0,.049,2.76);cyl(B,teal,0,2.831,0,.186,.22)
        }else{
          tube(B,0,.78,0,.392,1.56,0xf2a63b);
          for(let j=1;j<=3;j++){rim36(B,0,j*.52,0,.393,.016,ink);tag(B,j*50+'',0,j*.52-.146,.41,.49,.16)}
          rod(B,dark,[0,1.56,0],[0,2.27,0],.034);
          tag(B,'3 N',0,1.88,.1,.57,.23)
        }
        shift=v=>{
          const d=id==='depth';B.position.set(x,2.84-v*(d?.73:.52),0);b.handle=[x,d?B.position.y+2.85:B.position.y+2.63,0];
          read(d?fmt(v)+' kPa':fmt(3-.5*v)+' N');reading.textContent=d?'h = '+fmt(v*10)+' cm · '+fmt(v)+' kPa':'Fₐ = '+fmt(.5*v)+' N · Lực treo '+fmt(3-.5*v)+' N'
        }
      }
    }else if(X('image','shadow','compass')){
      base(A,0,0,6.81,1.67,dark);
      ruler36(A,0,.2,.85,6,40,1);
      if(id==='compass'){
        cyl(A,chrome(),1.62,.49,0,1.02,.48);
        const rose=tex(512,512,(g,w,h)=>{
          g.fillStyle='#f9f2d9';g.fillRect(0,0,w,h);g.translate(256,256);
          for(let j=0;j<72;j++){g.fillStyle='#233344';g.fillRect(-2,-249,4,j%3?12:27);g.rotate(pi/36)}
          g.font='bold 48px Arial';g.textAlign='center';for(let k of ['N','E','S','W']){g.fillText(k,0,-172);g.rotate(pi/2)}
        });
        mesh(A,new T.CircleGeometry(.98,64),new T.MeshBasicMaterial({map:rose}),1.62,.741,0).rotation.x=-pi/2;
        const arrow=group(A,1.62,.793,0);arrow36(arrow,[0,0,0],[0,0,-.67],red,.052);arrow36(arrow,[0,0,0],[0,0,.67],blue,.052);
        cyl(arrow,gold,0,.04,0,.089,.093);
        for(let k of [-1,1]){
          box(B,k>0?red:blue,k*.442,0,0,.885,.51,.55);tag(B,k>0?'N':'S',k*.551,0,.28,.36,.241,'transparent','#ffffff')
        }
        shift=v=>{B.position.set(1.62-1.5*v-.87,.785,0);arrow.rotation.y=-rev*Math.atan(8/v**3);read(fmt(arrow.rotation.y/-rad,1)+'°');b.handle=[B.position.x,1.51,0]};
        more('flip36','Đảo cực',()=>{rev*=-1;B.rotation.y=rev<0?pi:0;shift(1+b.value*2);refresh('Kim đổi hướng · Đo độ lớn góc lệch')})
      }else{
        const shadow=id==='shadow',x=shadow?3:.57;
        box(A,shadow?ivory:glass(0x83d3ff,.57),x,1.68,0,.09,2.81,1.32);
        box(A,steel,x,.311,0,.55,.17,1.34);
        const ghost=box(A,shadow?ink:glass(0x4adea3,.52),x-.07,1.68,0,.08,.58,.71);
        const rays=[];
        if(shadow){
          ball(A,new T.MeshBasicMaterial({color:0xffffa3}),-3,1.68,0,.154);
          aura(A,-3,1.68,0,.926,0xffc052);tube(A,-3,.929,0,.04,1.27)
        }
        for(let j=0;j<2;j++)rays.push(rod(A,shadow?gold:teal,[0,0,0],[0,1,0],.018));
        box(B,gold,0,0,0,.14,.58,.72);tube(B,0,-.848,0,.031,1.088);box(B,dark,0,-1.371,0,.466,.077,.851);
        shift=v=>{
          const a=shadow?-3+1.5*v:x-v*.743;
          B.position.set(a,1.68,0);ghost.position.x=shadow?x-.068:x+v*.743;ghost.scale.y=shadow?4/v:1;
          b.handle=[a,2.568,0];
          rays.forEach((o,j)=>{
            const P=new V(shadow?-3:a,1.68+(shadow?0:.29),.03),Q=new V(x,1.68+(j?1:-1)*(shadow?1.16/v:.77),.03);
            o.position.lerpVectors(P,Q,.5);o.scale.y=Q.distanceTo(P);o.quaternion.setFromUnitVectors(new V(0,1,0),Q.sub(P).normalize())
          });
          read(fmt(shadow?20/v:10*v)+' cm')
        }
      }
    }else{
      base(A,0,0,6.65,1.56,dark);
      ruler36(A,0,.211,.81,6.02,3,.1);
      if(id==='pressure'){
        const pad=box(A,0xc89144,0,.387,0,4.53,.29,1.41);
        const load=box(B,chrome(0x97a2b3),0,0,0,1,1,.92);
        const vector=arrow36(B,[0,1.36,0],[0,.73,0],red,.049);
        shift=x=>{
          load.scale.set(.99*x,1.26/x,1);B.position.y=.53+.63/x-.161/x;pad.scale.y=1-.61/x;pad.position.y=.24+.145*pad.scale.y;
          b.handle=[0,B.position.y+1.66,0];read(fmt(12/x)+' kPa')
        }
      }else if(id==='energy'){
        tube(A,-.82,1.972,0,.088,3.72);ruler36(A,-1.18,1.967,.14,2.96,3,.1,true);
        tube(B,0,0,0,.38,.62,gold);tag(B,'5 N',0,0,.382,.53,.23);
        shift=x=>{B.position.set(-.35,.49+x*.986,0);b.handle=[-.35,B.position.y+.69,0];read(fmt(x*5)+' J')}
      }else{
        for(let j=0;j<(id==='friction'?z:1);j++){box(B,[teal,gold,red][j],0,.241+j*.492,0,1.22,.471,.84);tag(B,id==='work'?'4 N':'5 N',0,.241+j*.492,.43,.74,.231)}
        const arrow=arrow36(B,[.61,.26,0],[1.41,.26,0],red,.036);
        if(id==='friction')arrow36(B,[-.61,.26,0],[-.61-.256*z,.26,0],blue,.037);
        const move=v=>{b.value=v;B.position.set(-2.54+(id==='work'?1.57*z:4.71)*v,.256,0);b.handle=[B.position.x,1.98,0];read(fmt(id==='work'?4*z*v:1.5*z)+(id==='work'?' J':' N'))};
        b.reset=()=>move(0);b.info='Kéo đều khối dọc mặt trượt theo mũi tên đỏ, đến hết quãng đường đã chọn.';
        handle(null,'Kéo sang phải',['second'],(dx,dy,u)=>{invalidate();move(clamp(u+dx/(host.clientWidth*.34)))},()=>{if(b.value>.95){move(1);complete()}else refresh('Kéo thêm về bên phải')})
      }
    }
    if(flex){
      const vertical=X('energy','float','depth'),invert=X('compass','image','energy');
      const scale=id==='float'?50:id==='image'?5:id==='energy'?1:10;
      function set(f){level(1+2*f);sync36((1+2*f)*scale)}
      const instruction={compass:'Dịch nam châm rồi nhìn từ trên. So sánh hướng kim trước và sau khi đổi cực.',image:'Dịch vật so với gương. Đối chiếu ảnh ảo phía sau.',shadow:'Dịch vật chắn giữa đèn và màn để so sánh bóng.',pressure:'Kéo ngang để thay đổi mặt tiếp xúc. Quan sát độ lún minh họa.',energy:'Nâng quả nặng theo thước. Mốc thế năng ở chân trụ.',depth:'Hạ đầu dò dưới mặt nước và theo dõi áp suất do cột nước.',float:'Kéo trụ xuống. Đọc lực treo khi phần chìm thay đổi.'};
      axis36(m.cols[0],scale,scale*3,scale/20,id==='energy'?z:scale*z,id==='energy'?'m':id==='float'?'cm³':id==='pressure'?'cm²':'cm',v=>set((v/scale-1)/2));
      b.reset=()=>set(i/2);
      handle(null,vertical?'Kéo dọc':'Kéo ngang',['second'],(dx,dy,u)=>set(clamp(u+(invert?-1:1)*(vertical?dy/(host.clientHeight*.24):dx/(host.clientWidth*.27)))),()=>refresh('Bấm Đo để chốt vạch gần nhất'));
      control(buttonPos,'Đo',instruction[id]+' Khi đo, dụng cụ chốt ở nấc chuẩn gần nhất.',()=>{
        const f=Math.round(b.value*2)/2;set(f);complete(null,'Đã chốt ở '+m.opts[b.idx])
      },['measure'])
    }
    b.reset?.();mount(A,names[0]);mount(B,names[1]);mount('measure','Bộ đo')
  }else

  if(['pend','spring','hooke'].includes(id)){
   const pend=id==='pend',height=4.12,L=pend?z*1.04:1.68+.336*z;
   const support=obj('stand',0,0,0,3.9);
   base(support,-.87,-.27,2.95,1.5);cyl(support,dark,-1.8,.38,0,.19,.42);
   rod(support,steel,[-1.8,.3,0],[-1.8,height+.2,0],.091);
   rod(support,dark,[-2.1,height,0],[.48,height,0],.09);
   box(support,teal,-1.8,height,0,.34,.43,.35);
   cyl(support,gold,0,height,0,.15,.26).rotation.x=pi/2;
   const pivot=group(support,0,height,0);const line=group(pivot);
   if(pend){
    rod(line,dark,[0,0,0],[0,-1,0],.021);
    tag(support,m.opts[i],-1.81,3.21,.14,.94,.3);
   }else{
    let pts=[];for(let j=0;j<=252;j++)pts.push([.17*cos(j*pi/9),-j/252,.17*sin(j*pi/9)]);
    wire(line,steel,pts,.027);
    const ruler=obj('meter',.95,0,-.15,2.38);
    box(ruler,gold,0,2.12,0,.53,4.23,.08);
    for(let j=0;j<=44;j++){
     box(ruler,dark,-.19,height-.084*j,.05,j%2?.1:.17,.012,.01);
     if(j%4===0)tag(ruler,String(j/2),.068,height-.084*j,.06,.24,.14,'#ffb428','#30264d');
    }
   }
   const bob=obj('sample',-3,.4,1,.35);
   if(pend){
    ball(bob,0xff8c0d,0,0,0,.398);
    cyl(bob,dark,0,.378,0,.091,.112);
    cyl(bob,0xffd453,0,0,0,.41,.11);
   }else{
    cyl(bob,red,0,0,0,.35,.68);for(let y of [-.32,.32])cyl(bob,dark,0,y,0,.37,.086);
    tag(bob,m.opts[i],0,0,.355,.54,.19);cyl(bob,steel,0,.43,0,.05,.23)
   }
   base(rig,-3,1,1.24,1.13,dark);bob.position.y=.64;
   const display=gauge(rig,2.66,.72,pend?'TIMER  /  3T':'ĐỘ GIÃN',pend?'s':'cm',pend?'meter':'display');marks.meter=pend?[2.66,1.35,.72]:marks.meter;
   const flag=group(support);
   if(pend){
     state.angle=9;
     for(let j=-12;j<=12;j++)ball(support,j%3?steel:teal,(L+.46)*sin(j*rad),height-(L+.46)*cos(j*rad),0,.022);
     for(let j=1;j<9;j++)box(support,blue,0,height-j*L/9,-.12,.019,L/15,.022);
     const deflect=v=>{
       invalidate();state.angle=model.value=v;sync36(v);update(1,1,0);
       model.handle=[L*sin(v*rad)+.49,height-L*cos(v*rad)+.53,0];reading.textContent='Góc thả '+fmt(v,1)+'°'
     };
     axis36('Góc thả',1,12,.5,9,'°',deflect);
     handle(null,'Kéo quả cầu',['sample'],(dx,dy,u)=>deflect(Math.round((1+11*clamp((u-1)/11+dx/(host.clientWidth*.15)))*2)/2),()=>refresh('Bấm thả để bấm giờ'));
     model.value=9
   }else{
     box(flag,red,.39,0,.07,.66,.036,.08);
     box(support,teal,.44,height-1.68,-.05,.65,.042,.074);
     tag(support,'ℓ₀ = 10 cm',-.82,height-1.68,0,1.3,.29);
     rim36(bob,0,.55,0,.075,.023).rotation.x=pi/2
   }
   const period=2*pi*sqrt(z*.25/9.81);
   if(pend)durations[2]=3000*period;else durations[1]=1600;
   update=(a,b,t)=>{
    const angle=pend?state.angle*rad*b*cos(6*pi*t):0,len=pend?L:1.68+.336*z*(t>=1?1:1-(1-t)**3*cos(5*pi*t));
    if(!pend)flag.position.y=height-len;
    else model.handle=[L*sin(angle)+.53,height-L*cos(angle)+.48,0];
    pivot.rotation.z=angle;line.scale.y=Math.max(.001,a*len);line.visible=a>0;
    const pos=[len*sin(angle),height-len*cos(angle)-(pend?0:.54),0];
    fly(bob,[-3,.64,1],pos,pend?b:clamp(b*3),.5);
    if(pend){display(3*t*period);if(t>0)reading.textContent='Dao động '+Math.min(3,1+Math.floor(t*3))+' / 3  ·  '+fmt(3*t*period)+' s'}
    else display(fmt((len-1.68)/.168,2))
   }
  }else if(id==='water'||id==='density'){
    const d=id==='density';
    const tube=obj(d?'tank':'meter',1.52,0,-.3,2.65);
    base(tube,0,0,1.9,1.8);
    cyl(tube,glass(0xc9f4ff,.18),0,2.08,0,.715,3.68);
    rim36(tube,0,3.93,0,.72,.042);
    rim36(tube,0,.29,0,.72,.043);
    const meniscus=rim36(tube,0,0,0,.657,.022,0xc7ffff);
    const levelTag=tag(tube,'',1.45,0,.45,1.06,.32);
    const baseline=box(tube,gold,.82,1.94,.52,.45,.042,.042);
    const rings=Array.from({length:3},(_,j)=>rim36(tube,0,0,0,.38,.016,0xafffff));
    const water=cyl(tube,glass(0x139bfa,.6),0,0,0,.68,1);
    for(let j=0;j<=24;j++){const y=.27+j*.14;box(tube,ivory,.22,y,.693,j%2?.21:.36,.021,.021);if(j%4===0)tag(tube,String(j*5),.55,y,.666,.37,.16)}
    const start=[-1,.28+.08*z,1.15],sample=obj('sample',...start,.38);
    box(sample,chrome(d?steel:gold),0,0,0,.72,.56+z*.16,.72);
    for(let k of [-1,1])box(sample,dark,0,k*(.19+.08*z),0,.733,.027,.733);
    tag(sample,'ABC'[i],0,0,.37,.35,.24);
    let meter,jug,stream;
    if(d){
     meter=gauge(rig,-2.96,-.68,'BALANCE','g');marks.meter=[-2.96,1.35,-.68];
     cyl(rig,steel,-2.96,1.32,-.68,.81,.13)
    }else{
     jug=obj('jug',-2.86,0,-.55,1.54);flask(jug,0,0,0,0x199df3,1.54);
     stream=cyl(rig,0x35c9ff,1.53,4.05,-.3,.067,.43);durations[0]=2000;
    }
    durations[d?2:1]=1850;
    update=(a,b,t)=>{
     const drop=d?t:b,immerse=clamp((drop-.8)*6.5);
     state.submerged=immerse;
     const level=1.68*(d?1:clamp((a-.33)*3))+.28*(2+i)*immerse;
     baseline.visible=d||a>.65;meniscus.visible=level>0;meniscus.position.y=level+.26;
     levelTag.position.y=level+.26;levelTag.label(fmt(level/.028,1)+' mL');
     rings.forEach((r,j)=>{const progress=(drop-.792)*6-j*.17;r.visible=progress>0&&progress<1;r.position.y=level+.3;r.scale.setScalar(.8+.97*progress)});
     water.scale.y=Math.max(.001,level);water.position.y=.26+level/2;
     const from=d?[-2.96,1.67+.08*z,-.68]:start;
     if(d){meter(a?(b===1&&t===0?54+27*i:0):'—');fly(sample,start,from,b)}
     else{
       const h=clamp(Math.min(a,1-a)*3);fly(jug,[-2.86,0,-.55],[-.63,5.06,-.3],h,.18);jug.rotation.z=-h*1.97;stream.visible=a>.33&&a<.665;stream.scale.y=(4.26-.26-level)/.43;stream.position.y=2.26+level/2
     }
     if(drop>0){
       if(drop<.54)fly(sample,from,[1.52,4.65,-.3],drop/.54,1);
       else fly(sample,[1.52,4.65,-.3],[1.52,.54+.08*z,-.3],(drop-.54)/.46,0)
     }
    }
  }else if(id==='track'||id==='accel'){
    const acc=id==='accel',frac=acc?[.25,.64,1][i]:1,time=acc?[1,1.6,2][i]:[4,2,1][i];
    base(rig,0,0,8.38,1.76,dark);
    for(let k of [-.73,.73])box(rig,steel,0,.29,k,8.27,.11,.08);
    for(let j=0;j<=20;j++){box(rig,ivory,-2.8+j*.3,.239,.57,.034,.01,j%2?.12:.25);if(j%5===0)tag(rig,(j*5)+'',-2.8+j*.3,.16,.89,.39,.19)}
    const car=obj('car',-3.3,0,0,1.08);
    box(car,red,0,.57,0,1.25,.34,.74);box(car,gold,-.11,.88,0,.74,.33,.66);box(car,ink,-.11,.89,0,.59,.23,.69);
    const wheels=[];for(let k of [-1,1])for(let j of [-1,1]){
     const wheel=group(car,.41*k,.43,.38*j);wheels.push(wheel);cyl(wheel,ink,0,0,0,.2,.16).rotation.x=pi/2;cyl(wheel,ivory,0,0,0,.116,.181).rotation.x=pi/2;box(wheel,blue,0,0,.1,.04,.18,.02)
    }
    const gate=obj('meter',3.2,0,0,2.35);for(let k of [-.66,.66])box(gate,blue,0,1.09,k,.16,1.72,.16);box(gate,blue,0,2,0,1.57,.72,.29);
    const led=ball(gate,red,0,2.48,0,.112),light=rod(gate,new T.MeshBasicMaterial({color:0xff3951}),[0,.59,-.62],[0,.59,.62],.026);
    const speed36=tag(car,'',0,1.38,0,1.13,.29);
    const spots=Array.from({length:11},(_,j)=>ball(rig,teal,-2.8+6*frac*(acc?(j/10)**2:j/10),.37,.63,.057));
    const clock=tag(gate,'—',0,2,.16,1.39,.5);
    const sw=obj('switch',.31,0,1.7,.6);base(sw,0,0,1.55,1,dark);const go=cyl(sw,teal,0,.37,0,.43,.27);
    tag(sw,'GO',0,.51,0,.6,.25,'#068d90','#ffffff',true);
    durations[2]=time*1000;
    update=(a,b,t)=>{
      gate.position.x=acc?mix(3.2,-2.8+6*frac,a):3.2;
      clock.label((acc?a:b)?fmt(t*time)+' s':'—');go.position.y=.37-.09*sin(t*pi);
      car.position.x=-3.425+6*frac*(acc?t*t:t);car.position.z=1.77*(1-(acc?b:a));car.position.y=-.23*(1-(acc?b:a));
      wheels.forEach(o=>o.rotation.z=-car.position.x*5);
      led.material.color.setHex(t===1?0x2afac4:red);light.visible=t<1;
      spots.forEach((o,j)=>o.visible=t>=j/10);
      speed36.label(fmt(acc?.5*t*time:t?1/time:0)+' m/s')
    }

  }else if(id==='mirror'||id==='glass'){
    const ref=id==='glass',theta=[25,45,60][i]*rad,angle=ref?Math.asin(sin(theta)/1.5):theta;
    const disk=obj('meter',0,2.35,0,1.63);
    base(rig,0,0,4,1.37);
    cyl(disk,dark,0,0,0,2.21,.27,2.21,96).rotation.x=pi/2;
    cyl(disk,ivory,0,0,.14,2.12,.04,2.12,96).rotation.x=pi/2;
    for(let j=0;j<72;j++){
      const a=j*5*rad;rod(disk,dark,[2.06*sin(a),2.06*cos(a),.18],[(j%2?1.95:1.85)*sin(a),(j%2?1.95:1.85)*cos(a),.18],.012);
      if(!(j%6))tag(disk,Math.round(Math.acos(Math.abs(cos(a)))/rad)+'°',1.66*sin(a),1.66*cos(a),.2,.4,.2,'#fffbef','#25335f')
    }
    for(let j=-7;j<=7;j++)box(disk,blue,0,j*.2,.23,.02,.13,.01);
    const plate=obj('plate',-3.06,1,.74,.64);
    if(ref){mesh(plate,new T.CylinderGeometry(1.35,1.35,.26,72,1,false,pi/2,pi),glass(0x58bdff,.5),0,0,0).rotation.x=-pi/2;box(plate,blue,0,0,0,2.7,.04,.25)}
    else{box(plate,steel,0,-.1,0,2.85,.2,.28);box(plate,teal,0,-.02,0,2.86,.04,.29)}
    const src=obj('source',-2.46*sin(theta),2.35+2.46*cos(theta),.39,.29);src.rotation.z=theta;
    cyl(src,dark,0,0,0,.21,.79);cyl(src,red,0,-.32,0,.224,.18);cyl(src,gold,0,.22,0,.224,.22);

    const beam=group(rig,0,2.35,.51),inc=group(beam),outgoing=group(beam);
    for(const [path,col] of [[inc,0xff1941],[outgoing,0xff4821]]){
     const mat=new T.MeshBasicMaterial({color:col});
     rod(path,mat,[0,0,0],[0,2.07,0],.024);rod(path,glass(col,.17),[0,0,0],[0,2.07,0],.076);
     cyl(path,mat,0,1.1,0,.001,.22,.089).rotation.z=path===inc?pi:0
    }
    const show=gauge(rig,3.1,1,ref?'KHÚC XẠ':'PHẢN XẠ','°','display');
    const incArc=Array.from({length:41},(_,j)=>ball(beam,blue,-.74*sin(2*j*rad),.74*cos(2*j*rad),0,.018));
    function pivot36(deg){
      const a=deg*rad,r=ref?Math.asin(sin(a)/1.5):a;
      inc.rotation.z=src.rotation.z=a;outgoing.rotation.z=ref?pi+r:-r;
      src.position.set(-2.46*sin(a),2.35+2.46*cos(a),.39);
      incArc.forEach((o,j)=>o.visible=2*j<deg);
      b.handle=[src.position.x-.87,Math.min(4.28,src.position.y),.5];
      state.inc=b.value=deg;sync36(deg);
      if(beam.visible){
       show(fmt(r/rad,1));b.key36=[25,45,60].includes(deg)?[25,45,60].indexOf(deg):'goc'+deg;
       b.result=[deg+'°',fmt(r/rad,1)+'°',ref?'1,50':2*deg+'°'];
       side.querySelectorAll('.numbers33 strong').forEach((el,j)=>el.textContent=b.result[j]);
       side.querySelectorAll('[data-opt]').forEach(o=>o.setAttribute('aria-pressed',+o.dataset.opt===b.key36));
       reading.textContent='i = '+deg+'° · '+(ref?'r':'i′')+' = '+b.result[1]
      }
    }
    update=(a,lit,t)=>{
     fly(plate,[-2.96,ref?1.4:.25,1.1],[0,2.35,.34],a,.61);
     plate.scale.setScalar(.65+.35*a);beam.visible=!!lit;show('—');pivot36(lit?state.inc:[25,45,60][i])
    };
    axis36('Góc tới i',0,80,1,[25,45,60][i],'°',pivot36);
    handle(null,'Xoay đèn',['source'],(dx,dy,u)=>pivot36(Math.round(clamp(u/80+(dy-dx)/(host.clientWidth*.32))*80)),()=>refresh('Góc tới '+state.inc+'°'))
  }else if(id==='lever'){
   base(rig,0,0,2.01,1.48);
   cyl(rig,teal,0,1.35,0,.09,2.3,.66,4);const beam=obj('bar',0,2.53,0,.25);
   box(beam,gold,0,0,0,7.56,.32,.44);cyl(beam,dark,0,0,.26,.19,.25).rotation.x=pi/2;
   for(let j=-6;j<=6;j++)if(j)tag(beam,String(Math.abs(j)*5),j*.55,0,.23,.32,.19,'#ffc553','#272545');
   let weights=[obj('sample',-3,.41,1,.33),obj('weight',2.9,.41,1,.33)];
   weights.forEach((o,j)=>{const r=j?.32:.46;cyl(o,j?blue:red,0,0,0,r,.73);tag(o,j?'100 g':'200 g',0,0,r,.57,.21);rod(o,steel,[0,.36,0],[0,.98,0],.04)});
   function place(j,v,x){
    const a=beam.rotation.z;fly(weights[j],[j?2.9:-3,.38,1],[x*cos(a),2.53+x*sin(a)-1,0],v,.54)
   }
   const balance36=tag(rig,'',0,3.32,.1,3.14,.43);
   for(let j=-6;j<=6;j++)if(j)tube(beam,.55*j,-.2,0,.047,.132);
   tilt=v=>{balance36.label(10*z+' N·cm   '+(v===z?'=':v>z?'<':'>')+'   '+fmt(v*10)+' N·cm');let x=v?1.1*v:.55;beam.rotation.z=.104*(1.1*z-x);place(0,1,-.55*z);place(1,1,x);draw()};
   update=(a,b,t)=>{
    beam.rotation.z=.17*a*(1-.5*b)*(1-t);place(0,a,-.55*z);place(1,b,.55+(1.1*z-.55)*t)
   }
  }else if(id==='gas'){
   const p=obj('piston',-.62,0,0,4.18);
   base(p,0,0,2.53,2.13);cyl(p,glass(0x89d6ff,.19),0,1.78,0,.92,3.02);
   const piston=group(p);cyl(piston,dark,0,0,0,.88,.19);
   cyl(piston,steel,0,.68,0,.135,1.34);cyl(piston,red,0,1.31,0,.71,.21);
   const valve=obj('valve',-2.45,.72,0,.65);
   rod(valve,steel,[0,0,0],[1.04,0,0],.134);cyl(valve,teal,0,0,0,.23,.55);
   const tap=box(valve,red,0,.34,0,.95,.15,.22);
   for(let j=0;j<=12;j++){let y=.29+j*.212;
    box(p,ivory,.29,y,.885,.19,.015,.03);if(!(j%2))tag(p,j*5+'',.56,y,.83,.34,.18)
   }
   const gaugeP=gauge(rig,2.32,.46,'ÁP SUẤT','kPa');
   const dialP=dialGauge36(find('meter'),0,2.17,0,240,'kPa');
   const vol=tag(piston,'',-.26,0,.97,1.12,.31);
   for(let y of [.32,3.26])rim36(p,0,y,0,.94,.037);
   marks.meter=[2.32,1.43,.46];wire(rig,dark,[[.14,.35,0],[1.05,.12,.64],[1.57,.62,.52]],.064);
   const atoms=Array.from({length:38},(_,j)=>ball(p,j%3?blue:gold,0,0,0,.083));
   durations[1]=1950;
   update=(a,b,t)=>{
    tap.rotation.y=a*pi/2;const v=60-(30-10*i)*b,h=.0424*v;piston.position.y=h+.39;
    atoms.forEach((o,j)=>o.position.set(.73*sin(j*7.3+b*16)*cos(j+b*3),.39+(h-.22)*(.5+.5*cos(j*5+b*14)),.69*sin(j+b*3)));
    vol.label(fmt(v,1)+' mL');dialP(6000/v);gaugeP(fmt(6000/v,1))
   }
  }

  if(!parts.length){
   if(X('spring','hooke','pend')){
     const pend=id==='pend';
     update(1,1,0);
     mount('stand',pend?'Giá và dây':'Giá lò xo',[-1.8,2.23,0]);
     mount('sample',pend?'Quả cầu':'Quả nặng');
     if(!pend)mount('meter','Thước',[.98,2.63,-.12]);
     mount(pend?'meter':'display','Bộ đo');
     b.reset=()=>update(1,1,0);
     control([2.66,1.87,.72],pend?'Thả và đo':'Thả quả nặng',pend?'Kéo quả cầu để chọn góc nhỏ. Thả và tính chu kì từ 3 dao động.':'So sánh vạch đỏ khi vật đứng yên với vạch xanh ở chiều dài tự nhiên.',()=>play(pend?durations[2]:2300,t=>update(1,1,t)),[pend?'meter':'display'])
   }else if(X('water','density')){
     const density=id==='density',pos=[1.52,3.85,-.3];
     update(density?1:0,density?1:0,0);
     mount(density?'tank':'meter','Ống chia độ');
     mount(density?'meter':'jug',density?'Cân':'Bình nước',[-2.87,.82,-.61]);
     mount('sample','Mẫu '+m.opts[i]);
     b.reset=()=>{update(density?1:0,density?1:0,0);b.value=0;b.handle=density?[-2.92,2.54,-.68]:[-2.86,2.81,-.55];b.dragText=density?'Đưa mẫu vào ống':'Rót nước';b.filled=density};
     b.info=density?'Đọc số chỉ cân. Kéo mẫu từ đĩa cân đến miệng ống, thả tay để nhúng chìm.':'Kéo bình đến miệng ống, thả để rót đến vạch 60 mL. Sau đó kéo vật tới miệng ống.';
     handle(null,'Rót nước',['sample','jug'],(dx,dy,start)=>{
       const from=point(b.handleStart||b.handle),end=point(pos);b.handleStart??=b.handle.slice();
       const v=[end[0]-from[0],end[1]-from[1]];
       b.value=clamp((v[0]*dx+v[1]*dy)/Math.max(1,v[0]**2+v[1]**2));
       b.near=Math.hypot(dx-v[0],dy-v[1])<Math.max(47,host.clientWidth*.09);
       b.handle=b.handleStart.map((val,j)=>mix(val,pos[j],b.value));
       if(density)update(1,1,b.value*.54);else if(b.filled)update(1,b.value*.54,0);else update(b.value*.33,0,0);
       reading.textContent=b.near?'Thả tại đây':'Đưa đến miệng ống'
     },()=>{
       b.handle=b.handleStart;b.handleStart=null;
       if(!b.near){if(density)update(1,1,0);else update(b.filled?1:0,0,0);refresh('Thả gần miệng ống hơn');return}
       if(!b.filled)return play(1000,t=>update(.33+.67*t,0,0),()=>{b.busy=false;b.filled=true;b.handle=[-1,1.25,1.15];b.touch=['sample'];b.dragText='Thả mẫu';refresh('60 mL · đưa mẫu vào ống')});
       play(730,t=>density?update(1,1,.54+t*.46):update(1,.54+t*.46,0),()=>{b.handle=null;complete()})
     })
   }else if(X('accel','track')){
     update(1,1,0);mount('meter','Cổng quang');mount('car','Xe');mount('switch','Bộ chạy');
     b.reset=()=>update(1,1,0);
     control([.31,1.08,1.7],'Chạy xe','Bấm GO. Mỗi chấm xanh đánh dấu đầu xe sau một khoảng thời gian bằng nhau. Cổng quang chuyển xanh khi xe tới đích.',()=>play(durations[2],t=>update(1,1,t)),['switch'])
   }else if(X('mirror','glass')){
     update(1,0,0);mount('meter','Đĩa góc',[0,1,0]);mount('plate',id==='mirror'?'Gương':'Bán trụ',[0,2.37,0]);mount('source','Đèn tia');mount('display','Bộ đo');
     b.reset=()=>update(1,0,0);
     control([3.1,1.89,1],'Bật tia','Kéo đèn sang trái hoặc xuống dưới để tăng góc tới. Đọc hai góc từ pháp tuyến nét đứt.',()=>{update(1,1,1);complete(b.result)},['display'])
   }else if(id==='lever'){
     update(1,1,0);mount('bar','Thanh đòn',[0,2.6,0]);mount('sample','200 g');mount('weight','100 g');
     b.info='Mỗi bên có mômen M = Fd. Kéo đối trọng bên phải dọc thanh. Thả ở một vạch sao cho thanh nằm ngang.';
     b.reset=()=>{b.value=.5;tilt(.5);b.handle=[.55,1.32,0]};
     handle(null,'Dịch quả 100 g',['weight'],(dx,dy,start)=>{
       b.value=Math.max(.5,Math.min(3,Math.round((start+dx/(host.clientWidth*.098))*2)/2));
       tilt(b.value);b.handle=[b.value*1.1,1.35,0];reading.textContent='Tay phải · '+b.value*10+' cm'
     },()=>{if(b.value===z)complete();else{b.ready=false;refresh(b.value>z?'Đối trọng quá xa trục':'Đối trọng quá gần trục')}})
   }else if(id==='gas'){
     update(0,0,0);mount('piston','Xi lanh');mount('valve','Van');mount('meter','Áp kế');
     b.reset=()=>{update(0,0,0);b.value=0;b.control=[-2.53,1.57,0];b.handle=null};
     b.button='Khóa van';b.info='Khóa van rồi kéo đầu pít-tông xuống tới '+m.opts[i]+'.';
     b.run=()=>{
       b.control=null;update(1,0,0);
       handle([-.62,4.3,0],'Ấn xuống',['piston'],(dx,dy,u)=>{
         b.value=clamp(u+dy/(host.clientHeight*.21));update(1,b.value,0);b.handle[1]=4.3-b.value*(30-10*i)*.0424;
         reading.textContent=fmt(60-(30-10*i)*b.value)+' mL'
       },()=>{if(b.value>.96){b.value=1;update(1,1,1);b.handle=null;complete()}else refresh('Nén thêm tới '+m.opts[i])});
       refresh('Van đã khóa')
     }
   }
  }



   if(!parts.length)throw Error('Empty stage '+id);
   b.reset?.();
   if(old){
    for(const j of old.order){parts[j].fixed=true;b.order.push(j)}
    b.wires=old.wires.map(w=>w.slice());redrawCables()
   }
   if(!old||old.parts.some(p=>!p.fixed))thumbnails(parts);
   parts.forEach((p,j)=>{p.wrap.visible=p.fixed;p.icon??=old?.parts[j]?.icon});
   if(parts.every(p=>p.fixed))b.assembled?.();
   if(!old||preset==='detail')home(0);
   refresh(parts.some(p=>!p.fixed)?'Kéo dụng cụ từ khay vào bàn':'Đổi điều kiện · đo lại',false)
 }
 return {build,status,command,instrumentPanel,key36:()=>model?.key36,tune(){model?.tune?.()},reference(){if(model?.scope){model.scope.reference=null;model.pinRef()}},zoom:home,guide(v){guided=v;if(model)refresh(v?'Đã bật gợi ý':'Đã tắt gợi ý',false)},
  lock(){model.locked=true;model.showScreen=false;home(0);placeUI();draw()},result(){return model.result?.slice()},
  destroy(){dead=true;stopTone();chartResize.disconnect();side.removeEventListener('input',inputScene);side.removeEventListener('change',commit36);dial.remove();cancelAnimationFrame(nextDraw);tools34.remove();clearTimeout(timer);ro.disconnect();cancelAnimationFrame(frame);clear(rig);clear(room);sun.shadow.dispose();renderer.dispose();renderer.forceContextLoss();host.replaceChildren();tray.remove()}};
}
})();

