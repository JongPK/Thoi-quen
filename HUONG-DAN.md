# Thói quen trong tuần trên iPhone

Có hai cách. Cách B cho bạn một ứng dụng riêng trên màn hình chính, chạy được cả khi không có mạng. Mình khuyên dùng cách B.

## Cách A: dùng bản trong claude.ai (không cần cài gì)

Mở ứng dụng Claude trên iPhone, hoặc mở Safari rồi vào https://claude.ai/artifact/Xps3YAmjWbFdYyLqBvwej2 (đã đăng nhập). Bản này có đồng bộ giữa các thiết bị và nút thêm thẳng vào Google Calendar.

Lưu ý: nếu bạn dùng "Thêm vào Màn hình chính" cho đường dẫn claude.ai, iPhone có thể bắt đăng nhập lại vì ứng dụng ở Màn hình chính lưu đăng nhập tách riêng với Safari. Mình chưa thử việc này. Muốn có ứng dụng riêng thì dùng cách B.

## Cách B: ứng dụng riêng

### Bước 1. Giải nén
Mở ứng dụng **Tệp**, chạm vào `thoi-quen-app.zip`. iPhone tạo một thư mục chứa 8 tệp.

### Bước 2. Đưa lên mạng bằng GitHub Pages (làm hoàn toàn trên iPhone, miễn phí)
1. Mở Safari, vào github.com, tạo tài khoản miễn phí.
2. Bấm dấu **+**, chọn **New repository**. Đặt tên `thoi-quen`, chọn **Public**, bấm **Create repository**.
3. Ở trang kho vừa tạo, bấm liên kết **uploading an existing file**.
4. Bấm **choose your files**, chọn **Duyệt**, vào thư mục vừa giải nén và chọn **đủ cả 8 tệp**.
5. Kéo xuống cuối trang, bấm **Commit changes**.
6. Vào **Settings**, rồi **Pages**. Nếu không thấy trên điện thoại, chạm biểu tượng **aA** trên thanh địa chỉ và chọn "Yêu cầu trang web cho máy tính". Ở mục Source chọn **Deploy from a branch**, Branch chọn **main**, thư mục **/ (root)**, rồi **Save**.
7. Đợi khoảng 1 đến 2 phút rồi tải lại trang Pages. Bạn sẽ thấy địa chỉ dạng `https://tên-của-bạn.github.io/thoi-quen/`.

Kho này công khai nhưng chỉ chứa mã ứng dụng, không có dữ liệu của bạn. Nếu bạn có máy tính, kéo thả thư mục vào https://app.netlify.com/drop sẽ nhanh hơn.

### Bước 3. Cài lên màn hình chính
1. Mở địa chỉ vừa có bằng **Safari**. Phải dùng Safari.
2. Bấm nút **Chia sẻ** (hình vuông có mũi tên hướng lên).
3. Kéo xuống, chọn **Thêm vào Màn hình chính**, bấm **Thêm**. Nếu thấy công tắc "Mở dưới dạng ứng dụng web" thì bật nó.

Từ giờ bạn mở bằng biểu tượng trên màn hình chính. Ứng dụng chạy toàn màn hình và dùng được khi không có mạng.

## Dùng trên iPhone

- **Sao lưu:** tab Sao lưu, bấm **Tải bản sao lưu**. Bảng chia sẻ hiện ra, chọn **Lưu vào Tệp**. Muốn khôi phục thì bấm "Khôi phục từ tệp sao lưu" và chọn tệp đó.
- **Nhắc giờ qua Lịch:** tab Kế hoạch, bấm **Tải tệp lịch (.ics)**, chọn **Lưu vào Tệp**. Mở tệp đó trong ứng dụng Tệp, iPhone sẽ hiện các sự kiện và cho bạn thêm vào Lịch. Chuông nhắc của Lịch kêu đúng giờ kể cả khi bạn đã đóng ứng dụng. Nếu Google Calendar đã được thêm vào ứng dụng Lịch của iPhone, bạn có thể chọn lịch Google khi thêm.
- **Nhắc giờ trong ứng dụng:** các banner nhắc và cảnh báo chỉ hiện khi bạn đang mở ứng dụng.
- **Dữ liệu:** nằm ngay trong ứng dụng trên điện thoại và không tự đồng bộ. Gỡ ứng dụng hoặc xóa dữ liệu trang web sẽ mất dữ liệu. Safari có thể dọn dữ liệu của trang web lâu không mở; ứng dụng đã thêm vào Màn hình chính ít bị ảnh hưởng hơn nhưng bạn vẫn nên sao lưu định kỳ. Muốn chuyển sang máy khác thì dùng Sao lưu rồi Khôi phục.

## Cập nhật ứng dụng

Khi có bản mới, vào kho GitHub, bấm **Add file**, **Upload files** và tải các tệp mới lên để ghi đè. Sau đó mở ứng dụng hai lần để thấy bản mới.

## Điều chưa được kiểm chứng

Mình chưa chạy ứng dụng trên iPhone thật. Bảng chia sẻ, việc cài lên Màn hình chính, chế độ toàn màn hình và thanh trạng thái mới được kiểm tra bằng mô phỏng. Nếu có bước nào trên máy bạn khác với hướng dẫn, hãy cho mình biết.

## Muốn có ứng dụng trên App Store?

Mình không làm được ở đây. Đưa ứng dụng lên App Store cần tài khoản Apple Developer trả phí và máy Mac có Xcode.

## Nếu sau này dùng Android

Mở địa chỉ ở bước 3 bằng Chrome, bấm menu ba chấm, chọn **Cài đặt ứng dụng**.
