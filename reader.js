// Ánh xạ mục lục sách -> công thức, chủ đề ôn tập và hoạt động của từng bài.
const ReaderGuide=(()=>{
 const steps=Object.fromEntries(String.raw`
601|Vì sao cùng một vũng nước mà chỗ nắng khô trước?|Nếu ánh nắng làm nước bay hơi nhanh hơn thì hai lượng nước như nhau ở nơi nắng và râm sẽ giảm khác nhau. Dự đoán này có thể kiểm chứng.|Đặt hai khay giống nhau ở các vị trí có gió gần tương đương. Đánh dấu mực ban đầu và đo sau cùng một khoảng thời gian. Gió mạnh hơn ở một khay sẽ làm kết quả khó giải thích.
602|Vì sao phải đọc nhãn trước khi mở một lọ trong phòng thực hành?|Màu và mùi không cho biết chắc chắn chất bên trong. Kí hiệu trên nhãn cho biết nguy cơ, còn hướng dẫn thao tác cho biết cần bảo vệ mắt, da và dụng cụ ra sao.|Nếu mất nhãn, giữ nguyên lọ, tránh tiếp xúc và báo giáo viên. Sau buổi thực hành, trả dụng cụ về đúng nơi và rửa tay theo hướng dẫn.
603|Tại sao phải đưa kính lúp sát trang giấy rồi dịch dần?|Khi chữ nằm gần kính hơn tiêu điểm, chùm sáng qua kính tạo ảnh ảo cùng chiều. Dịch kính ra xa một chút trong khoảng đó khiến chữ trông lớn hơn.|Nhìn đường nét của một chữ nhỏ, vừa dịch vừa giữ cho kính song song trang giấy. Dừng khi nét rõ và mắt thoải mái. Kính phóng to cả chi tiết lẫn chỗ nhòe.
604|Đang thấy mẫu vật, tại sao đổi vật kính lại mất hình?|Vật kính phóng đại mạnh cho ta quan sát một phần nhỏ hơn của tiêu bản. Chi tiết ở sát rìa trường nhìn trước đó có thể ra ngoài vùng thấy được.|Tìm mẫu ở độ phóng đại thấp, đưa phần cần xem vào chính giữa rồi chuyển vật kính theo hướng dẫn. Chỉnh nét bằng ốc vi cấp, tránh để vật kính chạm tiêu bản.
605|Có đo được chiều dài khi thước bị gãy mất vạch 0?|Một đầu vật trùng 2,0 cm, đầu kia trùng 8,4 cm. Hai số này cho biết vị trí trên thước. Chiều dài là khoảng cách giữa hai vị trí ấy.|Lấy 8,4 − 2,0 = 6,4 cm. Nếu tịnh tiến cả thước đi 1 cm, cả hai số đọc cùng thay đổi nhưng hiệu vẫn bằng 6,4 cm.
606|Làm thế nào cân riêng lượng bột trong bát?|Đặt bát rỗng lên cân được 125 g. Cả bát và bột nặng 365 g. Cân đã nhận khối lượng của cả hai vật.|Trừ khối lượng bát để được 240 g. Nếu đã bấm trừ bì khi bát rỗng ở trên cân, số hiển thị sau khi thêm bột chính là 240 g.
607|Vì sao nên bấm giờ nhiều vòng thay vì một vòng?|Thời gian phản ứng khi bấm nút có thể đáng kể so với một vòng quay ngắn. Bấm một lần cho cả loạt giúp giảm ảnh hưởng tương đối của thao tác.|Chọn một dấu trên bánh xe. Bắt đầu khi dấu qua mốc, đếm từ lần trở lại đầu tiên. Nếu 20 vòng hết 8 s thì thời gian trung bình một vòng là 0,4 s.
608|Vì sao nhiệt kế vừa đặt vào nước chưa cho kết quả đúng ngay?|Lúc đầu nhiệt kế và nước có thể khác nhiệt độ. Năng lượng truyền giữa chúng khiến số chỉ tiếp tục thay đổi.|Khi nhiệt kế gần cân bằng nhiệt với nước, số chỉ ổn định hơn. Nếu đầu đo tì vào thành bình đang nóng hơn nước thì kết quả có thể bị lệch.
640|Quả bóng bật khỏi tường có chịu lực dù gần như giữ nguyên tốc độ?|Trước khi chạm tường, bóng đi tới. Sau va chạm, bóng đi theo chiều ngược lại. Đổi hướng cũng là một biến đổi của chuyển động.|Trong khoảng thời gian tiếp xúc rất ngắn, tường ép bóng biến dạng rồi bóng bật ra. Một lực có thể đồng thời gây biến dạng và làm thay đổi chuyển động.
641|Hai mũi tên dài bằng nhau có luôn biểu diễn hai lực như nhau?|Với tỉ xích 1 cm ứng với 2 N, mũi tên 3 cm biểu diễn lực 6 N. Trên hình khác dùng tỉ xích 1 cm ứng với 5 N, mũi tên đó lại ứng với 15 N.|Đọc tỉ xích trước rồi kiểm tra điểm đặt, phương và chiều. Ngay cả hai lực có cùng độ lớn và cùng phương cũng có thể tác dụng ngược chiều.
642|Lò xo dài gấp đôi có phải chịu lực gấp đôi?|Chiều dài tự nhiên là 10 cm. Treo một quả cân, lò xo dài 12 cm nên phần giãn là 2 cm. Chỉ phần tăng thêm mới cho biết độ biến dạng.|Trong giới hạn tỉ lệ, treo hai quả cân giống nhau làm độ giãn tăng lên 4 cm. Chiều dài lúc này là 14 cm, không phải 24 cm.
643|Mang cùng một chiếc cặp lên Mặt Trăng, cân và lực kế có cho cùng kết quả cũ?|Chiếc cặp có khối lượng 3 kg ở cả hai nơi. Lực kế đo độ lớn lực cần để giữ cặp đứng yên. Gần mặt đất, lực ấy khoảng 30 N.|Trên Mặt Trăng, mỗi kilôgam chịu lực hút khoảng 1,6 N nên lực kế chỉ khoảng 4,8 N. Cân đĩa so sánh với quả cân chuẩn vẫn cho cùng khối lượng.
644|Vì sao băng chuyền có thể đưa hành lí đi mà túi không trượt?|Khi băng bắt đầu chạy, mặt băng có xu hướng trượt về trước so với đáy túi. Ma sát nghỉ kéo túi về trước để túi tăng tốc cùng băng.|Khi băng ngang chạy đều và không có lực cản đáng kể, túi có thể đi đều mà không cần lực ma sát ngang. Ma sát nghỉ điều chỉnh theo tình huống.
645|Tại sao người bơi duỗi thẳng hai tay khi lướt nước?|Nước phía trước phải dịch chuyển để nhường chỗ cho người bơi. Hình dạng thuôn gọn làm dòng nước đi vòng qua cơ thể thuận lợi hơn.|Muốn kiểm tra riêng tác dụng của hình dạng, so sánh hai tư thế ở cùng tốc độ. Nếu một lần bơi nhanh hơn, lực cản cũng có thể tăng do tốc độ.
646|Vì sao có thể làm ấm tay bằng hai cách rất khác nhau?|Ôm cốc nước ấm, tay nhận năng lượng do chênh lệch nhiệt độ. Cọ hai bàn tay, cơ bắp thực hiện công và hai bàn tay ấm lên.|Cùng một kết quả là tay nóng lên nhưng cơ chế truyền năng lượng khác nhau. Tìm vật cung cấp năng lượng là cách đầu tiên để phân biệt hai quá trình.
647|Một dây cung đã kéo căng nhưng đứng yên có năng lượng không?|Tay thực hiện công làm biến dạng cánh cung. Năng lượng được tích trữ dưới dạng thế năng đàn hồi ngay cả khi cung chưa chuyển động.|Khi buông dây, thế năng giảm và động năng của mũi tên tăng. Dây cung còn rung, phát âm và giữ lại một phần năng lượng.
648|Khi quả bóng nảy thấp dần, năng lượng đã đi đâu?|Mỗi lần va chạm, cả bóng và sàn đều biến dạng. Khi bóng phục hồi hình dạng, chỉ một phần năng lượng trở lại thành cơ năng của bóng.|Phần còn lại làm nóng bóng và sàn, tạo âm và dao động trong nền. Muốn kiểm tra bảo toàn năng lượng phải tính cả các vật xung quanh.
649|Một chiếc quạt đang chạy, phần nào được tính là hao phí?|Nếu mục đích là làm chuyển động không khí, phần làm nóng động cơ và phần phát ra âm thanh không phục vụ mục tiêu đó.|Quạt nhận 200 J, truyền 150 J cho dòng khí. Phần hao phí bằng 50 J, chiếm một phần tư năng lượng đầu vào. Mục đích sử dụng quyết định phần nào có ích.
650|Vì sao một khu điện gió vẫn cần nguồn dự phòng?|Gió được bổ sung liên tục nhờ các quá trình tự nhiên, nhưng tốc độ gió thay đổi theo thời gian. Điện năng tạo ra trong một giờ lặng gió có thể rất ít.|So sánh thời điểm phát điện với thời điểm cần dùng điện. Lưu trữ lúc dư, kết hợp nhiều nguồn hoặc thay đổi thời gian sử dụng giúp giảm thiếu hụt.
651|Đèn ít oát hơn có chắc dùng ít điện hơn trong một ngày?|Công suất cho biết mức tiêu thụ năng lượng trong mỗi đơn vị thời gian. Muốn so sánh cả ngày còn phải xét số giờ bật.|Đèn 10 W bật 6 giờ dùng 60 Wh. Đèn 15 W bật 3 giờ dùng 45 Wh. Để đánh giá hiệu quả còn phải so độ sáng và nhu cầu chiếu sáng.
652|Vì sao bóng cột cờ thay đổi cả hướng lẫn độ dài trong ngày?|Ánh sáng truyền gần như theo đường thẳng. Khi Mặt Trời ở thấp, tia đi qua đỉnh cột chạm đất ở xa chân cột hơn.|Vẽ lại bóng trên sân bằng phấn tại ba thời điểm. Bóng ngắn hơn khi Mặt Trời lên cao. Thời điểm bóng ngắn nhất có thể khác 12 giờ trên đồng hồ.
653|Vì sao trăng bán nguyệt vẫn là một quả cầu?|Ngoài lúc nguyệt thực, ánh sáng Mặt Trời chiếu lên gần một nửa bề mặt Mặt Trăng. Từ Trái Đất, ta chỉ thấy phần sáng quay về phía mình.|Khi hướng nhìn từ Trái Đất đến Mặt Trăng vuông góc với hướng đến Mặt Trời, ta thấy gần nửa đĩa trăng sáng. Các pha thông thường không do bóng Trái Đất che.
654|Mặt Trăng và Trái Đất có cùng quay quanh Mặt Trời không?|Mặt Trăng chuyển động quanh Trái Đất. Đồng thời, cả hệ Trái Đất và Mặt Trăng cùng chuyển động quanh Mặt Trời.|Đường đi phụ thuộc vật được chọn làm mốc. Xét quanh Trái Đất, Mặt Trăng là vệ tinh tự nhiên. Xét cả hệ, chuyển động của nó còn bao gồm chuyển động quanh Mặt Trời.
655|Nhìn một ngôi sao cách ta 20 năm ánh sáng là nhìn thời điểm nào?|Năm ánh sáng đo khoảng cách ánh sáng đi được trong một năm. Nếu khoảng cách là 20 năm ánh sáng, ánh sáng phải mất khoảng 20 năm để tới đây.|Ta quan sát ngôi sao như nó ở 20 năm trước. Cùng nhìn các sao trong một đêm, ta có thể đang thấy nhiều thời điểm khác nhau của vũ trụ.
701|Làm sao biết chiếc dù giấy rơi chậm do diện tích hay do khối lượng?|Hai chiếc dù khác cả kích thước lẫn tải trọng sẽ khiến việc giải thích trở nên khó khăn. Giữ tổng khối lượng hai bộ dù bằng nhau và thay đổi diện tích tán.|Thả từ cùng độ cao trong phòng lặng gió, lặp lại vài lần rồi so thời gian trung bình. Ghi lại cả lần dù không bung để phân biệt lỗi thao tác với đặc điểm mẫu.
708|Đi và về cùng quãng đường có thể lấy trung bình hai tốc độ không?|Đi 12 km với 12 km/h mất 1 giờ. Về cùng đường với 6 km/h mất 2 giờ. Người đi dành nhiều thời gian hơn cho chặng chậm.|Tổng quãng đường là 24 km trong 3 giờ nên tốc độ trung bình là 8 km/h. Trung bình cộng 9 km/h chỉ đúng khi hai khoảng thời gian bằng nhau.
709|Cổng quang điện đo tốc độ của xe bằng cách nào?|Tấm chắn dài 5 cm gắn trên xe che chùm sáng từ khi mép trước đi tới cho đến khi mép sau đi qua. Trong thời gian đó, xe đi được đúng 5 cm.|Đồng hồ hiển thị 25 ms, tức 0,025 s. Tốc độ trung bình trên đoạn ngắn là 0,05 chia 0,025 bằng 2 m/s. Tấm chắn ngắn giúp mô tả tốc độ gần vị trí cổng.
710|Một đoạn nằm ngang trên đồ thị quãng đường kể chuyện gì?|Trong 4 giây đầu, vật đi được 12 m. Hai giây sau số đo vẫn là 12 m. Đường nằm ngang cho biết quãng đường không tăng trong khoảng ấy.|Tốc độ trên đoạn đầu là 3 m/s, trên đoạn ngang bằng 0. Tính cả thời gian dừng, tốc độ trung bình sau 6 giây chỉ còn 2 m/s.
711|Vì sao phát hiện vật cản sớm lại quan trọng?|Từ lúc nhìn thấy chướng ngại đến lúc bắt đầu phanh, xe vẫn đi thêm một đoạn. Với thời gian phản ứng 1 giây, xe đi 36 km/h đã vượt thêm 10 m.|Ở 72 km/h, chỉ riêng đoạn phản ứng đã dài 20 m. Quãng đường dừng còn gồm đoạn phanh và phụ thuộc điều kiện mặt đường.
712|Tiếng chuông truyền qua phòng có mang không khí từ chuông đến tai không?|Mặt chuông rung, liên tiếp nén và làm giãn lớp không khí sát nó. Các lớp khí kế tiếp tương tác với nhau và truyền đi biến đổi áp suất.|Phân tử khí dao động quanh vị trí trung bình trong mô hình sóng âm nhỏ. Một xung âm có thể đi rất xa trong khi mỗi phần tử chỉ dịch chuyển một đoạn rất nhỏ.
713|Cùng gảy một dây đàn, làm sao tăng độ to mà gần như giữ nguyên độ cao?|Khi giữ nguyên chiều dài và độ căng dây, gảy mạnh hơn một chút làm biên độ dao động tăng. Với dao động nhỏ, tần số cơ bản gần như giữ nguyên.|Muốn tăng độ cao, có thể bấm phím để rút ngắn đoạn dây rung. Trên đồ thị, so độ cao đỉnh để xét biên độ và so khoảng thời gian giữa hai đỉnh để xét chu kì.
714|Vì sao phòng trống thường nghe vang hơn phòng có rèm?|Tường và sàn cứng phản xạ âm tốt. Nhiều âm phản xạ chồng lên âm trực tiếp làm lời nói kéo dài, khó nghe rõ.|Rèm dày và vật liệu xốp hấp thụ một phần năng lượng âm. Nếu nghe riêng một tiếng vọng sau 0,2 s với tốc độ âm 340 m/s, mặt phản xạ cách khoảng 34 m.
715|Vì sao đưa tay lại gần đèn thì bóng trên tường lớn lên?|Với nguồn sáng nhỏ, hai tia đi sát mép bàn tay tiếp tục tách xa nhau tới màn. Đưa tay về phía nguồn làm góc giữa chúng lớn hơn.|Giữ nguồn cách màn 1 m. Nếu vật phẳng song song màn và nằm giữa quãng đường, bóng rộng khoảng gấp đôi vật. Nguồn rộng còn làm mép bóng bị nhòe.
716|Xoay gương một góc nhỏ, tia phản xạ quay bao nhiêu?|Giữ tia tới cố định. Khi gương quay 10° trong mặt phẳng tới, pháp tuyến cũng quay 10°. Pháp tuyến luôn chia đôi góc giữa hướng nhìn về nguồn và tia phản xạ.|Tia phản xạ quay 20° trong trường hợp này. Khi làm bài, đo cả góc tới và góc phản xạ từ pháp tuyến, không đo từ mặt gương.
717|Cần gương cao bao nhiêu để nhìn thấy toàn thân?|Tia từ đỉnh đầu phản xạ tới mắt tại điểm có độ cao bằng trung bình độ cao của mắt và đỉnh đầu. Tia từ bàn chân tới mắt cũng tuân theo quy luật đó.|Hiệu hai độ cao bằng nửa chiều cao người. Với người cao 1,6 m, gương phẳng đứng cao 0,8 m có thể đủ nếu đặt đúng vị trí.
718|Cắt đôi nam châm có tách riêng được cực Bắc và cực Nam không?|Mỗi đoạn của một thanh nam châm vẫn có hai cực. Ở hai mặt cắt xuất hiện hai cực mới khác tên.|Ghép lại theo đúng vị trí ban đầu, các cực ở chỗ nối hút nhau. Có thể kiểm tra lập luận bằng cách quan sát hai thanh nam châm nhỏ ghép nối tiếp, không cần cắt nam châm.
719|Vì sao hai đường sức từ không thể cắt nhau tại nơi từ trường khác không?|Kim nam châm thử rất nhỏ tại một điểm cân bằng theo một hướng xác định. Tiếp tuyến đường sức tại đó phải cùng hướng với từ trường.|Nếu hai đường sức cắt nhau với hai tiếp tuyến khác nhau, kim phải chỉ hai hướng cùng lúc. Vì vậy đường sức chỉ là cách biểu diễn trường, không phải sợi vật chất.
720|Điều gì làm một nam châm điện hút được nhiều kẹp giấy hơn?|Với cùng lõi sắt non và cùng chiều dài cuộn, tăng số vòng dây trong khi giữ cường độ dòng điện có thể làm từ trường mạnh hơn.|Nếu chỉ thay cuộn dây mà giữ nguyên nguồn, điện trở cũng có thể thay đổi. Khi so sánh kết quả, cần ghi cả cường độ dòng điện qua từng cuộn.
801|Trên một bóng đèn có ghi 6 V và 3 W. Hai con số cho biết gì?|6 V là hiệu điện thế định mức giữa hai đầu đèn. 3 W cho biết công suất đèn tiêu thụ khi hoạt động đúng định mức.|Muốn kiểm tra điện áp, dùng vôn kế mắc song song với đèn. Một vôn kế có giới hạn đo 3 V sẽ không phù hợp để đọc 6 V.
813|Hai miếng kim loại cùng chất, miếng nặng hơn có đặc hơn không?|Một mẫu có khối lượng 54 g và thể tích 20 cm³. Mẫu còn lại nặng 81 g và chiếm 30 cm³. Cả hai đều có 2,7 g trong mỗi cm³.|Tỉ số khối lượng trên thể tích giữ nguyên với các mẫu đặc, đồng nhất, cùng điều kiện. Nếu bên trong có khoang rỗng thì cần phân biệt khối lượng riêng của vật liệu với giá trị trung bình của vật.
814|Bọt khí bám vào viên đá làm kết quả đo lệch về phía nào?|Mực nước tăng từ 50 mL lên 72 mL. Nếu bọt khí chiếm 2 mL thì thể tích đá thực chỉ là 20 cm³ vì cả đá và bọt khí đều chiếm chỗ.|Với viên đá 54 g, tính nhầm theo 22 cm³ cho khoảng 2,45 g/cm³ thay vì 2,70 g/cm³. Thể tích đo lớn quá khiến khối lượng riêng tính ra nhỏ quá.
815|Vì sao đeo ba lô quai rộng ít đau vai hơn?|Giả sử lực ép lên một vai là 40 N. Quai hẹp tì trên 20 cm², tức 0,002 m², tạo áp suất trung bình 20 000 Pa.|Đổi sang quai rộng gấp đôi diện tích tiếp xúc, áp suất giảm còn 10 000 Pa. Trọng lượng ba lô vẫn như cũ nhưng lực được phân bố rộng hơn.
816|Hai bình khác hình dạng, đáy bình nào chịu áp suất lớn hơn?|Cùng chất lỏng đứng yên, cùng độ sâu và cùng áp suất mặt thoáng thì áp suất tại hai đáy bằng nhau. Trọng lượng của cả khối nước có thể rất khác.|Lực ép lên đáy phẳng còn phụ thuộc diện tích đáy. Nếu đáy thứ hai rộng gấp đôi thì cùng một áp suất tạo lực ép lớn gấp đôi.
817|Một con tàu thép nặng hàng nghìn tấn nổi nhờ đâu?|Vỏ tàu rỗng cho phép tàu chiếm chỗ một lượng nước rất lớn. Khi tàu nổi cân bằng, trọng lượng lượng nước bị chiếm chỗ bằng trọng lượng toàn tàu.|Thêm 100 kg hàng làm tàu chìm sâu hơn để chiếm thêm khoảng 0,1 m³ nước ngọt. Khi tàu nổi, chỉ thể tích phần chìm tham gia tính lực đẩy.
818|Vì sao đẩy sát bản lề rất khó mở cửa?|Đẩy vuông góc mặt cửa với lực 10 N, cách trục 0,8 m, moment là 8 N·m. Dời điểm đẩy về 0,2 m thì moment còn 2 N·m.|Đổi hướng đẩy sao cho giá của lực đi qua trục, cánh tay đòn bằng 0. Khi ấy lực dù lớn cũng không tạo moment đối với trục này.
819|Dùng đòn bẩy có giúp tiết kiệm cả lực lẫn quãng đường không?|Một đầu cách điểm tựa 60 cm, đầu kia cách 15 cm. Khi các lực vuông góc với thanh, một lực 20 N ở đầu dài có thể cân bằng tải 80 N ở đầu ngắn.|Hai đầu cùng quay một góc nên đầu dài đi quãng đường gấp bốn lần. Được lợi về lực thì thiệt về đường đi trong mô hình đòn bẩy lí tưởng.
820|Tại sao thước nhựa đã cọ xát hút cả giấy trung hòa điện?|Điện trường của thước làm các điện tích trong mẩu giấy phân bố lại một chút. Phía gần thước mang phần điện tích trái dấu với thước.|Phần gần chịu lực hút mạnh hơn lực đẩy ở phần xa. Tổng điện tích của giấy ban đầu vẫn bằng 0. Hiện tượng này gọi là phân cực điện.
821|Vì sao đèn có thể sáng rất nhanh dù electron trôi chậm?|Dây dẫn đã có sẵn các electron tự do. Khi khép kín mạch, sự thay đổi điện trường lan truyền dọc theo mạch và tác dụng lên các electron tại nhiều vị trí.|Đèn không cần đợi một electron cụ thể đi hết dây từ pin. Phân biệt tốc độ lan truyền tín hiệu với tốc độ trôi trung bình của hạt tải điện.
822|Có thể nhận ra hai đèn mắc song song dù sơ đồ vẽ khác nhau không?|Đánh dấu hai nút ở hai đầu đèn thứ nhất. Lần theo các đoạn dây dẫn lí tưởng liên tục cho tới hai đầu đèn thứ hai.|Nếu hai đầu đèn thứ hai cũng nối với đúng cặp nút ấy, chúng mắc song song. Vị trí trên trang giấy hay hình dạng dây nối không quyết định kiểu mắc.
823|Bằng cách nào chuông điện tạo ra tiếng kêu lặp đi lặp lại?|Dòng điện qua cuộn dây tạo nam châm điện, hút cần gõ đập vào chuông. Chuyển động này đồng thời làm hở tiếp điểm của kiểu chuông tự ngắt.|Dòng ngừng, lực hút giảm, lò xo kéo cần về và đóng tiếp điểm. Chu trình lặp lại, biến điện năng thành chuyển động rồi thành âm thanh.
824|Đèn có dùng hết dòng điện đi qua nó không?|Trong mạch nối tiếp ổn định, cùng một lượng điện tích đi qua các tiết diện dây trong cùng thời gian. Ampe kế ở hai phía của đèn chỉ cùng giá trị.|Đèn nhận năng lượng điện và chuyển thành ánh sáng, nhiệt. Đại lượng đặc trưng cho năng lượng trao đổi trên một đơn vị điện tích là hiệu điện thế.
825|Vì sao không thể đổi chỗ ampe kế và vôn kế trong sơ đồ?|Ampe kế có điện trở rất nhỏ để dòng qua nhánh ít bị thay đổi. Vôn kế có điện trở rất lớn để dòng rẽ qua đồng hồ rất nhỏ.|Nếu mắc vôn kế nối tiếp, dòng trong nhánh gần như bằng 0. Mắc trực tiếp ampe kế vào hai cực nguồn có thể gây đoản mạch. Chỉ khảo sát tình huống sai trên sơ đồ.
826|Cốc nước và cả bể nước cùng 25 °C có cùng năng lượng nhiệt không?|Nhiệt độ liên quan đến mức chuyển động nhiệt trung bình của phân tử. Năng lượng nhiệt còn phụ thuộc số lượng phân tử tham gia.|Cùng là nước lỏng ở 25 °C, bể chứa nhiều phân tử hơn nên có tổng động năng nhiệt lớn hơn. Đưa hai phần nước cùng nhiệt độ tiếp xúc không gây trao đổi nhiệt ròng.
827|Làm sao tách phần năng lượng nhận trong đúng một phút?|Ghi số chỉ joulemeter ngay khi bắt đầu và sau 60 giây. Lấy số sau trừ số trước để loại phần năng lượng thiết bị đã ghi từ trước.|Nếu đồng hồ tăng từ 180 J lên 1380 J, điện năng nhận là 1200 J. Trung bình mỗi giây thiết bị nhận 20 J, tức công suất trung bình 20 W.
828|Bình giữ nhiệt hạn chế những đường truyền nhiệt nào?|Khoảng gần chân không giữa hai lớp vỏ làm giảm dẫn nhiệt qua khí và ngăn dòng đối lưu. Bề mặt phản xạ làm giảm trao đổi bằng bức xạ.|Miệng bình và nắp vẫn là đường dẫn nhiệt. Đậy nắp còn hạn chế không khí nóng thoát ra và giảm lượng nước bay hơi mang theo năng lượng.
829|Lỗ tròn trên tấm kim loại nở ra hay co lại khi tấm nóng lên?|Hãy tưởng tượng lấp lỗ bằng một đĩa cùng kim loại, vừa khít. Khi tăng nhiệt độ đều và để tấm nở tự do, mọi chiều dài đều tăng theo cùng tỉ lệ gần đúng.|Đường kính đĩa tưởng tượng tăng, vì vậy đường kính lỗ cũng tăng. Quy luật này giúp giải thích cách lắp vòng kim loại vào trục bằng sự nở vì nhiệt.
901|Một đồ thị cần gì để bạn khác đọc lại được phép đo?|Trục ngang thường ghi đại lượng được chủ động thay đổi, trục đứng ghi kết quả. Gắn đơn vị, chọn tỉ lệ đều và giữ các điểm đo riêng biệt.|Khi dự đoán quan hệ tuyến tính, kẻ đường xu hướng qua vùng điểm đo. Không ép đường đi qua gốc nếu mô hình hoặc sai số điểm 0 chưa cho phép.
902|Tăng tốc độ hay tăng khối lượng làm động năng thay đổi mạnh hơn?|Xe 2 kg chạy 3 m/s có động năng 9 J. Gấp đôi khối lượng và giữ tốc độ cho 18 J, còn gấp đôi tốc độ và giữ khối lượng cho 36 J.|Động năng tỉ lệ với bình phương tốc độ. Đổi chiều chuyển động mà giữ nguyên độ lớn vận tốc thì động năng vẫn như cũ.
903|Hai viên bi lăn xuống hai máng khác nhau có đến đáy nhanh như nhau?|Xét hai vật trượt không ma sát từ nghỉ, cùng độ cao. Độ giảm thế năng chuyển thành động năng nên tốc độ ở đáy bằng nhau, dù hình dạng máng khác nhau.|Thời gian đi có thể khác do chiều dài đường và tốc độ dọc đường khác. Nếu bi thực sự lăn, một phần năng lượng còn nằm trong chuyển động quay.
904|Cùng chuyển một thùng hàng lên tầng hai, ai có công suất lớn hơn?|Hai người nâng cùng thùng nặng 100 N lên cao 3 m với tốc độ đầu và cuối như nhau. Công có ích của mỗi người là 300 J.|Người làm trong 6 s có công suất có ích trung bình 50 W. Người làm trong 10 s chỉ đạt 30 W. Công bằng nhau vẫn có thể đi kèm công suất khác nhau.
905|Vì sao đáy bể trông nông hơn thực tế?|Ánh sáng từ đáy bể truyền ra không khí bị khúc xạ xa pháp tuyến. Mắt kéo dài các tia ló theo đường thẳng nên thấy ảnh ở gần mặt nước hơn.|Khi nhìn gần vuông góc từ không khí, độ sâu biểu kiến xấp xỉ độ sâu thật chia chiết suất nước. Đáy sâu 1,2 m trông như ở khoảng 0,9 m.
906|Tại sao sợi quang giữ được ánh sáng trong lõi?|Lõi có chiết suất lớn hơn lớp vỏ. Tia trong lõi tới mặt phân cách với góc lớn hơn góc tới hạn sẽ phản xạ toàn phần trở lại lõi.|Góc được tính từ pháp tuyến tại mỗi điểm tới. Nếu uốn quá gắt, một số tia không còn thỏa điều kiện nên năng lượng truyền đi bị giảm.
907|Vì sao một vật đỏ có thể trông gần như đen dưới đèn xanh?|Vật đỏ dưới ánh sáng trắng phản xạ mạnh thành phần đỏ và hấp thụ nhiều thành phần khác. Nguồn xanh đơn sắc không cung cấp ánh sáng đỏ để phản xạ.|Nếu vật cũng hấp thụ mạnh màu xanh chiếu tới thì có rất ít ánh sáng tới mắt. Màu quan sát được phụ thuộc cả vật lẫn nguồn chiếu.
908|Che nửa kính hội tụ thì mất nửa ảnh hay cả ảnh mờ đi?|Mỗi điểm của vật gửi nhiều tia đến các phần khác nhau của thấu kính. Phần kính còn hở vẫn có thể hội tụ một số tia từ mỗi điểm thành điểm ảnh tương ứng.|Nếu màn đang hứng rõ toàn ảnh và các chùm sáng chưa bị chắn hết, ta vẫn thấy cả ảnh nhưng tối hơn. Hai tia đặc biệt chỉ dùng để dựng hình.
909|Vì sao khoảng cách vật đến màn bằng bốn lần tiêu cự khi ảnh bằng vật?|Ảnh thật lớn bằng vật cho biết khoảng cách từ vật và từ ảnh đến kính bằng nhau. Trong mô hình kính mỏng, mỗi khoảng đó bằng hai lần tiêu cự.|Đo từ vật đến màn được 80 cm thì tiêu cự bằng 20 cm. Nên đo lặp lại sau mỗi lần căn tâm và chỉnh nét để kiểm tra độ ổn định.
910|Kính ghi 5× có tiêu cự dài hơn hay ngắn hơn kính 2,5×?|Với quy ước khoảng nhìn rõ gần nhất 25 cm và ngắm chừng ở vô cực, bội giác bằng 25 chia tiêu cự tính theo cm.|Hai tiêu cự lần lượt là 5 cm và 10 cm. Kính có bội giác lớn hơn đòi hỏi đặt vật gần kính hơn để quan sát ảnh ảo rõ.
911|Vì sao dây dài và mảnh hơn có điện trở lớn hơn?|Với cùng vật liệu và nhiệt độ, mỗi đoạn dây nối thêm làm điện trở tăng. Tiết diện lớn tạo thêm đường dẫn song song cho các hạt tải điện.|Kéo dây dài gấp đôi và giữ nguyên thể tích làm tiết diện giảm một nửa. Nếu điện trở suất không đổi, điện trở mới gấp bốn lần.
912|Mắc thêm một nhánh điện trở có làm nguồn cấp ít dòng hơn?|Với nguồn giữ 12 V, một điện trở 6 Ω nhận dòng 2 A. Thêm một điện trở 3 Ω song song tạo thêm dòng 4 A qua nhánh mới.|Dòng mạch chính tăng lên 6 A và điện trở tương đương chỉ còn 2 Ω. Dòng qua nhánh 6 Ω vẫn là 2 A vì điện áp ở hai đầu nhánh giữ nguyên.
913|Tại sao hóa đơn điện dùng kWh trong khi nhãn máy dùng W?|W là đơn vị công suất, còn kWh là đơn vị năng lượng. Một máy 800 W chạy liên tục 15 phút ở công suất đó dùng 0,8 × 0,25 = 0,2 kWh.|Nếu mỗi ngày dùng một lần trong 30 ngày, máy tiêu thụ 6 kWh. Với máy tự ngắt, cần tính theo thời gian thực chạy hoặc công suất trung bình.
914|Đặt nam châm rất mạnh cạnh cuộn dây có đủ để đèn sáng liên tục?|Dòng cảm ứng phụ thuộc sự biến thiên từ thông. Nam châm mạnh đặt cố định trước cuộn dây đứng yên có thể tạo từ thông lớn nhưng không đổi.|Nếu đưa nam châm qua cùng một đoạn nhanh hơn thì độ biến thiên từ thông trong mỗi giây lớn hơn. Đảo chiều chuyển động làm đổi chiều dòng cảm ứng.
915|Đèn sợi đốt có tắt hoàn toàn mỗi khi dòng xoay chiều qua 0?|Với điện lưới hình sin 50 Hz, trong mỗi giây dòng qua 0 một trăm lần. Công suất tức thời của dây tóc bằng 0 ở những thời điểm đó.|Nhiệt độ dây tóc không thể giảm ngay về nhiệt độ phòng vì dây còn nội năng. Ánh sáng có thể dao động nhưng không tắt hẳn theo từng lần qua 0.
916|Vì sao than đá được xem là nguồn tích trữ năng lượng Mặt Trời từ xa xưa?|Thực vật từng dùng năng lượng ánh sáng để tạo chất hữu cơ. Một phần vật chất bị chôn vùi và biến đổi qua thời gian địa chất thành than.|Đốt than giải phóng năng lượng hóa học. Quá trình hình thành chậm hơn rất nhiều so với tốc độ khai thác nên nguồn này được xếp vào nhóm không tái tạo.
917|Hai nhà máy có cùng công suất lắp đặt có tạo ra cùng sản lượng điện không?|Công suất ghi trên thiết bị mô tả khả năng phát trong điều kiện nhất định. Sản lượng còn phụ thuộc gió, nắng, dòng nước và thời gian vận hành.|Một hệ 2 kW hoạt động tương đương 4 giờ ở công suất cực đại sẽ phát 8 kWh. Nếu chỉ đạt 2 giờ tương đương, sản lượng giảm một nửa.
1001|Khi nào có thể bỏ qua sức cản không khí?|Một mô hình tốt phải nêu được dự đoán có thể đo. Nếu coi hai vật chỉ chịu trọng lực, chúng rơi cùng gia tốc ở cùng nơi, bất kể khối lượng.|So sánh một tờ giấy phẳng với chính nó khi vò tròn. Sai khác lớn cho thấy hình dạng có vai trò và cần bổ sung lực cản vào mô hình.|Luôn ghi phạm vi áp dụng cùng kết luận. Mô hình rơi tự do phù hợp hơn với vật đặc, gọn và ở tốc độ chưa quá lớn trong không khí.
1002|Vì sao cần kiểm tra cả giới hạn đo và cổng cắm trước giờ thực hành?|Trên đồng hồ đa năng, cùng một dây đo nhưng cổng đo dòng và cổng đo điện áp nối tới các phần mạch khác nhau.|Đọc đúng đại lượng, loại dòng điện, đơn vị và khoảng giá trị dự kiến trên sơ đồ. Đối chiếu với dụng cụ đã chọn khi chưa cấp điện.|Nhờ giáo viên kiểm tra mạch trước khi vận hành. Khi phát hiện bất thường, dừng thao tác và báo người phụ trách.
1003|Đo lặp lại nhiều lần có loại bỏ được mọi sai số?|Ba lần đo cho 20,1 cm, 20,2 cm và 20,3 cm. Trung bình là 20,2 cm. Độ lệch tuyệt đối trung bình bằng $(0{,}1+0+0{,}1)/3$ cm.|Nếu cả ba lần đều đặt sai mốc 0, kết quả trung bình cũng lệch. Đó là sai số hệ thống, cần kiểm tra dụng cụ và phương pháp.|Nếu sai số dụng cụ lấy bằng 0,05 cm, cộng vào độ lệch trung bình được gần 0,12 cm. Có thể ghi $(20{,}20\pm0{,}12)$ cm khi giữ hai chữ số có nghĩa của sai số.
1004|Đi hết một vòng sân, tại sao đồng hồ vẫn ghi quãng đường dù độ dịch chuyển bằng 0?|Đường đi là tập hợp các vị trí đã qua. Vectơ độ dịch chuyển chỉ nối vị trí đầu tới vị trí cuối, không chứa thông tin về các khúc quanh.|Trên đường thẳng, đi 80 m về đông rồi 30 m về tây cho quãng đường 110 m và độ dịch chuyển 50 m về đông.|Độ lớn độ dịch chuyển không vượt quá quãng đường. Chúng bằng nhau nếu vật đi thẳng và không đổi chiều.
1005|Thuyền hướng mũi vuông góc với bờ có sang đúng điểm đối diện không?|Chọn trục ngang sông và trục dọc dòng. Vận tốc thuyền so với nước là 4 m/s ngang sông, vận tốc nước so với bờ là 3 m/s dọc sông.|Tốc độ so với bờ bằng $\sqrt{4^2+3^2}=5$ m/s. Qua sông rộng 80 m vẫn mất $80/4=20$ s vì thành phần ngang là 4 m/s.|Trong 20 s, thuyền trôi 60 m. Muốn cập đúng điểm đối diện, thuyền cần có thành phần vận tốc ngược dòng triệt tiêu vận tốc nước.
1006|Đặt hai cổng quang xa nhau hay dùng một tấm chắn ngắn?|Hai cổng cách nhau 60 cm ghi khoảng thời gian 0,3 s. Kết quả 2 m/s là tốc độ trung bình trên cả đoạn đường.|Một tấm chắn 2 cm đi qua một cổng trong 0,008 s cho 2,5 m/s gần vị trí cổng. Hai kết quả có thể cùng đúng nếu xe nhanh dần.|Tấm chắn quá ngắn khiến sai số tương đối của thời gian tăng. Độ phân giải của đồng hồ giới hạn độ ngắn có ích của đoạn đo.
1007|Đồ thị độ dịch chuyển cắt trục thời gian có phải xe đổi chiều?|Đồ thị đi từ điểm $(0\,\mathrm s,12\,\mathrm m)$ tới $(6\,\mathrm s,-6\,\mathrm m)$. Độ dốc của đường thẳng là $(-6-12)/6=-3$ m/s.|Sau 4 s, xe qua vị trí mốc. Độ dốc vẫn âm ở hai phía thời điểm ấy nên xe vẫn đi theo chiều âm.|Dấu của tọa độ cho biết phía của vật so với mốc. Dấu của độ dốc mới cho biết chiều chuyển động.
1008|Gia tốc âm có nhất thiết làm xe chậm đi?|Chọn chiều dương sang phải. Một xe có $v_0=-2$ m/s và $a=-2$ m/s². Sau 3 s, $v=-8$ m/s nên tốc độ tăng từ 2 lên 8 m/s.|Trong chuyển động thẳng, khi $av>0$ thì tốc độ tăng. Khi $av<0$ thì tốc độ giảm. Tại thời điểm vận tốc bằng 0, cần xét hai phía của thời điểm đó.|Đổi chiều dương làm cả hai giá trị đại số đổi dấu, nhưng kết luận nhanh dần hay chậm dần vẫn như cũ.
1009|Làm sao tính quãng đường phanh khi đề không cho thời gian?|Xe chạy 20 m/s, gia tốc không đổi −4 m/s². Xác định trạng thái cuối ở lúc xe vừa dừng, $v=0$.|Dùng $v^2-v_0^2=2ad$ suy ra $d=(0-400)/(-8)=50$ m. Thời gian dừng là $0-20$ chia cho $-4$, bằng 5 s.|Kiểm tra bằng diện tích tam giác dưới đồ thị vận tốc theo thời gian. Sau giây thứ 5 không được kéo dài mô hình phanh này để kết luận xe tự lùi.
1010|Vật rơi trong giây thứ ba đi được bao nhiêu mét?|Với vật thả từ nghỉ và $g=10$ m/s², chiều rơi dương, quãng đường sau $t$ giây là $5t^2$ mét.|Sau 3 s vật đi 45 m, sau 2 s đi 20 m. Hiệu 25 m mới là quãng đường trong giây thứ ba nếu vật chưa chạm đất.|Trong những giây liên tiếp kể từ lúc thả, quãng đường tỉ lệ với 1, 3, 5, 7… Đây là dấu hiệu của gia tốc không đổi và vận tốc đầu bằng 0.
1011|Vì sao vẽ độ cao theo bình phương thời gian rơi?|Từ $h=gt^2/2$, đặt trục ngang là $t^2$ và trục đứng là $h$. Ta dự đoán một đường thẳng có hệ số góc bằng $g/2$.|Hai điểm trên đường xu hướng là $(0{,}04\,\mathrm{s^2},0{,}196\,\mathrm m)$ và $(0{,}16\,\mathrm{s^2},0{,}784\,\mathrm m)$. Độ dốc là 4,9 m/s².|Nhân đôi được $g=9{,}8$ m/s². Nếu đường lệch gốc rõ rệt, kiểm tra mốc đo độ cao, tốc độ ban đầu và độ trễ bộ đo.
1012|Một viên bi ném ngang có chạm đất muộn hơn viên thả rơi cùng độ cao?|Bỏ qua sức cản. Hai viên cùng có vận tốc đầu theo phương đứng bằng 0 nên quy luật rơi theo phương ấy giống nhau.|Từ độ cao 20 m với $g=10$ m/s², thời gian rơi bằng $\sqrt{2h/g}=2$ s. Vận tốc ngang 6 m/s cho tầm xa 12 m.|Ngay trước khi chạm đất, hai thành phần tốc độ của viên ném là 6 và 20 m/s. Tốc độ toàn phần là $\sqrt{436}$ m/s, lớn hơn của viên thả.
1013|Hai người kéo cùng lực, tại sao dây càng dang rộng càng khó kéo thùng?|Hai lực cùng độ lớn $F$ hợp góc $\alpha$. Chiếu lên phân giác, mỗi lực đóng góp $F\cos(\alpha/2)$. Hai thành phần vuông góc triệt tiêu.|Với mỗi lực 100 N và góc 120°, hợp lực bằng $2\cdot100\cos60^\circ=100$ N, chỉ bằng một lực thành phần.|Khi góc chạy từ 0° đến 180°, hợp lực giảm từ 200 N về 0. Với hai lực bất kì, độ lớn hợp lực nằm giữa hiệu tuyệt đối và tổng hai độ lớn.
1014|Vì sao hành khách chúi về trước khi xe phanh?|Ngay trước khi phanh, hành khách chuyển động cùng vận tốc với xe so với đường. Khi xe giảm tốc, phần cơ thể chưa chịu lực hãm đủ lớn có xu hướng giữ vận tốc cũ.|Trong hệ quy chiếu gắn với đường, không cần thêm một lực đẩy về trước để giải thích. Dây đai tác dụng lực làm người giảm tốc cùng xe.|Định luật I được phát biểu trong hệ quy chiếu quán tính. Hệ gắn với xe đang phanh có gia tốc so với mặt đường.
1015|Cùng một lực kéo, xe chở hàng có gia tốc thế nào?|Chọn xe và hàng làm một hệ. Với lực kéo 30 N, lực cản 6 N và khối lượng 12 kg, hợp lực ngang bằng 24 N.|Gia tốc bằng $24/12=2$ m/s². Nếu tăng khối lượng lên 24 kg và bằng cách nào đó giữ hợp lực ở 24 N, gia tốc chỉ còn 1 m/s².|Trong thực tế lực cản có thể thay đổi khi thêm hàng. Cần so sánh hợp lực trên toàn hệ, không chỉ so lực do người kéo.
1016|Nếu hai người trượt băng đẩy nhau bằng hai lực bằng nhau thì vì sao đi nhanh khác nhau?|Hai lực tương tác đặt lên hai người khác nhau, cùng tồn tại trong một khoảng thời gian và ngược chiều. Mỗi người có phương trình chuyển động riêng.|Với cùng độ lớn lực 60 N, người 40 kg có gia tốc 1,5 m/s², người 60 kg có gia tốc 1 m/s² nếu bỏ qua lực ngang khác.|Xét cả hệ, hai nội lực triệt tiêu khi cộng vectơ. Xét riêng từng người, không đưa lực người ấy tác dụng lên người kia vào sơ đồ lực.
1017|Khi thang máy đi lên, lực căng dây treo vật có luôn lớn hơn trọng lượng?|Chiều dương hướng lên. Vật 2 kg treo đứng yên so với cabin chịu lực căng và trọng lực. Phương trình là $T-mg=ma$.|Lấy $g=10$ m/s². Đi lên nhanh dần với gia tốc 2 m/s² cho $T=24$ N. Đi lên đều cho 20 N.|Nếu xe vẫn đi lên nhưng chậm dần với gia tốc hướng xuống độ lớn 2 m/s², dây chỉ căng 16 N. Lực căng phụ thuộc gia tốc.
1018|Kéo chếch lên có làm thay đổi lực ma sát trượt?|Trên mặt ngang không có gia tốc đứng, lực kéo $F$ chếch lên góc $\theta$ làm phản lực còn $N=mg-F\sin\theta$ khi vật vẫn tiếp xúc mặt.|Với $mg=50$ N, $F=20$ N, góc 30°, ta có $N=40$ N. Hệ số ma sát trượt 0,2 cho lực ma sát 8 N.|Kéo chếch cũng làm thành phần ngang còn $F\cos\theta$. Cần xét cả hai tác dụng trước khi kết luận về gia tốc.
1019|Vì sao bung dù có thể làm người đang rơi chậm lại?|Lực cản tác dụng ngược vận tốc tương đối với không khí. Bung dù làm tăng diện tích chắn gió và thay đổi hình dạng, khiến lực cản tăng mạnh ngay lúc đầu.|Nếu tổng lực hướng lên trong khi người còn đi xuống thì tốc độ giảm. Khi tốc độ giảm, lực cản cũng giảm cho tới lúc cân bằng mới.|Lực nâng là thành phần lực khí động vuông góc dòng khí tương đối. Cánh máy bay và dù có thể chịu cả lực nâng lẫn lực cản.
1020|Làm sao tách trọng lực trên mặt phẳng nghiêng?|Chọn trục dọc dốc chiều dương xuống và trục vuông góc mặt. Thành phần dọc dốc là $mg\sin\alpha$, thành phần ép vào mặt là $mg\cos\alpha$.|Vật trượt xuống chịu ma sát hướng lên, không chịu lực ngoài khác nên $a=g(\sin\alpha-\mu\cos\alpha)$.|Với góc 30°, hệ số trượt 0,2 và $g=10$ m/s², gia tốc xấp xỉ 3,27 m/s². Nếu vật ban đầu đứng yên phải kiểm tra điều kiện thắng ma sát nghỉ.
1021|Hợp lực bằng 0, thanh có thể vẫn quay nhanh dần không?|Hai lực song song, ngược chiều, cùng độ lớn 15 N nhưng giá cách nhau 0,4 m tạo ngẫu lực. Tổng lực bằng 0, moment ngẫu lực bằng 6 N·m.|Moment hai lực có cùng chiều quay. Một vật rắn tự do ban đầu đứng yên cần cả tổng lực và tổng moment bằng 0 để cân bằng.|Tính moment từng lực quanh một trục thuận tiện. Chọn trục qua điểm đặt lực chưa biết thường giúp loại lực ấy khỏi phương trình moment.
1022|Thay hai lực bằng một lực duy nhất, làm sao biết thay đúng?|Đánh dấu vị trí vòng nối khi chịu hai lực kéo và lực đàn hồi của dây. Ghi chiều và độ lớn của từng lực theo cùng tỉ xích.|Thay hai lực kéo bằng một lực kéo đưa vòng về đúng vị trí cũ. Khi dây đàn hồi trở lại trạng thái cũ, lực thay thế cân bằng với cùng một lực đàn hồi.|So vectơ thay thế với đường chéo hình bình hành. Sai khác có thể do lực kế chưa chỉnh 0 hoặc do đọc góc không đúng phương dây.
1023|Tại sao xách cặp đi ngang mà lực nâng không sinh công lên cặp?|Xét cặp chuyển động thẳng đều theo phương ngang ở độ cao không đổi. Lực tay nâng cặp thẳng đứng nên góc giữa lực và dịch chuyển là 90°.|Công lực nâng bằng $Fs\cos90^\circ=0$. Nếu nâng cặp 30 N từ mặt đất lên 1 m với tốc độ đầu và cuối bằng nhau, công lực nâng là 30 J.|Cơ bắp vẫn cần năng lượng sinh học để duy trì tư thế. Phải xác định rõ công của lực nào lên vật nào.
1024|Vì sao xe cần số thấp khi lên dốc?|Với lực kéo cùng chiều vận tốc, công suất cơ tại bánh xe bằng $Fv$. Ở cùng công suất, tốc độ thấp tương ứng lực kéo lớn hơn.|Nếu bánh xe nhận 12 kW, khi chạy 10 m/s lực kéo lí tưởng là 1200 N. Ở 4 m/s có thể đạt 3000 N trong cùng mô hình.|Không kéo công thức $F=P/v$ tới lúc đứng yên. Khi đó còn phải xét giới hạn moment động cơ, tỉ số truyền và độ bám.
1025|Có thể chọn thế năng tại mặt đất khác 0 không?|Vật 2 kg rơi từ độ cao 5 m xuống 2 m, lấy $g=10$ m/s². Chọn mốc ở đất, thế năng giảm từ 100 J còn 40 J.|Đổi mốc lên độ cao 2 m, hai giá trị thành 60 J và 0 J. Hiệu trước trừ sau vẫn bằng 60 J, đúng bằng công trọng lực.|Nếu chỉ có trọng lực sinh công, động năng tăng 60 J. Đổi mốc thế năng không làm thay đổi dự đoán về tốc độ.
1026|Viên bi có đủ năng lượng để lên đỉnh dốc bên kia không?|Vật trượt không ma sát từ nghỉ ở độ cao 3 m. Lấy $g=10$ m/s². Ở độ cao 1 m, mỗi kilôgam mất 20 J thế năng.|Bảo toàn cơ năng cho $v=\sqrt{2g(3-1)}=\sqrt{40}$ m/s. Điểm cao nhất phía kia có thể đạt 3 m nếu vật luôn theo đường trượt.|Nếu chỉ còn lên được 2,5 m rồi dừng, cơ năng đã giảm 5 J trên mỗi kilôgam. Phần giảm chuyển sang các dạng năng lượng khác.
1027|Hai máy nối tiếp có cộng hiệu suất không?|Động cơ nhận 1000 J điện năng và chuyển 80% thành cơ năng. Bộ truyền nhận 800 J đó rồi chuyển 75% đến tải.|Tải nhận 600 J nên hiệu suất chung là $0{,}8\cdot0{,}75=0{,}6$. Hai tỉ lệ có mẫu số khác nhau nên phải nhân.|Kiểm tra bằng phần hao phí. Động cơ mất 200 J, bộ truyền mất 200 J, còn 600 J hữu ích.
1028|Vì sao kéo tay về sau khi bắt bóng giúp giảm lực trung bình?|Bóng 0,2 kg đi với tốc độ 10 m/s rồi dừng. Chọn chiều dương theo vận tốc đầu. Độ biến thiên động lượng bằng −2 kg·m/s.|Nếu dừng trong 0,02 s, hợp lực trung bình là −100 N. Kéo dài thời gian lên 0,1 s làm độ lớn hợp lực trung bình giảm còn 20 N.|Diện tích có dấu dưới đồ thị lực theo thời gian là xung lượng. Cùng diện tích có thể ứng với hai đường biểu diễn có đỉnh rất khác nhau.
1029|Hai xe dính nhau sau va chạm, phần động năng nào mất đi?|Xe 1 kg chạy 4 m/s đuổi xe 3 kg chạy 2 m/s cùng chiều. Bỏ qua xung lượng ngoại lực trong va chạm. Vận tốc chung là $(4+6)/4=2{,}5$ m/s.|Động năng đầu bằng $8+6=14$ J. Động năng cuối bằng $4\cdot2{,}5^2/2=12{,}5$ J.|Có 1,5 J chuyển thành nội năng, âm và biến dạng. Bảo toàn động lượng của hệ kín không kéo theo bảo toàn động năng.
1030|Nếu hai xe lao vào nhau, phải xử lí số chỉ cổng quang thế nào?|Cổng quang thường cho thời gian chắn, từ đó suy ra tốc độ không âm. Gắn dấu cho từng vận tốc theo chiều xe đi qua cổng trên cùng một trục.|Hai xe cùng 0,2 kg đi ngược chiều với cùng tốc độ 0,5 m/s có tổng động lượng 0. Cộng độ lớn sẽ làm sai ngay từ đầu.|Khi tổng ban đầu gần 0, sai số tương đối chia cho giá trị này rất nhạy. So sánh độ lệch tuyệt đối với độ không đảm bảo của phép đo.
1031|Hai điểm trên cùng một đĩa quay có chuyển động giống nhau không?|Trong cùng thời gian, hai điểm quét cùng góc nên có cùng tốc độ góc. Độ dài cung mỗi điểm đi được lại bằng bán kính nhân góc tính theo radian.|Đĩa quay 2 vòng/s có $\omega=4\pi$ rad/s. Ở bán kính 0,1 m và 0,3 m, tốc độ dài lần lượt là $0{,}4\pi$ và $1{,}2\pi$ m/s.|Vận tốc luôn tiếp tuyến quỹ đạo. Hai điểm đối diện trên một đường kính có cùng tốc độ nhưng vectơ vận tốc ngược chiều.
1032|Khi xe vào cua, có cần vẽ thêm một lực hướng tâm riêng không?|Trên đường ngang, ma sát nghỉ giữa lốp và mặt đường có thể cung cấp hợp lực hướng vào tâm. Tên gọi hướng tâm mô tả vai trò của hợp lực.|Xe 1000 kg chạy 10 m/s trên cung bán kính 50 m cần lực ngang 2000 N. Nếu tốc độ gấp đôi, yêu cầu tăng lên 8000 N.|Vẽ các lực tương tác thật rồi chiếu theo bán kính. Cộng thêm lực hướng tâm lần nữa sẽ đếm cùng một tác dụng hai lần.
1033|Đọc độ cứng từ đồ thị lò xo như thế nào?|Đặt độ biến dạng theo mét trên trục ngang, lực theo niutơn trên trục đứng. Trong khoảng tuân theo Hooke, độ dốc bằng độ cứng.|Tăng lực từ 2 N lên 5 N làm độ giãn tăng từ 1 cm lên 2,5 cm. Suy ra $k=3/0{,}015=200$ N/m.|Khi bỏ tải mà lò xo không trở lại chiều dài ban đầu, đã xuất hiện biến dạng dư. Không ngoại suy đường thẳng sang vùng đó.
1034|Vì sao cảm biến dưới nước có thể dùng để đo độ sâu?|Áp suất tăng do trọng lượng cột chất lỏng phía trên. Trong chất lỏng đồng nhất đứng yên, hai điểm chênh nhau $\Delta h$ có độ chênh áp suất $\rho g\Delta h$.|Nếu cảm biến chỉ cao hơn khí quyển 49 000 Pa trong nước có $\rho=1000$ kg/m³ và $g=9{,}8$ m/s², độ sâu là 5 m.|Cảm biến áp suất tuyệt đối cần trừ áp suất tại mặt thoáng. Cảm biến áp suất dư đã thực hiện phép trừ này.
1101|Vì sao chuyển động lên xuống của vật lại vẽ thành một đường hình sin?|Đặt một bút ghi trên vật dao động, cho giấy chạy đều sang ngang. Chiều dọc ghi li độ, chiều ngang lần lượt ghi các thời điểm. Mỗi điểm trên đường cong ứng với một vị trí của vật tại đúng một thời điểm.|Cho điểm M chạy đều trên đường tròn bán kính $A$. Khi góc quay là $\theta$, hình chiếu lên trục có tọa độ $A\cos\theta$. Thay $\theta=\omega t+\varphi$ ta được phương trình của vật.|Thử đặt pha đầu bằng 0 rồi chọn lần lượt 0, $T/4$, $T/2$, $3T/4$ và $T$. Li độ đi qua $A,0,-A,0,A$. Vật chỉ đi trên một đoạn thẳng, đường sin biểu diễn lịch sử chuyển động.
1102|Hai vật cùng đi qua vị trí cân bằng có chắc cùng pha?|Ở vị trí cân bằng, cosin của pha bằng 0. Pha có thể là $\pi/2$ hoặc $3\pi/2$ tính trong một vòng, ứng với hai chiều chuyển động ngược nhau.|Hai vật cùng chu kì $T=0{,}8$ s. Nếu đỉnh của vật thứ hai đến muộn 0,2 s, nó trễ pha $2\pi\cdot0{,}2/0{,}8=\pi/2$ so với vật thứ nhất.|Đánh dấu hai lần qua mốc cùng chiều hoặc hai đỉnh cùng loại để đo độ trễ. So sánh pha có ý nghĩa ổn định khi hai dao động cùng tần số.
1103|Vì sao tại biên vận tốc bằng 0 nhưng gia tốc lớn nhất về độ lớn?|Độ dốc đồ thị li độ cho vận tốc. Tại đỉnh, tiếp tuyến nằm ngang nên vận tốc tức thời bằng 0, nhưng lực kéo về vẫn hướng về vị trí cân bằng.|Lấy đạo hàm hai lần của $x=A\cos(\omega t+\varphi)$ cho $a=-\omega^2 x$. Vật ở biên dương có gia tốc âm, còn tại biên âm có gia tốc dương.|Với $A=0{,}04$ m và $\omega=5$ rad/s, khi $x=A$ ta được $a=-1$ m/s². Ở giữa quỹ đạo gia tốc bằng 0 còn tốc độ đạt 0,2 m/s.
1104|Biết li độ ban đầu, làm sao chọn đúng một trong hai giá trị pha?|Một vật có $A=6$ cm, $T=2$ s, ban đầu $x=3$ cm và đang đi theo chiều dương. Ta có $\omega=\pi$ rad/s và $\cos\varphi=1/2$.|Từ dấu của $v_0=-\omega A\sin\varphi$ suy ra $\sin\varphi<0$. Trong hai khả năng $\pm\pi/3$, phải chọn $-\pi/3$.|Viết $x=6\cos(\pi t-\pi/3)$ cm. Thế lại $t=0$ và kiểm tra cả giá trị li độ lẫn dấu vận tốc để loại sai pha.
1105|Vì sao động năng trở lại giá trị cũ hai lần trong một chu kì dao động?|Chọn gốc thế năng tại vị trí cân bằng. Trong dao động lò xo lí tưởng, $W_t=kx^2/2$ và $W=kA^2/2$. Hai li độ đối nhau có cùng thế năng.|Sau nửa chu kì, li độ và vận tốc đều đổi dấu. Bình phương của chúng giữ nguyên nên mỗi dạng năng lượng có chu kì $T/2$.|Ở $x=A/2$, thế năng chiếm $1/4$ và động năng chiếm $3/4$ cơ năng. Biên độ tăng gấp đôi làm cơ năng tăng gấp bốn nếu độ cứng giữ nguyên.
1106|Tại sao đẩy xích đu nhẹ nhưng đúng nhịp lại làm biên độ lớn dần?|Trong dao động tự do có lực cản, cơ năng giảm theo thời gian. Nếu lực ngoài thực hiện công dương đúng lúc, nguồn ngoài có thể bù phần mất đi.|Khi dao động cưỡng bức đã ổn định, vật dao động theo tần số của ngoại lực. Nếu tần số này gần tần số riêng và lực cản nhỏ, biên độ đạt giá trị lớn.|Quan sát độ cao và độ rộng của đỉnh cộng hưởng. Cản mạnh hơn thường làm đỉnh thấp và bè hơn. Biên độ thực tế bị giới hạn bởi hao phí và đặc tính của hệ.
1107|Trong một chu kì, có mấy lần động năng bằng thế năng?|Điều kiện $W_đ=W_t=W/2$ cho $x^2/A^2=1/2$. Có hai vị trí $x=\pm A/\sqrt2$, mỗi vị trí được đi qua hai lần.|Nếu xuất phát ở biên dương, lần đầu có pha $\pi/4$ nên thời gian là $T/8$. Các lần tiếp theo cách nhau $T/4$.|Trong một chu kì có bốn lần. Khi đề cho tỉ số $W_đ=nW_t$, thay bằng $W=(n+1)W_t$ để suy ra độ lớn li độ.
1108|Một bức ảnh gợn sóng có cho biết được tốc độ truyền sóng không?|Ảnh chụp tại một thời điểm cho biết khoảng cách giữa các đỉnh kề nhau theo hướng truyền, tức bước sóng. Cần thêm thông tin thời gian để suy ra tốc độ.|Nếu 5 đỉnh liên tiếp trải trên 1,2 m thì có 4 khoảng, $\lambda=0{,}3$ m. Tại một điểm, 10 chu kì mất 2 s nên tần số là 5 Hz.|Tốc độ truyền là 1,5 m/s. Đồ thị li độ theo vị trí cho bước sóng, còn đồ thị li độ theo thời gian ở một vị trí cho chu kì.
1109|Sóng đi xa nhưng vì sao một dấu sơn trên dây không chạy theo đỉnh sóng?|Trên dây căng, một phần tử dao động ngang với phương truyền. Trong sóng âm dọc, phần tử dao động song song phương truyền. Cả hai đều có thể truyền năng lượng.|Một nguồn phát đều theo mọi hướng trong môi trường đồng nhất, không hấp thụ, phân bố công suất trên mặt cầu diện tích $4\pi r^2$.|Đi xa gấp ba, cường độ còn một phần chín. Quy luật này không áp dụng nguyên dạng cho sóng bị dẫn trong ống hay trên sợi dây.
1110|Đo tần số âm bằng ô chia trên màn hình như thế nào?|Đọc hệ số thời gian theo mỗi ô ngang. Chọn hai đỉnh cách xa nhau và đếm số khoảng giữa chúng, tránh nhầm số đỉnh với số chu kì.|Từ đỉnh thứ nhất đến đỉnh thứ sáu dài 8 ô. Mỗi ô ứng với 1,25 ms, vậy 5 chu kì kéo dài 10 ms.|Suy ra $T=2$ ms và $f=500$ Hz. Đổi độ nhạy theo phương dọc làm thay đổi chiều cao hình sóng nhưng không làm đổi tần số đo được.
1111|Ánh sáng và sóng phát thanh khác nhau ở điểm nào?|Cả hai là sóng điện từ. Trong chân không chúng có cùng tốc độ, nhưng sóng phát thanh có tần số thấp hơn nhiều và bước sóng dài hơn ánh sáng nhìn thấy.|Theo chiều tần số tăng, phổ gồm sóng vô tuyến, hồng ngoại, ánh sáng thấy được, tử ngoại, tia X và tia gamma. Vi ba thuộc vùng vô tuyến theo cách chia rộng.|Ở 100 MHz, bước sóng trong chân không xấp xỉ 3 m. Khi qua mặt phân cách đứng yên, tần số do nguồn quyết định được giữ nguyên còn bước sóng có thể đổi.
1112|Hai khe đều phát sáng, vì sao giữa các vân sáng lại có vân tối?|Hai nguồn kết hợp có cùng tần số và độ lệch pha ổn định. Với hai khe cùng pha, hiệu đường đi bằng số nguyên lần bước sóng cho cực đại, bằng nửa lẻ bước sóng cho cực tiểu.|Trong thí nghiệm Young ở góc nhỏ, $i=\lambda D/a$. Với $\lambda=600$ nm, $D=2$ m, $a=1$ mm, khoảng vân bằng 1,2 mm.|Vân tối gần vân trung tâm nhất cách 0,6 mm. Khoảng cách giữa 6 vân sáng liên tiếp bằng 5 khoảng vân, tức 6 mm.
1113|Dây đàn cố định hai đầu có thể rung ở mọi tần số không?|Sóng tới gặp sóng phản xạ cùng tần số tạo các nút đứng yên và các bụng dao động mạnh. Hai nút liên tiếp cách nhau $\lambda/2$.|Với dây dài $L$ cố định hai đầu, phải có $L=n\lambda/2$, nên $f_n=nv/(2L)$ với $n$ nguyên dương. Số bụng bằng $n$.|Dây dài 0,6 m, tốc độ truyền 120 m/s cho tần số cơ bản 100 Hz. Ở 300 Hz có ba bụng và bốn nút kể cả hai đầu.
1114|Đọc phương trình sóng thế nào để biết sóng đi theo chiều nào?|Xét $u=3\cos(10\pi t-2\pi x)$ cm với $x$ tính theo mét. Muốn bám theo một đỉnh, giữ pha $10\pi t-2\pi x$ không đổi.|Khi thời gian tăng 0,1 s thì $x$ phải tăng 0,5 m để giữ pha. Sóng truyền theo chiều dương với tốc độ 5 m/s.|Kiểm tra độc lập bằng $f=5$ Hz và $\lambda=1$ m. Dấu cộng trước phần chứa $x$ sẽ đảo chiều truyền trong cách viết này.
1115|Vì sao đo hai chiều dài cộng hưởng liên tiếp thay vì chỉ đo một lần?|Ở ống có một đầu kín, vị trí bụng li độ ở đầu hở có thể nằm hơi ngoài miệng ống. Đo một chiều dài riêng lẻ dễ chịu ảnh hưởng của hiệu chỉnh này.|Trong hai lần cộng hưởng kề nhau của cùng tần số, phần chiều dài chênh nhau bằng $\lambda/2$ và hiệu chỉnh gần như triệt tiêu.|Với ống cộng hưởng ở 17 cm và 51 cm, tần số 500 Hz, tốc độ âm là $2\cdot0{,}34\cdot500=340$ m/s. Nên ghi nhiệt độ phòng khi báo cáo.
1116|Nếu hai điện tích cùng tăng gấp đôi thì cần làm gì để lực không đổi?|Độ lớn lực tương tác tỉ lệ với tích hai độ lớn điện tích. Khi mỗi điện tích tăng gấp đôi, tích ấy gấp bốn.|Muốn bù hệ số bốn, tăng khoảng cách gấp hai để bình phương khoảng cách cũng gấp bốn. Giả sử môi trường và dấu điện tích giữ nguyên.|Nếu chỉ đổi dấu một điện tích thì độ lớn không đổi, lực hút chuyển thành lực đẩy hoặc ngược lại. Hai lực vẫn nằm trên đường nối hai điện tích.
1117|Điện trường bằng 0 ở giữa hai điện tích khi nào?|Hai điện tích dương bằng nhau cách nhau 20 cm. Ở trung điểm, hai vectơ điện trường đều hướng ra xa nguồn, có cùng độ lớn và ngược chiều.|Nếu đổi một điện tích sang âm, cả hai vectơ tại trung điểm đều hướng về điện tích âm. Độ lớn điện trường tổng hợp lúc này gấp đôi từng thành phần.|Điện trường tại điểm xét do nguồn tạo ra. Đổi dấu điện tích thử làm lực điện đổi chiều nhưng không làm thay đổi điện trường của nguồn.
1118|Một electron bay ngang giữa hai bản tích điện sẽ lệch về bên nào?|Giữa hai bản rộng đặt gần nhau, bỏ qua hiệu ứng mép, điện trường hướng từ bản dương sang bản âm. Electron mang điện âm nên gia tốc ngược chiều điện trường.|Nếu vận tốc đầu song song mặt bản, theo phương ấy chuyển động đều. Theo phương vuông góc bản, gia tốc có độ lớn $eE/m_e$ nếu bỏ qua trọng lực.|Trong khoảng thời gian $t=x/v_0$ trước khi ra khỏi vùng trường, độ lệch có độ lớn $eEx^2/(2m_ev_0^2)$. Quỹ đạo là một phần parabol.
1119|Hai đường đi khác nhau giữa cùng hai điểm có cho cùng công của lực điện không?|Trong điện trường tĩnh, công của lực điện chỉ phụ thuộc điểm đầu, điểm cuối và điện tích. Trong điện trường đều, dùng hình chiếu có dấu của độ dịch chuyển lên hướng điện trường.|Điện tích $2\,\mu\mathrm C$ dịch 5 cm theo chiều trường 1000 V/m rồi 3 cm vuông góc. Chỉ đoạn đầu sinh công $10^{-4}$ J.|Thế năng điện giảm đúng bằng công ấy. Khi điện tích quay lại điểm đầu, tổng công của lực điện trên cả đường kín bằng 0.
1120|Đổi mốc điện thế có làm thay đổi số chỉ vôn kế không?|Chọn một mốc cho $V_M=12$ V và $V_N=-3$ V. Hiệu điện thế $U_{MN}=15$ V. Đổi mốc khiến cả hai điện thế cùng giảm 5 V.|Khi ấy $V_M=7$ V, $V_N=-8$ V. Hiệu vẫn là 15 V. Đảo thứ tự hai điểm thì $U_{NM}=-15$ V.|Điện tích âm di chuyển từ M sang N có công lực điện âm vì $A=qU_{MN}$. Hãy giữ dấu của cả điện tích lẫn hiệu điện thế.
1121|Ghép hai tụ điện giống nhau, cách nào chứa được nhiều năng lượng hơn ở cùng điện áp?|Hai tụ 6 µF mắc song song có điện dung tương đương 12 µF, mắc nối tiếp chỉ được 3 µF. Trong cả hai trường hợp đặt cùng 10 V vào hai đầu bộ tụ.|Dùng $W=CU^2/2$, bộ song song chứa 600 µJ còn bộ nối tiếp chứa 150 µJ. Tỉ lệ năng lượng bằng tỉ lệ điện dung khi giữ điện áp.|Nếu cô lập bộ tụ và giữ điện tích tổng trên bản đầu bộ, công thức $W=Q^2/(2C)$ cho thấy phụ thuộc vào điện dung theo chiều ngược lại.
1122|Giữ nguyên dòng điện, electron trôi thế nào ở đoạn dây hẹp?|Trong thời gian $\Delta t$, các hạt tải điện đi qua tiết diện có thể được đếm bằng thể tích quét $Sv_d\Delta t$ nhân mật độ hạt $n$.|Mỗi hạt mang độ lớn điện tích $e$, nên $I=neSv_d$. Hai đoạn cùng vật liệu nối tiếp có cùng dòng điện ở trạng thái ổn định.|Tiết diện giảm còn một nửa làm tốc độ trôi trung bình tăng gấp đôi. Trong kim loại, chiều trôi của electron ngược chiều dòng điện quy ước.
1123|Có thể dùng một giá trị điện trở cho bóng đèn ở mọi điện áp không?|Với dây dẫn tuân theo định luật Ohm ở nhiệt độ ổn định, đồ thị $I$ theo $U$ là đường thẳng qua gốc, có hệ số góc $1/R$.|Dây tóc bóng đèn nóng hơn khi điện áp tăng. Điện trở của kim loại thường tăng theo nhiệt độ nên dòng tăng chậm hơn tỉ lệ với điện áp.|Tại một điểm làm việc vẫn có thể tính $U/I$. Trên đặc tuyến cong, tỉ số ấy nói chung khác độ dốc tiếp tuyến của đồ thị $U$ theo $I$.
1124|Vì sao điện áp hai cực pin thấp hơn số đo khi để hở mạch?|Mô hình nguồn gồm suất điện động $\mathcal E$ và điện trở trong $r$. Khi nguồn phát dòng $I$, phần điện áp giảm bên trong bằng $Ir$.|Nguồn 9 V có $r=1\,\Omega$ cấp cho $R=8\,\Omega$. Dòng trong mạch bằng 1 A, điện áp tải 8 V. Mỗi giây nguồn mất 1 J dưới dạng nhiệt bên trong.|Khi dòng qua vôn kế rất nhỏ, điện áp hai cực gần với suất điện động. Không được suy ra điện trở trong bằng 0 chỉ từ phép đo hở mạch.
1125|Khi nào tăng điện trở làm công suất tỏa nhiệt tăng?|Với cùng dòng qua hai điện trở nối tiếp, $P=I^2R$ nên điện trở lớn tỏa nhiệt mạnh hơn. Với cùng điện áp đặt vào hai nhánh song song, $P=U^2/R$ cho kết quả ngược lại.|Hai điện trở 3 Ω và 6 Ω mắc nối tiếp cho tỉ số công suất 1 trên 2. Mắc song song cho tỉ số 2 trên 1.|Cả hai công thức đều xuất phát từ $P=UI$ và định luật Ohm cho điện trở. Hãy xác định đại lượng nào thực sự giữ nguyên.
1126|Từ hai cặp số đo, làm sao suy ra điện trở trong của nguồn?|Với nguồn đang phát điện, đồ thị $U$ theo $I$ là đường thẳng $U=\mathcal E-rI$. Giao điểm với trục đứng cho suất điện động, độ dốc bằng âm điện trở trong.|Hai điểm đo là 0,20 A ứng với 1,40 V và 0,60 A ứng với 1,20 V. Tính $r=(1{,}40-1{,}20)/(0{,}60-0{,}20)=0{,}50\,\Omega$.|Thế một điểm vào $\mathcal E=U+rI$ được 1,50 V. Khi có nhiều điểm, dùng đường xu hướng và chọn hai điểm xa nhau trên đường đó.
1201|Vì sao nước đá đang tan nhận năng lượng mà nhiệt độ gần như không đổi?|Trong chất rắn kết tinh, các hạt dao động quanh vị trí cân bằng. Trong chất lỏng, chúng vẫn ở khá gần nhau nhưng có thể đổi chỗ. Chất khí có khoảng cách giữa các hạt lớn hơn nhiều.|Khi chất tinh khiết nóng chảy ở áp suất không đổi, năng lượng nhận vào chủ yếu làm thay đổi cấu trúc và tăng thế năng tương tác. Động năng nhiệt trung bình không tăng rõ rệt.|Hạt nhỏ lơ lửng trong chất lưu chuyển động Brown do vô số va chạm không cân bằng từ các phân tử. Quan sát này là bằng chứng gián tiếp về chuyển động nhiệt.
1202|Có thể làm một khối khí nóng lên mà không truyền nhiệt cho nó không?|Nén nhanh khí trong xilanh cách nhiệt làm môi trường thực hiện công lên khí. Với $Q\approx0$ và $A>0$, định luật I cho $\Delta U>0$. Nhiệt độ khí lí tưởng tăng.|Trong một quá trình khác, khí nhận 500 J nhiệt lượng và đẩy piston thực hiện công 180 J. Công khí nhận bằng −180 J nên nội năng tăng 320 J.|Xét hết một chu trình, khí trở về trạng thái ban đầu nên $\Delta U=0$. Công có ích của động cơ nhiệt bằng nhiệt lượng nhận trừ độ lớn nhiệt lượng thải.
1203|Vì sao tay chạm kim loại thấy lạnh hơn gỗ dù hai vật ở cùng nhiệt độ?|Khi hai vật tiếp xúc đạt cân bằng nhiệt, chúng có cùng nhiệt độ. Tay cảm nhận mạnh tốc độ trao đổi nhiệt. Kim loại dẫn nhiệt tốt nên thường lấy nhiệt từ tay nhanh hơn gỗ.|Nhiệt kế cũng phải trao đổi năng lượng để tới gần cân bằng với vật đo. Đại lượng thay đổi có thể là thể tích chất lỏng hoặc điện trở cảm biến.|Nhiệt độ tăng từ 20 °C đến 40 °C tương ứng từ 293,15 K đến 313,15 K. Độ tăng là 20 K, nhưng nhiệt độ tuyệt đối chỉ tăng khoảng 6,8%.
1204|Đo nhiệt dung riêng của nước bằng điện, tại sao kết quả thường cao hơn dự kiến?|Cấp cho 0,20 kg nước công suất 40 W trong 210 s. Điện năng đưa vào là 8400 J. Nếu toàn bộ làm nước tăng 10 K thì $c=4200$ J/(kg·K).|Nếu nước chỉ tăng 9 K do bình cũng thu nhiệt, lấy toàn bộ điện năng chia cho $m\Delta T$ sẽ cho giá trị khoảng 4667 J/(kg·K), cao hơn giá trị thật.|Cần xét nhiệt dung của bình và tổn thất ra ngoài. Với công suất ổn định, hệ số góc của đồ thị nhiệt độ theo thời gian gần bằng $P/(mc)$ trong mô hình đơn giản.
1205|Đá ở 0 °C hay nước ở 0 °C làm mát đồ uống tốt hơn?|Cùng khối lượng và cùng nhiệt độ ban đầu, nước đá phải nhận thêm nhiệt để nóng chảy trước khi phần nước tan tăng nhiệt độ.|Với 50 g đá và $\lambda=3{,}34\cdot10^5$ J/kg, chỉ riêng quá trình tan hết đã cần 16 700 J. Cần kiểm tra đồ uống có thể cung cấp đủ năng lượng ấy hay không.|Nếu đo bằng dây đốt, cần trừ lượng đá tan tự nhiên trong cùng khoảng thời gian. Chỉ dùng khối lượng tan thêm do điện năng để tính nhiệt nóng chảy riêng.
1206|Làm sao tách nhiệt hóa hơi khỏi phần nhiệt dùng để làm nóng nước?|Chỉ bắt đầu ghi khối lượng khi nước sôi ổn định ở cùng áp suất. Khi đó nhiệt độ gần như giữ nguyên. Năng lượng hữu ích chủ yếu dùng để chuyển nước lỏng thành hơi.|Ở hai mức công suất, nếu hao phí mỗi giây như nhau, lấy hiệu công suất để loại phần hao phí. Với cùng thời gian, $L=(P_2-P_1)t/(m_2-m_1)$, trong đó $m_i$ là khối lượng hóa hơi.|Chênh công suất 226 W trong 100 s làm hóa hơi thêm 0,010 kg cho $L=2{,}26\cdot10^6$ J/kg. Đừng dùng khối lượng nước còn lại làm mẫu số.
1207|Cấp 20 kJ cho 100 g đá ở −10 °C, có thu được toàn nước lỏng không?|Lấy nhiệt dung riêng của đá 2100 J/(kg·K). Đưa đá lên 0 °C cần $0{,}1\cdot2100\cdot10=2100$ J. Năng lượng còn lại là 17 900 J.|Để làm tan hết đá cần 33 400 J, lớn hơn phần còn lại. Hệ dừng ở giai đoạn nóng chảy nếu bỏ qua trao đổi với môi trường.|Khối lượng tan khoảng $17900/334000=0{,}0536$ kg. Trạng thái cuối gồm khoảng 53,6 g nước và 46,4 g đá ở 0 °C.
1208|Mùi hương lan qua phòng có chứng tỏ các phân tử đi thẳng từ lọ tới mũi không?|Giữa hai va chạm, phân tử khí lí tưởng chuyển động thẳng đều. Sau va chạm, hướng chuyển động thay đổi. Quãng đường đi có thể dài hơn nhiều so với độ dịch chuyển.|Khuếch tán làm các phân tử phân bố dần trong không gian. Trong phòng còn có đối lưu và gió, nên không thể suy tốc độ chuyển động nhiệt chỉ từ thời gian ngửi thấy mùi.|Mô hình khí lí tưởng bỏ qua thể tích riêng và tương tác ngoài va chạm. Mô hình thường phù hợp hơn ở mật độ thấp và xa vùng ngưng tụ.
1209|Bịt đầu xilanh rồi đẩy piston thật nhanh, áp suất có tuân đúng định luật Boyle không?|Boyle mô tả cùng lượng khí ở các trạng thái cân bằng có cùng nhiệt độ. Nén nhanh làm khí nhận công, nhiệt độ có thể tăng vì khí chưa kịp trao đổi nhiệt với bên ngoài.|Với 60 mL khí ở 100 kPa, khi nén còn 40 mL rồi chờ về nhiệt độ ban đầu, áp suất tuyệt đối dự đoán là 150 kPa. Ngay sau nén, số chỉ có thể cao hơn.|Để kiểm tra, lập bảng ba cột gồm thể tích, áp suất tuyệt đối và tích của chúng. Kiểm tra phần thể tích khí trong ống nối trước khi kết luận.
1210|Một quả bóng mềm ở 27 °C cần nóng đến bao nhiêu để thể tích tăng 10%?|Giả sử lượng khí cố định, áp suất không đổi và bỏ qua thay đổi lực căng vỏ. Thể tích tỉ lệ thuận với nhiệt độ tuyệt đối.|Đổi 27 °C thành khoảng 300 K. Thể tích gấp 1,10 lần đòi hỏi nhiệt độ 330 K, tức gần 57 °C.|Trên trục Celsius, đường đẳng áp kéo dài cắt trục nhiệt độ ở −273,15 °C. Đó là ngoại suy mô hình, khí thực có thể đã ngưng tụ trước đó.
1211|Cùng tăng nhiệt độ, vì sao bình cứng tăng áp còn piston tự do lại dịch chuyển?|Giữ lượng khí cố định thì $pV/T$ không đổi. Trong bình cứng, thể tích cố định nên áp suất tỉ lệ với nhiệt độ tuyệt đối.|Piston chuyển động tự do dưới tải không đổi và cân bằng chậm giữ áp suất gần như không đổi. Khi đó thể tích tăng theo nhiệt độ tuyệt đối.|Tăng từ 300 K lên 360 K làm áp suất ở bình cứng hoặc thể tích ở bình có piston tăng 20%. Chọn đúng ràng buộc trước khi rút gọn phương trình.
1212|Các phân tử bay hỗn loạn theo mọi hướng, vì sao áp suất lên thành bình không triệt tiêu?|Mỗi lần bật khỏi thành, phân tử đổi thành phần động lượng vuông góc với thành. Nhiều va chạm lên cùng một mặt truyền cho nó các xung lượng cùng chiều pháp tuyến ra ngoài.|Chuyển động đẳng hướng làm trung bình bình phương mỗi thành phần vận tốc bằng một phần ba trung bình bình phương tốc độ. Đó là nguồn gốc của hệ số $1/3$ trong công thức áp suất.|Ở cùng nhiệt độ, các phân tử khí lí tưởng có cùng động năng tịnh tiến trung bình. Phân tử có khối lượng bằng một phần tư sẽ có tốc độ hiệu dụng gấp đôi.
1213|Bơm thêm khí vào bình, có còn dùng được định luật Boyle không?|Số mol trong bình tăng nên không được khử số mol giữa hai trạng thái. Dùng $n=pV/(RT)$ cho từng thời điểm rồi lấy hiệu.|Bình 10 lít ở 300 K tăng áp suất tuyệt đối từ 100 lên 250 kPa. Với thể tích và nhiệt độ cuối như cũ, số mol tăng thêm là $150000\cdot0{,}010/(8{,}31\cdot300)$, xấp xỉ 0,60 mol.|Dùng kPa và lít cùng nhau cũng thuận tiện vì 1 kPa·L bằng 1 J. Không trộn kPa với m³ khi vẫn dùng hằng số khí theo J/(mol·K).
1214|Hai dây thẳng song song mang dòng điện cùng chiều hút hay đẩy nhau?|Dòng điện thứ nhất tạo từ trường ở vị trí dây thứ hai. Dùng quy tắc nắm tay phải để tìm chiều trường tại đó rồi xét lực từ lên dây thứ hai.|Với hai dòng cùng chiều, lực trên mỗi dây hướng về dây kia. Đảo một dòng thì hai dây đẩy nhau. Đảo đồng thời cả hai, chiều tương tác giữ nguyên.|Đường sức từ là những đường khép kín. Ở giữa hai dây có dòng bằng nhau cùng chiều, hai từ trường thành phần ngược chiều và triệt tiêu tại trung điểm đoạn nối hai dây trong tiết diện vuông góc.
1215|Đo lực từ bằng cân, tại sao số chỉ thay đổi dù khối lượng nam châm không đổi?|Dây dẫn được đỡ riêng và nằm trong khe nam châm trên cân. Dây chịu lực từ theo phương đứng thì nam châm chịu lực ngược chiều làm thay đổi lực ép lên cân.|Lấy độ lớn $F=\lvert\Delta m\rvert g$. Nếu số chỉ lệch 2 g, $g=10$ m/s², dòng 2 A và đoạn dây vuông góc từ trường dài 5 cm, suy ra $B=0{,}2$ T.|Đảo chiều dòng điện để quan sát sự đảo chiều lực. Chỉ dùng chiều dài phần dây trong vùng từ trường đều khi tính cảm ứng từ.
1216|Nam châm đứng yên có thể tạo dòng điện cảm ứng không?|Có thể làm đổi từ thông bằng cách thay đổi độ lớn từ trường, diện tích khung hoặc góc giữa từ trường và pháp tuyến. Quay khung trong từ trường tĩnh là một ví dụ.|Khung 100 vòng, mỗi vòng từ thông giảm từ 0,003 Wb về 0 trong 0,1 s. Độ lớn suất điện động trung bình là 3 V.|Theo Lenz, dòng cảm ứng có chiều làm từ trường do nó tạo ra chống lại sự giảm từ thông. Nếu mạch hở, có thể có suất điện động mà không có dòng chạy quanh khung.
1217|Vì sao máy phát có suất điện động cực đại lúc từ thông qua khung bằng 0?|Trong mô hình khung quay đều, từ thông biến thiên theo cosin. Suất điện động cảm ứng phụ thuộc tốc độ thay đổi của từ thông chứ không phụ thuộc riêng giá trị tức thời.|Khi mặt khung song song đường sức, từ thông qua 0 và biến đổi nhanh nhất. Quay thêm một phần tư vòng, từ thông đạt cực trị nên suất điện động bằng 0.|Nếu $u=220\sqrt2\cos(100\pi t)$ V, điện áp hiệu dụng là 220 V và tần số 50 Hz. Giá trị hiệu dụng được định nghĩa qua tác dụng nhiệt tương đương.
1218|Máy biến áp, đàn guitar điện và bếp từ liên quan với nhau thế nào?|Cuộn sơ cấp có dòng biến thiên tạo từ thông biến thiên qua cuộn thứ cấp. Máy biến áp lí tưởng có 1000 vòng vào và 200 vòng ra cho điện áp ra bằng một phần năm điện áp vào.|Trong đầu thu từ của đàn, dây kim loại có tính từ dao động làm thay đổi từ thông qua cuộn dây và tạo tín hiệu điện.|Trong đáy nồi thích hợp, từ trường biến thiên có thể tạo dòng điện xoáy. Dòng này làm nóng vật dẫn. Cùng hiện tượng cảm ứng nhưng mỗi thiết bị khai thác một kết quả khác nhau.
1219|Có cần một sợi dây kéo dài từ trạm phát tới máy thu không?|Điện trường biến thiên gắn với từ trường biến thiên. Nhiễu loạn điện từ có thể lan truyền trong chân không, khác với sóng âm cần môi trường vật chất.|Trong sóng phẳng truyền trong chân không, hai vectơ trường cùng pha, vuông góc với nhau và cùng vuông góc hướng truyền. Chúng đạt cực đại tại cùng thời điểm ở cùng vị trí.|Tín hiệu 150 MHz có bước sóng khoảng 2 m trong chân không. Độ trễ truyền trên đoạn 300 km xấp xỉ 1 ms nếu bỏ qua thời gian xử lí.
1220|Đề cho góc với mặt khung, dùng sin hay cos để tính từ thông?|Vẽ pháp tuyến trước. Từ trường hợp mặt khung góc 30° thì có thể chọn pháp tuyến tạo góc 60° với trường.|Với $B=0{,}4$ T và diện tích 50 cm², độ lớn từ thông là $0{,}4\cdot0{,}005\cos60^\circ=0{,}001$ Wb.|Nếu quay khung 180° quanh một trục trong mặt khung, từ thông đổi dấu. Độ lớn biến thiên bằng hai lần giá trị ban đầu, không phải bằng 0.
1221|Vì sao thí nghiệm tán xạ cho thấy nguyên tử có hạt nhân rất nhỏ?|Đa số hạt alpha qua lá kim loại mỏng gần như không lệch. Chỉ một phần rất nhỏ lệch mạnh, thậm chí bật ngược. Điều đó phù hợp với điện tích dương tập trung trong vùng rất nhỏ.|Hạt nhân chứa proton và neutron. Với $^{23}_{11}\mathrm{Na}$ ta đếm được 11 proton và 12 neutron. Trong nguyên tử trung hòa có 11 electron.|Đồng vị có cùng số proton nhưng khác số neutron. Thay đổi số electron tạo ion, không biến nguyên tử thành đồng vị khác.
1222|Vì sao phải chia năng lượng liên kết cho số nuclôn khi so sánh?|Hạt nhân lớn có thể có tổng năng lượng liên kết lớn chỉ vì chứa nhiều hạt. Năng lượng liên kết riêng cho biết mức liên kết trung bình trên mỗi nuclôn.|Một hạt nhân 12 nuclôn có năng lượng liên kết 92,2 MeV, tương ứng khoảng 7,68 MeV trên nuclôn. Không đồng nhất đại lượng này với năng lượng cần tách nuclôn cuối cùng.|Trong phản ứng hạt nhân, bảo toàn điện tích, số nuclôn, năng lượng toàn phần và động lượng. Khối lượng nghỉ của các hạt riêng lẻ cộng lại có thể thay đổi.
1223|Sau hai chu kì bán rã, vì sao mẫu vẫn còn hạt nhân mẹ?|Mỗi chu kì làm số hạt mẹ còn lại giảm trung bình một nửa. Lần thứ hai lấy một nửa của phần còn lại. Mẫu lớn sau hai chu kì còn khoảng 25%.|Phân rã alpha làm số khối giảm 4 và số proton giảm 2. Beta trừ làm số proton tăng 1, beta cộng làm số proton giảm 1, cả hai giữ nguyên số khối.|Phát gamma làm hạt nhân mất năng lượng kích thích mà không đổi số proton hay neutron. Ta dự đoán được tỉ lệ còn lại của tập hợp lớn, không xác định được thời điểm phân rã từng hạt.
1224|Điện năng từ một nhà máy điện hạt nhân được tạo ra qua những giai đoạn nào?|Năng lượng giải phóng từ phân hạch chuyển chủ yếu thành nhiệt trong hệ. Hơi làm quay turbine, turbine kéo máy phát biến cơ năng thành điện năng.|Với công suất nhiệt 3000 MW và hiệu suất chuyển đổi 33%, công suất điện là 990 MW. Trong một giờ chạy đều, sản lượng là 990 MWh.|Cần phân biệt công suất với năng lượng và nguồn nhiệt với cơ chế phát điện. Nhiều nhà máy có nguồn nhiệt khác nhau vẫn dùng turbine và máy phát.
1225|Có thể tính tuổi mẫu khi máy đo còn ghi cả phông nền không?|Giả sử cùng điều kiện đo, tốc độ đếm ban đầu gồm phông là 820 xung/phút, hiện tại là 120 và phông ổn định ở 20. Tốc độ đếm riêng của mẫu giảm từ 800 xuống 100.|Tỉ số còn lại là $100/800=1/8=2^{-3}$. Nếu chỉ có một đồng vị và hiệu suất đo không đổi thì đã trôi qua ba chu kì bán rã.|Với chu kì 4 giờ, thời gian là 12 giờ. Nếu bỏ qua phông nền, tỉ số bị lệch và tuổi tính được nhỏ hơn trong trường hợp này.
`.trim().split('\n').map(row=>{const [k,...story]=row.split('|');return [k,story]}));
 const unitTitles={
  6:['I. Kĩ năng KHTN','VIII. Lực trong đời sống','IX. Năng lượng','X. Trái Đất và bầu trời'],
  7:['Mở đầu','III. Tốc độ','IV. Âm thanh','V. Ánh sáng','VI. Từ'],
  8:['Mở đầu','III. Khối lượng riêng và áp suất','IV. Tác dụng làm quay của lực','V. Điện','VI. Nhiệt'],
  9:['Mở đầu','I. Năng lượng cơ học','II. Ánh sáng','III. Điện','IV. Điện từ','V. Năng lượng với cuộc sống'],
  10:['I. Mở đầu','II. Động học','III. Động lực học','IV. Năng lượng, công, công suất','V. Động lượng','VI. Chuyển động tròn đều','VII. Biến dạng và áp suất'],
  11:['I. Dao động','II. Sóng','III. Điện trường','IV. Dòng điện và mạch điện'],
  12:['I. Vật lí nhiệt','II. Khí lí tưởng','III. Từ trường','IV. Vật lí hạt nhân']
 };
 const refs={
  608:[0,1],642:[4,5],643:[3],648:[6],649:[6],651:[6],708:[7,8,9,10],709:[7,10],710:[7,8],711:[8,10],713:[11],714:[12],716:[13],717:[13,14],
  813:[15,16],814:[15,2],815:[17],816:[17,18,20],817:[16,19],818:[21],819:[21,22],822:[23,24,25,26],824:[23,24,25,26],825:[23,24],
  902:[27,28],903:[27,28,29],904:[30,31,32],905:[33,34],906:[34,35],908:[36,37],909:[36],910:[36,37,38],911:[39,40],912:[41,42,43,44,45],913:[46,47,48],915:[47],917:[31,32,48],
  1003:[49,50,51,52,53,54,55,56],1004:[57,58],1005:[57,58,59],1006:[49,53,57],1007:[58],1008:[60,61],1009:[61,62,63],1010:[64],1011:[53,56,64],1012:[65,66,67,68],1013:[73],1014:[69],1015:[69],1016:[70],1017:[69,71],1018:[72],1019:[74],1020:[69,71,72,78],1021:[75,76,77],1022:[73],1023:[79],1024:[79,80],1025:[81,82,83],1026:[81,83,84],1027:[85],1028:[86,87],1029:[88,89],1030:[86,88],1031:[90,91,92],1032:[93,94],1033:[95],1034:[96,97,98,99],
  1101:[100,104,106,107],1102:[104,110,111],1103:[101,102,103,105],1104:[100,101,105,110],1105:[108,109],1106:[106,107],1107:[105,108,109],1108:[112,114],1109:[113],1110:[104],1111:[121],1112:[115,116,117,118],1113:[119,120],1114:[112,114],1115:[112,120],1116:[122,123],1117:[124,125],1118:[124,126],1119:[127,129],1120:[128,129],1121:[130,131,132,133],1122:[134,135],1123:[136,137],1124:[138,139,140,141,142],1125:[143,144,145],1126:[138,139,140],
  1201:[149,150],1202:[147],1203:[146],1204:[148,151],1205:[149,151],1206:[150,151],1207:[148,149,150,151],1208:[157],1209:[152],1210:[153],1211:[154,155,156],1212:[158,159],1213:[155,156,157],1214:[160],1215:[160,161],1216:[162,163],1217:[163,164,165],1218:[166],1219:[],1220:[160,162,163],1221:[167,168],1222:[169,170,171,172,173],1223:[174,175,176],1224:[172,173],1225:[173,174,175,176]
 };
 const groups={
  6:[[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14,15]],
  7:[[],[0,1,2,3,4],[5,6,7],[8,9,10,11],[12,13,14,15]],
  8:[[],[0,1,2,3,4,5],[6,7],[12,13,14,15],[8,9,10,11]],
  9:[[],[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13],[14,15]],
  10:[[0],[1,2,3,7],[4,5,6],[8,9],[10,11],[12,13,14],[15]],
  11:[[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14,15]],
  12:[[0,1,2,3],[4,5,6,7],[8,9,10,11],[12,13,14,15]]
 };
 const units=[];
 for(let g=6;g<=12;g++){
   const items=VLSeries.filter(t=>+t.grade===g),topics=[...new Set(items.map(t=>t.unit))];
   const practice=['gk1','ck1','gk2','ck2'].flatMap(key=>PARTS.find(p=>p.id==='lt'+g+'_'+key)?.questions||[]);
   const names=[...new Set(practice.map(q=>q.topic))];
   topics.forEach((name,i)=>{
    const members=items.filter(m=>m.unit===name),bank=practice.filter(q=>groups[g][i].includes(names.indexOf(q.topic)));
    const unit={title:unitTitles[g][i],members,bank,number:i};
    for(const m of members){m.story=steps[m.key];m.edition=unit;m.relatedFormulas=refs[m.key]||[]}
    units.push(unit)
   })
 }
 return {steps,units};
})();

// Hoạt cảnh định tính. Kích thước và nhịp chuyển động dùng để minh họa.
const Frontispiece=(()=>{
 const modes={
  6:'scope safety scope scope ruler scale clock temp force force spring spring force fluid energy energy energy energy sun sun planet planet planet planet',
  7:'clock car car car car sound sound sound prism mirror mirror magnet magnet magnet',
  8:'meter fluid fluid fluid fluid fluid lever lever charge circuit circuit circuit meter meter thermal thermal thermal temp',
  9:'meter slope slope slope prism mirror prism lens lens lens circuit circuit circuit magnet magnet sun sun',
  10:'planet safety ruler car car car car car car falling falling arc force car force collision spring force falling slope lever force slope car slope slope energy collision collision collision circle circle spring fluid',
  11:'spring spring spring spring spring spring spring wave wave sound transverse interference standing wave sound charge charge plates plates plates plates circuit circuit circuit circuit meter',
  12:'thermal gas temp thermal thermal thermal thermal gas gas gas gas gas gas magnet magnet coil coil coil transverse coil nucleus nucleus nucleus nucleus nucleus'
 };
 const all={};for(const [g,scenes] of Object.entries(modes)){
  const entries=VLSeries.filter(x=>x.grade===g);scenes.split(' ').forEach((v,i)=>all[entries[i].key]=v)
 }
 const pi=Math.PI,{sin,cos,abs,sqrt}=Math,V='#7457ed',B='#0e94d5',R='#f24e7f',Y='#ffad21',M='#049c94',W='#ffffff';
 function mount(x){
  const panel=document.getElementById('skyMount'),el=panel.querySelector('canvas'),button=panel.querySelector('button');
  const g=el.getContext('2d'),mode=all[x.key],reduce=matchMedia('(prefers-reduced-motion: reduce)');
  let phase=.86,raf=0,last=0,playing=!reduce.matches,visible=false,drag=false,closed=false;
  const line=(x,y,u,v,c,w=2,dash=[])=>{g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.strokeStyle=c;g.lineWidth=w;g.setLineDash(dash);g.stroke();g.setLineDash([])};
  const curve=(fn,n,c,w=2)=>{g.beginPath();for(let i=0;i<=n;i++)g.lineTo(...fn(i/n));g.strokeStyle=c;g.lineWidth=w;g.stroke()};
  const dot=(x,y,r,c)=>{g.beginPath();g.arc(x,y,r,0,2*pi);g.fillStyle=c;g.fill()};
  const box=(x,y,w,h,c,r=5)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
  const ring=(x,y,r,h,a,c,w=2,start=0,end=pi*2)=>{g.beginPath();g.ellipse(x,y,r,h,a,start,end);g.strokeStyle=c;g.lineWidth=w;g.stroke()};
  const orb=(x,y,r,c)=>{const gr=g.createRadialGradient(x-r*.38,y-r*.45,r*.02,x,y,r*1.03);
   gr.addColorStop(0,W);gr.addColorStop(.25,c+'99');gr.addColorStop(.41,c);gr.addColorStop(.83,c);gr.addColorStop(1,'#232051');dot(x,y,r,gr);ring(x,y,r*.88,r*.88,0,'#ffffff85',r*.04,.3,1.9)};
  const arr=(x,y,u,v,c,w=3)=>{line(x,y,u,v,c,w);let a=Math.atan2(v-y,u-x);for(let d of [-.5,.5])line(u,v,u-9*cos(a+d),v-9*sin(a+d),c,w)};
  const txt=(s,x,y,c,size=15)=>{g.font='bold '+size+'px "Be Vietnam Pro",sans-serif';g.textAlign='center';g.fillStyle=c;g.fillText(s,x,y)};
  const seq=(n,fn)=>{for(let i=0;i<n;i++)fn(i)};
  const sign=(x,y,r,c,s)=>{orb(x,y,r,c);txt(s,x,y+7,W,24)};
  function paint(){
   const t=phase,a=sin(t),b=cos(t),k=x.key;
   const dark=getComputedStyle(panel).getPropertyValue('--sky-night').trim()==='1';
   const ink=dark?'#dedbff':'#343462',muted=dark?'#a3a5cf':'#807eac',base=dark?'#2a3154':'#fdfdff';
   g.setTransform(2,0,0,2,0,0);g.clearRect(0,0,380,222);g.lineJoin=g.lineCap='round';
   function track(){line(28,166,348,166,muted,3);seq(27,i=>line(31+12*i,171,25+12*i,178,muted+'70',1.5))}
   function wave(x,y,w,h,n,f,c){curve(q=>[x+w*q,y+h*sin(n*2*pi*q+f)],150,c,3.6)}
   function shine(x,y){line(x-6,y,x+6,y,Y,2.5);line(x,y-6,x,y+6,Y,2.5)}
   seq(11,i=>dot(26+(i*123+k*7)%315,21+(i*i*27+k*5)%181,1.6+sin(t*.8+i)*.7,muted+'70'));
   shine(304,30+4*a);shine(38,179+5*b);
   switch(mode){
    case 'spring':{
      const h=134+38*a;
      box(20,19,104,10,ink,4);seq(9,i=>line(26+i*11,17,33+i*11,11,muted,2));
      line(72,29,72,39,ink,3);
      const f=q=>[72+19*sin(q*16*pi),39+q*(h-62)-5*cos(q*16*pi)];
      curve(f,280,ink,5);curve(f,280,dark?'#927cf5':'#b4a5ff',2.5);
      line(72,h-28,72,h,ink,3);line(12,134,353,134,muted,1.2,[4,5]);
      if(k<1100){line(216,47,216,190,ink,2);seq(15,i=>line(216,50+i*10,216+(i%5?12:23),50+i*10,ink));line(96,h,216,h,M,2,[4,4]);arr(175,48,175,h,R);txt('Δℓ',149,87,ink,18)}
      else{
       arr(150,198,150,58,muted,1.5);arr(150,134,358,134,muted,1.5);
       line(94,h,150,h,M,2.5,[3,4]);wave(150,134,193,38,1.33,t,R);
       orb(150,h,6.5,R);txt('x',135,59,ink);txt('t',354,155,ink);txt('+A',129,100,muted,12);txt('−A',129,177,muted,12)
      }orb(72,h,23,V);break
    }
    case 'charge':case 'magnet':{
     const mag=mode==='magnet',same=k===718;
     for(let d of [-1,1])seq(4,i=>{
      const fn=q=>[94+194*q,111+d*(18+22*i)*sin(q*pi)];
      curve(fn,55,i%2?B:V,1.8);let u=(t/5+i/4)%1;dot(...fn(u),4.3,Y)
     });
     if(mag){box(78,88,113,46,R);box(189,88,114,46,B);box(84,92,213,6,W+'66');txt('N',104,119,W,21);txt('S',277,119,W,21)}
     else{sign(94,111,24,R,'+');sign(288,111,24,B,'−');if(k===1116){arr(119,111,172,111,ink);arr(264,111,211,111,ink)}}
     break
    }
    case 'plates':{
     for(let i=0;i<2;i++){box(48,25+i*152,273,19,i?B:R);seq(8,j=>txt(i?'−':'+',65+j*34,40+i*152,W))}
     seq(7,i=>arr(65+39*i,51,65+39*i,168,muted,2));let s=(t/5)%1;
     if(k===1118){curve(z=>[53+243*z,148-88*z*z],90,V,3);orb(53+243*s,148-88*s*s,10,V)}
     else{sign(184,111-39*a,14,V,'+');if(k===1119)arr(207,83,207,141,ink)}
     break
    }
    case 'wave':case 'sound':case 'interference':case 'transverse':case 'standing':{
     if(mode==='interference'){for(let x of [129,244]){seq(6,i=>{let h=(t*12+20*i)%120;ring(x,112,h,.8*h,0,x===129?B+'af':V+'a5',2)});orb(x,112,11,x===129?B:V)}break}
     if(mode==='sound'){box(32,86,35,50,ink);g.beginPath();g.moveTo(55,87);g.lineTo(95+3*a,53);g.lineTo(95+3*a,170);g.lineTo(55,135);g.fillStyle=V;g.fill();
       seq(22,i=>{let x=120+i*10+7*sin(i*.75-t*2);seq(8,j=>dot(x,69+12*j,2.8,j%3?B:V))});break}
     arr(19,111,355,111,muted,2);
     if(mode==='transverse'){seq(54,i=>{let x=27+i*5.7,y=sin(i/54*pi*4-t)*43;line(x,111,x+y*.68,111+y*.55,B+'88',2);line(x,111,x,111-1.55*y,R+'88',2)});curve(q=>[27+308*q+29.24*sin(q*pi*4-t),111+23.65*sin(q*pi*4-t)],140,B,3);wave(27,111,308,-66.65,2,-t,R);txt('E',53,35,R);txt('B',307,167,B);break}
     const standing=mode==='standing',fn=q=>[29+310*q,111+61*sin(4*pi*q-(standing?0:t))*(standing?b:1)];
     curve(fn,180,V,4);seq(33,i=>{let chosen=standing?i%8===0:i===12;dot(...fn(i/32),chosen?6:3.5,chosen?Y:V)});
     if(!standing){line(145,49,145,174,muted,1,[3,4]);orb(...fn(12/32),10,R)}break
    }
    case 'thermal':case 'gas':case 'fluid':{
     let gas=mode==='gas',level=gas?53+20*a:54;
     if(k===1211)level=50;
     const left=93,right=292,top=level+15,ht=181-top;
     box(left,top,199,ht,gas?B+'16':M+'26');line(left,28,left,182,ink,4);line(right,28,right,182,ink,4);line(left,182,right,182,ink,4);
     if(gas){box(185,9,15,level,ink);box(96,level,193,15,V);box(96,level,193,4,'#bcb7ff')}
     if(mode==='fluid'){
      wave(96,top,193,2.1,2,t,B);box(146,top+26+12*a,71,61,V,6);arr(182,top+57+12*a,182,top-6+12*a,M);arr(182,top+57+12*a,182,top+100+12*a,R);
      seq(9,i=>line(297,68+14*i,309+(i%2?6:0),68+14*i,muted,2));
     }else{
      seq(30,i=>{let u=gas?.5+.5*sin(t*(.64+i%6*.1)+2.39*i):.5+.47*cos(i*19+t*.32),v=gas?.5+.5*cos(i*4.66+t*(.45+i%7*.19)):.5+.48*sin(i*37+t*.56);orb(105+174*u,top+10+(ht-20)*v,4+i%4,[B,V,R][i%3])});
      if(!gas){line(113,197,270,197,R,6);seq(4,i=>wave(119+47*i,43+5*sin(i+t),26,4,1,t,R))}
     }break
    }
    case 'planet':case 'nucleus':{
     const atom=mode==='nucleus';g.save();g.translate(189,109);
     const pos=(i,q)=>{let a=atom?i*pi/3-.4:-.22,u=(atom?100:62+42*i)*cos(q),v=(atom?40:26+18*i)*sin(q);return [u*cos(a)-v*sin(a),v*cos(a)+u*sin(a)]};
     seq(3,i=>curve(z=>pos(i,z*2*pi),120,[B,V,R][i],2.4));if(atom)seq(9,i=>orb(22*cos(i*2.27)*(i%2+.65),22*sin(i*2.27)*(i%2+.53),17,i%2?B:R));else orb(0,0,32,Y);
     seq(3,i=>orb(...pos(i,t*(atom?1:.36+i*.17)+2.3*i),atom?8:7+i*3,[M,B,V][i]));g.restore();break
    }
    case 'circuit':case 'meter':{
     if(mode==='meter'){ring(190,160,113,112,0,ink,5,pi,2*pi);seq(21,i=>{let h=pi*i/20;line(190-110*cos(h),160-110*sin(h),190-96*cos(h),160-96*sin(h),i>15?R:ink,2)});let h=pi*(.5+.24*a);arr(190,160,190-86*cos(h),160-86*sin(h),R,4);orb(190,160,12,V);txt('V',190,192,ink,20);break}
     const path=q=>{let d=q*696;return d<230?[74+d,51]:d<348?[304,51+d-230]:d<578?[652-d,169]:[74,747-d]};
     seq(4,i=>line(...path([0,230,348,578][i]/696),...path([230,348,578,696][i]/696),ink,4));seq(12,i=>dot(...path((t*.11+i/12)%1),5,V));
     box(166,152,45,34,base);line(176,145,176,193,R,5);line(199,156,199,182,B,5);txt('+',151,193,R);txt('−',221,193,B);
     dot(190,51,42,Y+'28');orb(190,51,25,Y);line(178,52,202,52,ink,2);break
    }
    case 'coil':{
      for(let j=0;j<2;j++){box(j?297:37,48,42,128,j?B:R);txt(j?'S':'N',j?318:58,120,W,21)}
      seq(5,i=>arr(87,57+27*i,288,57+27*i,muted+'ba',1.7));
      for(let r of [0,5,10]){let w=70*b-r*b,dy=23*a;line(190-w,48+dy,190+w,48-dy,Y,4);line(190-w,170+dy,190+w,170-dy,Y,4);for(let d of [-1,1])line(190+d*w,48-d*dy,190+d*w,170-d*dy,V,4)}
      line(190,24,190,194,ink,3);break
    }
    case 'mirror':case 'prism':case 'lens':{
      if(mode==='mirror'){line(34,151,344,151,B,7);line(190,20,190,180,muted,2,[4,4]);let d=95+36*a;arr(190-d,40,190,151,V,3);arr(190,151,190+d,40,R,3);ring(190,151,49,49,0,Y,3,1.5*pi-Math.atan(d/111),1.5*pi+Math.atan(d/111));orb(190,151,6,Y)}
      if(mode==='lens'){line(24,112,352,112,muted,2);ring(166,112,19,88,0,B,4);seq(7,i=>{let y=19*(i-3);line(31,112+y,166,112+y,V,2);line(166,112+y,346,112-y*.5,V,2);let d=(.17*t+i*.04)%1;dot(166+180*d,112+y*(1-1.5*d),4,Y)});orb(286,112,6,R);txt('F',286,139,ink)}
      if(mode==='prism'){g.beginPath();g.moveTo(110,161);g.lineTo(182,32);g.lineTo(254,161);g.closePath();g.fillStyle=B+'26';g.fill();g.strokeStyle=B;g.lineWidth=3;g.stroke();line(16,103,142,103,ink,4);let colors=k===905?[R]:[R,'#fa8945',Y,M,B,V];colors.forEach((c,i)=>{line(142,103,228,114+i,c,2);line(228,114+i,353,126+13*i,c,3);let d=(t*.36)%1;dot(228+125*d,114+i+(12+12*i)*d,3.6,c)})}break
    }
    case 'force':case 'slope':{
      g.save();g.translate(178,139);if(mode==='slope'||k===1020)g.rotate(-.3);
      line(-151,0,143,0,ink,4);box(-37,-72,74,71,V);box(-32,-67,64,9,'#ab97ff');
      if(mode==='slope'){arr(0,-35,0,-110,M);arr(0,-35,96+15*a,-35,Y);g.rotate(.3);arr(10,-34,10,67,R)}
      else{arr(0,-36,116,-73+25*a,Y);arr(0,-36,0,-116,B);arr(0,-36,0,62,R);arr(0,-36,-97,-36,M);txt('F',130,-79+25*a,ink,18)}
      dot(0,-35,5,W);g.restore();break
    }
    case 'car':case 'collision':{
      function cart(x,w,c,q){box(x-w/2,107,w,41,c,9);box(x-w*.38,82,w*.76,27,c,8);box(x-w*.27,87,w*.54,17,base,5);for(let d of [-1,1]){let u=x+d*w*.28;dot(u,149,16,ink);dot(u,149,9,base);line(u,149,u+7*sin(q),149-7*cos(q),V,4)}}
      track();if(mode==='collision'){let d=66*abs(cos(t*.68));cart(139-d,92,B,-d/16);cart(238+d,106,R,d/16);let h=57*sin(t*.68)*Math.sign(cos(t*.68));if(abs(h)>10){arr(139-d,59,139-d+h,59,ink);arr(238+d,59,238+d-h,59,ink)}}
      else{let z=195+80*sin(t*.66);cart(z,105,V,z/16);let h=cos(t*.66),dir=Math.sign(h);if(abs(h)>.17){arr(z,58,z+60*h,58,M);seq(3,i=>line(z-dir*(79+8*i),114+10*i,z-dir*63,114+10*i,B,3))}}
      break
    }
    case 'arc':case 'falling':{
      track();const arc=mode==='arc',fn=q=>[arc?32+299*q:186,arc?151-464*q*(1-q):27+124*q*q];seq(14,i=>dot(...fn(i/13),4,V+'70'));const q=(t/3)%1;orb(...fn(q),14,V);let [u,v]=fn(q);arr(u,v,u+(arc?31:0),v+(arc?47*(2*q-1):34*q),R);break
    }
    case 'lever':case 'scale':{
      g.beginPath();g.moveTo(191,104);g.lineTo(155,174);g.lineTo(227,174);g.fillStyle=ink;g.fill();g.save();g.translate(191,104);g.rotate(mode==='scale'?0:.17*a);line(-140,0,140,0,V,9);orb(-109,-19,16,B);orb(mode==='scale'?109:58,-26,23,Y);orb(0,0,7,M);g.restore();break
    }
    case 'clock':case 'circle':{
      const clock=mode==='clock';ring(183,110,81,81,0,V,4);seq(60,i=>dot(183+72*cos(i*pi/30),110+72*sin(i*pi/30),i%5?1:3,muted));
      let u=183+(clock?62:81)*sin(t),v=110-(clock?62:81)*cos(t);line(183,110,u,v,R,4);orb(183,110,7,V);
      if(clock)line(183,110,149,82,ink,5);else{orb(u,v,12,B);arr(u,v,u+50*cos(t),v+50*sin(t),M);arr(u,v,u-45*sin(t),v+45*cos(t),R)}break
    }
    case 'scope':case 'safety':case 'ruler':{
      g.save();g.translate(189,111);g.rotate(-.14);
      box(-141,-24,282,54,Y,7);seq(35,i=>line(-136+i*8,-23,-136+i*8,i%5?-12:0,ink,1.8));
      let u=65*a;line(u+30,37,u+73,90,V,18);dot(u,0,54,base);seq(9,i=>line(u-39+i*10,-21,u-39+i*10,i%2?-6:12,ink,2.3));ring(u,0,54,54,0,V,8);g.restore();break
    }
    case 'temp':{line(158,40,158,162,ink,31);dot(158,165,30,ink);line(158,41,158,162,base,22);line(158,160,158,87-37*a,R,15);orb(158,165,23,R);seq(12,i=>line(183,39+10*i,i%2?201:218,39+10*i,muted,2));txt('°C',252,60,ink,24);break}
    case 'sun':case 'energy':{dot(79,63,44,Y+'28');orb(79,63,30,Y);seq(3,i=>{let x=139+i*80,y=i===1?90:117;line(x,y,x,183,ink,5);seq(3,j=>{let a=j*pi*2/3+t;line(x,y,x+42*cos(a),y+42*sin(a),V,8)});orb(x,y,9,B)});line(89,184,340,184,M,5);break}
   }
  }
  const sync=()=>{button.innerHTML=ico(playing?'pause':'play');button.setAttribute('aria-label',playing?'Tạm dừng hình động':'Phát hình động');button.title=button.getAttribute('aria-label')};
  function tick(now){if(closed||!playing||!visible)return;
   if(!last||now-last>=33){phase+=last?Math.min(.083,(now-last)/1000)*1.55:0;last=now;paint()}
   raf=requestAnimationFrame(tick)
  }
  function update(){cancelAnimationFrame(raf);last=0;sync();if(visible&&playing&&!closed)raf=requestAnimationFrame(tick)}
  const watch=new IntersectionObserver(es=>{visible=es[0].isIntersecting;update()},{threshold:.03});watch.observe(el);
  button.onclick=()=>{playing=!playing;update()};
  function seek(e){const rect=el.getBoundingClientRect();phase=Math.max(0,Math.min(1,(e.clientX-rect.left)/rect.width))*2*pi;paint()}
  el.onpointerdown=e=>{el.setPointerCapture(e.pointerId);drag=true;playing=false;update();seek(e)};
  el.onpointermove=e=>{if(drag)seek(e)};el.onlostpointercapture=()=>drag=false;
  paint();sync();
  return ()=>{closed=true;watch.disconnect();cancelAnimationFrame(raf)};
 }
 return {mount,all};
})();


// Hình đồng bộ với đồ thị. Cùng một giá trị đầu vào cho hình, đồ thị và bảng đo.
const Workbench=(()=>{
 function mount(item){
  const k=item.key,[input,min,max,step,start,output]=StudyGraphs.specs[k];
  const plot=document.getElementById('knGraph'),panel=plot.parentElement;
  panel.classList.add('withModel');
  const pic=document.createElement('canvas');pic.width=840;pic.height=450;pic.id='knTwin';pic.setAttribute('aria-label','Minh họa theo '+input);
  plot.before(pic);
  const g=pic.getContext('2d'),B='#1184e6',V='#7250dc',P='#e7446f',M='#008e89',Y='#ffba3a',I='#253560',D='#879aba',W='#ffffff',F='#dce8f8';
  const {sin,cos,PI:pi,abs,sqrt}=Math;
  const fmt=v=>Number(v.toFixed(3)).toLocaleString('vi-VN');
  function line(x,y,u,v,c=I,w=2,d=[]){g.beginPath();g.moveTo(x,y);g.lineTo(u,v);g.setLineDash(d);g.lineWidth=w;g.strokeStyle=c;g.stroke();g.setLineDash([])}
  function arr(x,y,u,v,c=P,w=3){
    if(Math.hypot(u-x,v-y)<.3)return;
    const a=Math.atan2(v-y,u-x),r=Math.min(10,Math.hypot(x-u,y-v)*.6);
    line(x,y,u,v,c,w);for(let h of [-.52,.52])line(u,v,u-r*cos(a+h),v-r*sin(a+h),c,w)
  }
  function box(x,y,w,h,c,r=5){g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()}
  function circle(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,2*pi);g.fill()}
  function ring(x,y,r,c,w=2,h=r){g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.ellipse(x,y,r,h,0,0,2*pi);g.stroke()}
  function ball(x,y,r,c=B){circle(x,y,r,c);circle(x-r*.32,y-r*.4,r*.27,'#ffffff87');ring(x,y,r,I+'55',1)}
  function text(s,x,y,c=I,size=15,width=380){g.font='bold '+size+'px "Be Vietnam Pro",sans-serif';g.textAlign='center';g.fillStyle=c;g.fillText(s,x,y,width)}
  function series(n,fn){for(let i=0;i<n;i++)fn(i)}
  const graph=(f,c=V,w=3)=>{g.beginPath();series(241,i=>g.lineTo(...f(i/240)));g.strokeStyle=c;g.lineWidth=w;g.stroke()};
  function bar(left,right,f){f=Math.max(0,Math.min(1,f));box(44,85,332,40,F);if(f>0)box(44,85,332*f,40,V);if(f<1)box(44+332*f,85,332*(1-f),40,Y);text(left,116,67,V,14,162);text(right,301,67,I,14,162);line(44+332*f,79,44+332*f,134,I,2);text(fmt(100*f)+' %',210,154,V)}
  function meter(f,title,reading){let a=pi*f;g.lineWidth=6;g.strokeStyle=F;g.beginPath();g.arc(210,152,107,pi,2*pi);g.stroke();series(31,i=>{let t=i*pi/30;line(210-107*cos(t),152-107*sin(t),210-(i%5?100:93)*cos(t),152-(i%5?100:93)*sin(t),I,1.6)});arr(210,152,210-89*cos(a),152-89*sin(a),P);circle(210,152,7,I);text(title,210,26);text(reading,210,182,V,18)}
  function dim(x,u,y,title){line(x,y,u,y,V,1.6);for(let z of [x,u])line(z,y-6,z,y+6,V);text(title,(x+u)/2,y-10,V,14)}
  function tank(x,w,y){box(x,y,w,174-y,'#b9e4ff');line(x,27,x,174);line(x,174,x+w,174);line(x+w,27,x+w,174);line(x,y,x+w,y,B,2)}
  return (v,y)=>{
   const u=(v-min)/(max-min);
   g.setTransform(2,0,0,2,0,0);g.fillStyle='#f8faff';g.fillRect(0,0,420,225);g.lineCap='round';g.lineJoin='round';
   let cap='';
   switch(k){
    case 1005:{
     arr(175,53,259,53,V);text('Thuyền so với nước',217,35,V,13);
     arr(175,99,175+21*v,99,B);text('Nước so với bờ',210,88,B,13);
     arr(175,156,175+21*y,156,M);text('Thuyền so với bờ',225,140,M,13);
     cap='Vận tốc tổng hợp · '+fmt(y)+' m/s';break}
    case 605:{
     box(32,112,356,49,Y,3);series(101,i=>line(34+3.5*i,112,34+3.5*i,i%5?118:130,I,1));series(11,i=>text(2*i,34+i*35,148,I,12));
     const from=34+2.3*17.5,to=34+v*17.5;box(from,89,to-from,19,V);dim(from,to,67,fmt(y)+' cm');cap='Chiều dài bằng hiệu hai số đọc';break}
    case 606:case 813:case 1208:{
     const tare=k===606?85:0,weight=v-tare;
     box(113,128,194,60,I,14);box(134,140,152,35,'#d7fff3');text(fmt(v)+' g',210,164,M,20);
     box(92,122,236,8,D);box(149,34,122,88,F);box(149,120-(k===813?80:80*u),122,k===813?80:80*u,Y);
     if(k===813)text('100 cm³',210,90,I,17);else if(k===606)text(fmt(weight)+' g',210,90);else text(fmt(y)+' mol',210,90);
     cap=k===606?'Đã tính cả 85 g vỏ hộp':k===813?'Cùng thể tích, thay đổi vật liệu':'Mỗi mol có khối lượng 28 g';break}
    case 607:case 904:case 917:case 1122:{
     ring(116,107,71,V,4);series(60,i=>circle(116+63*sin(i*pi/30),107-63*cos(i*pi/30),i%5?1:2,I));arr(116,107,116+51*sin(v/max*pi*2),107-51*cos(v/max*pi*2),P);
     text(fmt(v)+(k===917?' h':' s'),116,132);text(output,295,87,I,13,188);text(fmt(y),295,121,V,24);cap=k===607?'Lấy tổng thời gian chia 20':k===904?'Cùng một lượng công 360 J':k===917?'Mỗi giờ tạo thêm 2,5 kWh':'Mỗi giây có 0,4 C qua tiết diện';break}
    case 608:case 1203:{
     const h=159-u*116;
     for(let x of [129,289]){line(x,41,x,168,D,20);line(x,41,x,168,W,15);line(x,h,x,168,P,10);ball(x,168,15,P);series(11,i=>line(x+16,43+i*11.6,x+(i%5?22:32),43+i*11.6,I,1.5))}
     text(fmt(v)+' °C',127,24);text(k===608?'+'+fmt(y)+' °C':fmt(y)+' K',286,24,V);cap=k===608?'Bên phải là độ tăng so với 18 °C':'Cùng một nhiệt độ trên hai thang đo';break}
    case 641:{
      line(60,131,360,131);series(7,i=>{line(60+50*i,127,60+50*i,141);text(i+'',60+50*i,157)});arr(60,101,60+y*50,101,V,5);ball(60,101,6,P);text(fmt(v)+' N',210,62,V,20);cap='Tỉ xích · 1 cm ứng với 5 N';break}
    case 642:case 1033:{
      const z=88+u*57;line(123,26,276,26,I,5);graph(q=>[175+16*sin(q*pi*20),28+q*(z-28)],V,3);box(145,z,60,33,B);text(fmt(v)+(k===642?' g':' cm'),175,z+22,W,13);line(202,88,316,88,D,1,[4,3]);line(202,z,316,z,D,1,[4,3]);line(252,88,252,z,P,3);text('Δℓ = '+fmt(k===642?y-12:v)+' cm',294,63,P,14);
      cap=k===642?'Chiều dài tự nhiên là 12 cm':'Độ lớn lực đàn hồi · '+fmt(y)+' N';break}
    case 648:case 649:case 651:case 1027:case 1224:{
      const total=({648:100,649:v,651:160,1027:5,1224:200})[k],a=({648:v,649:100,651:v,1027:v,1224:y})[k];
      bar((k===648?'Ánh sáng':k===651?'Đã dùng':'Hữu ích')+' · '+fmt(a),(k===651?'Giảm':'Còn lại')+' · '+fmt(total-a),a/total);
      cap='Tổng · '+fmt(total)+' '+({648:'J',649:'J',651:'kWh',1027:'kJ',1224:'MJ'})[k];break}
    case 655:case 1109:case 1116:case 1117:{
      const z=78+260*u;
      if(k===1109||k===1117)series(5,i=>{let radius=29+i*47;g.beginPath();g.arc(51,109,radius,-.86,.86);g.lineWidth=2;g.strokeStyle=D;g.stroke()});
      ball(42,109,16,k===655?Y:P);ball(z,109,12,k===1116?P:B);dim(42,z,63,fmt(v)+(k===655?' năm ánh sáng':k===1109?' m':' cm'));
      if(k===1116||k===1117){text('+',42,115,W);if(k===1116)text('+',z,115,W);arr(z+13,109,z+13+203*(min/v)**2,109,V);cap='Tăng khoảng cách gấp đôi, độ lớn còn ¼'}
      else if(k===655){arr(60,109,z-11,109,Y);cap='Thời gian ánh sáng truyền · '+fmt(y)+' năm'}
      else cap='Cường độ so với tại 1 m · '+fmt(y)+' %';break}
    case 709:case 1006:{
      box(139,41,18,128,I);box(216,41,18,128,I);line(149,65,223,65,P,3,[4,4]);box(162,54,50,60,V);box(120,113,135,34,B);ball(144,149,12,I);ball(229,149,12,I);line(55,161,366,161,D);arr(263,120,263+92*min/v,120,M);
      dim(162,212,40,k===709?'4 cm':'3 cm');cap='Thời gian chắn sáng · '+fmt(v)+' ms';break}
    case 710:case 711:case 1004:case 1007:case 1008:case 1009:case 1024:case 1025:case 1028:case 902:{
     let pos=65+u*282,origin=65;
     if(k===1007){pos=347-282*u;origin=159}
     if(k===1004){origin=191;pos=351-280*u;arr(origin,52,351,52,B);arr(351,79,pos,79,P);text('80 m',265,33)}
     if(k===1009)pos=65+y*282/88;
     if([902,1024,1025,1028,1008].includes(k)){
      pos=210;const speed=k===1008?y:v;arr(pos,75,pos+152*speed/(k===1008?14:max),75,M);text('v = '+fmt(speed)+' m/s',210,50,M)
     }
     line(29,144,389,144,I);seqRoad();
     function seqRoad(){series(14,i=>line(33+26*i,149,49+26*i,149,D,2))}
     if([710,711,1004,1007,1009].includes(k))dim(origin,pos,170,'');
     box(pos-28,107,56,28,V);box(pos-18,91,36,17,B);ball(pos-15,136,8,I);ball(pos+15,136,8,I);
     cap=output+' · '+fmt(y);break}
    case 713:case 1108:case 1110:case 1111:case 1113:case 1114:case 1219:{
     const cycles=({713:4,1108:v,1110:v,1111:v/30,1113:v/2,1114:2,1219:3/v})[k];
     line(43,105,377,105,D);graph(q=>[43+334*q,105-48*sin(2*pi*q*cycles+(k===713?u*4*pi:0))],B);
     if(k===1113){graph(q=>[43+334*q,105+48*sin(2*pi*q*cycles)],V,2);series(v+1,i=>ball(43+334*i/v,105,5,P));cap=v+' bụng và '+(v+1)+' nút'}
     else if(k===1114){ball(43,105,6,M);ball(43+334*u,105-48*sin(4*pi*u),7,P);cap='Hai điểm cách nhau '+fmt(v)+' m'}
     else if(k===713){cap='Phóng to 4 chu kì của âm 220 Hz';text(fmt(y)+' chu kì trong '+fmt(v)+' s',210,30)}
     else{dim(43,43+334/cycles,53,k===1110?'T':'λ');cap=k===1110?'Khoảng thời gian hiển thị · 10 ms':'Chiều dài hiển thị · '+(k===1108?6:k===1111?10:3)+' m'}break}
    case 717:{
     const z=138*u;line(210,36,210,178,I,5);series(10,i=>line(213,39+i*14,222,45+i*14,D));
     for(let d of [-1,1]){let x=210+d*z;ball(x,86,17,d<0?V:M);box(x-12,104,24,51,d<0?V:M)}
     dim(210-z,210+z,56,fmt(y)+' m');cap='Người và ảnh đối xứng qua gương';break}
    case 814:case 817:case 1034:{
     if(k===814){tank(128,152,171-v*.83);line(119,129.5,288,129.5,P,2,[4,4]);box(148,170-(v-50)*.76,107,(v-50)*.76,V);text(fmt(v)+' mL',331,176-v*.83,B);cap='Thể tích vật · '+fmt(v-50)+' cm³'}
     if(k===817){tank(67,276,95);box(159,31+64*u,102,64,V);box(159,95,102,64*u,B);arr(210,95+32*u,210,95-47*u,P);cap='Phần chìm · '+fmt(v)+' lít'}
     if(k===1034){tank(55,310,42);ball(183,42+115*u,10,P);line(235,42,235,42+115*u,I);text(fmt(v)+' m',279,67+64*u);cap='Áp suất dư · '+fmt(y)+' Pa'}break}
    case 815:{
      const w=36+u*245;box(210-w/2,95,w,38,V);arr(210,35,210,94,I);text('80 N',254,55);line(35,135,385,135,D);series(5,i=>arr(210-w*.45+i*w*.225,137,210-w*.45+i*w*.225,137+48*100/v,P));cap='Cùng một lực ép trên '+v+' cm²';break}
    case 819:case 1021:{
      const left=k===819?192:210-136*u-10,right=k===819?192+161*v:210+136*u+10;
      if(k===819){box(185,111,14,30,D);line(114,110,right+7,110,I,7);arr(114,44,114,110,P);arr(right,110,right,110+72*.1/v,M);dim(left,right,82,fmt(v)+' m');text('Tải',91,62)}
      else{line(left,113,right,113,I,5);arr(left,113,left,44,P);arr(right,113,right,182,B);dim(left,right,89,fmt(v)+' m')}
      cap=k===819?'Lực cân bằng · '+fmt(y)+' N':'Moment ngẫu lực · '+fmt(y)+' N·m';break}
    case 824:case 825:case 1123:case 1124:case 1126:case 827:{
     const full=({824:1,825:6,1123:20/30,1124:6,1126:1.5,827:2000})[k];
     meter(y/full,k===825?'Thang đo 6 V':input+' · '+fmt(v),fmt(y)+' '+({824:'A',825:'V',1123:'A',1124:'A',1126:'V',827:'J'})[k]);cap=k===825?'30 khoảng chia bằng nhau':output;break}
    case 905:{
      box(0,111,420,114,F,0);line(17,111,403,111,B);line(206,14,206,202,D,1.5,[5,4]);let j=v*pi/180,h=y*pi/180;
      arr(206-96*sin(j),111-96*cos(j),206,111,P);arr(206,111,206+93*sin(h),111+93*cos(h),V);text('Không khí',69,28);text('Thủy tinh',71,184);text('i = '+fmt(v)+'°',321,68,P);text('r ≈ '+fmt(y)+'°',331,160,V);break}
    case 909:case 910:{
      const f=k===909?y*5:v*7.5;
      line(30,110,390,110,D);ring(210,110,11,86,B,3);for(let d of [-1,1])ball(210+d*f,110,4,P);
      if(k===909){arr(210-2*f,110,210-2*f,71,V);arr(210+2*f,110,210+2*f,149,V);line(210-2*f,71,210+2*f,149,M);line(210-2*f,71,210,71,P);line(210,71,210+2*f,149,P);cap='Màn cách vật bốn tiêu cự'}
      else{series(3,i=>{let z=110-28*(i-1);line(33,z,210,z,V);line(210,z,210+f,110,V)});cap='Tiêu cự · '+fmt(v)+' cm'}
      break}
    case 912:{
     for(let i of [0,1]){let y=i?147:66;line(72,y,350,y);box(147,y-18,125,36,i?V:B);text((i?v:6)+' Ω',210,y+5,W)}
     for(let x of [72,350])line(x,66,x,147);line(26,105,72,105);line(350,105,394,105);cap='Hai điện trở song song · '+fmt(y)+' Ω';break}
    case 1011:case 1012:case 1026:{
     const arc=k===1012,pos=arc?61+285*u:193,h=arc?146*u*u:146*u;
     line(42,185,374,185,I,3);series(14,i=>{let a=i/13;circle(arc?61+285*a:193,26+146*a*a,3,D)});ball(pos,26+h,13,V);
     if(arc){arr(pos,26+h,pos+43,26+h,B);arr(pos,26+h,pos,26+h+25*u,P)}
     else{line(231,26,231,26+h,M);text(fmt(y)+(k===1011?' m':' m/s'),301,71+h*.5,M)}
     cap=arc?'Độ cao còn lại · '+fmt(y)+' m':input+' · '+fmt(v);break}
    case 1013:case 1023:case 1215:case 1220:{
     const angle=v*pi/180,dx=102*cos(angle),dy=-102*sin(angle);
     if(k===1013){arr(157,151,233.5,151,B);arr(157,151,157+dx,151+dy,V);line(157+dx,151+dy,233.5+dx,151+dy,D,1,[3,3]);line(233.5,151,233.5+dx,151+dy,D,1,[3,3]);arr(157,151,233.5+dx,151+dy,P);cap='Hợp lực · '+fmt(y)+' N'}
     else if(k===1023){arr(185,155,185+dx,155+dy,P);arr(185,155,327,155,B);line(185+dx,155+dy,185+dx,155,D,2,[4,3]);text('s',347,160,B);cap=y>1e-7?'Công dương':y< -1e-7?'Công âm':'Công bằng 0'}
     else{series(5,i=>arr(48,38+i*34,370,38+i*34,B,1.7));arr(210-dx*.71,106-dy*.71,210+dx*.71,106+dy*.71,V,6);text(k===1215?'I':'Mặt khung',122,23,V);text('B',367,25,B);cap=(k===1215?'Lực từ · ':'Từ thông · ')+fmt(y)+(k===1215?' N':' mWb')}break}
    case 1015:case 1018:{
     box(158,79,99,68,B);line(44,149,376,149);if(k===1015){arr(257,114,257+2.9*v,114,P);arr(158,114,158-2.9*6,114,M);text('6 N',127,96,M);text(v+' N',299,96,P)}
     else{arr(210,113,210,113-88*u,Y);arr(158,114,158-88*u*.2,114,P);text('N',236,33);text('Ma sát',107,95,P)}cap=output+' · '+fmt(y);break}
    case 1020:{
     g.save();g.translate(143,174);g.rotate(-v*pi/180);line(0,0,149,0,I,4);box(58,-36,43,34,V);arr(79,-19,79-55*sin(v*pi/180),-19,P);g.restore();text(fmt(v)+'°',293,93);cap='Gia tốc dọc dốc · '+fmt(y)+' m/s²';break}
    case 1032:{
     ring(209,107,77,D);ball(286,107,12,V);arr(286,107,286,107-85*u,M);arr(286,107,286-77*u*u,107,P);text('v',311,49,M);text('F',215,94,P);cap='Lực hướng vào tâm · '+fmt(y)+' N';break}
    case 1103:case 1104:case 1105:case 1106:case 1107:{
     if(k===1106){
      const w=28*y;
      box(210-w,72,2*w,12,'#e0ddff');line(49,78,371,78,D,1.5);line(210,48,210,100,I);
      dim(210-w,210+w,46,'2A');ball(210-w,78,10,B);ball(210+w,78,10,V);text('O',210,120,I,13);
      text('Biên độ tương đối · '+fmt(y),210,156,V);cap='Tần số riêng 5 Hz';break
     }
     const z=k===1103?v/5:k===1104?y/4:k===1105?v:v/8;
     line(42,78,378,78,D);for(let d of [-1,0,1]){line(210+145*d,63,210+145*d,88,I);text(d===0?'O':d<0?'−A':'+A',210+145*d,46)}
     ball(210+145*z,78,16,V);
     if(k===1105||k===1107){box(54,120,312,22,Y);box(54,120,312*z*z,22,V);text('Thế năng '+fmt(z*z*100)+' %',125,165,V,14);text('Động năng '+fmt(100-z*z*100)+' %',300,165,I,14);cap='Tổng cơ năng không đổi'}
     else if(k===1103){arr(210+145*z,119,210+145*z-80*z,119,P);text('a = '+fmt(-16*v)+' cm/s²',210,161,P);cap='Tốc độ · '+fmt(y)+' cm/s'}
     else{text('x = '+fmt(y)+' cm',210,146,V,18);cap='t = '+fmt(v)+' s'}break}
    case 1115:{line(51,69,372,69);line(51,146,372,146);line(51,69,51,146);box(120,72,5,71,B);box(120+v*4.6,72,5,71,V);dim(120,120+v*4.6,49,fmt(v)+' cm');cap='Hai vị trí cộng hưởng liên tiếp';break}
    case 1119:case 1120:case 1121:{
     if(k===1120){line(61,44,61,170,I);line(52,128,365,128,D,1,[5,4]);text('0 V',32,132);box(112,78,62,50,B);box(252,128-v*4.17,62,v*4.17,V);text('M',143,56);text('N',283,35);cap='Hiệu điện thế MN · '+fmt(y)+' V'}
     else{box(45,29,21,152,P);box(354,29,21,152,B);series(6,i=>{text('+',56,49+24*i,W);text('−',365,49+24*i,W);arr(80,44+24*i,340,44+24*i,D,k===1121?.4+u*3:1.6)});if(k===1119){ball(210+v*39,105,11,V);arr(210,105,210+v*39,105,P)}cap=output+' · '+fmt(y)}break}
    case 1202:case 1209:case 1210:case 1211:case 1213:{
     const ht=k===1209?v*13:k===1210?v*.22:k===1213?v*34:k===1211?103:52+u*74,top=178-ht;
     box(95,top,193,ht,'#dceeff');line(95,20,95,178);line(95,178,288,178);line(288,20,288,178);
     box(183,8,16,top-9,D);box(96,top-12,191,12,V);series(23,i=>{const a=(i*.348+(.75+u)*sin(i*2))%1,b=(i*.259+u*cos(2*i))%1;ball(103+abs(a)*175,top+4+abs(b)*(ht-8),3.5,i%3?B:P)});
     if(k===1202){arr(31,148,90,148,P);text('Q',48,129,P);text('A′',324,65,V);arr(323,135,323,135-u*60,V)}
     else{text(k===1210?'p cố định':k===1209?'T cố định':k===1211?'V cố định':'T₂ = 3T₁',345,87,V,13);text(k===1210?fmt(y)+' L':k===1213?'V₂/V₁ = '+fmt(v):fmt(y)+' kPa',342,126,I,13)}
     cap=({1202:'Nội năng biến thiên · '+fmt(y)+' J',1209:'p × V = 600 kPa·L',1210:'V / T = 0,01 L/K',1211:'p / T = 0,4 kPa/K',1213:'p₂ / p₁ = '+fmt(y)})[k];break}
    case 1205:case 1206:case 1207:{
     const melt=k===1206?1:Math.min(1,v/334);tank(111,198,k===1206?55+113*u:61);
     if(k!==1206){const z=82*sqrt(1-melt);box(210-z/2,61-.13*z,z,z,'#89bcff',10);if(z>29)text('Đá',210,60+z*.47,I)}
     if(k===1206||v>334)series(6,i=>circle(127+i*31,19+32*((i*1.3+4*u)%1),3+i%3,D));
     cap=k===1205?'Khối lượng đã tan · '+fmt(y)+' g':k===1206?'Đã hóa hơi · '+fmt(v)+' kg':melt===1?'Nước · '+fmt(y)+' °C':'Đá đang tan ở 0 °C';break}
    case 1221:{
     series(v,i=>{let r=12*sqrt(i),a=i*2.4;ball(205+r*cos(a),104+r*sin(a),10,i<11?P:B)});text('11 p',74,103,P,18);text(y+' n',340,103,B,18);cap='Số khối · '+v;break}
    case 1223:case 1225:{
     series(100,i=>circle(73+i%20*14.5,51+27*Math.floor(i/20),5.5,(i*37)%100<Math.round(y)?V:F));cap='Hạt mẹ còn lại · '+fmt(y)+' %  (hình làm tròn)';break}
    default:throw Error('Thiếu hình '+k)
   }
   if(cap)text(cap,210,211,I,14)
  }
 }
 return {mount};
})();
