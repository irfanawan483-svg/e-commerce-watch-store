import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import CartDrawer from './components/CartDrawer';
import Home from './pages/Home';
import Shop from './pages/Shop';
import ProductDetails from './pages/ProductDetails';
import Cart from './pages/Cart';
import Wishlist from './pages/Wishlist';
import Checkout from './pages/Checkout';
import Contact from './pages/Contact';
import Account from './pages/Account';

export default function App() {
  return (
    <Router>
      <div className="relative min-h-screen bg-obsidian text-on-surface font-montserrat flex flex-col justify-between selection:bg-gold selection:text-obsidian scroll-smooth">
        <div>
          {/* Main Top Nav */}
          <Navbar />

          {/* Cart drawer overlay panel */}
          <CartDrawer />

          {/* Page Routing */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/product/:id" element={<ProductDetails />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/wishlist" element={<Wishlist />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/account" element={<Account />} />
          </Routes>
        </div>

        {/* Global Boutique Footer */}
        <Footer />
      </div>
    </Router>
  );
}
