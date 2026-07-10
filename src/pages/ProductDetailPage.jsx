import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Heart, ShoppingBag, Shield, Truck, Award, RefreshCw, Star, ChevronDown, ZoomIn, MessageCircle, Share2 } from 'lucide-react';
import { useCartStore, useWishlistStore } from '../context/store';
import { products, formatINR, getProductWhatsAppURL } from '../utils/products';
import ProductCard from '../components/product/ProductCard';
import toast from 'react-hot-toast';

const mockReviews = [
  { id: 1, name: 'Priya S.',  city: 'Mumbai',    rating: 5, date: 'March 2024',   text: 'Absolutely stunning. The craftsmanship is impeccable and it arrived beautifully packaged. Worth every rupee.' },
  { id: 2, name: 'Ananya K.', city: 'Bangalore', rating: 5, date: 'February 2024',text: 'I bought this as an anniversary gift and my wife was speechless. The quality is exceptional.' },
  { id: 3, name: 'Emma L.',   city: 'Delhi',     rating: 4, date: 'January 2024', text: 'Beautiful piece, exactly as described. Shipping was fast and the packaging was luxurious.' },
];

export default function ProductDetailPage() {
  const { id }    = useParams();
  const product   = products.find((p) => p.id === Number(id));

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-18">
        <div className="text-center">
          <p className="font-serif text-2xl text-charcoal mb-4">Product not found</p>
          <Link to="/shop" className="btn-gold">Back to Shop</Link>
        </div>
      </div>
    );
  }

  const related = products.filter((p) => p.category === product.category && p.id !== product.id).slice(0, 4);

  return (
    <div className="min-h-screen bg-ivory pt-18">
      {/* Breadcrumb */}
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4" aria-label="Breadcrumb">
        <ol className="flex items-center gap-2 text-xs font-sans text-muted flex-wrap">
          {[['Home', '/'], ['Shop', '/shop'], [product.category.charAt(0).toUpperCase() + product.category.slice(1), `/shop?category=${product.category}`]].map(([label, href]) => (
            <li key={label} className="flex items-center gap-2">
              <Link to={href} className="hover:text-gold transition-colors">{label}</Link>
              <span>/</span>
            </li>
          ))}
          <li className="text-jet truncate max-w-[200px]">{product.name}</li>
        </ol>
      </nav>

      {/* Main */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-20">
          <ProductGallery images={product.images} name={product.name} />
          <ProductInfo product={product} />
        </div>
      </div>

      {/* Reviews */}
      <ReviewsSection product={product} />

      {/* Related */}
      {related.length > 0 && (
        <section className="py-20 bg-ivory-dark" aria-labelledby="related-heading">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <p className="section-subtitle mb-3">Complete the Look</p>
              <h2 id="related-heading" className="section-title">You May Also Love</h2>
              <div className="gold-divider" />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {related.map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

/* ── Gallery ──────────────────────────────────────────────────────────────── */
function ProductGallery({ images, name }) {
  const [active,   setActive]   = useState(0);
  const [zoomed,   setZoomed]   = useState(false);
  const [mousePos, setMousePos] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({
      x: ((e.clientX - rect.left) / rect.width)  * 100,
      y: ((e.clientY - rect.top)  / rect.height) * 100,
    });
  };

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div
        className="relative overflow-hidden bg-ivory-dark aspect-square cursor-zoom-in select-none"
        onMouseEnter={() => setZoomed(true)}
        onMouseLeave={() => setZoomed(false)}
        onMouseMove={handleMouseMove}
        aria-label="Product image — hover to zoom"
      >
        <img
          src={images[active]}
          alt={`${name} — view ${active + 1}`}
          className={`w-full h-full object-cover transition-transform duration-200 ${zoomed ? 'scale-[1.6]' : 'scale-100'}`}
          style={zoomed ? { transformOrigin: `${mousePos.x}% ${mousePos.y}%` } : {}}
          draggable={false}
        />
        <div className="absolute top-4 right-4 bg-white/80 p-2" aria-hidden="true">
          <ZoomIn size={15} className="text-charcoal" />
        </div>
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="flex gap-3" role="tablist" aria-label="Product images">
          {images.map((img, i) => (
            <button
              key={i}
              role="tab"
              aria-selected={active === i}
              onClick={() => setActive(i)}
              className={`w-20 h-20 overflow-hidden border-2 transition-all duration-200 ${active === i ? 'border-gold' : 'border-transparent hover:border-gold/40'}`}
            >
              <img src={img} alt={`View ${i + 1}`} className="w-full h-full object-cover" loading="lazy" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

/* ── Product Info ─────────────────────────────────────────────────────────── */
function ProductInfo({ product }) {
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0] || null);
  const [quantity,     setQuantity]     = useState(1);
  const [sizeGuide,    setSizeGuide]    = useState(false);
  const [detailsOpen,  setDetailsOpen]  = useState(true);

  const addItem  = useCartStore((s) => s.addItem);
  const openCart = useCartStore((s) => s.openCart);
  const { toggle, isWishlisted } = useWishlistStore();
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) { toast.error('Please select a size'); return; }
    addItem(product, selectedSize || 'One Size', quantity);
    openCart();
    toast.success(`${product.name} added to cart`, {
      style: { fontFamily: 'Montserrat', fontSize: '12px', background: '#1A1A1A', color: '#FAF7F2' },
      iconTheme: { primary: '#C9A959', secondary: '#FAF7F2' },
    });
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: product.name, url: window.location.href });
    } else {
      navigator.clipboard.writeText(window.location.href);
      toast.success('Link copied!', { style: { fontFamily: 'Montserrat', fontSize: '12px' } });
    }
  };

  return (
    <div className="space-y-5">
      {/* Badges */}
      <div className="flex gap-2 flex-wrap">
        {product.isNew        && <span className="bg-jet text-ivory text-2xs tracking-widest uppercase px-2 py-0.5 font-sans">New</span>}
        {product.isBestseller && <span className="bg-gold text-white text-2xs tracking-widest uppercase px-2 py-0.5 font-sans">Bestseller</span>}
        {!product.inStock     && <span className="bg-charcoal text-ivory text-2xs tracking-widest uppercase px-2 py-0.5 font-sans">Sold Out</span>}
      </div>

      {/* Title */}
      <div>
        <p className="text-2xs text-muted tracking-widest uppercase font-sans mb-1">{product.metal}</p>
        <h1 className="font-serif text-3xl md:text-4xl text-jet font-light leading-tight">{product.name}</h1>
        <div className="flex items-center gap-3 mt-3 flex-wrap">
          <span className="font-sans text-2xl font-medium text-jet">{formatINR(product.price)}</span>
          {product.originalPrice && (
            <>
              <span className="font-sans text-base text-muted line-through">{formatINR(product.originalPrice)}</span>
              <span className="text-xs text-emerald font-sans font-medium bg-emerald/10 px-2 py-0.5">
                Save {formatINR(product.originalPrice - product.price)}
              </span>
            </>
          )}
        </div>
        <p className="text-2xs text-muted font-sans mt-1">Inclusive of all taxes · Free shipping above ₹50,000</p>
      </div>

      {/* Rating */}
      <div className="flex items-center gap-2">
        <div className="flex" aria-label={`Rating: ${product.rating} out of 5`}>
          {[...Array(5)].map((_, i) => (
            <Star key={i} size={14} fill={i < Math.floor(product.rating) ? '#C9A959' : 'none'} className={i < Math.floor(product.rating) ? 'text-gold' : 'text-ivory-dark'} />
          ))}
        </div>
        <span className="text-sm font-sans text-charcoal">{product.rating} ({product.reviewCount} reviews)</span>
      </div>

      <div className="w-full h-px bg-ivory-dark" />

      {/* Description */}
      <p className="text-sm text-charcoal font-sans leading-relaxed">{product.description}</p>

      {/* Specs grid */}
      <div className="grid grid-cols-2 gap-2">
        {[
          ['Metal', product.metal],
          product.gemstone && ['Gemstone', product.gemstone],
          product.carat    && ['Carat / Weight', product.carat],
          product.weight   && ['Piece Weight', product.weight],
        ].filter(Boolean).map(([label, value]) => (
          <div key={label} className="bg-ivory-dark px-4 py-3">
            <p className="text-2xs text-muted tracking-widest uppercase font-sans">{label}</p>
            <p className="text-sm text-jet font-sans mt-0.5 font-medium">{value}</p>
          </div>
        ))}
      </div>

      {/* Size selector */}
      {product.sizes && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <p className="text-xs tracking-widest uppercase font-sans font-medium text-jet">
              Size {selectedSize && <span className="text-gold normal-case tracking-normal">— {selectedSize}</span>}
            </p>
            <button onClick={() => setSizeGuide(!sizeGuide)} className="text-xs text-gold hover:text-gold-dark font-sans underline underline-offset-2">
              Size Guide
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {product.sizes.map((size) => (
              <button
                key={size}
                onClick={() => setSelectedSize(size)}
                aria-pressed={selectedSize === size}
                className={`min-w-[44px] h-10 px-3 border text-xs font-sans transition-all duration-200 ${
                  selectedSize === size
                    ? 'border-gold bg-gold text-white'
                    : 'border-ivory-dark text-charcoal hover:border-gold hover:text-gold'
                }`}
              >
                {size}
              </button>
            ))}
          </div>
          <AnimatePresence>
            {sizeGuide && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="overflow-hidden mt-3 bg-ivory-dark p-4"
              >
                <p className="text-xs font-sans text-charcoal leading-relaxed">
                  <strong>Ring Sizing:</strong> Measure your finger circumference in mm. Size 5 = 49mm, Size 6 = 52mm, Size 7 = 55mm, Size 8 = 57mm.<br />
                  <strong>Bracelet Sizing:</strong> Measure your wrist and add 1–1.5cm for comfort fit.<br />
                  For custom sizing, <a href={getProductWhatsAppURL(product)} target="_blank" rel="noopener noreferrer" className="text-whatsapp underline">chat with us on WhatsApp</a>.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Quantity */}
      <div className="flex items-center gap-4">
        <p className="text-xs tracking-widest uppercase font-sans font-medium text-jet">Qty</p>
        <div className="flex items-center border border-ivory-dark">
          <button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease" className="w-10 h-10 flex items-center justify-center text-charcoal hover:text-gold transition-colors text-lg">−</button>
          <span className="w-10 text-center text-sm font-sans text-jet" aria-live="polite">{quantity}</span>
          <button onClick={() => setQuantity(quantity + 1)} aria-label="Increase" className="w-10 h-10 flex items-center justify-center text-charcoal hover:text-gold transition-colors text-lg">+</button>
        </div>
      </div>

      {/* CTA Buttons */}
      <div className="flex gap-3">
        <button
          onClick={handleAddToCart}
          disabled={!product.inStock}
          className={`flex-1 flex items-center justify-center gap-2 py-4 text-xs tracking-widest uppercase font-sans font-medium transition-all duration-300 ${
            product.inStock
              ? 'bg-jet text-ivory hover:bg-gold active:scale-95'
              : 'bg-ivory-dark text-muted cursor-not-allowed'
          }`}
        >
          <ShoppingBag size={15} />
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>
        <button
          onClick={() => toggle(product)}
          aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          className="w-14 h-14 border border-ivory-dark flex items-center justify-center hover:border-gold transition-colors"
        >
          <Heart size={18} fill={wishlisted ? '#C9A959' : 'none'} className={wishlisted ? 'text-gold' : 'text-charcoal'} />
        </button>
        <button
          onClick={handleShare}
          aria-label="Share product"
          className="w-14 h-14 border border-ivory-dark flex items-center justify-center hover:border-gold transition-colors"
        >
          <Share2 size={16} className="text-charcoal" />
        </button>
      </div>

      {/* WhatsApp CTA */}
      <a
        href={getProductWhatsAppURL(product)}
        target="_blank"
        rel="noopener noreferrer"
        className="w-full flex items-center justify-center gap-2 py-3 border border-whatsapp text-whatsapp text-xs tracking-widest uppercase font-sans hover:bg-whatsapp hover:text-white transition-all duration-300"
      >
        <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
        </svg>
        Chat on WhatsApp for this product
      </a>

      {/* Trust badges */}
      <div className="grid grid-cols-2 gap-2 pt-1">
        {[[Shield, 'GIA Certified'], [Truck, 'Free Shipping'], [Award, 'Lifetime Warranty'], [RefreshCw, '30-Day Returns']].map(([Icon, label]) => (
          <div key={label} className="flex items-center gap-2">
            <Icon size={13} className="text-gold flex-shrink-0" aria-hidden="true" />
            <span className="text-xs font-sans text-charcoal">{label}</span>
          </div>
        ))}
      </div>

      {/* Details accordion */}
      <div className="border-t border-ivory-dark pt-4">
        <button
          onClick={() => setDetailsOpen(!detailsOpen)}
          className="flex items-center justify-between w-full"
          aria-expanded={detailsOpen}
        >
          <span className="text-xs tracking-widest uppercase font-sans font-medium text-jet">Product Details</span>
          <ChevronDown size={13} className={`text-muted transition-transform ${detailsOpen ? 'rotate-180' : ''}`} />
        </button>
        <AnimatePresence>
          {detailsOpen && (
            <motion.ul
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden mt-3 space-y-2"
            >
              {product.details.map((d) => (
                <li key={d} className="flex items-start gap-2 text-sm font-sans text-charcoal">
                  <span className="text-gold mt-0.5 flex-shrink-0">·</span> {d}
                </li>
              ))}
            </motion.ul>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ── Reviews ──────────────────────────────────────────────────────────────── */
function ReviewsSection({ product }) {
  return (
    <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" aria-labelledby="reviews-heading">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="text-center lg:text-left">
          <p className="section-subtitle mb-3">Customer Reviews</p>
          <div className="font-serif text-6xl text-jet" aria-label={`${product.rating} out of 5`}>{product.rating}</div>
          <div className="flex justify-center lg:justify-start gap-1 my-2">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={18} fill={i < Math.floor(product.rating) ? '#C9A959' : 'none'} className={i < Math.floor(product.rating) ? 'text-gold' : 'text-ivory-dark'} />
            ))}
          </div>
          <p className="text-sm text-muted font-sans">Based on {product.reviewCount} reviews</p>
        </div>

        <div className="lg:col-span-2 space-y-6" id="reviews-heading">
          <h2 className="sr-only">Customer Reviews</h2>
          {mockReviews.map((review) => (
            <article key={review.id} className="border-b border-ivory-dark pb-6">
              <div className="flex items-start justify-between mb-2">
                <div>
                  <p className="font-sans text-sm font-medium text-jet">{review.name}</p>
                  <p className="text-xs text-muted font-sans">{review.city} · {review.date}</p>
                </div>
                <div className="flex gap-0.5" aria-label={`${review.rating} stars`}>
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} fill={i < review.rating ? '#C9A959' : 'none'} className={i < review.rating ? 'text-gold' : 'text-ivory-dark'} />
                  ))}
                </div>
              </div>
              <p className="text-sm text-charcoal font-sans leading-relaxed">{review.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
