import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle } from 'lucide-react';
import { getGeneralWhatsAppURL, WHATSAPP_NUMBER } from '../../utils/products';

export default function WhatsAppFAB() {
  const [open, setOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Popup card */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="bg-white shadow-luxury-lg border border-ivory-dark rounded-none w-72 overflow-hidden"
          >
            {/* Header */}
            <div className="bg-whatsapp px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                  <span className="text-white text-sm font-serif font-bold">A</span>
                </div>
                <div>
                  <p className="text-white text-xs font-sans font-semibold tracking-wide">Adithya Fine Jewels</p>
                  <p className="text-white/80 text-2xs font-sans">Typically replies in minutes</p>
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="text-white/80 hover:text-white">
                <X size={16} />
              </button>
            </div>

            {/* Body */}
            <div className="p-4 bg-[#ECE5DD]">
              <div className="bg-white rounded-lg px-3 py-2 shadow-sm max-w-[85%]">
                <p className="text-xs font-sans text-jet leading-relaxed">
                  👋 Hello! Welcome to <strong>Adithya Fine Jewels</strong>.<br />
                  How can we assist you today?
                </p>
                <p className="text-2xs text-muted font-sans mt-1 text-right">10:30 AM ✓✓</p>
              </div>
            </div>

            {/* Quick options */}
            <div className="p-3 bg-white border-t border-ivory-dark space-y-2">
              {[
                { label: '💍 Enquire about a product', msg: 'Hi! I\'d like to enquire about a specific jewelry piece.' },
                { label: '📦 Track my order', msg: 'Hi! I\'d like to track my order.' },
                { label: '💬 General query', msg: 'Hi! I have a general query about Adithya Fine Jewels.' },
              ].map(({ label, msg }) => (
                <a
                  key={label}
                  href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block w-full text-left text-xs font-sans text-charcoal border border-ivory-dark px-3 py-2 hover:border-whatsapp hover:text-whatsapp transition-colors duration-200"
                >
                  {label}
                </a>
              ))}
            </div>

            {/* Footer */}
            <div className="px-4 py-2 bg-ivory-dark text-center">
              <p className="text-2xs text-muted font-sans">Powered by WhatsApp Business</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* FAB Button */}
      <motion.button
        onClick={() => setOpen(!open)}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.95 }}
        aria-label="Chat on WhatsApp"
        className="relative w-14 h-14 bg-whatsapp text-white rounded-full flex items-center justify-center shadow-luxury-lg"
      >
        {/* Pulse ring */}
        {!open && <span className="whatsapp-ring" />}

        <AnimatePresence mode="wait">
          {open ? (
            <motion.span key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}>
              <X size={22} />
            </motion.span>
          ) : (
            <motion.span key="wa" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}>
              {/* WhatsApp SVG icon */}
              <svg viewBox="0 0 24 24" fill="currentColor" width="24" height="24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
            </motion.span>
          )}
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
