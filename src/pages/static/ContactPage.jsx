import { useForm } from 'react-hook-form';
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react';
import { getGeneralWhatsAppURL, WHATSAPP_NUMBER } from '../../utils/products';
import toast from 'react-hot-toast';

export default function ContactPage() {
  const { register, handleSubmit, reset, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    toast.success('Message sent! We\'ll respond within 24 hours.', {
      style: { fontFamily: 'Montserrat', fontSize: '12px' },
    });
    reset();
  };

  return (
    <div className="min-h-screen bg-ivory pt-18">
      {/* Header */}
      <div className="bg-ivory-dark py-14 text-center">
        <p className="section-subtitle mb-3">Get in Touch</p>
        <h1 className="section-title">Contact Us</h1>
        <div className="gold-divider" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left: Info */}
          <div className="space-y-8">
            <div>
              <p className="section-subtitle mb-4">Our Showroom</p>
              <h2 className="font-serif text-2xl text-jet font-light mb-6">Visit Us in Hyderabad</h2>

              <div className="space-y-4">
                {[
                  { Icon: MapPin, label: 'Address', value: '42, Banjara Hills Road No. 12,\nHyderabad, Telangana — 500034' },
                  { Icon: Phone,  label: 'Phone',   value: '+91 98765 43210' },
                  { Icon: Mail,   label: 'Email',   value: 'hello@adithyafinejewels.com' },
                  { Icon: Clock,  label: 'Hours',   value: 'Mon–Sat: 10:00 AM – 8:00 PM\nSun: 11:00 AM – 6:00 PM' },
                ].map(({ Icon, label, value }) => (
                  <div key={label} className="flex gap-4">
                    <div className="w-10 h-10 bg-ivory-dark flex items-center justify-center flex-shrink-0">
                      <Icon size={16} className="text-gold" />
                    </div>
                    <div>
                      <p className="text-2xs text-muted tracking-widest uppercase font-sans">{label}</p>
                      <p className="text-sm text-jet font-sans mt-0.5 whitespace-pre-line">{value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp Card */}
            <div className="bg-jet p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-whatsapp rounded-full flex items-center justify-center">
                  <svg viewBox="0 0 24 24" fill="white" width="20" height="20">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-white font-sans text-sm font-medium">Chat on WhatsApp</p>
                  <p className="text-ivory/50 text-xs font-sans">Typically replies within minutes</p>
                </div>
              </div>
              <p className="text-ivory/70 font-sans text-xs leading-relaxed mb-4">
                For product enquiries, custom orders, or any assistance — our team is available on WhatsApp for a personalized experience.
              </p>
              <a
                href={getGeneralWhatsAppURL()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-whatsapp text-white text-xs tracking-widest uppercase font-sans px-5 py-2.5 hover:bg-green-600 transition-colors"
              >
                <MessageCircle size={13} /> Start Chat
              </a>
            </div>

            {/* Map placeholder */}
            <div className="bg-ivory-dark h-48 flex items-center justify-center border border-ivory-dark">
              <div className="text-center">
                <MapPin size={24} className="text-gold mx-auto mb-2" />
                <p className="text-xs text-muted font-sans">Banjara Hills, Hyderabad</p>
                <a
                  href="https://maps.google.com/?q=Banjara+Hills+Hyderabad"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-gold hover:text-gold-dark font-sans underline mt-1 block"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-white border border-ivory-dark p-8">
            <h2 className="font-serif text-2xl text-jet mb-6">Send a Message</h2>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label-luxury">Name *</label>
                  <input {...register('name', { required: 'Required' })} className="input-luxury" placeholder="Your name" />
                  {errors.name && <p className="text-xs text-burgundy mt-1">{errors.name.message}</p>}
                </div>
                <div>
                  <label className="label-luxury">Phone</label>
                  <input {...register('phone')} type="tel" className="input-luxury" placeholder="+91 98765 43210" />
                </div>
              </div>
              <div>
                <label className="label-luxury">Email *</label>
                <input
                  {...register('email', { required: 'Required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })}
                  type="email"
                  className={`input-luxury ${errors.email ? 'input-error' : ''}`}
                  placeholder="you@example.com"
                />
                {errors.email && <p className="text-xs text-burgundy mt-1">{errors.email.message}</p>}
              </div>
              <div>
                <label className="label-luxury">Subject</label>
                <select {...register('subject')} className="input-luxury">
                  <option value="">Select a topic</option>
                  <option>Product Enquiry</option>
                  <option>Custom Order</option>
                  <option>Order Status</option>
                  <option>Returns & Repairs</option>
                  <option>Other</option>
                </select>
              </div>
              <div>
                <label className="label-luxury">Message *</label>
                <textarea
                  {...register('message', { required: 'Required', minLength: { value: 10, message: 'Min 10 characters' } })}
                  rows={5}
                  className={`input-luxury resize-none ${errors.message ? 'input-error' : ''}`}
                  placeholder="Tell us how we can help..."
                />
                {errors.message && <p className="text-xs text-burgundy mt-1">{errors.message.message}</p>}
              </div>
              <button type="submit" className="btn-gold w-full">Send Message</button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
