1. Tại sao không nên load toàn bộ vào RAM?
Vì find({}) không có giới hạn sẽ load toàn bộ kết quả vào heap của Node.js. Với dataset lớn như 1 triệu record, server có thể hết RAM và crash. Cursor stream chỉ giữ một batch nhỏ trong bộ nhớ tại một thời điểm nên RAM ổn định.

2. `batchSize` trên cursor ảnh hưởng thế nào?
`batchSize` quyết định MongoDB trả về bao nhiêu document mỗi lần fetch từ server về client. `batchSize` nhỏ → nhiều round-trip hơn nhưng RAM thấp. `batchSize lớn` → ít round-trip hơn nhưng tốn RAM hơn. Thường dùng 500–1000 là hợp lý.

3. `$out` vs `$merge` khác nhau thế nào?
`$out` xóa toàn bộ collection đích rồi ghi mới hoàn toàn — không giữ lại dữ liệu cũ. `$merge` linh hoạt hơn, có thể insert mới, update nếu đã tồn tại, hoặc giữ nguyên — collection đích không bị xóa.

4. Stream-based export hoạt động ra sao?
Thay vì chờ fetch hết dữ liệu rồi mới gửi response, cursor stream đọc từng batch từ MongoDB và pipe thẳng vào HTTP response. Client nhận được dữ liệu ngay từ đầu trong khi server vẫn đang đọc tiếp — giảm memory và giảm thời gian chờ.

5. JSON streaming vs CSV: ưu/nhược điểm?
JSON streaming giữ nguyên kiểu dữ liệu (number, boolean, nested object), dễ parse ở client nhưng file nặng hơn vì có nhiều ký tự như {}, "". CSV nhẹ hơn, dễ mở bằng Excel nhưng chỉ hỗ trợ dạng phẳng, không có nested object, và mọi giá trị đều là string.