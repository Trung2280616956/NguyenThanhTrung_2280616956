1. Tại sao `skip()` chậm với dataset lớn?
MongoDB phải scan và đọc qua toàn bộ N document đầu tiên rồi mới bỏ đi, chỉ để lấy page tiếp theo. skip(9900) nghĩa là MongoDB phải đọc qua 9900 document vô ích. Trang càng sau, thời gian càng tăng tuyến tính.

2. Cursor-based pagination hoạt động thế nào?
Thay vì dùng skip, lưu lại _id của document cuối cùng trong page hiện tại, rồi query { _id: { $gt: lastId } } cho page tiếp theo. MongoDB dùng index trên _id để nhảy thẳng đến vị trí cần — không cần scan qua các document trước đó nên tốc độ ổn định dù ở trang nào.

3. Streaming response cho download lớn khác gì response thông thường?
Response thông thường chờ xử lý xong toàn bộ rồi mới gửi một lần — tốn RAM và client phải chờ lâu. Streaming response gửi dữ liệu ngay khi có từng chunk, client bắt đầu nhận được ngay lập tức, server không cần giữ toàn bộ trong RAM.

4. Compound sort `{ date: -1, _id: 1 }` dùng khi nào?
Dùng khi muốn sort theo ngày mới nhất trước, nhưng các record cùng ngày có thể có date giống nhau — lúc đó _id làm tiebreaker để đảm bảo thứ tự ổn định và không bị mất hoặc lặp record khi phân trang.

5. SSE có thể dùng để streaming data không?
Có thể. SSE (Server-Sent Events) cho phép server đẩy dữ liệu liên tục xuống client qua một HTTP connection duy nhất. Phù hợp để stream từng record xuống browser theo thời gian thực, nhưng chỉ hỗ trợ một chiều từ server xuống client và là text-based nên không tối ưu cho file binary lớn.