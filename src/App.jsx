import React, { useState, useEffect } from 'react';
import DarkSlateBackground from './components/DarkSlateBackground';
import Hero from './components/Hero';
import ProductsSection from './components/ProductsSection';
import CartDrawer from './components/CartDrawer';
import AuthPage from './components/AuthPage';
import UserPanelPage from './components/UserPanelPage';

export default function App() {
  const [currentView, setCurrentView] = useState('hero'); // 'hero' | 'products'
  const [productImage, setProductImage] = useState('./whey-card.jpg');
  const [heroIndex, setHeroIndex] = useState(0);

  // User / Guest state (null = Guest)
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem('asn_user');
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [isAuthOpen, setIsAuthOpen] = useState(false);
  const [isUserPanelOpen, setIsUserPanelOpen] = useState(false);
  const [pendingCartProduct, setPendingCartProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState('');

  // Orders history
  const [orders, setOrders] = useState([]);

  // Cart state (starts empty for guest)
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem('asn_user', JSON.stringify(user));
      } else {
        localStorage.removeItem('asn_user');
      }
    } catch {
      // ignore storage errors
    }
  }, [user]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage('');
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
    setHeroIndex(slideIndex);
    setCurrentView('products');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBackToHero = () => {
    setCurrentView('hero');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleOpenAbout = () => {
    if (currentView !== 'products') {
      setCurrentView('products');
      setTimeout(() => {
        document.getElementById('store-footer')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      document.getElementById('store-footer')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Returns true if added immediately, false if redirected to login (guest)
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
    setUser(loggedInUser);
    setIsAuthOpen(false);
    if (pendingCartProduct) {
      const prod = pendingCartProduct;
      addItemToCartState(prod);
      setPendingCartProduct(null);
      showToast(`«${prod.title}» به سبد خرید اضافه شد`);
    } else {
      showToast(`خوش آمدید، ${loggedInUser.name}`);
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

  const handleLogout = () => {
    setUser(null);
    setIsUserPanelOpen(false);
    showToast('از حساب کاربری خارج شدید (حالت مهمان)');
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
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <DarkSlateBackground image={currentView === 'hero' ? productImage : null} isHero={currentView === 'hero'}>
      <div className={`relative w-full ${currentView === 'hero' ? 'h-screen max-h-screen overflow-hidden' : 'min-h-screen'}`}>
        {currentView === 'hero' ? (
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
            if (currentView !== 'products') {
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
          onUpdateUser={setUser}
          onLogout={handleLogout}
          orders={orders}
          cartCount={cartCount}
          onOpenCart={() => setIsCartOpen(true)}
        />

        {/* Floating Toast Notification */}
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
