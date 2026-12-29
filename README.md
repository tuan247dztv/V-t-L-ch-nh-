# Thanh Tuấn Edu · Bản thử nghiệm

Cổng học tập chung cho Toán học và Vật lý lớp 6–12. Gói này chứa toàn bộ mã nguồn của trang chung, hai môn và trang giáo viên. Không chép chồng lên các dự án môn học cũ.

## Xem thử trên máy

1. Giải nén thư mục và mở terminal tại nơi có tệp index.html ở cấp ngoài cùng.
2. Chạy `python -m http.server 8080` rồi vào `http://localhost:8080/`.
3. Chọn lớp rồi chọn môn. Trong trang môn học, bấm tên môn ở góc trên bên trái để chuyển môn, xem hồ sơ hoặc trở về trang chủ.

Để xem mà không kết nối lớp thật, dùng bản HTML xem thử riêng. Bản HTML dùng tài khoản mẫu, lưu tạm trong bộ nhớ và mất dữ liệu khi tải lại. Xử lý PDF, đồng bộ, đăng ký và giao bài thật cần bản triển khai.

## Đưa lên dự án thử nghiệm riêng

- Đưa các tệp ở gốc gói ZIP và các thư mục con lên cùng một kho GitHub mới. Giữ nguyên đường dẫn, kể cả thư mục admin.
- Dùng một dự án web tĩnh. Chọn thư mục gốc có index.html và vercel.json. Không cần bước biên dịch. Dùng địa chỉ thử nghiệm trước khi gắn tên miền.
- Tên miền dự kiến là thanhtuan.click. Gói mã không tự thay đổi DNS, định tuyến hoặc chuyển dữ liệu của các tên miền cũ. Nếu cần giữ liên kết cũ, cấu hình chuyển hướng riêng sau khi đã kiểm tra.
- Trang chủ ở `/`, Toán ở `/toan/`, Vật lý ở `/vatly/`, hồ sơ ở `/hoso/` và giáo viên ở `/admin/`.

## Tài khoản và dữ liệu

Hai môn dùng lại địa chỉ Google Apps Script đã cấu hình trong các tệp toan/config.js, vatly/config.js, admin/admin.js và admin/admin-toan.js. Nếu đổi máy chủ, cập nhật cùng một địa chỉ ở cả bốn nơi. Bản mã nguồn có thể ghi vào hệ thống hiện có. Hãy thử với một bản sao Apps Script và bảng tính dành riêng cho thử nghiệm trước khi dùng dữ liệu lớp thật.

Dữ liệu Toán có nhãn [TOÁN] và mã riêng. Các bản ghi cũ thiếu nhãn môn được hiểu là Vật lý. Nếu tiếp tục dùng trang Vật lý cũ song song, hãy dùng phiên bản đã tách môn. Việc lọc này nằm trong giao diện.

Cơ chế quản trị cũ còn lấy mật khẩu quản trị về trình duyệt để so sánh. Cần xác thực, kiểm tra quyền đọc và ghi ngay tại máy chủ trước khi mở công khai với dữ liệu thật. Bản này không gồm mã máy chủ Apps Script. Không sử dụng tài khoản hoặc mật khẩu thật trong bản xem thử.

Khi hai môn cùng tên miền, đăng nhập ở một môn dùng được ở môn còn lại. Lịch sử hiển thị trong hồ sơ, XP, huy hiệu, chuỗi ngày và kho đề tự soạn dùng bộ nhớ trình duyệt. Xuất JSON theo từng môn ở kho đề cũ trước khi chuyển địa chỉ, rồi nhập đúng môn trên trang mới. Các kết quả đã lưu trong bộ nhớ của tên miền cũ không tự chuyển sang tên miền mới.

Đấu trường dành cho hai bạn chơi luân phiên trên cùng máy. Mỗi người trả lời 4 câu. Thử thách cá nhân tính điểm tốt nhất mỗi ngày theo giờ Việt Nam. Biểu đồ theo chương xuất hiện khi có dữ liệu từ ít nhất ba chương trong một môn và hiển thị tối đa sáu chương gần đây. Kết quả chơi không được nộp vào lớp.

