import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCartStore, useWishlistStore } from '../../context/store';
import { formatINR, getProductWhatsAppURL } from '../../utils/products';
import toast from 'react-hot-toast';

export default function ProductCard({ product, index = 0 }) {
  const [hovered, setHovered] = useState(false);

  const addItem  = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const { toggle, isWishlisted } = useWishlistStore();
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    e.stopPropagation();
    const size = product.sizes?.[0] || 'One Size';
    addItem(product, size);
    openCart();
    toast.success(`Added to cart`, {
      style: { fontFamily: 'Montserrat', fontSize: '12px', background: '#1A1A1A', color: '#FAF7F2' },
      iconTheme: { primary: '#C9A959', secondary: '#FAF7F2' },
    });
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    e.stopPropagation();
    toggle(product);
    toast(wishlisted ? 'Removed from wishlist' : 'Saved to wishlist', {
      icon: wishlisted ? '🤍' : '❤️',
      style: { fontFamily: 'Montserrat', fontSize: '12px' },
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.07 }}
    >
      <div
        className="group"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* ── Image ── */}
        <Link to={`/product/${product.id}`} className="block relative overflow-hidden bg-ivory-dark aspect-[3/4]">
          <img
            src={hovered && product.images[1] ? product.images[1] : product.images[0]}
            alt={product.name}
            loading="lazy"
            className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
          />

          {/* Badges */}
          <div className="absolute top-3 left-3 flex flex-col gap-1 pointer-events-none">
            {product.isNew        && <span className="bg-jet text-ivory text-2xs tracking-widest uppercase px-2 py-0.5 font-sans">New</span>}
            {product.isBestseller && <span className="bg-gold text-white text-2xs tracking-widest uppercase px-2 py-0.5 font-sans">Bestseller</span>}
            {!product.inStock     && <span className="bg-charcoal text-ivory text-2xs tracking-widest uppercase px-2 py-0.5 font-sans">Sold Out</span>}
            {product.originalPrice && <span className="bg-burgundy text-white text-2xs tracking-widest uppercase px-2 py-0.5 font-sans">Sale</span>}
          </div>

          {/* Wishlist button */}
          <div className={`absolute top-3 right-3 transition-all duration-300 ${hovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-3'}`}>
            <button
              onClick={handleWishlist}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              className="w-9 h-9 bg-white/90 flex items-center justify-center hover:bg-gold hover:text-white transition-all duration-200 shadow-sm"
            >
              <Heart size={14} fill={wishlisted ? '#C9A959' : 'none'} className={wishlisted ? 'text-gold' : 'text-jet'} />
            </button>
          </div>

          {/* Bottom action bar */}
          <div className={`absolute bottom-0 left-0 right-0 transition-all duration-300 ${hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3'}`}>
            <div className="flex">
              {product.inStock ? (
                <button
                  onClick={handleAddToCart}
                  className="flex-1 bg-jet/90 text-ivory text-2xs tracking-widest uppercase font-sans py-2.5 hover:bg-gold transition-colors duration-300 flex items-center justify-center gap-1.5"
                >
                  <ShoppingBag size={12} /> Add to Cart
                </button>
              ) : (
                <a
                  href={getProductWhatsAppURL(product)}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="flex-1 bg-whatsapp/90 text-white text-2xs tracking-widest uppercase font-sans py-2.5 hover:bg-whatsapp transition-colors duration-300 flex items-center justify-center gap-1.5"
                >
                  <MessageCircle size={12} /> Enquire
                </a>
              )}
            </div>
          </div>
        </Link>

        {/* ── Info ── */}
        <div className="pt-3 pb-1">
          <p className="text-2xs text-muted tracking-widest uppercase font-sans mb-0.5">{product.metal}</p>
          <Link to={`/product/${product.id}`}>
            <h3 className="font-serif text-base text-jet group-hover:text-gold transition-colors duration-200 leading-snug">
              {product.name}
            </h3>
          </Link>
          <div className="flex items-center gap-2 mt-1.5">
            <span className="font-sans text-sm font-medium text-jet">{formatINR(product.price)}</span>
            {product.originalPrice && (
              <span className="font-sans text-xs text-muted line-through">{formatINR(product.originalPrice)}</span>
            )}
          </div>
          {/* Rating */}
          <div className="flex items-center gap-1 mt-1">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <span key={i} className={`text-xs ${i < Math.floor(product.rating) ? 'text-gold' : 'text-ivory-dark'}`}>★</span>
              ))}
            </div>
            <span className="text-2xs text-muted font-sans">({product.reviewCount})</span>
          </div>

          {/* WhatsApp enquiry link */}
          <a
            href={getProductWhatsAppURL(product)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 mt-2 text-2xs text-whatsapp hover:text-green-600 font-sans transition-colors"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" width="10" height="10">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            Enquire on WhatsApp
          </a>
        </div>
      </div>
    </motion.div>
  );
}
