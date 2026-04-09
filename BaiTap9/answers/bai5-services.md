# Bài 5 — Services & Dependency Injection

---

## Câu 1: Singleton service (`providedIn: 'root'`) hoạt động thế nào trong Angular DI?

Khi một service được khai báo với `@Injectable({ providedIn: 'root' })`, Angular đăng ký service đó vào **root injector** — injector cấp cao nhất của toàn ứng dụng. Điều này có nghĩa:

- Chỉ có **một instance duy nhất** được tạo ra cho toàn bộ vòng đời ứng dụng (singleton).
- Bất kỳ component hoặc service nào `inject()` service đó đều nhận cùng một instance.
- Vì tree-shakable: nếu không có component nào inject service, Angular compiler sẽ loại bỏ nó khỏi bundle khi build production.

So với cách cũ (khai báo trong `providers` của `@NgModule` hay `@Component`): nếu provide trong `@Component`, Angular sẽ tạo một instance riêng cho mỗi component đó, không phải singleton.

---

## Câu 2: Flow auto refresh token — mô tả từng bước khi access token hết hạn

Luồng xử lý khi access token hết hạn diễn ra như sau:

1. Component gọi API thông qua `ApiService`.
2. `ApiService` gửi HTTP request kèm access token trong header `Authorization`.
3. Backend trả về lỗi **HTTP 401 Unauthorized** vì access token đã hết hạn.
4. `ApiService` bắt được lỗi 401 trong `handleError()`.
5. `ApiService` tự động gọi endpoint `/auth/refresh-token` với refresh token đang lưu trong `localStorage`.
6. Nếu refresh token còn hợp lệ, backend trả về cặp token mới (access token mới + refresh token mới).
7. `ApiService` lưu cặp token mới vào `localStorage`.
8. Request gốc (bước 2) được retry lại với access token mới — component không hay biết gì xảy ra.
9. Nếu refresh token cũng hết hạn hoặc invalid, backend trả về lỗi → `ApiService` xóa toàn bộ token và redirect về `/login`, buộc user đăng nhập lại.

Cơ chế này giúp trải nghiệm người dùng mượt mà hơn: session tự gia hạn trong nền mà không cần logout thủ công.

---

## Câu 3: `inject()` function vs constructor injection — ưu điểm của `inject()`

**Constructor injection** (cách cũ) yêu cầu khai báo dependency trong tham số của constructor, sau đó assign vào property. Code có nhiều boilerplate hơn, đặc biệt khi có nhiều dependencies.

**`inject()` function** (từ Angular 14+) cho phép khai báo dependency trực tiếp như một class property. Angular tự resolve và inject giá trị khi class được khởi tạo.

Ưu điểm của `inject()`:
- **Ngắn gọn hơn**: không cần constructor, không cần assign thủ công.
- **Dễ đọc dependency graph**: nhìn vào danh sách property là biết ngay component/service phụ thuộc vào những gì.
- **Có thể dùng ngoài class**: `inject()` hoạt động trong route guards, factory functions — nơi constructor injection không khả dụng.
- **Dễ refactor**: thêm/bỏ dependency chỉ cần thêm/bỏ một dòng property.

---

## Câu 4: Tại sao cần cả access token lẫn refresh token? Dùng 1 token thôi có được không?

**Lý do cần hai loại token:**

Access token và refresh token phục vụ hai mục đích khác nhau với sự đánh đổi khác nhau giữa _bảo mật_ và _trải nghiệm người dùng_.

- **Access token** được gửi lên server trong mỗi request. Vì vậy nó cần có **thời gian sống ngắn** (thường 15–60 phút) để giảm rủi ro nếu bị đánh cắp. Nếu access token bị lộ, hacker chỉ có thể lạm dụng trong thời gian rất ngắn.

- **Refresh token** chỉ được gửi lên server một lần duy nhất (khi cần gia hạn), được lưu trữ cẩn thận hơn và có **thời gian sống dài** (1–7 ngày hoặc lâu hơn). Nó cho phép lấy access token mới mà không cần user đăng nhập lại.

**Vấn đề nếu chỉ dùng 1 token:**

- Nếu dùng 1 token **thời gian ngắn**: User phải đăng nhập lại liên tục — trải nghiệm kém.
- Nếu dùng 1 token **thời gian dài**: Token bị lộ thì hacker có thể lạm dụng trong thời gian dài — không an toàn.

Hai token cho phép cân bằng: access token ngắn hạn bảo mật tốt, refresh token dài hạn duy trì session thuận tiện.
