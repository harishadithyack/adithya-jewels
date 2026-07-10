import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, ShoppingBag, Trash2, Tag, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCartStore } from '../../context/store';
import { formatINR, getOrderWhatsAppURL } from '../../utils/products';
import toast from 'react-hot-toast';

export default function CartDrawer() {
  const {
    items, isOpen, closeCart, removeItem, updateQuantity,
    getSubtotal, getTotal, discount, promoCode, applyPromo, clearCart,
  } = useCartStore();

  const subtotal = getSubtotal();
  const total    = getTotal();
  const savings  = subtotal - total;

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCart}
            className="drawer-overlay"
            aria-hidden="true"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35, ease: [0.25, 0.46, 0.45, 0.94] }}
            role="dialog"
            aria-label="Shopping cart"
            aria-modal="true"
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-ivory z-50 flex flex-col shadow-luxury-lg"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-ivory-dark flex-shrink-0">
              <div className="flex items-center gap-3">
                <ShoppingBag size={18} className="text-gold" />
                <h2 className="font-serif text-xl text-jet">Your Cart</h2>
                {items.length > 0 && (
                  <span className="text-xs text-muted font-sans">({items.length} {items.length === 1 ? 'item' : 'items'})</span>
                )}
              </div>
              <button onClick={closeCart} aria-label="Close cart" className="text-charcoal hover:text-gold transition-colors p-1">
                <X size={20} />
              </button>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-6 py-4">
              {items.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full text-center gap-4 py-16">
                  <ShoppingBag size={48} className="text-ivory-dark" />
                  <p className="font-serif text-xl text-charcoal">Your cart is empty</p>
                  <p className="text-sm text-muted font-sans">Discover our exquisite collections</p>
                  <button onClick={closeCart} className="btn-outline mt-2">
                    Explore Now
                  </button>
                </div>
              ) : (
                <div className="space-y-5">
                  {items.map((item) => (
                    <CartItem key={item.key} item={item} onRemove={removeItem} onUpdate={updateQuantity} />
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-ivory-dark px-6 py-5 space-y-4 flex-shrink-0 bg-ivory">
                {/* Promo */}
                <PromoInput applyPromo={applyPromo} promoCode={promoCode} />

                {/* Totals */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-sm font-sans text-charcoal">
                    <span>Subtotal</span>
                    <span>{formatINR(subtotal)}</span>
                  </div>
                  {savings > 0 && (
                    <div className="flex justify-between text-sm font-sans text-emerald">
                      <span>Discount ({discount}%)</span>
                      <span>− {formatINR(savings)}</span>
                    </div>
                  )}
                  <div className="flex justify-between items-center pt-2 border-t border-ivory-dark">
                    <span className="font-sans text-sm font-medium text-jet">Total</span>
                    <span className="font-serif text-xl text-jet">{formatINR(total)}</span>
                  </div>
                  <p className="text-2xs text-muted font-sans">Taxes & shipping calculated at checkout</p>
                </div>

                {/* CTAs */}
                <Link to="/checkout" onClick={closeCart} className="btn-gold w-full block">
                  Proceed to Checkout
                </Link>

                {/* Pay via WhatsApp for high-value orders */}
                {total >= 200000 && (
                  <a
                    href={getOrderWhatsAppURL(items, total)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3 border border-whatsapp text-whatsapp text-xs tracking-widest uppercase font-sans hover:bg-whatsapp hover:text-white transition-all duration-300"
                  >
                    <MessageCircle size={14} />
                    Pay via WhatsApp
                  </a>
                )}

                <button onClick={closeCart} className="btn-ghost w-full text-center block">
                  Continue Shopping
                </button>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function CartItem({ item, onRemove, onUpdate }) {
  return (
    <div className="flex gap-4 group">
      <Link to={`/product/${item.id}`} className="flex-shrink-0">
        <img
          src={item.images[0]}
          alt={item.name}
          className="w-20 h-24 object-cover bg-ivory-dark"
          loading="lazy"
        />
      </Link>
      <div className="flex-1 min-w-0">
        <div className="flex justify-between gap-2">
          <div className="min-w-0">
            <p className="text-2xs text-muted tracking-widest uppercase font-sans truncate">{item.metal}</p>
            <Link to={`/product/${item.id}`} className="font-serif text-sm text-jet hover:text-gold transition-colors leading-snug line-clamp-2">
              {item.name}
            </Link>
            {item.selectedSize && item.selectedSize !== 'One Size' && (
              <p className="text-xs text-muted font-sans mt-0.5">Size: {item.selectedSize}</p>
            )}
          </div>
          <button
            onClick={() => onRemove(item.key)}
            aria-label={`Remove ${item.name}`}
            className="text-muted hover:text-burgundy transition-colors flex-shrink-0 opacity-0 group-hover:opacity-100"
          >
            <Trash2 size={14} />
          </button>
        </div>

        <div className="flex items-center justify-between mt-3">
          <div className="flex items-center border border-ivory-dark">
            <button
              onClick={() => onUpdate(item.key, item.quantity - 1)}
              aria-label="Decrease quantity"
              className="w-7 h-7 flex items-center justify-center text-charcoal hover:text-gold transition-colors"
            >
              <Minus size={11} />
            </button>
            <span className="w-8 text-center text-xs font-sans text-jet">{item.quantity}</span>
            <button
              onClick={() => onUpdate(item.key, item.quantity + 1)}
              aria-label="Increase quantity"
              className="w-7 h-7 flex items-center justify-center text-charcoal hover:text-gold transition-colors"
            >
              <Plus size={11} />
            </button>
          </div>
          <span className="font-sans text-sm font-medium text-jet">
            {formatINR(item.price * item.quantity)}
          </span>
        </div>
      </div>
    </div>
  );
}

function PromoInput({ applyPromo, promoCode }) {
  const [open,  setOpen]  = useState(false);
  const [code,  setCode]  = useState('');
  const [error, setError] = useState('');

  const handleApply = () => {
    if (!code.trim()) return;
    const result = applyPromo(code.trim());
    if (result.success) {
      toast.success(`${result.discount}% discount applied! 🎉`, {
        style: { fontFamily: 'Montserrat', fontSize: '12px' },
      });
      setError('');
      setOpen(false);
    } else {
      setError('Invalid promo code');
    }
  };

  if (promoCode) {
    return (
      <div className="flex items-center gap-2 bg-emerald/10 border border-emerald/20 px-3 py-2">
        <Tag size={12} className="text-emerald" />
        <span className="text-xs font-sans text-emerald font-medium">{promoCode} applied</span>
      </div>
    );
  }

  return (
    <div>
      <button onClick={() => setOpen(!open)} className="flex items-center gap-1.5 text-xs text-gold hover:text-gold-dark font-sans transition-colors">
        <Tag size={12} /> Add promo code
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden mt-2"
          >
            <div className="flex gap-2">
              <input
                type="text"
                value={code}
                onChange={(e) => { setCode(e.target.value); setError(''); }}
                placeholder="Enter code (e.g. ADITHYA10)"
                className="flex-1 border border-ivory-dark px-3 py-2 text-xs font-sans focus:outline-none focus:border-gold transition-colors bg-white"
                onKeyDown={(e) => e.key === 'Enter' && handleApply()}
              />
              <button onClick={handleApply} className="btn-gold py-2 px-4 text-xs">Apply</button>
            </div>
            {error && <p className="text-xs text-burgundy font-sans mt-1">{error}</p>}
            <p className="text-2xs text-muted font-sans mt-1">Try: ADITHYA10, WELCOME15, BRIDAL20</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
