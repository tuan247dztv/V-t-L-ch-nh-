# Thanh Tuấn Edu · Đấu trường sinh tồn

## Cập nhật dự án

Đây là gói thay đổi tích lũy cho ThanhTuanEdu_GitHub.zip. Nếu đã cài ThanhTuanEdu_NutDauTruong.zip hoặc ThanhTuanEdu_DauTruongGemini.zip, bạn có thể dùng trực tiếp gói mới. Giải nén vào thư mục gốc có index.html, toan/ và vatly/, giữ nguyên các thư mục con. So sánh trước nếu bạn đã tùy chỉnh các tệp trùng tên, đặc biệt là vercel.json và portal.js. Đưa các tệp đã giải nén lên GitHub, không đưa khóa hay tệp .env vào kho mã nguồn.

**Thử ngay** bằng cách mở ThanhTuanEdu_DauTruongSaiyan.html trong Chrome hoặc Edge. Bản thử riêng hỗ trợ Kho trên web và AI ôn điểm yếu, không kết nối tài khoản, dịch vụ AI hoặc phòng thật. Trên trang chủ bấm **Đấu trường → Đấu với máy → Vật lý → Lớp 11**, tìm “giao thoa” rồi chọn **Giao thoa ánh sáng · Hai khe Young**. Bấm tên bài sẽ bắt đầu ngay. Chọn lại môn hoặc lớp bằng thanh bước phía trên.

## Lựa chọn nguồn câu hỏi

- **Kho trên web** lấy dữ liệu của bản Thanh Tuấn Edu đi kèm. Có 112 phần Toán (1.344 câu luyện và ôn kỳ), 79 phần Vật lý (1.458 câu, trong đó có 16 câu kèm đồ thị). 84 bài Toán có thêm biến thể số liệu từ trình tạo câu của website. Đây là dữ liệu đóng gói tại thời điểm cập nhật, không tự đồng bộ với đề mới của giáo viên.
- **AI ôn điểm yếu** dùng cùng kho. Sau mỗi câu, bộ phân loại Naive Bayes học từ các từ và cặp từ trong câu hỏi, lời giải cùng kết quả vừa trả lời. Nó xếp câu còn lại theo độ giống với dạng làm sai. Đấu máy chỉ xét phần trả lời của bạn, đấu đôi ưu tiên dạng ít nhất một người làm sai. Đây là gợi ý trong trận, không gửi dữ liệu tới mô hình bên ngoài và không tự viết câu mới.
- **Gemini** tạo câu mới theo môn, lớp và bài. Nếu chưa cấu hình thì khi chọn, sảnh giải thích lý do và hiện nút dùng AI ôn điểm yếu. Tệp HTML tải về không kết nối máy chủ. Muốn dùng Gemini thật, hãy vào trang đã triển khai trên Vercel. Khi máy chủ có đủ biến, nhãn kết nối cho biết đã có cấu hình. Khả năng sử dụng khóa thực tế chỉ được kiểm tra khi yêu cầu tạo câu.
- Mục **SGK** của Vật lý có thêm 158 bài từ school.js, gồm bài kiểm tra của từng bài học và câu ôn nhanh được chuyển từ nội dung bài. Với câu trả lời số, hệ thống thêm lựa chọn nhiễu. Một số câu có 3 phương án. Các bài ít câu có thể lặp sớm. Chọn Luyện tập để có nhiều câu hơn hoặc Gemini để soạn thêm. Mục **Ôn kỳ** của cả hai môn có giữa kỳ và cuối kỳ I, II. Tìm kiếm không dấu duyệt cả các mục.

## Nhân vật

Trong sảnh, chọn Goku hoặc Vegeta, kéo để xoay và bấm Cận cảnh. Bốn nút bên dưới chỉ để xem thử. Mỗi trận bắt đầu ở cấp 1. Đúng 5 câu liên tiếp lên cấp 2 Super Saiyan, thêm 5 câu liên tiếp lên cấp 3 Super Saiyan Blue, thêm 5 câu liên tiếp lên cấp 4 Bản năng vô cực (Goku) hoặc Bản ngã tối thượng (Vegeta). Sau đó tiếp tục tăng sát thương nhưng giữ hình dạng cuối. Sai hoặc hết thời gian chỉ làm mất chuỗi đang tích lũy.

Ba GLB gốc đều là lưới tĩnh chưa có khung xương và chất liệu. Bản web dùng hai dáng Goku và một dáng Vegeta, đã tối ưu hình học và tô màu theo vùng bằng shader. Các chuyển động gồng, ra đòn và trúng đòn là chuyển động lập trình, có thể thấy biến dạng cục bộ ở khớp. Nếu thiết bị không có WebGL, ảnh kết xuất sẵn sẽ thay mô hình 3D.

## Gemini trên Vercel

Dự án cần chạy Node.js Functions ở thư mục gốc. Máy chủ nhận yêu cầu tại /api/arena. Ở Vercel, mở dự án → Settings → Environment Variables. Chọn đúng môi trường (ví dụ Production), thêm các biến sau, lưu rồi Redeploy.

| Biến | Giá trị cần đặt |
|---|---|
| GEMINI_API_KEY | Khóa mới tạo trong [Google AI Studio](https://aistudio.google.com/apikey). Chỉ lưu trên máy chủ. |
| ARENA_AI_PIN | Mã tạo đề do giáo viên tự đặt, tối đa 64 ký tự. Đây là mã lớp chia sẻ với người được phép dùng AI, khác với khóa Google và mật khẩu quản trị. |
| GEMINI_MODEL | Có thể bỏ qua. Mặc định dùng gemini-3.1-flash-lite. Nếu tài khoản không hỗ trợ, chọn mô hình tương thích generateContent và JSON Schema. |
| ARENA_AI_DAILY_LIMIT | Có thể bỏ qua. Mặc định 80 lần yêu cầu tạo nhóm câu mỗi ngày UTC, gồm cả lần lỗi. Một trận có thể dùng nhiều lần. |

Hãy vô hiệu hóa khóa đã chia sẻ trong tin nhắn. Không gửi khóa mới qua chat. Không dán khóa Google vào ô mã lớp. Nếu thiếu Redis, chế độ đấu với máy vẫn chạy Gemini khi đã có cả khóa lẫn mã lớp. Khi đó giới hạn yêu cầu chỉ tính trên từng tiến trình và có thể được đặt lại khi tiến trình khởi động lại. Đặt hạn mức của dự án Google để kiểm soát chi phí. Có thể phát sinh phí API, lưu trữ và máy chủ.

Khi bật AI, trang chọn bài hiển thị Gemini làm nguồn mặc định. Nhập mã lớp trước khi bấm tên bài. Nếu chọn **Kho trên web** sẽ không gọi AI. Khi đã cấu hình cả hai dịch vụ, Gemini được ưu tiên. Phiên bản này giữ tương thích với cấu hình OPENAI_API_KEY cũ khi không đặt GEMINI_API_KEY. Không tự đổi nhà cung cấp khi gọi Gemini thất bại.

## Đấu hai người trên Vercel

Thêm kho Redis tương thích Upstash REST đọc ghi, hỗ trợ EVAL. Cấu hình UPSTASH_REDIS_REST_URL và UPSTASH_REDIS_REST_TOKEN (hoặc KV_REST_API_URL và KV_REST_API_TOKEN). Triển khai lại. Không đặt ARENA_LOCAL trên Vercel. Khi có Redis, hạn mức AI dùng chung qua các tiến trình.

Nếu thật sự muốn mở tạo đề công khai cho mọi người và đã cấu hình Redis, có thể đặt ARENA_AI_PUBLIC=1 thay cho mã lớp. Bất kỳ người truy cập nào cũng có thể tiêu hao hạn mức AI khi bật tùy chọn này. Mặc định tắt.

1. Người tạo chọn **Tạo phòng → Môn → Lớp**, đặt biệt danh, chọn nguồn câu hỏi, nhập mã lớp nếu dùng AI rồi bấm tên bài.
2. Gửi mã phòng 6 số cho đối thủ. Bạn kia bấm **Vào phòng**, nhập biệt danh và mã phòng. Người vào phòng không phải nhập mã lớp.
3. Trận đấu bắt đầu khi đủ hai người. Máy chủ giữ đáp án cho đến khi cả hai chốt hoặc hết giờ. Có thể tải lại cùng tab để khôi phục phiên nếu trình duyệt cho phép sessionStorage. Phòng tự hết hạn sau 30 phút không cập nhật trạng thái. Rời trận đóng phòng. Điểm đấu không thay đổi sổ điểm lớp.

## Thử trên cùng Wi-Fi

Cài Node.js 22 hoặc 24. Chạy `node play.cjs` từ thư mục gốc sau khi chép bản cập nhật. Mở http://localhost:3210/arena/ trên máy chủ, dùng địa chỉ LAN in ở terminal cho thiết bị khác cùng mạng. Không cần Redis. Dừng bằng Ctrl+C sẽ xóa dữ liệu phòng. Máy chủ này dùng cho mạng lớp tin cậy. Chỉ dùng kho có sẵn trên HTTP, dùng HTTPS cho mã lớp. Máy chủ tệp tĩnh đơn thuần không chạy API.

## Luật và dự phòng

- Mỗi bên có 370 HP. Đúng gây 10 sát thương ở cấp đầu. Mỗi 5 câu đúng liên tiếp tăng 1 cấp và thêm 5 sát thương ngay từ câu đó. Sai hoặc hết 40 giây sẽ ngắt chuỗi, vẫn giữ cấp. Hai bên cùng đúng thì cùng ra đòn. Hết máu cùng lúc là hòa.
- Không có số câu tối đa. Nếu cả hai cùng sai sẽ không mất máu. Hết trận có thể xem đáp án và lời giải 100 câu gần nhất. Chế độ chơi luân phiên cũ vẫn được giữ riêng.
- Danh mục có 350 lựa chọn, gồm 112 mục Toán và 238 mục Vật lý lớp 6–12. Máy chủ gửi tên môn, lớp, bài, nội dung tham khảo và số lượt. Trong phòng có lưu trạng thái, máy chủ còn gửi tối đa 24 đề bài gần đây để hạn chế lặp. Không gửi biệt danh, mã lớp hay mã phòng cho mô hình.
- Mỗi lần yêu cầu 8 câu riêng cho bài đã chọn. Khi còn 4 câu, hệ thống chuẩn bị nhóm kế tiếp. Nếu đang đợi câu mới, đồng hồ tạm dừng. Nếu Gemini gặp lỗi ngay từ đầu, kiểm tra khóa, mã lớp, mô hình, hạn mức hoặc chọn kho có sẵn. Nếu lỗi giữa trận, hệ thống tiếp tục với kho dự phòng cùng bài hoặc đảo phương án để ôn lại chính câu trong trận khi bài đó chưa có kho. Hệ thống thử lại sau thời gian chờ khi còn ít câu. Không bảo đảm mọi câu đều mới hoặc luôn đúng. AI phù hợp để luyện tập, cần kiểm chứng khi dùng chấm điểm.
- Các bộ câu hỏi lấy từ trang hiện có chưa được kiểm định độc lập toàn bộ. Nếu dùng làm bài kiểm tra chính thức, hãy rà lại tính chính xác, đáp án và cách diễn đạt.
