import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, MapPin, Phone, Mail } from 'lucide-react';
import { WHATSAPP_NUMBER, getGeneralWhatsAppURL } from '../../utils/products';

// Social SVG icons (lucide-react v1 doesn't include brand icons)
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" width="14" height="14">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
    <circle cx="12" cy="12" r="4"/>
    <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor"/>
  </svg>
);
const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
    <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z"/>
  </svg>
);
const YoutubeIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14">
    <path d="M22.54 6.42a2.78 2.78 0 00-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 00-1.95 1.96A29 29 0 001 12a29 29 0 00.46 5.58A2.78 2.78 0 003.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 001.95-1.95A29 29 0 0023 12a29 29 0 00-.46-5.58zM9.75 15.02V8.98L15.5 12l-5.75 3.02z"/>
  </svg>
);

const footerLinks = {
  Shop: [
    { label: 'All Jewelry',      href: '/shop' },
    { label: 'Rings',            href: '/shop?category=rings' },
    { label: 'Necklaces',        href: '/shop?category=necklaces' },
    { label: 'Earrings',         href: '/shop?category=earrings' },
    { label: 'Bridal Collection',href: '/shop?category=bridal' },
    { label: 'New Arrivals',     href: '/shop?filter=new' },
  ],
  Company: [
    { label: 'Our Craft',    href: '/about' },
    { label: 'Sustainability',href: '/about#sustainability' },
    { label: 'Careers',      href: '/about#careers' },
    { label: 'Press',        href: '/about#press' },
  ],
  Support: [
    { label: 'FAQ',               href: '/faq' },
    { label: 'Shipping & Returns',href: '/shipping' },
    { label: 'Size Guide',        href: '/size-guide' },
    { label: 'Care Instructions', href: '/care' },
    { label: 'Contact Us',        href: '/contact' },
  ],
};

export default function Footer() {
  const [email,      setEmail]      = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) { setSubscribed(true); setEmail(''); }
  };

  return (
    <footer className="bg-jet text-ivory/80">

      {/* ── Newsletter Banner ── */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="section-subtitle text-gold mb-2">Exclusive Access</p>
            <h3 className="font-serif text-2xl text-white font-light">Join the Inner Circle</h3>
            <p className="text-sm text-ivory/50 mt-1 font-sans">New arrivals, private events & members-only offers.</p>
          </div>
          {subscribed ? (
            <p className="text-gold font-serif italic text-lg">Thank you for joining us. ✨</p>
          ) : (
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                required
                className="flex-1 md:w-72 bg-transparent border border-white/20 border-r-0 px-5 py-3 text-sm font-sans text-white placeholder:text-ivory/30 focus:outline-none focus:border-gold transition-colors"
              />
              <button type="submit" className="bg-gold hover:bg-gold-dark text-white px-5 py-3 transition-colors duration-300">
                <ArrowRight size={16} />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* ── Main Footer ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">

          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link to="/" className="inline-block mb-5">
              <span className="font-serif text-2xl tracking-widest text-white">ADITHYA</span>
              <span className="block text-gold text-2xs tracking-extra-wide uppercase font-sans -mt-1">Fine Jewels</span>
            </Link>
            <p className="text-sm text-ivory/50 font-sans leading-relaxed max-w-xs mb-5">
              Crafting heirloom-quality jewelry since 1987. Each piece is a testament to the art of fine goldsmithing, designed to be treasured for generations.
            </p>

            {/* Contact info */}
            <div className="space-y-2 mb-5">
              <a href="tel:+919876543210" className="flex items-center gap-2 text-xs text-ivory/50 hover:text-gold transition-colors font-sans">
                <Phone size={12} /> +91 98765 43210
              </a>
              <a href="mailto:hello@adithyafinejewels.com" className="flex items-center gap-2 text-xs text-ivory/50 hover:text-gold transition-colors font-sans">
                <Mail size={12} /> hello@adithyafinejewels.com
              </a>
              <a
                href={getGeneralWhatsAppURL()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-xs text-whatsapp hover:text-green-400 transition-colors font-sans"
              >
                <svg viewBox="0 0 24 24" fill="currentColor" width="12" height="12">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Chat on WhatsApp
              </a>
            </div>

            {/* Social */}
            <div className="flex gap-3">
              {[
                { Icon: InstagramIcon, href: 'https://instagram.com', label: 'Instagram' },
                { Icon: FacebookIcon,  href: 'https://facebook.com',  label: 'Facebook' },
                { Icon: YoutubeIcon,   href: 'https://youtube.com',   label: 'YouTube' },
              ].map(({ Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-8 h-8 border border-white/20 flex items-center justify-center text-ivory/50 hover:border-gold hover:text-gold transition-all duration-300"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-white text-xs tracking-extra-wide uppercase font-sans font-medium mb-4">{title}</h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="text-xs text-ivory/50 hover:text-gold font-sans transition-colors duration-200">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-ivory/30 font-sans">
            © {new Date().getFullYear()} Adithya Fine Jewels. All rights reserved.
          </p>

          {/* Payment methods */}
          <div className="flex items-center gap-2 flex-wrap justify-center">
            <span className="text-2xs text-ivory/30 font-sans mr-1">Secure payments via</span>
            {['Razorpay', 'UPI', 'Visa', 'Mastercard', 'Amex', 'Wallets'].map((p) => (
              <span key={p} className="text-2xs text-ivory/40 border border-white/10 px-2 py-0.5 font-sans tracking-wide">
                {p}
              </span>
            ))}
          </div>

          <div className="flex gap-4">
            <Link to="/privacy" className="text-xs text-ivory/30 hover:text-gold font-sans transition-colors">Privacy</Link>
            <Link to="/terms"   className="text-xs text-ivory/30 hover:text-gold font-sans transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
