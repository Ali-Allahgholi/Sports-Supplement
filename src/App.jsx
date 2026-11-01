import React, { useState } from 'react';
import DarkSlateBackground from './components/DarkSlateBackground';
import Hero from './components/Hero';
import ProductsSection from './components/ProductsSection';
import CartDrawer from './components/CartDrawer';
import AboutModal from './components/AboutModal';

export default function App() {
  const [currentView, setCurrentView] = useState('hero'); // 'hero' | 'products'
  const [productImage, setProductImage] = useState('./creatine-orange.jpg');
  const [heroIndex, setHeroIndex] = useState(0);

  // Cart state
  const [cartItems, setCartItems] = useState([
    {
      id: "creatine-5000",
      title: "کراتین ۵۰۰۰",
      subtitle: "۱۰۰٪ میکرونیزه خالص دارویی",
      price: "۳۹.۹۹ $",
      priceNum: 39.99,
      image: "./creatine-card.jpg",
      quantity: 1,
    }
  ]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  // About modal state
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [aboutInitialTab, setAboutInitialTab] = useState('about');

  const handleNavigateToProducts = (slideIndex = 3) => {
    setHeroIndex(slideIndex);
    setCurrentView('products');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleBackToHero = () => {
    // Return to the last viewed hero slide (preserves slide 4 / index 3)
    setCurrentView('hero');
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleOpenAbout = (tab = 'about') => {
    setAboutInitialTab(tab);
    setIsAboutOpen(true);
  };

  const handleAddToCart = (product) => {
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
    setIsCartOpen(true);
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
          />
        ) : (
          <ProductsSection
            onBackToHero={handleBackToHero}
            onOpenCart={() => setIsCartOpen(true)}
            cartCount={cartCount}
            onOpenAbout={handleOpenAbout}
            onAddToCart={handleAddToCart}
          />
        )}

        <CartDrawer
          isOpen={isCartOpen}
          onClose={() => setIsCartOpen(false)}
          items={cartItems}
          onUpdateQuantity={handleUpdateQuantity}
          onRemoveItem={handleRemoveFromCart}
          onClearCart={handleClearCart}
          onBrowseProducts={() => {
            setIsCartOpen(false);
            if (currentView !== 'products') {
              handleNavigateToProducts();
            }
          }}
        />

        <AboutModal
          isOpen={isAboutOpen}
          onClose={() => setIsAboutOpen(false)}
          initialTab={aboutInitialTab}
          onNavigateToProducts={() => {
            setIsAboutOpen(false);
            if (currentView !== 'products') {
              handleNavigateToProducts();
            }
          }}
        />
      </div>
    </DarkSlateBackground>
  );
}
