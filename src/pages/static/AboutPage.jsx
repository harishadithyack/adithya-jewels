import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getGeneralWhatsAppURL } from '../../utils/products';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-ivory pt-18">
      {/* Hero */}
      <section className="relative h-72 md:h-96 flex items-center justify-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1573408301185-9519f94816b5?w=1400&q=80"
          alt="Goldsmith at work"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-jet/60" />
        <div className="relative z-10 text-center">
          <p className="section-subtitle text-gold mb-3">Est. 1987</p>
          <h1 className="font-serif text-4xl md:text-5xl text-white font-light">Our Craft</h1>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <p className="section-subtitle mb-4">The Adithya Story</p>
        <h2 className="section-title mb-6">Three Decades of Excellence</h2>
        <div className="gold-divider" />
        <p className="text-charcoal font-sans text-sm leading-relaxed mt-6 mb-4">
          Founded in 1987 by master goldsmith Adithya Krishnamurthy in the heart of Hyderabad, our atelier began as a small workshop with a singular vision: to create jewelry that transcends time. What started as a family craft has grown into one of India's most trusted fine jewelry houses.
        </p>
        <p className="text-charcoal font-sans text-sm leading-relaxed mb-4">
          Every piece that leaves our workshop carries the fingerprints of artisans who have dedicated their lives to the craft. We employ over 50 master craftspeople, many of whom represent the third generation of their families in goldsmithing.
        </p>
        <p className="text-charcoal font-sans text-sm leading-relaxed">
          We believe that jewelry is not merely an accessory — it is a vessel for memory, a symbol of love, and a legacy to be passed down through generations.
        </p>
      </section>

      {/* Values */}
      <section className="py-16 bg-ivory-dark">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <p className="section-subtitle mb-3">What We Stand For</p>
            <h2 className="section-title">Our Values</h2>
            <div className="gold-divider" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Ethical Sourcing', desc: 'Every diamond and gemstone is conflict-free and ethically sourced. We partner only with certified suppliers who share our commitment to responsible mining.' },
              { title: 'Master Craftsmanship', desc: 'Each piece is handcrafted by artisans with decades of experience. We combine traditional Indian goldsmithing techniques with contemporary design sensibilities.' },
              { title: 'Lifetime Commitment', desc: 'Our relationship with you doesn\'t end at purchase. We offer lifetime cleaning, polishing, and repair services to ensure your jewelry remains as beautiful as the day you received it.' },
            ].map(({ title, desc }) => (
              <div key={title} className="text-center p-6">
                <div className="w-12 h-px bg-gold mx-auto mb-4" />
                <h3 className="font-serif text-xl text-jet mb-3">{title}</h3>
                <p className="text-sm text-charcoal font-sans leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-jet">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[['35+', 'Years'], ['10,000+', 'Happy Clients'], ['500+', 'Designs'], ['50+', 'Artisans']].map(([num, label]) => (
              <div key={label}>
                <p className="font-serif text-4xl text-gold">{num}</p>
                <p className="text-xs text-ivory/50 font-sans tracking-widest uppercase mt-1">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 text-center px-4">
        <p className="section-subtitle mb-4">Experience the Difference</p>
        <h2 className="section-title mb-6">Visit Our Atelier</h2>
        <div className="gold-divider" />
        <p className="text-charcoal font-sans text-sm mt-4 mb-8 max-w-md mx-auto">
          We invite you to visit our showroom in Hyderabad or connect with us on WhatsApp for a personalized consultation.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/contact" className="btn-gold">Visit Us</Link>
          <a href={getGeneralWhatsAppURL()} target="_blank" rel="noopener noreferrer" className="btn-outline">
            Chat on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
