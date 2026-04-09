1. `insertMany` vs `bulkWrite`: khác nhau thế nào?

`insertMany` chỉ làm được một việc duy nhất là chèn nhiều document cùng lúc. `bulkWrite` mạnh hơn vì cho phép kết hợp nhiều loại thao tác khác nhau trong một lần gọi như insert, update, delete, replace — ví dụ vừa chèn record mới vừa cập nhật record cũ trong cùng một batch.

2. Tại sao chia nhỏ batch?

Vì nếu gửi quá nhiều document trong một lần, MongoDB sẽ bị quá tải bộ nhớ và có thể timeout. Chia nhỏ batch giúp kiểm soát lượng RAM sử dụng, dễ xử lý lỗi từng phần, và không làm block server quá lâu.

3. `ordered: false` có tác dụng gì?

Mặc định ordered: true — nếu một document bị lỗi, toàn bộ batch dừng lại. Khi đặt ordered: false, MongoDB tiếp tục insert các document còn lại dù có document bị lỗi, giúp không bỏ mất dữ liệu hợp lệ vì một vài record lỗi.

4. So sánh `writeConcern w:0`, `w:1`, `w:"majority"`.
w:0 — không chờ MongoDB xác nhận, nhanh nhất nhưng có thể mất dữ liệu nếu server crash
w:1 — chờ primary xác nhận đã ghi xong, cân bằng giữa tốc độ và an toàn
w:"majority" — chờ đa số replica xác nhận, an toàn nhất nhưng chậm nhất, dùng khi dữ liệu quan trọng

5. Index ảnh hưởng thế nào đến bulk insert?
Index làm bulk insert chậm hơn vì mỗi lần insert MongoDB phải cập nhật tất cả các index hiện có. Càng nhiều index thì càng chậm. Kỹ thuật tối ưu là drop index trước khi bulk insert, insert xong rồi tạo lại index sau.