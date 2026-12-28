import React, { useState, lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

// Storefront components
import DarkSlateBackground from "../components/DarkSlateBackground";
import Hero from "../components/Hero";
import ProductsSection from "../components/ProductsSection";
import CartDrawer from "../components/CartDrawer";
import AuthPage from "../components/AuthPage";
import UserPanelPage from "../components/UserPanelPage";

// Context & API
import { useAuth } from "../context/AuthContext";
import { createOrder } from "../api/orders.api";

// Admin module (lazy-loaded to keep storefront bundle slim)
const AdminGuard = lazy(() => import("../features/admin/layout/AdminGuard"));
const AdminLayout = lazy(() => import("../features/admin/layout/AdminLayout"));
const AdminLoginPage = lazy(() => import("../features/admin/pages/AdminLoginPage"));
const DashboardPage = lazy(() => import("../features/admin/pages/DashboardPage"));
const ProductsManagePage = lazy(() => import("../features/admin/pages/ProductsManagePage"));
const CategoriesManagePage = lazy(() => import("../features/admin/pages/CategoriesManagePage"));
const OrdersManagePage = lazy(() => import("../features/admin/pages/OrdersManagePage"));
const UsersManagePage = lazy(() => import("../features/admin/pages/UsersManagePage"));
const SettingsPage = lazy(() => import("../features/admin/pages/SettingsPage"));

function AdminRouteFallback() {
  return (
    <div
      className="flex min-h-screen items-center justify-center bg-[#161D25] text-sm font-medium text-[#8C949C]"
      dir="rtl"
    >
      در حال بارگذاری پنل مدیریت...
    </div>
  );
}

function StorefrontView() {
  const { user, loginCustomer, updateUser, logout } = useAuth();

  const [currentView, setCurrentView] = useState("hero"); // 'hero' | 'products'
  const [productImage, setProductImage] = useState("/whey-card.jpg");
  const [heroIndex, setHeroIndex] = useState(0);

  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isUserPanelOpen, setIsUserPanelOpen] = useState(false);
  const [pendingCartProduct, setPendingCartProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState("");

  const [orders, setOrders] = useState([]);
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage("");
    }, 3000);
  };

  const addItemToCartState = (product) => {
    setCartItems((prev) => {
      const existingIndex = prev.findIndex((item) => item.id === product.id);
      if (existingIndex > -1) {
        const updated = [...prev];
        updated[existingIndex] = {
          ...updated[existingIndex],
          quantity: updated[existingIndex].quantity + 1,
        };
        return updated;
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const handleNavigateToProducts = (slideIndex = 3) => {
    if (window.innerWidth < 640 && currentView === "hero") {
      document
        .getElementById("mobile-products-section")
        ?.scrollIntoView({ behavior: "smooth" });
      return;
    }
    setHeroIndex(slideIndex);
    setCurrentView("products");
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleBackToHero = () => {
    setCurrentView("hero");
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleOpenAbout = () => {
    if (currentView !== "products") {
      setCurrentView("products");
      setTimeout(() => {
        document
          .getElementById("store-footer")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 150);
    } else {
      document
        .getElementById("store-footer")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleAddToCart = (product) => {
    if (!user) {
      setPendingCartProduct(product);
      setIsAuthOpen(true);
      return false;
    }
    addItemToCartState(product);
    return true;
  };

  const handleAuthSuccess = (loggedInUser) => {
    const saved = loginCustomer(loggedInUser);
    setIsAuthOpen(false);
    if (pendingCartProduct) {
      const prod = pendingCartProduct;
      addItemToCartState(prod);
      setPendingCartProduct(null);
      showToast(`«${prod.title}» به سبد خرید اضافه شد`);
    } else {
      showToast(`خوش آمدید، ${saved.name}`);
    }
  };

  const handleOpenProfile = () => {
    if (user) {
      setIsUserPanelOpen(true);
    } else {
      setPendingCartProduct(null);
      setIsAuthOpen(true);
    }
  };

  const handleLogout = async () => {
    await logout();
    setIsUserPanelOpen(false);
    showToast("از حساب کاربری خارج شدید (حالت مهمان)");
  };

  const handleUpdateQuantity = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const newQty = item.quantity + delta;
            return newQty > 0 ? { ...item, quantity: newQty } : null;
          }
          return item;
        })
        .filter(Boolean)
    );
  };

  const handleRemoveFromCart = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleOrderComplete = (orderInfo) => {
    setOrders((prev) => [orderInfo, ...prev]);
    // همگام‌سازی سفارش ثبت‌شده با پنل ادمین (Mock Store)
    createOrder({
      id: orderInfo.id,
      customerName: user?.name || "مشتری ASN",
      phone: user?.phone || "-",
      address: user?.address || "ثبت‌شده از فروشگاه",
      date: orderInfo.date,
      items: (orderInfo.items || cartItems).map((item) => ({
        id: item.id,
        title: Array.isArray(item.title) ? item.title.join(" ") : item.title,
        size: item.size || "-",
        quantity: item.quantity || 1,
        priceNum: item.priceNum || 0,
      })),
      totalNum:
        orderInfo.totalNum ||
        cartItems.reduce(
          (sum, it) => sum + (it.priceNum || 0) * (it.quantity || 1),
          0
        ),
    }).catch(() => {});
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <DarkSlateBackground
      image={currentView === "hero" ? productImage : null}
      isHero={currentView === "hero"}
    >
      <div
        className={`relative w-full ${
          currentView === "hero"
            ? "min-h-screen sm:h-screen sm:max-h-screen sm:overflow-hidden"
            : "min-h-screen"
        }`}
      >
        {currentView === "hero" ? (
          <>
            <Hero
              initialIndex={heroIndex}
              onIndexChange={setHeroIndex}
              onProductChange={setProductImage}
              onNavigateToProducts={handleNavigateToProducts}
              onOpenCart={() => setIsCartOpen(true)}
              cartCount={cartCount}
              onOpenAbout={handleOpenAbout}
              onAddToCart={handleAddToCart}
              user={user}
              onOpenProfile={handleOpenProfile}
            />
            {/* Attached below Hero on mobile for seamless natural scroll */}
            <div id="mobile-products-section" className="sm:hidden border-t border-[#2B343D]/70">
              <ProductsSection
                embedded
                onBackToHero={handleBackToHero}
                onOpenCart={() => setIsCartOpen(true)}
                cartCount={cartCount}
                onOpenAbout={handleOpenAbout}
                onAddToCart={handleAddToCart}
                user={user}
                onOpenProfile={handleOpenProfile}
              />
            </div>
          </>
        ) : (
          <ProductsSection
            onBackToHero={handleBackToHero}
            onOpenCart={() => setIsCartOpen(true)}
            cartCount={cartCount}
            onOpenAbout={handleOpenAbout}
            onAddToCart={handleAddToCart}
            user={user}
            onOpenProfile={handleOpenProfile}
          />
        )}

        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveFromCart}
          onClearCart={handleClearCart}
          onOrderComplete={handleOrderComplete}
          user={user}
          onOpenProfile={handleOpenProfile}
          onBrowseProducts={() => {
            setIsCartOpen(false);
            if (currentView !== "products") {
              handleNavigateToProducts();
            }
          }}
        />

        <AuthPage
          isOpen={isAuthOpen}
          onClose={() => {
            setIsAuthOpen(false);
            setPendingCartProduct(null);
          }}
          onAuthSuccess={handleAuthSuccess}
          pendingProduct={pendingCartProduct}
        />

        <UserPanelPage
          isOpen={isUserPanelOpen}
          onClose={() => setIsUserPanelOpen(false)}
          user={user}
          onUpdateUser={updateUser}
          onLogout={handleLogout}
          orders={orders}
          cartCount={cartCount}
          onOpenCart={() => setIsCartOpen(true)}
        />

        {toastMessage && (
          <div
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-[60] px-5 py-2.5 rounded-full bg-[#1C252E] border border-[#F25A2B]/60 text-xs font-bold text-[#F6EBD3] shadow-2xl shadow-black/60 flex items-center gap-2"
            dir="rtl"
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    </DarkSlateBackground>
  );
}

export default function AppRouter() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <Routes>
        {/* Storefront */}
        <Route path="/" element={<StorefrontView />} />

        {/* Admin public login */}
        <Route
          path="/admin/login"
          element={
            <Suspense fallback={<AdminRouteFallback />}>
              <AdminLoginPage />
            </Suspense>
          }
        />

        {/* Admin protected routes */}
        <Route
          path="/admin"
          element={
            <Suspense fallback={<AdminRouteFallback />}>
              <AdminGuard>
                <AdminLayout />
              </AdminGuard>
            </Suspense>
          }
        >
          <Route index element={<DashboardPage />} />
          <Route path="products" element={<ProductsManagePage />} />
          <Route path="categories" element={<CategoriesManagePage />} />
          <Route path="orders" element={<OrdersManagePage />} />
          <Route path="users" element={<UsersManagePage />} />
          <Route path="settings" element={<SettingsPage />} />
        </Route>

        {/* Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
