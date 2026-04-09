1. `mongoimport` có những options nào để tăng tốc import?
--numInsertionWorkers — tăng số luồng insert song song
--batchSize — điều chỉnh số document mỗi batch
--bypassDocumentValidation — bỏ qua validation để nhanh hơn
--drop — xóa collection trước khi import thay vì merge

2. Làm sao xử lý duplicate key error?
Có 3 cách: dùng ordered: false để bỏ qua lỗi và tiếp tục insert các document còn lại, dùng upsert để cập nhật nếu đã tồn tại, hoặc catch lỗi E11000 và xử lý riêng từng trường hợp.

3. Pre-validation vs post-insert error handling khác nhau thế nào?
Pre-validation kiểm tra dữ liệu trước khi gửi lên MongoDB — lọc duplicate, validate format ngay trong code Node.js, tránh được round-trip không cần thiết. Post-insert error handling xử lý lỗi sau khi MongoDB trả về — đơn giản hơn nhưng tốn thêm một lần gọi DB cho mỗi lỗi.

4. Khi nào nên dùng `upsert` thay vì `insert`?
Dùng `upsert` khi không biết chắc record đã tồn tại hay chưa — ví dụ sync dữ liệu từ hệ thống khác, import lại file đã import trước đó, hoặc khi muốn cập nhật nếu tồn tại và tạo mới nếu chưa có.

5. Progress tracking trong bulk import cài đặt thế nào?
Đếm số record đã xử lý sau mỗi batch và tính phần trăm so với tổng. Ví dụ sau mỗi insertMany tăng biến đếm lên và log (inserted/total * 100)%. Có thể dùng thư viện như cli-progress để hiển thị thanh tiến trình đẹp hơn.