import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';

import Navbar   from './components/layout/Navbar';
import Footer   from './components/layout/Footer';
import CartDrawer from './components/cart/CartDrawer';
import WhatsAppFAB from './components/ui/WhatsAppFAB';

import HomePage            from './pages/HomePage';
import ShopPage            from './pages/ShopPage';
import ProductDetailPage   from './pages/ProductDetailPage';
import WishlistPage        from './pages/WishlistPage';
import CheckoutPage        from './pages/checkout/CheckoutPage';
import OrderConfirmationPage from './pages/checkout/OrderConfirmationPage';
import AccountPage         from './pages/account/AccountPage';
import AboutPage           from './pages/static/AboutPage';
import ContactPage         from './pages/static/ContactPage';
import FAQPage             from './pages/static/FAQPage';
import CarePage            from './pages/static/CarePage';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function Layout({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
      <CartDrawer />
      <WhatsAppFAB />
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 3000,
          style: { fontFamily: 'Montserrat', fontSize: '12px', borderRadius: 0 },
        }}
      />
      <Routes>
        {/* Main layout routes */}
        <Route path="/" element={<Layout><HomePage /></Layout>} />
        <Route path="/shop" element={<Layout><ShopPage /></Layout>} />
        <Route path="/product/:id" element={<Layout><ProductDetailPage /></Layout>} />
        <Route path="/wishlist" element={<Layout><WishlistPage /></Layout>} />
        <Route path="/about" element={<Layout><AboutPage /></Layout>} />
        <Route path="/contact" element={<Layout><ContactPage /></Layout>} />
        <Route path="/faq" element={<Layout><FAQPage /></Layout>} />
        <Route path="/care" element={<Layout><CarePage /></Layout>} />

        {/* Account */}
        <Route path="/account" element={<Layout><AccountPage /></Layout>} />

        {/* Checkout (no footer for cleaner flow) */}
        <Route path="/checkout" element={
          <>
            <CartDrawer />
            <WhatsAppFAB />
            <CheckoutPage />
          </>
        } />
        <Route path="/order-confirmation" element={
          <>
            <WhatsAppFAB />
            <OrderConfirmationPage />
          </>
        } />

        {/* Fallback */}
        <Route path="*" element={
          <Layout>
            <div className="min-h-screen flex items-center justify-center pt-18">
              <div className="text-center">
                <p className="font-serif text-6xl text-gold mb-4">404</p>
                <p className="font-serif text-2xl text-charcoal mb-6">Page not found</p>
                <a href="/" className="btn-gold">Go Home</a>
              </div>
            </div>
          </Layout>
        } />
      </Routes>
    </BrowserRouter>
  );
}
