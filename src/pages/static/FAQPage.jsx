import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { getGeneralWhatsAppURL } from '../../utils/products';

const faqs = [
  {
    category: 'Orders & Shipping',
    items: [
      { q: 'How long does delivery take?', a: 'Standard delivery takes 5–7 business days across India. Express delivery (2–3 days) is available for select pincodes. All orders above ₹50,000 qualify for free shipping.' },
      { q: 'Do you ship internationally?', a: 'Currently we ship within India only. For international orders, please contact us on WhatsApp for a custom quote.' },
      { q: 'How is my jewelry packaged?', a: 'Every piece is packaged in our signature ivory gift box with a velvet pouch, certificate of authenticity, and care card. Perfect for gifting.' },
    ],
  },
  {
    category: 'Products & Authenticity',
    items: [
      { q: 'Are your diamonds certified?', a: 'Yes. All diamonds above 0.30ct come with GIA or IGI certification. The certificate number is engraved on the girdle of the diamond and included with your purchase.' },
      { q: 'What is the hallmarking on your gold jewelry?', a: 'All our gold jewelry carries BIS Hallmark certification as per Indian standards. The hallmark includes purity (e.g., 18K = 750), assay office mark, and year of marking.' },
      { q: 'Can I request a custom piece?', a: 'Absolutely! We specialize in bespoke jewelry. Contact us on WhatsApp or visit our showroom for a consultation. Custom pieces typically take 3–6 weeks.' },
    ],
  },
  {
    category: 'Payments',
    items: [
      { q: 'What payment methods do you accept?', a: 'We accept UPI, Credit/Debit Cards, Net Banking, Wallets, and EMI (via Razorpay). For high-value or custom orders, you can also pay via WhatsApp with our sales team.' },
      { q: 'Is my payment information secure?', a: 'Yes. All payments are processed through Razorpay, which is PCI DSS Level 1 compliant — the highest level of payment security. We never store your card details.' },
      { q: 'Are EMI options available?', a: 'Yes! EMI is available on orders above ₹5,000 through Razorpay. No-cost EMI is available on select bank cards for orders above ₹25,000.' },
    ],
  },
  {
    category: 'Returns & Repairs',
    items: [
      { q: 'What is your return policy?', a: 'We offer a 30-day return policy for unused items in original packaging. Custom and engraved pieces are non-returnable. Initiate returns via WhatsApp or email.' },
      { q: 'Do you offer repairs?', a: 'Yes, we offer lifetime repair services for all Adithya pieces. Bring your jewelry to our showroom or ship it to us. Minor repairs are complimentary; major repairs are quoted separately.' },
      { q: 'What does the lifetime warranty cover?', a: 'Our lifetime warranty covers manufacturing defects, prong tightening, rhodium plating (for white gold), and general maintenance. It does not cover accidental damage or loss of stones.' },
    ],
  },
];

export default function FAQPage() {
  return (
    <div className="min-h-screen bg-ivory pt-18">
      <div className="bg-ivory-dark py-14 text-center">
        <p className="section-subtitle mb-3">Help Center</p>
        <h1 className="section-title">Frequently Asked Questions</h1>
        <div className="gold-divider" />
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {faqs.map((section) => (
          <div key={section.category} className="mb-10">
            <h2 className="font-sans text-xs tracking-extra-wide uppercase text-gold font-medium mb-4">{section.category}</h2>
            <div className="space-y-2">
              {section.items.map((item) => (
                <FAQItem key={item.q} question={item.q} answer={item.a} />
              ))}
            </div>
          </div>
        ))}

        <div className="text-center mt-12 bg-ivory-dark p-8">
          <p className="font-serif text-xl text-jet mb-2">Still have questions?</p>
          <p className="text-sm text-muted font-sans mb-6">Our team is happy to help via WhatsApp or email</p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <a href={getGeneralWhatsAppURL()} target="_blank" rel="noopener noreferrer" className="btn-gold">
              Chat on WhatsApp
            </a>
            <Link to="/contact" className="btn-outline">Send Email</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-ivory-dark bg-white">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full px-5 py-4 text-left"
        aria-expanded={open}
      >
        <span className="font-sans text-sm font-medium text-jet pr-4">{question}</span>
        <ChevronDown size={14} className={`text-gold flex-shrink-0 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-4 text-sm text-charcoal font-sans leading-relaxed">{answer}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
