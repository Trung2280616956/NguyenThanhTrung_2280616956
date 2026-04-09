# Bài 3 — New Control Flow (`@if`, `@for`, `@switch`)

## Câu 1: `@for` với `track` bắt buộc — tại sao?

### `track` là gì?

`track` là một key function giúp Angular biết item nào trong list thay đổi.

```html
@for (item of items; track item.id) { }
```

### Tại sao bắt buộc?

1. **Performance Optimization**
   - Angular cần biết cách nhận diện items trong list
   - Nếu không có `track`, mỗi item được coi như mới khi re-render
   - Điều này yêu cầu DOM phải được recreate toàn bộ

2. **Preventing Bugs with Form States**
   - Nếu mỗi item có form input, và không `track`
   - Input value có thể shift sang item khác khi list thay đổi
   - Ví dụ: User A's input chuyển sang User B

3. **Memory Management**
   - Không có `track`: tạo component instances mỗi lần render
   - Có `track`: reuse component instances
   - Tiết kiệm memory đáng kể

### Ví dụ Bad vs Good

**❌ Không có track (xấu):**
```html
@for (user of users) {
  <div>{{ user.name }}
    <input [(ngModel)]="user.notes">
  </div>
}
```
Problem: User notes có thể shift nếu list thay đổi

**✓ Có track (tốt):**
```html
@for (user of users; track user.id) {
  <div>{{ user.name }}
    <input [(ngModel)]="user.notes">
  </div>
}
```
Benefit: Notes luôn gắn với user ID, không bị shift

### Nếu không có unique ID?

```html
<!-- Option 1: Dùng index (không recommended) -->
@for (item of items; track $index) { }

<!-- Option 2: Dùng unique property -->
@for (item of items; track item.timestamp) { }

<!-- Option 3: Dùng object identity -->
@for (item of items; track item) { }
```

---

## Câu 2: So sánh index-based diffing (`*ngFor`) vs key-based tracking (`@for`)

### Index-based Diffing (`*ngFor` - Cũ)

**Cố gắng match items bằng position/index:**
- Item 0 luôn item 0
- Item 1 luôn item 1
- Nếu list reorder, DOM reuse theo vị trí cũ

**Ví dụ:**
```
Nghĩa (position 0) - Input: [notes-A]
Tân (position 1)   - Input: [notes-B]
Huy (position 2)   - Input: [notes-C]

↓ Nếu xóa Tân (item giữa), reorder:

Nghĩa (position 0) - Input: [notes-A]  ← Giữ Input
Huy (position 1)   - Input: [notes-B]  ← ⚠️ SAI! notes-B từ Tân
```

**Vấn đề:**
- Form state bị shift
- Can gặp visual bugs
- Performance kém vì recreate DOM

### Key-based Tracking (`@for` - Mới)

**Match items bằng unique key/track:**
- Mỗi item có key riêng (`user.id`)
- Nếu list reorder, item theo key của nó

**Ví dụ (với `track user.id`):**
```
ID=1: Nghĩa - Input: [notes-A]
ID=2: Tân   - Input: [notes-B]
ID=3: Huy   - Input: [notes-C]

↓ Nếu xóa Tân:

ID=1: Nghĩa - Input: [notes-A]  ✓ Giữ đúng
ID=3: Huy   - Input: [notes-C]  ✓ Giữ đúng
```

**Lợi ích:**
- Form state luôn chính xác
- DOM reused properly
- Performance cao hơn

### So sánh Chi tiết

| Tiêu chí | Index-based (`*ngFor`) | Key-based (`@for` + track) |
|----------|------------------------|---------------------------|
| **Match logic** | Theo vị trí | Theo unique key |
| **Reorder safety** | Không an toàn | An toàn ✓ |
| **Form state** | Dễ bị shift | Luôn chính xác |
| **Performance** | Recreate DOM | Reuse DOM |
| **Syntax** | `*ngFor="let x of items"` | `@for (x of items; track x.id)` |
| **Developer error** | Dễ xảy ra | Compile-time error nếu thiếu track |

### Khi nào mỗi cái quan trọng?

- Simple list không có form: index-based OK
- List có form inputs, buttons: key-based **bắt buộc**
- Large list (1000+): key-based **hiệu suất tốt hơn**
- Dynamic list (add/remove/reorder): key-based **required**

---

## Câu 3: `@if` vs `*ngIf` khác nhau gì về performance?

### `*ngIf` (Cũ)

**Cách hoạt động:**
- Một directive xử lý condition
- Tạo/destroy component theo condition
- Sử dụng microTask scheduling

**Performance:**
- Directive overhead
- Change detection cần xảy ra trước khi kiểm tra `*ngIf`
- Lazy instantiation nhưng có startup latency

### `@if` (Mới)

**Cách hoạt động:**
- Built-in syntax (không directive)
- Compile-time optimization
- Direct conditional rendering

**Performance:**
- Không directive overhead
- Faster initial evaluation
- Compiler biết structure từ template parsing

### So sánh Performance

| Aspect | `*ngIf` | `@if` |
|--------|---------|-------|
| **Framework overhead** | Directive processing | Zero overhead |
| **Bundle size** | Directive code included | Native support |
| **Change detection** | Deferred | Immediate |
| **Micro-optimizations** | Limited | Compiler can optimize |
| **Initial measurement** | ~0.1-0.2ms per check | ~0-0.05ms per check |

### Performance Impact Scale

- **1-10 conditions**: Khác biệt không đáng kể (~0.01ms)
- **100+ conditions**: `@if` hiệu hơn ~5-10% (zone.js tracking)
- **Large template branches**: `@if` tối ưu tốt hơn

### Thực tế

Cho hầu hết ứng dụng, performance difference không đáng kể. Cải thiện chính đến từ:
- Built-in syntax (cleaner code)
- Type-safety
- Compiler optimizations
- Signal integration (fine-grained tracking)

### Best Practice

**Mỗi condition nên dùng `@if`:**
- Loading state
- Error state
- Authorization check
- Data presence


