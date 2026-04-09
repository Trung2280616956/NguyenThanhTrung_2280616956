# Bài 4 — Routing — Lazy Loading & Guards

## Câu 1: Lazy loading (`loadComponent`) hoạt động thế nào? Nó ảnh hưởng gì đến bundle size?

### Lazy Loading là gì?

Thay vì import tất cả components ở startup, chỉ load component khi user navigate tới route đó.

### Cách hoạt động (3 bước)

**1. Initial Bundle (Startup)**
- Tải: app.ts, app.routes.ts, app.config.ts, core services
- KHÔNG tải: DashboardComponent, TicketValidationComponent, etc.
- Kích thước: nhỏ (optimized)

**2. User Navigate to Route**
- Ví dụ: user click "Dashboard"
- Angular kiểm tra route config
- Phát hiện `loadComponent: () => import('...')`
- Download component chunk từ server

**3. Component Loaded**
- Component code execute
- Component render ngay lập tức
- Có thể có delay ngắn (<500ms) nếu network chậm

### Bundle Size Impact

**Với Static Imports (❌ cũ):**
```
Initial bundle: 250KB (tất cả components)
  ├── app.ts: 5KB
  ├── login: 20KB
  ├── dashboard: 30KB
  ├── ticket-validation: 25KB
  ├── admin-users: 35KB
  └── ...others: 135KB
```

**Với Lazy Loading (✓ mới):**
```
Initial bundle: 50KB (chỉ core)
  ├── app.ts: 5KB
  ├── login: 20KB (loaded early, kinda static)
  └── core: 25KB

Route chunks (downloaded on demand):
  ├── dashboard.chunk.js: 30KB
  ├── ticket-validation.chunk.js: 25KB
  ├── admin-users.chunk.js: 35KB
  └── ...others per chunk
```

**Lợi ích:**
- Initial load: 80% nhỏ hơn (250KB → 50KB)
- Time to interactive: Nhanh hơn 2-3 lần
- User chỉ download code mình dùng

### Lazy Loading Flow

```
┌─ User opens app
│  ├─ Download 50KB (initial bundle)
│  ├─ Parse & execute
│  └─ Display login/splash
│
├─ User login
│  └─ Navigate to /dashboard
│     ├─ Request dashboard.chunk.js (30KB)
│     ├─ Download (150-500ms)
│     └─ Render dashboard
│
└─ User navigate to /admin/users
   ├─ Request admin-users.chunk.js (35KB)
   ├─ Download (if not cached)
   └─ Render admin panel
```

### Performance Metrics

| Metric | Static import | Lazy loading |
|--------|---------------|--------------|
| **Initial bundle** | 250KB | 50KB |
| **Time to Interactive** | ~2s | ~600ms |
| **First route load** | Instant | ~300-500ms (network) |
| **Route cache** | N/A | ~50ms (from cache) |
| **Total downloaded** | 250KB (once) | 50KB + chunks (on demand) |

### Khi nào lazy loading cần thiết?

- App > 100KB: **Very important**
- App > 50KB: **Recommended**
- App < 50KB: OK không lazy loading
- Mobile users: **Critical**

---

## Câu 2: `canActivate` guard vs functional guard — ưu nhược điểm?

### `canActivate` Guard (Cũ - Class-based)

**Cách hoạt động:**
```typescript
@Injectable()
export class AuthGuard implements CanActivate {
  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    return this.auth.isLoggedIn();
  }
}

// config
routes: [
  { path: 'dashboard', component: Dashboard, canActivate: [AuthGuard] }
]
```

**Ưu điểm:**
- Structured, familiar với many developers
- Có thể implement CanDeactivate, CanLoad, etc.
- Typescript class-based di injection

**Nhược điểm:**
- Boilerplate (class, implement interface)
- Overhead dependency injection
- Verbose cho simple guards

### Functional Guard (Mới - Recommended)

**Cách hoạt động:**
```typescript
const authGuard = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.isLoggedIn() ? true : router.createUrlTree(['/login']);
};

// config
routes: [
  { path: 'dashboard', loadComponent: () => Dashboard, canActivate: [authGuard] }
]
```

**Ưu điểm:**
- Ngắn gọn, readable
- Không cần class + interface
- Functional paradigm (easier to test)
- Lightweight

**Nhược điểm:**
- Tương đối mới (Angular 14+)
- Không thể `implements` interface (type safety khác)

### So sánh Chi tiết

| Tiêu chí | Class-based | Functional |
|----------|------------|-----------|
| **Boilerplate** | Nhiều | Ít |
| **Injectable** | Yes (provider) | inject() |
| **Syntax** | Class + interface | Function |
| **Testing** | Shallow test | Unit test easy |
| **Bundle size** | Lớn hơn | Nhỏ hơn |
| **Readability** | Structured | Direct |
| **Performance** | Bình thường | Tối ưu |
| **Angular version** | 2.0+ | 14+ |
| **Recommended now** | No, legacy | Yes ✓ |

### Thực tế

**Class-based:**
```typescript
@Injectable()
export class RoleGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (this.auth.hasRole('admin')) return true;
    this.router.navigate(['/forbidden']);
    return false;
  }
}
```

**Functional (cleaner):**
```typescript
const roleGuard = (allowedRoles: string[]) => () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.hasRole(...allowedRoles) ? true : router.createUrlTree(['/forbidden']);
};

// Usage
{ path: 'admin', canActivate: [roleGuard(['admin'])] }
```

---

## Câu 3: Nested routes (`children`) vs sibling routes khác nhau thế nào?

### Nested Routes (`children`)

**Cấu trúc:**
```
Parent
├── Child1
├── Child2
└── Child3
```

**Cách hoạt động:**
1. Parent route renders layout component
2. Parent layout có `<router-outlet/>`
3. Child routes render ở `router-outlet` của parent
4. Parent + child URL: `/parent/child`

**Ví dụ:**
```
/dashboard                (parent)
  ├── /dashboard/users    (child)
  ├── /dashboard/settings (child)
  └── /dashboard/reports  (child)
```

**Lợi ích:**
- Shared layout cho child routes
- Hierarchical URL structure
- Guards applied to both parent & children
- Organized routing

### Sibling Routes

**Cấu trúc:**
```
Root
├── Login
├── Dashboard
├── Settings
└── Profile
```

**Cách hoạt động:**
1. Tất cả routes ở cùng level
2. Mỗi route là root component
3. URL: `/login`, `/dashboard`, `/settings` (flat)
4. Không có parent-child relationship

### So sánh Chi tiết

| Tiêu chí | Nested | Sibling |
|----------|--------|---------|
| **Structure** | Hierarchical | Flat |
| **URL** | `/parent/child` | `/child` |
| **Parent layout** | Shared | Duplicate |
| **Guard scope** | Parent + child | Route specific |
| **Complexity** | Cao | Thấp |
| **Use case** | Dashboard + sub-pages | Multi-page app |

### Ví dụ Thực tế

**Nested (Dashboard + sub-pages):**
```
/                                    (empty, redirect)
└── /                               (layout parent)
    ├── /dashboard                  (child)
    ├── /ticket-validation          (child)
    ├── /manual-inspection          (child)
    └── /admin/users                (child)
```

Layout parent = sidebar + content, mỗi child route render ở content area.

**Sibling (Login + Auth area):**
```
/login                 (login page)
/register              (register page)
```

Không cần parent, mỗi route là full page.

---

## Câu 4: `routerLinkActive` hoạt động ra sao?

### `routerLinkActive` là gì?

Directive đó:
1. Kiểm tra current URL
2. So sánh với route trong `routerLink`
3. Thêm CSS class nếu match (active)
4. Remove class nếu không match

### Cách hoạt động

```html
<a routerLink="/dashboard" routerLinkActive="active">
  Dashboard
</a>
```

**Flow:**
1. User ở `/dashboard`
2. Angular kiểm tra: current URL = `/dashboard`
3. Kiểm tra: `routerLink` = `/dashboard`
4. Match! → Thêm `class="active"`
5. User navigate đi → Remove `class="active"`

### Exact Match vs Partial Match

**Partial Match (Default):**
```html
<a routerLink="/admin" routerLinkActive="active">Admin</a>
```
- Active nếu: `/admin`, `/admin/users`, `/admin/settings`, etc.
- Bất kì URL nào **bắt đầu với** `/admin`

**Exact Match:**
```html
<a routerLink="/dashboard" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
  Dashboard
</a>
```
- Active chỉ nếu: URL **chính xác** = `/dashboard`
- Không active cho `/dashboard/details` (chỉ exact)

### Thực tế BaiTap9

```html
<nav>
  <a routerLink="/dashboard" routerLinkActive="active">Dashboard</a>
  <a routerLink="/ticket-validation" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
    Validate Ticket
  </a>
</nav>
```

CSS:
```css
a.active {
  background: #00d9ff22;
  color: white;
  border-left: 3px solid #00d9ff;
}
```

### Ứng dụng
- Highlight current page ở sidebar/navbar
- Visual feedback "you are here"
- Multi-level active (parent + child both active)

