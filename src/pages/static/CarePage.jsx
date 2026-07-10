import { Link } from 'react-router-dom';
import { getGeneralWhatsAppURL } from '../../utils/products';

const careGuide = [
  {
    title: 'General Care',
    icon: '✨',
    tips: [
      'Remove jewelry before swimming, bathing, or exercising',
      'Apply perfume, hairspray, and lotions before wearing jewelry',
      'Store each piece separately in a soft pouch to prevent scratching',
      'Clean regularly with a soft, lint-free cloth',
      'Avoid exposing jewelry to harsh chemicals, bleach, or chlorine',
    ],
  },
  {
    title: 'Gold Jewelry',
    icon: '🥇',
    tips: [
      'Clean with warm water, mild dish soap, and a soft toothbrush',
      'Rinse thoroughly and pat dry with a soft cloth',
      'White gold may need re-rhodium plating every 1–2 years',
      'Store in an airtight bag to prevent tarnishing',
      'Avoid contact with mercury (found in some thermometers)',
    ],
  },
  {
    title: 'Diamond Jewelry',
    icon: '💎',
    tips: [
      'Soak in warm water with a drop of dish soap for 20–30 minutes',
      'Gently scrub with a soft toothbrush to remove oils and dirt',
      'Rinse under warm running water and dry with a lint-free cloth',
      'Have prongs checked by a jeweler every 12–18 months',
      'Avoid touching the diamond surface — oils from skin reduce brilliance',
    ],
  },
  {
    title: 'Pearl Jewelry',
    icon: '🤍',
    tips: [
      'Wipe with a damp cloth after each wear to remove body oils',
      'Never use ultrasonic cleaners or steam on pearls',
      'Store flat to prevent the silk thread from stretching',
      'Keep away from acids, vinegar, and citrus juices',
      'Re-string pearl necklaces every 2–3 years if worn frequently',
    ],
  },
  {
    title: 'Gemstone Jewelry',
    icon: '💍',
    tips: [
      'Clean with warm soapy water and a soft brush (most gemstones)',
      'Avoid ultrasonic cleaners for emeralds, opals, and pearls',
      'Protect from extreme temperature changes',
      'Sapphires and rubies are durable — safe for gentle cleaning',
      'Emeralds are often oiled — avoid harsh solvents',
    ],
  },
  {
    title: 'Storage Tips',
    icon: '📦',
    tips: [
      'Use individual soft pouches or compartmentalized jewelry boxes',
      'Keep silver in anti-tarnish bags or with silica gel packets',
      'Store necklaces hanging to prevent tangling',
      'Keep jewelry away from direct sunlight and humidity',
      'Use our signature Adithya jewelry box for long-term storage',
    ],
  },
];

export default function CarePage() {
  return (
    <div className="min-h-screen bg-ivory pt-18">
      <div className="bg-ivory-dark py-14 text-center">
        <p className="section-subtitle mb-3">Preserve Your Investment</p>
        <h1 className="section-title">Jewelry Care Guide</h1>
        <div className="gold-divider" />
        <p className="text-muted font-sans text-sm mt-3 max-w-md mx-auto">
          Proper care ensures your Adithya jewelry remains as radiant as the day you received it.
        </p>
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {careGuide.map(({ title, icon, tips }) => (
            <div key={title} className="bg-white border border-ivory-dark p-6">
              <div className="flex items-center gap-3 mb-4">
                <span className="text-2xl">{icon}</span>
                <h2 className="font-serif text-xl text-jet">{title}</h2>
              </div>
              <ul className="space-y-2">
                {tips.map((tip) => (
                  <li key={tip} className="flex items-start gap-2 text-sm font-sans text-charcoal">
                    <span className="text-gold mt-0.5 flex-shrink-0">·</span>
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Professional cleaning CTA */}
        <div className="mt-12 bg-jet p-8 text-center">
          <p className="section-subtitle text-gold mb-3">Professional Service</p>
          <h2 className="font-serif text-2xl text-white font-light mb-4">Free Annual Cleaning</h2>
          <p className="text-ivory/70 font-sans text-sm mb-6 max-w-md mx-auto">
            Bring any Adithya piece to our showroom for a complimentary professional cleaning and inspection. We'll ensure your jewelry is in perfect condition.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link to="/contact" className="btn-gold">Book Appointment</Link>
            <a href={getGeneralWhatsAppURL()} target="_blank" rel="noopener noreferrer" className="border border-white/30 text-white px-8 py-3 text-xs tracking-widest uppercase font-sans hover:bg-white/10 transition-colors">
              WhatsApp Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
