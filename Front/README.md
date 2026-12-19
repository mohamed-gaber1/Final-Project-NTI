# E-commerce (Angular 22) - course project from "Angular 22 بالعربي - Lecture 4 Part 4"

The Angular front end of the full-stack project built in the course: products list, product
details, login / signup / profile, an admin dashboard, and an admin products page, with route
guards (auth, guest, admin role) and an HTTP interceptor that attaches the JWT to every request.

This is the same app the video works in (folder `day4` of the course), wired to the
`beauty-ecommerce-backend` API instead of the course's own server.

## Requirements

- Node.js 20.19+ / 22.12+ (built and tested with Node 22.24)
- npm 10+

## Run it

```bash
npm install
npm start          # ng serve, http://localhost:4200
```

Production build:

```bash
npm run build      # output in dist/day4/browser
```

## API configuration (one place)

`src/environments/environment.ts`:

```ts
apiUrl: 'http://localhost:3000',
// apiUrl: 'https://beauty-ecommerce-backend.vercel.app/api',
```

- Default: your local backend on `http://localhost:3000`. The backend mounts its routers
  without a prefix, so calls are `http://localhost:3000/products`, `.../auth/login`, `.../auth/me`.
- Deployed Vercel backend: comment the first line, uncomment the second. That server serves the
  same routes behind `/api`.

Nothing else in the project contains an API address; every service builds its URL from this value.

## Endpoints the app uses

| Where | Call |
| --- | --- |
| Products list (search + pagination) | `GET {apiUrl}/products?page=&limit=&search=` |
| Product details | `GET {apiUrl}/products/:id` |
| Add product (admin, multipart) | `POST {apiUrl}/products` with `title, price, category, description, image` |
| Edit product (admin, multipart) | `PATCH {apiUrl}/products/:id` |
| Delete product (admin) | `DELETE {apiUrl}/products/:id` |
| Login | `POST {apiUrl}/auth/login` `{ email, password }` |
| Register | `POST {apiUrl}/auth/register` `{ name, email, phone, password }` |
| Profile | `GET {apiUrl}/auth/me` (Bearer token, added by the interceptor) |

The login response is read as `{ data: { token } }`, and `{ token }` at the top level is accepted
too, so both `{ status: 'success', data: { token } }` and `{ success: true, data: { token } }` work.

## Two things to know about the backend

1. **Categories.** The backend has no categories route, so `ProductService.getCategories()`
   derives the list from the `category` object each product already returns, and the add/edit form
   uses that for its dropdown. If you add `GET /categories` later, that one method is the only
   place to change.
2. **Password reset / email confirmation.** The pages exist (`/auth/forget-password`,
   `/auth/reset-password/:token`, `/auth/confirm-email`) and call
   `/auth/forget-password`, `PATCH /auth/reset-password/:token` and
   `GET /auth/confirm-email/:token`. Those three are the only endpoints I could not verify against
   your server; if you do not have them, those pages will show an error and the rest of the app is
   unaffected.

## Project layout

```
src/
  environments/environment.ts        API base URL (the only place it appears)
  app/
    app.config.ts                    providers: router, HttpClient + authInterceptor, NgbModule
    app.routes.ts                    main layout / auth layout / admin layout trees
    guard/
      auth-guard.ts                  logged in, else /auth/login
      home-guard.ts                  logged out, else /home (keeps a logged-in user off login)
      role-guard.ts                  route.data['role'] vs the role inside the JWT
    interceptor/auth-interceptor.ts  adds Authorization: Bearer <token>
    services/
      auth-service.ts                login, register, getProfile, getToken, getPayloadFromToken
      product-service.ts             products CRUD + derived categories
    models/api-response.ts           IProduct, ICategory, IUser, IApiResponse, IPagination
    layouts/                         main-layout (navbar+footer), auth-layout (card), admin-layout (sidebar)
    components/                      navbar, footer, card, sidebar
    pages/
      home, about, products, product-details
      auth/login, signup, profile, confirm-email, forget-password, reset-password
      admin/dashboard, admin/manage-products
```

## Guards in practice

- `/products` and `/home` are public.
- `/me` and `/products/:id` need a token (`authGuard`).
- `/admin/**` needs `route.data.role === 'admin'` in the token (`roleGuard`); a non-admin is sent
  to `/home`.
- `/auth/**` is blocked for a logged-in user (`homeGuard`), so a logged-in user never sees the
  login form.

Sign in with an admin account to reach the dashboard; the role is read from the JWT payload.
