# Bài 1 — Standalone Components

## Câu 1: Ưu điểm của Standalone Components so với Module-based?

### Ưu điểm của Standalone Components:

1. **Đơn giản hóa cấu trúc**
   - Không cần tạo `@NgModule` để khai báo component
   - Mỗi component tự quản lý dependencies của mình
   - Giảm boilerplate code

2. **Dễ tree-shake**
   - Compiler có thể dễ dàng xác định component nào chưa được dùng
   - Giảm bundle size vì chỉ đóng gói những gì thực sự được import
   - Tối ưu hơn cho lazy loading

3. **Dễ chia sẻ components**
   - Có thể publish component như một independent library
   - Không bị phụ thuộc vào NgModule của consumer
   - Tương thích tốt hơn với các version khác nhau

4. **Clear dependency graph**
   - Khi nhìn component, biết ngay dependencies của nó
   - Dễ debug vì tất cả imports đều ở trong `@Component`
   - Không bị confuse với `@NgModule.imports`

5. **Hỗ trợ lazy loading tốt hơn**
   - `loadComponent()` trong routes tải component riêng lẻ
   - Không cần tải cả module chỉ để thêm 1 component
   - Ứng dụng trong BaiTap9 dùng lazy loading ở tất cả routes

### So sánh Code:

**Module-based (cũ):**
```typescript
// app.module.ts
@NgModule({
  declarations: [LoginComponent, DashboardComponent],
  imports: [FormsModule, HttpClientModule, RouterModule],
})
export class AppModule {}

// login.component.ts
@Component({
  selector: 'app-login'
})
export class LoginComponent { /* ... */ }
```

**Standalone (mới):**
```typescript
// login.component.ts (tự chứa tất cả dependencies)
@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],  // ← Rõ ràng dependencies
  template: `...`
})
export class LoginComponent { /* ... */ }
```

**Ví dụ thực tế trong BaiTap9:**
```typescript
// app.ts - Root component (standalone)
@Component({
  selector: 'app-root',
  imports: [RouterOutlet],  // ← Chỉ import cần thiết
  template: `<router-outlet />`
})
export class App {}

// layout.component.ts
@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  // ...
})
export class LayoutComponent { }
```

---

## Câu 2: `bootstrapApplication` vs `platformBrowserDynamic().bootstrapModule` khác nhau thế nào?

### `bootstrapApplication()` (Standalone - Mới)

**Lợi ích:**
- Khởi động trực tiếp component root
- Không cần NgModule
- Gọi `provideRouter`, `provideHttpClient` etc. thay vì imports trong NgModule
- Syntax đơn giản hơn

**Ví dụ từ BaiTap9 (main.ts):**
```typescript
import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app.config';
import { App } from './app';

bootstrapApplication(App, appConfig)
  .catch((err) => console.error(err));
```

**app.config.ts:**
```typescript
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
  ],
};
```

### `platformBrowserDynamic().bootstrapModule()` (Module-based - Cũ)

**Cách hoạt động:**
```typescript
import { platformBrowserDynamic } from '@angular/platform-browser-dynamic';
import { AppModule } from './app/app.module';

platformBrowserDynamic()
  .bootstrapModule(AppModule)
  .catch(err => console.error(err));
```

### So sánh Chi tiết

| Tiêu chí | `bootstrapApplication` | `bootstrapModule` |
|----------|------------------------|-------------------|
| **Cú pháp** | Đơn giản, functional | Phức tạp hơn |
| **Config** | `ApplicationConfig` object | `@NgModule` object |
| **Bundle size** | Nhỏ hơn (không NgModule overhead) | Lớn hơn |
| **Lazy loading** | Tối ưu hơn | Cần configure module loading |
| **Dependencies** | `provideFn()` | `imports: []` in NgModule |
| **Khi nào dùng** | Angular 14+ (recommended) | Codebase cũ |

### Lý do BaiTap9 dùng `bootstrapApplication`:
- Angular 19 khuyến cáo dùng standalone
- Tối ưu performance
- Code structure rõ ràng hơn

---

## Câu 3: `providedIn: 'root'` vs provided trong `appConfig.providers` khi nào dùng cái nào?

### `providedIn: 'root'` (Service Decorator)

```typescript
@Injectable({ providedIn: 'root' })
export class AuthService {
  // ...
}
```

**Ưu điểm:**
- Tree-shakeable: Nếu service không được import ở đâu, nó sẽ bị loại bỏ khỏi bundle
- Ngắn gọn, không cần config AppConfig
- Angular tự động tạo singleton instance
- Được khuyến cáo cho hầu hết services

**Khi nào dùng:**
- Services được dùng ở nhiều component
- Services công dụng chung (auth, api, etc.)

**Ví dụ từ BaiTap9:**
```typescript
// auth.service.ts
@Injectable({ providedIn: 'root' })
export class AuthService {
  private api = inject(ApiService);
  // ...
}

// api.service.ts
@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  // ...
}

// metro.service.ts
@Injectable({ providedIn: 'root' })
export class MetroService {
  // ...
}
```

### Provided trong `appConfig.providers`

```typescript
// app.config.ts
export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(),
    AuthService,  // ← Hoặc { provide: AuthService, useClass: AuthService }
  ],
};
```

**Ưu điểm:**
- Kiểm soát cấu hình centralized
- Có thể config custom providers
- Hữu ích khi cần override service

**Khi nào dùng:**
- Cần config special provider configuration
- Service có factory function
- Multi-provider scenario

### So sánh

| Tiêu chí | `providedIn: 'root'` | `appConfig.providers` |
|----------|----------------------|----------------------|
| **Tree-shake** | Có ✓ | Không |
| **Code location** | Gần service | Centralized |
| **Flexibility** | Thấp | Cao |
| **Performance** | Tốt hơn | Bình thường |
| **Recommended** | Để mặc định | Khi cần config |


