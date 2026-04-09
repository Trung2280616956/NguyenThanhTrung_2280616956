# Bài 7 — Inline Template & Styles

---

## Câu 1: Ưu nhược điểm của inline template/styles so với tách file riêng?

### Inline template/styles (viết trong `@Component`)

**Ưu điểm:**
- **Component tự chứa hoàn toàn (self-contained):** Toàn bộ template, style và logic nằm trong một file `.ts` duy nhất. Dễ copy, move hoặc chia sẻ component.
- **Ít file hơn:** Không cần quản lý 3 file (`component.ts`, `component.html`, `component.scss`) cho mỗi component — giảm overhead filesystem.
- **Phù hợp với Standalone Components:** Khi component đã tự khai báo imports của mình, giữ mọi thứ trong cùng một file tạo ra sự nhất quán.
- **Style scoped mặc định:** Angular tự áp dụng view encapsulation, style trong `styles: []` chỉ ảnh hưởng đến component đó.

**Nhược điểm:**
- **File `.ts` trở nên dài và khó đọc** khi template hoặc style phức tạp. Một component với 300 dòng HTML nhúng vào TypeScript sẽ rất khó bảo trì.
- **Mất hỗ trợ đầy đủ từ editor/IDE:** Các file `.html` và `.scss` riêng thường có syntax highlight, autocomplete, linting chất lượng tốt hơn so với template string trong TypeScript.
- **Khó làm việc nhóm:** Nếu một dev đang sửa template và dev khác sửa logic, cả hai đụng chạm cùng một file gây conflict khi merge.
- **Không thể tái sử dụng style:** Style inline chỉ áp dụng cho component đó. Style dùng chung phải ra global CSS hoặc shared stylesheet.

---

## Câu 2: Khi nào nên dùng inline, khi nào nên tách file?

**Nên dùng inline khi:**
- Component nhỏ, đơn giản — template dưới ~50 dòng HTML và style ít.
- Component mang tính atomic/reusable như button, badge, avatar, spinner — nơi mà "self-contained" là ưu tiên.
- Làm prototype nhanh hoặc demo — tốc độ phát triển quan trọng hơn cấu trúc.
- Trong môi trường Standalone Components, khi muốn giữ mỗi component hoàn chỉnh trong một file để dễ chia sẻ.

**Nên tách file riêng khi:**
- Template phức tạp với nhiều vùng UI, logic hiển thị nhiều — cần syntax highlight và autocomplete HTML đầy đủ.
- Style có nhiều class hoặc animation — cần SCSS features như nesting, variables, mixins.
- Làm việc nhóm — tách file giúp phân chia công việc rõ ràng giữa frontend developer (HTML/CSS) và TypeScript developer.
- Component lớn như Dashboard, Admin Page, Form phức tạp — nơi mà readability và maintainability là ưu tiên hàng đầu.

**Quy tắc thực tế thường dùng:** Bắt đầu với inline khi tạo component mới. Khi file `.ts` vượt quá ~200 dòng hoặc template khó đọc, refactor sang tách file riêng.
