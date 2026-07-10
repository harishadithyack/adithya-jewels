import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, Heart, Search, Menu, X, ChevronDown, User } from 'lucide-react';
import { useCartStore, useWishlistStore } from '../../context/store';

const navLinks = [
  {
    label: 'Collections',
    href: '/shop',
    mega: [
      { label: 'All Jewelry',  href: '/shop' },
      { label: 'Rings',        href: '/shop?category=rings' },
      { label: 'Necklaces',    href: '/shop?category=necklaces' },
      { label: 'Earrings',     href: '/shop?category=earrings' },
      { label: 'Bracelets',    href: '/shop?category=bracelets' },
      { label: 'Bridal',       href: '/shop?category=bridal' },
    ],
  },
  { label: 'New Arrivals',  href: '/shop?filter=new' },
  { label: 'Bestsellers',   href: '/shop?filter=bestseller' },
  { label: 'Our Craft',     href: '/about' },
  { label: 'Contact',       href: '/contact' },
];

export default function Navbar() {
  const [scrolled,    setScrolled]    = useState(false);
  const [mobileOpen,  setMobileOpen]  = useState(false);
  const [megaOpen,    setMegaOpen]    = useState(null);
  const [searchOpen,  setSearchOpen]  = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchRef = useRef(null);
  const navigate  = useNavigate();

  const getCount   = useCartStore((s) => s.getCount);
  const openCart   = useCartStore((s) => s.openCart);
  const wishItems  = useWishlistStore((s) => s.items);
  const cartCount  = getCount();
  const wishCount  = wishItems.length;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (searchOpen) searchRef.current?.focus();
  }, [searchOpen]);

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setMobileOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/shop?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
      setSearchQuery('');
    }
  };

  const solid = scrolled || mobileOpen;
  const navBg  = solid ? 'bg-ivory/96 backdrop-blur-md shadow-sm' : 'bg-transparent';
  const tc     = solid ? 'text-jet' : 'text-white';

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${navBg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18">

          {/* ── Logo ── */}
          <Link to="/" className="flex-shrink-0 group">
            <span className={`font-serif text-2xl tracking-widest transition-colors duration-300 ${tc} group-hover:text-gold`}>
              ADITHYA
            </span>
            <span className="block text-gold text-2xs tracking-extra-wide uppercase font-sans -mt-1">
              Fine Jewels
            </span>
          </Link>

          {/* ── Desktop Nav ── */}
          <nav className="hidden lg:flex items-center gap-8" role="navigation" aria-label="Main navigation">
            {navLinks.map((link) => (
              <div
                key={link.label}
                className="relative"
                onMouseEnter={() => link.mega && setMegaOpen(link.label)}
                onMouseLeave={() => setMegaOpen(null)}
              >
                <NavLink
                  to={link.href}
                  className={({ isActive }) =>
                    `flex items-center gap-1 text-xs tracking-widest uppercase font-sans font-medium transition-colors duration-200
                    ${isActive ? 'text-gold' : `${tc} hover:text-gold`}`
                  }
                >
                  {link.label}
                  {link.mega && (
                    <ChevronDown size={11} className={`transition-transform duration-200 ${megaOpen === link.label ? 'rotate-180' : ''}`} />
                  )}
                </NavLink>

                {/* Mega dropdown */}
                <AnimatePresence>
                  {link.mega && megaOpen === link.label && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 6 }}
                      transition={{ duration: 0.18 }}
                      className="absolute top-full left-1/2 -translate-x-1/2 mt-3 bg-ivory border border-ivory-dark shadow-card-hover min-w-[180px] py-3 z-50"
                    >
                      {link.mega.map((item) => (
                        <Link
                          key={item.label}
                          to={item.href}
                          className="block px-5 py-2 text-xs tracking-widest uppercase font-sans text-charcoal hover:text-gold hover:bg-ivory-dark transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </nav>

          {/* ── Icon Row ── */}
          <div className="flex items-center gap-4">
            <button onClick={() => setSearchOpen(!searchOpen)} aria-label="Search" className={`transition-colors hover:text-gold ${tc}`}>
              <Search size={18} />
            </button>

            <Link to="/account" aria-label="My Account" className={`hidden sm:block transition-colors hover:text-gold ${tc}`}>
              <User size={18} />
            </Link>

            <Link to="/wishlist" aria-label={`Wishlist (${wishCount})`} className={`relative transition-colors hover:text-gold ${tc}`}>
              <Heart size={18} />
              {wishCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold text-white text-2xs w-4 h-4 rounded-full flex items-center justify-center font-sans leading-none">
                  {wishCount}
                </span>
              )}
            </Link>

            <button onClick={openCart} aria-label={`Cart (${cartCount})`} className={`relative transition-colors hover:text-gold ${tc}`}>
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-gold text-white text-2xs w-4 h-4 rounded-full flex items-center justify-center font-sans leading-none">
                  {cartCount}
                </span>
              )}
            </button>

            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className={`lg:hidden transition-colors hover:text-gold ${tc}`}
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* ── Search Bar ── */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="border-t border-ivory-dark bg-ivory overflow-hidden"
          >
            <form onSubmit={handleSearch} className="max-w-2xl mx-auto px-4 py-4 flex gap-3 items-center">
              <input
                ref={searchRef}
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search rings, necklaces, diamonds..."
                className="flex-1 bg-transparent border-b border-charcoal/30 focus:border-gold outline-none text-sm font-sans py-2 text-jet placeholder:text-muted transition-colors"
                aria-label="Search products"
              />
              <button type="submit" className="text-gold hover:text-gold-dark transition-colors" aria-label="Submit search">
                <Search size={18} />
              </button>
              <button type="button" onClick={() => setSearchOpen(false)} className="text-muted hover:text-jet transition-colors">
                <X size={18} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── Mobile Menu ── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: 'auto' }}
            exit={{ height: 0 }}
            className="lg:hidden bg-ivory border-t border-ivory-dark overflow-hidden"
          >
            <nav className="px-6 py-4 space-y-0" aria-label="Mobile navigation">
              {navLinks.map((link) => (
                <div key={link.label}>
                  <Link
                    to={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-between py-3 text-xs tracking-widest uppercase font-sans font-medium text-jet hover:text-gold border-b border-ivory-dark transition-colors"
                  >
                    {link.label}
                  </Link>
                  {link.mega && (
                    <div className="pl-4 py-1 space-y-0">
                      {link.mega.slice(1).map((item) => (
                        <Link
                          key={item.label}
                          to={item.href}
                          onClick={() => setMobileOpen(false)}
                          className="block py-2 text-xs tracking-wider uppercase font-sans text-muted hover:text-gold transition-colors"
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <Link
                to="/account"
                onClick={() => setMobileOpen(false)}
                className="flex items-center gap-2 py-3 text-xs tracking-widest uppercase font-sans font-medium text-jet hover:text-gold transition-colors"
              >
                <User size={14} /> My Account
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
