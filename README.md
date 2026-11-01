<div align="center">

# ⚡ ASN Sports Supplement | فروشگاه مدرن مکمل‌های ورزشی

[![Live Demo](https://img.shields.io/badge/Demo-Live%20Preview-F25A2B?style=for-the-badge&logo=githubpages&logoColor=white)](https://ali-allahgholi.github.io/Sports-Supplement/)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.4-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

یک لندینگ‌پیج و وب‌اپلیکیشن فروشگاهی مدرن، پرسرعت و پویا برای برند فرضی مکمل‌های ورزشی **ASN (Advanced Sports Nutrition)** با طراحی اختصاصی Dark Slate و انیمیشن‌های روان.

[مشاهده دموی آنلاین (Live Demo)](https://ali-allahgholi.github.io/Sports-Supplement/)

</div>

---

## ✨ ویژگی‌های برجسته (Key Features)

- 🎨 **طراحی لوکس Dark Slate**: ترکیب رنگی اختصاصی مشکی اسلیت (`#161D25`) با نارنجی نئونی پرانرژی (`#F25A2B`) و جلوه‌های نورانی گلس‌مورفیسم.
- ⚡ **بخش تعاملی هیرو (Interactive Hero)**:
  - انیمیشن‌های سیال شناور (Floating Effect) با قدرت **GSAP**.
  - جابجایی بین محصولات با انیمیشن‌های اسلایدی **Framer Motion**.
  - نمایش مشخصات فنی و سروینگ هر مکمل با یک کلیک.
- 🛒 **سبد خرید پیشرفته (Cart Drawer)**:
  - کشوی اختصاصی بازشونده بدون رفرش صفحه.
  - امکان افزودن محصول، افزایش/کاهش تعداد و حذف.
  - محاسبه آنی و دقیق جمع فاکتور با نمایش تعداد در نشانگر آیکون سبد.
- 📦 **کاتالوگ جامع محصولات (Products Section)**:
  - دسته‌بندی تخصصی: سری‌های کراتین، وی ایزوله، آمینواسیدها و پمپ‌های تمرینی.
  - کارت‌های محصول دارای افکت هاور سه‌بعدی و نمایش اطلاعات تغذیه‌ای.
- 🧪 **مودال اطلاعات و اصالت (About Modal)**:
  - پنجره پاپ‌آپ چندتب (درباره برند، استانداردهای آزمایشگاهی HPLC، تیم ورزشکاران).
- 🌐 **کاملاً فارسی و راست‌چین (RTL First)**:
  - تایپوگرافی چشم‌نواز با فونت‌های **Vazirmatn**، **Jost** و **Plus Jakarta Sans**.
- 📱 **طراحی کاملاً واکنش‌گرا (Responsive)**:
  - هماهنگی کامل روی انواع نمایشگرها (موبایل، تبلت و دسکتاپ).

---

## 🛠️ تکنولوژی‌های استفاده‌شده (Tech Stack)

| تکنولوژی | کاربرد |
| :--- | :--- |
| **React 19** | کتابخانه اصلی ساخت رابط کاربری کامپوننت‌محور |
| **Vite 8** | ابزار بیلد فوق‌سریع و Bundler مدرن |
| **Tailwind CSS 3** | فریم‌ورک استایل‌دهی سریع Utility-First |
| **GSAP (GreenSock)** | پیاده‌سازی انیمیشن‌های فیزیکی شناور و ترنزیشن‌ها |
| **Framer Motion** | انیمیشن‌های ورود و خروج مودال‌ها، منو و کارت‌ها |
| **Lucide React** | آیکون‌های مدرن و مینیمال SVG |
| **Oxlint** | ابزار لینتر با سرعت فوق‌العاده بر پایه Rust |

---

## 🚀 راهنمای نصب و اجرای محلی (Local Development)

برای اجرای پروژه روی سیستم خود مراحل زیر را دنبال کنید:

1. **کلون کردن ریپازیتوری:**
   ```bash
   git clone https://github.com/Ali-Allahgholi/Sports-Supplement.git
   cd Sports-Supplement
   ```

2. **نصب وابستگی‌ها:**
   ```bash
   npm install
   ```

3. **اجرای سرور توسعه:**
   ```bash
   npm run dev
   ```
   سپس مرورگر خود را روی آدرس نمایش‌داده‌شده (معمولاً `http://localhost:5173`) باز کنید.

4. **بیلد پروژه برای محیط عملیاتی (Production Build):**
   ```bash
   npm run build
   ```

5. **پیش‌نمایش نسخه بیلد شده:**
   ```bash
   npm run preview
   ```

---

## 🌐 مشاهده دمو و دیپلوی روی گیت‌هاب پیجز (GitHub Pages)

برای پابلیش و به‌روزرسانی دموی آنلاین، دستور زیر را در ترمینال اجرا کنید:

```bash
npm run deploy
```
این دستور پروژه را به صورت بهینه بیلد کرده و محتوای آن را روی شاخه `gh-pages` قرار می‌دهد.

### مراحل فعال‌سازی اولیه در گیت‌هاب:
1. وارد ریپازیتوری خود شوید:
   [https://github.com/Ali-Allahgholi/Sports-Supplement](https://github.com/Ali-Allahgholi/Sports-Supplement)
2. به تب **Settings** ریپازیتوری بروید.
3. از منوی سمت چپ گزینه **Pages** را انتخاب کنید.
4. در بخش **Build and deployment**:
   - گزینه **Source** را روی **Deploy from a branch** بگذارید.
   - شاخه را روی **`gh-pages`** و مسیر را روی **`/ (root)`** قرار دهید و **Save** کنید.
5. پس از ۱ الی ۲ دقیقه، دمو در آدرس زیر آنلاین خواهد بود:
   👉 **https://ali-allahgholi.github.io/Sports-Supplement/**

---

## 📁 ساختار پوشه‌های پروژه (Project Structure)

```text
├── public/                 # دارایی‌های عمومی و تصاویر استاتیک محصولات
├── src/
│   ├── assets/             # آیکون‌ها و فایل‌های گرافیکی
│   ├── components/         # کامپوننت‌های ماژولار React
│   │   ├── AboutModal.jsx          # مودال مشخصات برند و گواهی‌ها
│   │   ├── CartDrawer.jsx          # کشوی سبد خرید
│   │   ├── DarkSlateBackground.jsx # پس‌زمینه اسلیت به همراه انیمیشن شناور
│   │   ├── Hero.jsx                # بخش اصلی معرفی و اسلایدر محصولات
│   │   ├── ProductCard.jsx         # کارت تکی محصولات
│   │   └── ProductsSection.jsx     # گرید و کاتالوگ محصولات
│   ├── App.jsx             # کامپوننت ریشه و مدیریت State کلی
│   ├── main.jsx            # نقطه ورود اصلی برنامه
│   └── index.css           # استایل‌های سراسری و تنظیمات فونت
├── .github/workflows/      # پیکربندی GitHub Actions جهت دیپلوی خودکار
├── vite.config.js          # تنظیمات Vite و آدرس‌دهی Base
└── package.json            # مشخصات و وابستگی‌های پروژه
```

---

## 📄 لایسنس (License)

این پروژه تحت لایسنس MIT منتشر شده است.
