import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { ArrowRight, Shield, Truck, Award, RefreshCw, Star } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { products, categories, formatINR } from '../utils/products';

const bestsellers = products.filter((p) => p.isBestseller).slice(0, 4);

const trustBadges = [
  { Icon: Shield, label: 'GIA Certified',    sub: 'Authentic certified stones' },
  { Icon: Truck,  label: 'Free Shipping',    sub: 'On orders above ₹50,000' },
  { Icon: Award,  label: 'Lifetime Warranty',sub: 'Craftsmanship guaranteed' },
  { Icon: RefreshCw, label: '30-Day Returns',sub: 'Hassle-free returns' },
];

const galleryImages = [
  'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&q=80',
  'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=400&q=80',
  'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=400&q=80',
  'https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=400&q=80',
  'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=400&q=80',
  'https://images.unsplash.com/photo-1543294001-f7cd5d7fb516?w=400&q=80',
];

// Reusable scroll-triggered fade-in
function FadeIn({ children, delay = 0, className = '' }) {
  const ref    = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <TrustBadges />
      <CategoriesSection />
      <BestsellersSection />
      <BrandStorySection />
      <TestimonialsSection />
      <GalleryStrip />
      <NewsletterSection />
    </main>
  );
}

/* ── Hero ─────────────────────────────────────────────────────────────────── */
function HeroSection() {
  return (
    <section className="relative h-screen min-h-[600px] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=1920&q=85"
          alt="Luxury jewelry collection"
          className="w-full h-full object-cover"
          fetchpriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-jet/60 via-jet/40 to-jet/60" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.5em' }}
          animate={{ opacity: 1, letterSpacing: '0.35em' }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="text-gold text-xs tracking-extra-wide uppercase font-sans mb-6"
        >
          Est. 1987 · Handcrafted in India
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="font-serif text-5xl md:text-7xl text-white font-light leading-tight mb-6"
        >
          Where Every Gem
          <br />
          <em>Tells a Story</em>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="text-ivory/70 font-sans text-sm md:text-base tracking-wide mb-10 max-w-md mx-auto"
        >
          Heirloom-quality jewelry crafted for the moments that matter most. Starting from {formatINR(89000)}.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <Link to="/shop" className="btn-gold">
            Explore Collections
          </Link>
          <Link
            to="/shop?category=bridal"
            className="border border-white/50 text-white px-8 py-3 text-xs tracking-widest uppercase font-sans font-medium transition-all duration-300 hover:bg-white hover:text-jet active:scale-95 inline-block text-center"
          >
            Bridal Collection
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        aria-hidden="true"
      >
        <span className="text-white/40 text-2xs tracking-widest uppercase font-sans">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent"
        />
      </motion.div>
    </section>
  );
}

/* ── Trust Badges ─────────────────────────────────────────────────────────── */
function TrustBadges() {
  return (
    <section className="bg-jet py-8" aria-label="Trust signals">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {trustBadges.map(({ Icon, label, sub }) => (
            <div key={label} className="flex items-center gap-3">
              <Icon size={20} className="text-gold flex-shrink-0" aria-hidden="true" />
              <div>
                <p className="text-white text-xs tracking-wide font-sans font-medium">{label}</p>
                <p className="text-ivory/40 text-2xs font-sans">{sub}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Categories ───────────────────────────────────────────────────────────── */
function CategoriesSection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto" aria-labelledby="categories-heading">
      <FadeIn className="text-center mb-14">
        <p className="section-subtitle mb-3">Curated for You</p>
        <h2 id="categories-heading" className="section-title">Shop by Category</h2>
        <div className="gold-divider" />
      </FadeIn>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
        {categories.map((cat, i) => (
          <FadeIn key={cat.id} delay={i * 0.1}>
            <Link to={`/shop?category=${cat.id}`} className="group block" aria-label={`Shop ${cat.label}`}>
              <div className="relative overflow-hidden aspect-[3/4]">
                <img
                  src={cat.image}
                  alt={cat.label}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-jet/30 group-hover:bg-jet/50 transition-colors duration-300" />
                <div className="absolute inset-0 flex flex-col items-center justify-end pb-6">
                  <h3 className="font-serif text-white text-lg font-light">{cat.label}</h3>
                  <p className="text-gold text-2xs tracking-widest uppercase font-sans mt-1">{cat.count} pieces</p>
                </div>
              </div>
            </Link>
          </FadeIn>
        ))}
      </div>
    </section>
  );
}

/* ── Bestsellers ──────────────────────────────────────────────────────────── */
function BestsellersSection() {
  return (
    <section className="py-24 bg-ivory-dark" aria-labelledby="bestsellers-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-14">
          <p className="section-subtitle mb-3">Most Loved</p>
          <h2 id="bestsellers-heading" className="section-title">Bestsellers</h2>
          <div className="gold-divider" />
        </FadeIn>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {bestsellers.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        <FadeIn className="text-center mt-12">
          <Link to="/shop" className="btn-outline">View All Collections</Link>
        </FadeIn>
      </div>
    </section>
  );
}

/* ── Brand Story ──────────────────────────────────────────────────────────── */
function BrandStorySection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8" aria-labelledby="story-heading">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <FadeIn className="relative">
          <img
            src="https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=700&q=80"
            alt="Master goldsmith at work"
            className="w-full aspect-[4/5] object-cover"
            loading="lazy"
          />
          <div className="absolute -bottom-8 -right-8 w-48 h-48 hidden lg:block border-4 border-ivory overflow-hidden">
            <img
              src="https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=300&q=80"
              alt="Jewelry detail"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </div>
        </FadeIn>

        <FadeIn delay={0.2} className="lg:pl-8">
          <p className="section-subtitle mb-4">Our Heritage</p>
          <h2 id="story-heading" className="section-title mb-6">
            Crafted with Passion,
            <br /><em>Worn with Pride</em>
          </h2>
          <div className="gold-divider mx-0 mb-6" />
          <p className="text-charcoal font-sans text-sm leading-relaxed mb-4">
            For over three decades, Adithya Fine Jewels has been synonymous with exceptional craftsmanship and timeless elegance. Each piece begins as a sketch, evolves through the hands of master goldsmiths, and emerges as a work of art.
          </p>
          <p className="text-charcoal font-sans text-sm leading-relaxed mb-8">
            We source only conflict-free diamonds and ethically mined gemstones, ensuring that every jewel you wear carries a story of integrity and beauty.
          </p>
          <div className="grid grid-cols-3 gap-6 mb-10">
            {[['35+', 'Years of Excellence'], ['10K+', 'Happy Clients'], ['500+', 'Unique Designs']].map(([num, label]) => (
              <div key={label}>
                <p className="font-serif text-3xl text-gold">{num}</p>
                <p className="text-xs text-muted font-sans tracking-wide mt-1">{label}</p>
              </div>
            ))}
          </div>
          <Link to="/about" className="btn-gold inline-flex items-center gap-2">
            Our Story <ArrowRight size={14} />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}

/* ── Testimonials ─────────────────────────────────────────────────────────── */
const testimonials = [
  { name: 'Priya Sharma', city: 'Mumbai', text: 'The diamond ring I ordered for my engagement was absolutely breathtaking. The craftsmanship is unmatched and the packaging was so luxurious!', rating: 5 },
  { name: 'Ananya Reddy', city: 'Hyderabad', text: 'Adithya Fine Jewels has been my go-to for gifting. Every piece feels like a treasure. The WhatsApp support team was incredibly helpful.', rating: 5 },
  { name: 'Kavitha Nair', city: 'Chennai', text: 'Bought the sapphire earrings for my anniversary. My husband was speechless. The quality is exactly as described — worth every rupee.', rating: 5 },
];

function TestimonialsSection() {
  return (
    <section className="py-20 bg-jet" aria-labelledby="testimonials-heading">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeIn className="text-center mb-12">
          <p className="section-subtitle text-gold mb-3">What Our Clients Say</p>
          <h2 id="testimonials-heading" className="font-serif text-3xl text-white font-light">Stories of Joy</h2>
          <div className="gold-divider" />
        </FadeIn>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <FadeIn key={t.name} delay={i * 0.1}>
              <div className="border border-white/10 p-6 hover:border-gold/30 transition-colors duration-300">
                <div className="flex mb-3">
                  {[...Array(t.rating)].map((_, j) => (
                    <Star key={j} size={13} fill="#C9A959" className="text-gold" />
                  ))}
                </div>
                <p className="text-ivory/70 font-sans text-sm leading-relaxed mb-4 italic">"{t.text}"</p>
                <div>
                  <p className="text-white font-sans text-xs font-medium tracking-wide">{t.name}</p>
                  <p className="text-ivory/40 text-2xs font-sans">{t.city}</p>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ── Instagram Gallery ────────────────────────────────────────────────────── */
function GalleryStrip() {
  return (
    <section className="py-16 bg-ivory-dark" aria-label="Instagram gallery">
      <FadeIn className="text-center mb-10">
        <p className="section-subtitle mb-2">@adithyafinejewels</p>
        <h2 className="font-serif text-2xl text-jet font-light">Follow Our Journey</h2>
      </FadeIn>
      <div className="grid grid-cols-3 md:grid-cols-6 gap-1 px-1">
        {galleryImages.map((src, i) => (
          <a
            key={i}
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative overflow-hidden aspect-square"
            aria-label={`Instagram post ${i + 1}`}
          >
            <img
              src={src}
              alt={`Gallery image ${i + 1}`}
              loading="lazy"
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-jet/0 group-hover:bg-jet/40 transition-colors duration-300 flex items-center justify-center">
              <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity text-2xs tracking-widest uppercase font-sans">View</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}

/* ── Newsletter ───────────────────────────────────────────────────────────── */
function NewsletterSection() {
  const [email,      setEmail]      = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8 bg-ivory" aria-labelledby="newsletter-heading">
      <FadeIn className="max-w-2xl mx-auto text-center">
        <p className="section-subtitle mb-4">Stay Connected</p>
        <h2 id="newsletter-heading" className="section-title mb-4">
          Receive Our Latest
          <br /><em>Collections & Stories</em>
        </h2>
        <div className="gold-divider" />
        <p className="text-charcoal font-sans text-sm mt-4 mb-8">
          Be the first to discover new arrivals, exclusive events, and the stories behind our most beloved pieces.
        </p>
        {subscribed ? (
          <p className="font-serif text-xl text-gold italic">Thank you for joining us. ✨</p>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              required
              className="flex-1 border border-charcoal/20 border-r-0 px-5 py-4 text-sm font-sans bg-white focus:outline-none focus:border-gold transition-colors"
              aria-label="Email address for newsletter"
            />
            <button type="submit" className="btn-gold whitespace-nowrap">Subscribe</button>
          </form>
        )}
        <p className="text-xs text-muted font-sans mt-4">No spam, ever. Unsubscribe at any time.</p>
      </FadeIn>
    </section>
  );
}
