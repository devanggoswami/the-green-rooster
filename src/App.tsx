import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { MenuSection } from './components/MenuSection';
import { BookingSection } from './components/BookingSection';
import { GallerySection } from './components/GallerySection';
import { MapLocationSection } from './components/MapLocationSection';
import { ContactSection } from './components/ContactSection';
import { CartDrawer } from './components/CartDrawer';
import { Footer } from './components/Footer';
import { MenuItem, CartItem } from './types';
import { MENU_ITEMS } from './data/restaurantData';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('hero');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);

  const handleAddToCart = (menuItem: MenuItem) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.menuItem.id === menuItem.id);
      if (existing) {
        return prev.map((i) =>
          i.menuItem.id === menuItem.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { menuItem, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((i) => {
          if (i.menuItem.id === id) {
            const newQty = i.quantity + delta;
            return newQty > 0 ? { ...i, quantity: newQty } : null;
          }
          return i;
        })
        .filter(Boolean) as CartItem[]
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-100 selection:bg-amber-500 selection:text-slate-950">
      {/* Navigation Bar */}
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenBooking={() => scrollToSection('booking')}
      />

      {/* Main Content Sections */}
      <main>
        {/* Hero Section */}
        <Hero
          onExploreMenu={() => scrollToSection('menu')}
          onBookTable={() => scrollToSection('booking')}
          onOrderOnline={() => {
            scrollToSection('menu');
            setIsCartOpen(true);
          }}
          onAddBurgerToCart={() => {
            const burgerItem = MENU_ITEMS.find((item) => item.id === 'b1');
            if (burgerItem) {
              handleAddToCart(burgerItem);
            }
          }}
        />

        {/* Menu Section */}
        <MenuSection onAddToCart={handleAddToCart} />

        {/* Online Table Booking Section */}
        <BookingSection />

        {/* Gallery Section */}
        <GallerySection />

        {/* Google Maps & Location Section */}
        <MapLocationSection />

        {/* Contact Form Section */}
        <ContactSection />
      </main>

      {/* Slide-over Cart Drawer for Takeaway Orders */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onClearCart={handleClearCart}
      />

      {/* Footer */}
      <Footer onNavigate={scrollToSection} />
    </div>
  );
}
