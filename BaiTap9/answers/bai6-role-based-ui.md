# Bài 6 — Role-Based UI

---

## Câu 1: Role-based access control (RBAC) trong frontend chỉ là "cosmetic" — giải thích

Kiểm soát quyền truy cập ở frontend — dù dùng `@if (hasRole('admin'))` để ẩn/hiện giao diện hay route guard để chặn điều hướng — đều chỉ mang tính **trình bày (cosmetic)**. Lý do:

- Toàn bộ logic frontend chạy và có thể bị kiểm tra, thay đổi bởi người dùng ngay trên trình duyệt của họ. Người dùng có thể dùng DevTools để sửa giá trị biến, can thiệp vào JavaScript runtime, hoặc gọi thẳng API bằng curl/Postman.
- Khi Angular ẩn một nút vì role không đủ quyền, nó **không ngăn cản được** người dùng biết URL của API đằng sau nút đó và gọi thẳng.
- Route guard chỉ ngăn điều hướng trong SPA, không bảo vệ được dữ liệu thực sự.

Ví dụ thực tế: nếu backend không kiểm tra quyền, một người dùng role `passenger` hoàn toàn có thể gọi `PATCH /api/users/:id/role` để tự nâng quyền mình lên `admin` — dù nút đó không hiển thị trên UI.

**Kết luận:** RBAC trên frontend chỉ cải thiện trải nghiệm người dùng (không thấy những thứ không liên quan), còn bảo mật thực sự phải được thực thi 100% ở backend.

---

## Câu 2: So sánh hide-by-role (CSS) vs block-by-role (guard) vs server-enforced (middleware)

| Phương pháp | Cơ chế | Mức độ bảo mật | Trải nghiệm người dùng |
|---|---|---|---|
| **Hide-by-role (CSS/template)** | Ẩn element bằng `display:none` hoặc `@if` trong template | Rất thấp — dễ bypass qua DevTools | Mượt mà, không reload trang |
| **Block-by-role (Route Guard)** | Ngăn điều hướng đến route, redirect về trang khác | Thấp — chỉ chặn navigation, không chặn API call | Rõ ràng hơn (redirect về trang báo lỗi) |
| **Server-enforced (Middleware)** | Backend kiểm tra JWT role trước khi xử lý request | **Cao** — đây là lớp bảo vệ thực sự | Phản hồi lỗi HTTP 403 nếu không đủ quyền |

**Phân tích từng lớp:**

- **Hide-by-role:** Hữu ích để giữ giao diện gọn gàng theo từng role. Người dùng `passenger` không cần thấy nút "Manage Users". Nhưng nếu họ biết URL API, vẫn gọi được.

- **Block-by-role (Guard):** Hữu ích để ngăn user điều hướng bằng cách gõ thẳng URL vào trình duyệt. Cải thiện UX, tránh hiển thị trang lỗi không mong muốn. Nhưng vẫn không bảo vệ API.

- **Server-enforced (Middleware):** Lớp bảo mật duy nhất có giá trị thực. Mọi request đến endpoint nhạy cảm đều phải qua middleware xác thực role. Nếu thiếu lớp này, frontend RBAC là vô nghĩa về mặt bảo mật.

**Kết luận:** Cả ba lớp nên được dùng song song — hide-by-role và guard để tối ưu UX, middleware backend để thực sự bảo mật. Không thể thay thế nhau.
