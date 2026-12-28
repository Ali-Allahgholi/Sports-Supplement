<div align="center">

# ASN Sports Supplement | فروشگاه مکمل‌های ورزشی

[![Live Demo](https://img.shields.io/badge/Demo-Live%20Preview-F25A2B?style=for-the-badge&logo=githubpages&logoColor=white)](https://ali-allahgholi.github.io/Sports-Supplement/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

وب‌اپلیکیشن فروشگاهی مدرن و راست‌چین (RTL) برای معرفی و فروش مکمل‌های ورزشی برند **ASN**.

[مشاهده دموی آنلاین](https://ali-allahgholi.github.io/Sports-Supplement/)

</div>

---

## ویژگی‌ها

- **هیرو تعاملی**: جابه‌جایی بین مکمل‌ها با اسکرول، انیمیشن شناور **GSAP** و تغییر تصویر محصول.
- **اسلایدر و کاتالوگ محصولات**: دسته‌بندی‌های تخصصی با اسلایدر خودکار پیوسته، صفحه اختصاصی هر دسته و صفحه کامل معرفی هر محصول (ارزش غذایی، انتخاب وزن و قیمت تومانی).
- **سبد خرید و تسویه حساب**: صفحه اختصاصی سبد خرید با محاسبه آنی و اعتبارسنجی تکمیل اطلاعات پروفایل پیش از ثبت سفارش.
- **حالت مهمان و پنل کاربری**: ورود و ثبت‌نام سریع با شماره موبایل، افزودن خودکار محصول انتخابی مهمان پس از ورود و مدیریت پروفایل و سفارش‌ها.
- **طراحی واکنش‌گرا**: هدر ثابت در موبایل با منوی کشویی و پشتیبانی کامل از اسکرول لمسی.
- **پنل مدیریت (Admin Panel)**: پنل ادمین یکپارچه با پالت رنگی فروشگاه در مسیر `/admin` شامل داشبورد آمار، مدیریت محصولات (سایز، تصویر و جدول ارزش غذایی)، دسته‌بندی‌ها، سفارش‌ها، کاربران و تنظیمات فروشگاه.

---

## تکنولوژی‌ها

- **React 19** + **Vite 8**
- **React Router DOM**
- **Tailwind CSS 3.4**
- **GSAP** & **Framer Motion**
- **Lucide React**
- **Go 1.24+** + **PostgreSQL 16** (`pgx/v5`, `jwt/v5`, `bcrypt`)

---

## مسیرهای پنل ادمین

| مسیر URL | صفحه | دسترسی |
| --- | --- | --- |
| `/admin/login` | ورود ادمین | عمومی |
| `/admin` | داشبورد و آمار کلی | فقط ادمین |
| `/admin/products` | لیست، افزودن و ویرایش محصولات | فقط ادمین |
| `/admin/categories` | مدیریت دسته‌بندی‌ها | فقط ادمین |
| `/admin/orders` | سفارش‌ها و تغییر وضعیت | فقط ادمین |
| `/admin/users` | لیست کاربران و نقش‌ها | فقط ادمین |
| `/admin/settings` | تنظیمات فروشگاه | فقط ادمین |

### اطلاعات ورود دمو (حالت Mock و ادمین پیش‌فرض Go)

- **ایمیل یا موبایل:** `admin@asnmokamel.ir` (یا `09120000000`)
- **رمز عبور:** `admin123`

> فرانت‌اند به‌صورت پیش‌فرض روی حالت Mock (`localStorage`) اجرا می‌شود و برای اتصال به بک‌اند **Go** کافیست در فایل `.env` ریشه پروژه مقدار `VITE_USE_MOCK=false` را تنظیم کنید.

---

## اجرای محلی

### ۱. فرانت‌اند

```bash
git clone https://github.com/Ali-Allahgholi/Sports-Supplement.git
cd Sports-Supplement
npm install
npm run dev
```

### ۲. دیتابیس PostgreSQL و بک‌اند Go

```bash
# راه‌اندازی PostgreSQL با Docker
docker compose up -d

# تنظیم متغیرهای محیطی بک‌اند
cp backend/.env.example backend/.env

# اجرای سرور Go (Migrationها و ادمین پیش‌فرض خودکار اجرا می‌شوند)
cd backend
go run ./cmd/api
```

بررسی سلامت سرور: `http://localhost:8080/health`

برای اتصال فرانت‌اند به بک‌اند Go، در ریشه پروژه فایل `.env` بسازید:

```env
VITE_USE_MOCK=false
VITE_API_URL=http://localhost:8080/api/v1
```

---

## ساختار پروژه

```text
├── public/
├── src/
│   ├── api/                             # لایه ارتباط با بک‌اند (فعلاً Mock، آماده اتصال به Go)
│   │   ├── client.js
│   │   ├── auth.api.js
│   │   ├── products.api.js
│   │   ├── orders.api.js
│   │   └── users.api.js
│   ├── components/                      # کامپوننت‌های فروشگاه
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
│   │   └── AuthContext.jsx              # مدیریت وضعیت کاربر و ادمین
│   ├── features/
│   │   └── admin/                       # ماژول کامل پنل ادمین (/admin)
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
│   │   └── AppRouter.jsx                # تعریف مسیرهای / و /admin/*
│   ├── data/
│   │   └── products.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── backend/                             # سرویس بک‌اند با Go + PostgreSQL
│   ├── cmd/api/main.go
│   ├── internal/
│   │   ├── config/
│   │   ├── database/
│   │   ├── middleware/                  # cors, auth (JWT/Cookie), admin
│   │   ├── auth/
│   │   ├── products/                    # CRUD محصولات و دسته‌بندی‌ها
│   │   ├── orders/
│   │   ├── users/                       # کاربران و تنظیمات فروشگاه
│   │   └── upload/                      # آپلود تصاویر محصولات
│   ├── migrations/                      # اسکریپت‌های SQL
│   ├── uploads/
│   ├── .env.example
│   └── go.mod
├── docker-compose.yml                   # اجرای سریع PostgreSQL
├── vite.config.js
└── package.json
```
