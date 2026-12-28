<div align="center">

# ASN Sports Supplement

[![Live Demo](https://img.shields.io/badge/Demo-Live%20Preview-F25A2B?style=for-the-badge&logo=githubpages&logoColor=white)](https://ali-allahgholi.github.io/Sports-Supplement/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Go](https://img.shields.io/badge/Go-1.24+-00ADD8?style=for-the-badge&logo=go&logoColor=white)](https://go.dev/)

A modern RTL sports supplement storefront with an integrated Admin Panel and a Go + PostgreSQL backend.

[View Live Demo](https://ali-allahgholi.github.io/Sports-Supplement/)

</div>

---

## Features

- **Interactive Hero**: Scroll-driven desktop showcase with **GSAP** floating product animations, plus a mobile hero featuring a store intro and a seamless forward-looping **CSS transform** carousel attached directly above the catalog.
- **Product Catalog & Sliders**: Auto-scrolling category sliders, dedicated category pages, and detailed product pages (nutrition facts, size selection, and pricing).
- **Cart & Checkout**: Slide-over shopping cart with live totals and profile validation prior to order placement.
- **Guest Mode & User Panel**: Quick phone-based login/registration, automatic cart addition after guest login, profile management, and order history.
- **Admin Panel (`/admin`)**: Full management dashboard matching the storefront palette — KPI overview, product CRUD (sizes, images, nutrition tables), categories, orders, users/roles, and store settings.
- **Responsive Design**: Fixed mobile header with dropdown navigation and smooth touch gestures.

---

## Tech Stack

- **React 19** + **Vite 8**
- **React Router DOM**
- **Tailwind CSS 3.4**
- **GSAP** & **Framer Motion**
- **Lucide React**
- **Go 1.24+** + **PostgreSQL 16** (`pgx/v5`, `jwt/v5`, `bcrypt`)

---

## Admin Panel Routes

| URL Path | Page | Access |
| --- | --- | --- |
| `/admin/login` | Admin Login | Public |
| `/admin` | Dashboard & KPIs | Admin only |
| `/admin/products` | List, add, and edit products | Admin only |
| `/admin/categories` | Manage categories | Admin only |
| `/admin/orders` | Manage orders and statuses | Admin only |
| `/admin/users` | Manage users and roles | Admin only |
| `/admin/settings` | Store settings | Admin only |

### Default Admin Credentials (Mock Mode & Seeded Go Admin)

- **Email / Phone:** `admin@asnmokamel.ir` (or `09120000000`)
- **Password:** `admin123`

> Set `VITE_USE_MOCK=true` in `.env` to run the storefront and admin panel purely with local mock data (`localStorage`), or `VITE_USE_MOCK=false` to connect to the Go backend.

---

## Local Setup

### 1. Frontend

```bash
git clone https://github.com/Ali-Allahgholi/Sports-Supplement.git
cd Sports-Supplement
npm install
npm run dev
```

### 2. PostgreSQL & Go Backend

```bash
# Start PostgreSQL with Docker
docker compose up -d

# Configure backend environment variables
cp backend/.env.example backend/.env

# Run the Go API server (migrations and default admin run automatically)
cd backend
go run ./cmd/api
```

Health check: `http://localhost:8080/health`

To connect the frontend to the Go backend, create a `.env` file in the project root:

```env
VITE_USE_MOCK=false
VITE_API_URL=http://localhost:8080/api/v1
```

---

## Project Structure

```text
├── public/
├── src/
│   ├── api/
│   │   ├── client.js
│   │   ├── auth.api.js
│   │   ├── products.api.js
│   │   ├── orders.api.js
│   │   └── users.api.js
│   ├── components/
│   │   ├── AboutModal.jsx
│   │   ├── AuthPage.jsx
│   │   ├── CartDrawer.jsx
│   │   ├── CategoryPage.jsx
│   │   ├── CategorySlider.jsx
│   │   ├── DarkSlateBackground.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── ProductCard.jsx
│   │   ├── ProductDetailPage.jsx
│   │   ├── ProductsSection.jsx
│   │   ├── SiteHeader.jsx
│   │   └── UserPanelPage.jsx
│   ├── context/
│   │   └── AuthContext.jsx
│   ├── features/
│   │   └── admin/
│   │       ├── layout/
│   │       │   ├── AdminLayout.jsx
│   │       │   ├── AdminSidebar.jsx
│   │       │   ├── AdminTopbar.jsx
│   │       │   └── AdminGuard.jsx
│   │       ├── components/
│   │       │   ├── StatCard.jsx
│   │       │   ├── DataTable.jsx
│   │       │   ├── StatusBadge.jsx
│   │       │   ├── ConfirmModal.jsx
│   │       │   └── EmptyState.jsx
│   │       └── pages/
│   │           ├── AdminLoginPage.jsx
│   │           ├── DashboardPage.jsx
│   │           ├── ProductsManagePage.jsx
│   │           ├── ProductFormModal.jsx
│   │           ├── CategoriesManagePage.jsx
│   │           ├── OrdersManagePage.jsx
│   │           ├── OrderDetailModal.jsx
│   │           ├── UsersManagePage.jsx
│   │           └── SettingsPage.jsx
│   ├── routes/
│   │   └── AppRouter.jsx
│   ├── data/
│   │   └── products.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── backend/
│   ├── cmd/api/main.go
│   ├── internal/
│   │   ├── config/
│   │   ├── database/
│   │   ├── middleware/
│   │   ├── auth/
│   │   ├── products/
│   │   ├── orders/
│   │   ├── users/
│   │   └── upload/
│   ├── migrations/
│   ├── uploads/
│   ├── .env.example
│   └── go.mod
├── docker-compose.yml
├── .env.example
├── vite.config.js
└── package.json
```
