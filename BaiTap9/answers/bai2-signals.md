# Bài 2 — Signals: Reactive State

---

## Câu 1: So sánh Signal với RxJS BehaviorSubject — khi nào dùng cái nào?

**Signal** là primitive reactive mới của Angular (từ v16), được thiết kế để quản lý state đơn giản bên trong component hoặc service. Signal hoạt động theo mô hình synchronous, Angular tự biết khi nào cần re-render mà không cần subscribe/unsubscribe.

**BehaviorSubject** (RxJS) là Observable có thể emit giá trị theo thời gian, phù hợp để biểu diễn các luồng dữ liệu bất đồng bộ (stream), có thể kết hợp nhiều luồng với nhau bằng các operator như `map`, `switchMap`, `combineLatest`.

| Tiêu chí | Signal | BehaviorSubject |
|---|---|---|
| API | `.set()`, `.update()`, `()` để đọc | `.next()`, `.value`, `.subscribe()` |
| Reactive tracking | Tự động trong template và `effect()` | Cần `subscribe()`, dễ quên `unsubscribe` |
| Memory leak | Không có — tự dọn dẹp | Có thể xảy ra nếu không unsubscribe |
| Dùng với operator | Không hỗ trợ | Hỗ trợ đầy đủ RxJS operators |
| Batch updates | Có | Không |

**Khi nào dùng Signal:** Quản lý state nội bộ trong component (loading, error, form value, danh sách đang hiển thị). Khi state thay đổi đơn giản theo sự kiện người dùng.

**Khi nào dùng BehaviorSubject:** Khi cần stream phức tạp — ví dụ: gọi API liên tiếp, lắng nghe event từ WebSocket, kết hợp nhiều nguồn dữ liệu, hoặc chia sẻ stream across nhiều component.

---

## Câu 2: `signal.set()` vs `signal.update()` khác nhau thế nào?

Cả hai đều thay đổi giá trị của signal, nhưng cách tiếp cận khác nhau:

- **`set(newValue)`**: Gán thẳng một giá trị mới. Dùng khi giá trị mới không phụ thuộc vào giá trị cũ.  
  _Ví dụ:_ Khi nhận về dữ liệu từ API, ta `set()` trực tiếp dữ liệu đó vào signal.

- **`update(fn)`**: Nhận vào một hàm transform nhận giá trị hiện tại và trả về giá trị mới. Dùng khi giá trị mới phụ thuộc vào giá trị hiện tại của signal.  
  _Ví dụ:_ Tăng bộ đếm, thêm phần tử vào mảng, toggle boolean.

Điểm cần lưu ý: cả hai đều kích hoạt re-render cho những phần template đang đọc signal đó.

---

## Câu 3: Computed signal khác gì regular signal?

**Regular signal** là writable — có thể đọc và ghi trực tiếp. Giá trị của nó được kiểm soát thủ công bằng `.set()` hoặc `.update()`.

**Computed signal** là read-only — được tạo từ `computed()` với một hàm tính toán phụ thuộc vào một hoặc nhiều signal khác. Angular tự động theo dõi các signal dependencies bên trong hàm đó. Khi bất kỳ dependency nào thay đổi, computed signal được tính lại.

Điểm quan trọng: computed signal có **lazy evaluation** — nó chỉ tính toán lại khi có ai đó đọc nó sau khi dependency thay đổi, không tính lại ngay lập tức. Đây là tối ưu về hiệu năng so với việc tự tính và lưu kết quả vào một signal thường.

---

## Câu 4: Tại sao Signal giúp Angular rendering hiệu quả hơn so với Zone.js change detection?

**Zone.js** hoạt động theo cơ chế "dirty-check toàn bộ component tree": bất kỳ sự kiện bất đồng bộ nào (click, HTTP callback, setTimeout...) đều trigger Angular chạy change detection từ root xuống toàn bộ cây component để kiểm tra xem có gì thay đổi không. Cách này thường gây re-render những component không liên quan.

**Signals** cho phép Angular theo dõi chính xác: signal nào đang được đọc bởi template nào. Khi signal thay đổi, chỉ đúng những component đang dùng signal đó mới được schedule re-render — gọi là **fine-grained reactivity**. Không cần quét toàn bộ cây, không cần Zone.js patch tất cả async APIs.

Kết quả: ít re-render hơn, app mượt hơn, và Angular có thể hoạt động mà không cần Zone.js (Zoneless mode).

---

## Câu 5: Signals có replace hoàn toàn RxJS không? Khi nào nên dùng RxJS?

**Không**, Signals không thay thế hoàn toàn RxJS. Chúng giải quyết hai bài toán khác nhau.

**Signals phù hợp cho:**
- State tại một thời điểm (snapshot) — "giá trị hiện tại là gì?"
- State nội bộ component: loading, error, form data, danh sách hiển thị
- Reactivity đơn giản, không cần operator phức tạp

**RxJS vẫn cần thiết khi:**
- Làm việc với HTTP (`HttpClient` trả về `Observable`)
- Cần operators: `debounceTime`, `switchMap`, `combineLatest`, `retry`, `throttle`
- Xử lý event stream: WebSocket, user input liên tục
- Kết hợp nhiều nguồn async với nhau
- Retry logic, error handling phức tạp

Trong thực tế, Angular khuyến khích dùng cả hai song song: Signals cho UI state, RxJS để xử lý HTTP và async flow phức tạp, rồi có thể convert qua lại bằng `toSignal()` và `toObservable()`.
