import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Lock, MessageCircle, CheckCircle, Banknote, CreditCard, Smartphone } from 'lucide-react';
import { useCartStore, useOrderStore } from '../../context/store';
import { formatINR, getOrderWhatsAppURL } from '../../utils/products';
import RazorpayCheckoutButton from '../../components/ui/RazorpayCheckoutButton';

const STEPS = ['Shipping', 'Payment', 'Review'];

// COD is only available for orders below ₹5,00,000
const COD_LIMIT = 500000;

export default function CheckoutPage() {
  const [step,         setStep]         = useState(0);
  const [shippingData, setShippingData] = useState(null);
  const navigate = useNavigate();

  const { items, getSubtotal, getTotal, discount, promoCode, clearCart } = useCartStore();
  const addOrder = useOrderStore((s) => s.addOrder);

  const subtotal   = getSubtotal();
  const total      = getTotal();
  const shipping   = subtotal >= 50000 ? 0 : 299;
  const grandTotal = total + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-18 bg-ivory">
        <div className="text-center">
          <p className="font-serif text-2xl text-charcoal mb-4">Your cart is empty</p>
          <Link to="/shop" className="btn-gold">Continue Shopping</Link>
        </div>
      </div>
    );
  }

  const handlePaymentSuccess = (paymentData) => {
    const order = {
      id:           `ADJ${Date.now()}`,
      items:        [...items],
      total:        grandTotal,
      shippingData,
      paymentId:    paymentData.razorpay_payment_id || null,
      orderId:      paymentData.orderId || null,
      paymentMethod: paymentData.method,
      date:         new Date().toISOString(),
      status:       paymentData.method === 'cod' ? 'pending' : 'confirmed',
    };
    addOrder(order);
    clearCart();
    navigate('/order-confirmation', { state: { order } });
  };

  return (
    <div className="min-h-screen bg-ivory pt-18">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Header */}
        <div className="text-center mb-10">
          <Link to="/" className="inline-block mb-4">
            <span className="font-serif text-2xl tracking-widest text-jet">ADITHYA</span>
            <span className="block text-gold text-2xs tracking-extra-wide uppercase font-sans -mt-1">Fine Jewels</span>
          </Link>

          {/* Step indicator */}
          <div className="flex items-center justify-center mt-6">
            {STEPS.map((s, i) => (
              <div key={s} className="flex items-center">
                <div className={`flex items-center gap-2 px-4 py-2 text-xs tracking-widest uppercase font-sans transition-colors ${
                  i === step ? 'text-gold font-medium' : i < step ? 'text-charcoal' : 'text-muted'
                }`}>
                  <span className={`w-5 h-5 rounded-full flex items-center justify-center text-2xs border ${
                    i < step ? 'bg-gold border-gold text-white' : i === step ? 'border-gold text-gold' : 'border-muted text-muted'
                  }`}>
                    {i < step ? '✓' : i + 1}
                  </span>
                  {s}
                </div>
                {i < STEPS.length - 1 && <ChevronRight size={14} className="text-muted" />}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Left: Steps */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {step === 0 && (
                <motion.div key="shipping" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <ShippingForm onNext={(data) => { setShippingData(data); setStep(1); }} />
                </motion.div>
              )}
              {step === 1 && (
                <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                  <PaymentStep
                    amount={grandTotal * 100}
                    items={items}
                    customerInfo={shippingData}
                    onSuccess={handlePaymentSuccess}
                    onBack={() => setStep(0)}
                    grandTotal={grandTotal}
                    codAvailable={grandTotal <= COD_LIMIT}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right: Order Summary */}
          <div className="lg:col-span-1">
            <OrderSummary
              items={items}
              subtotal={subtotal}
              total={total}
              shipping={shipping}
              grandTotal={grandTotal}
              discount={discount}
              promoCode={promoCode}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── Shipping Form ────────────────────────────────────────────────────────── */
function ShippingForm({ onNext }) {
  const { register, handleSubmit, formState: { errors } } = useForm();

  return (
    <div className="bg-white border border-ivory-dark p-6 md:p-8">
      <h2 className="font-serif text-2xl text-jet mb-6">Shipping Details</h2>
      <form onSubmit={handleSubmit(onNext)} className="space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="label-luxury">First Name *</label>
            <input
              {...register('firstName', { required: 'Required' })}
              className={`input-luxury ${errors.firstName ? 'input-error' : ''}`}
              placeholder="Priya"
            />
            {errors.firstName && <p className="text-xs text-burgundy font-sans mt-1">{errors.firstName.message}</p>}
          </div>
          <div>
            <label className="label-luxury">Last Name *</label>
            <input
              {...register('lastName', { required: 'Required' })}
              className={`input-luxury ${errors.lastName ? 'input-error' : ''}`}
              placeholder="Sharma"
            />
            {errors.lastName && <p className="text-xs text-burgundy font-sans mt-1">{errors.lastName.message}</p>}
          </div>
        </div>

        <div>
          <label className="label-luxury">Email Address *</label>
          <input
            {...register('email', { required: 'Required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })}
            type="email"
            className={`input-luxury ${errors.email ? 'input-error' : ''}`}
            placeholder="priya@example.com"
          />
          {errors.email && <p className="text-xs text-burgundy font-sans mt-1">{errors.email.message}</p>}
        </div>

        <div>
          <label className="label-luxury">Phone Number *</label>
          <div className="flex">
            <span className="border border-ivory-dark border-r-0 px-3 flex items-center text-sm font-sans text-charcoal bg-ivory-dark">+91</span>
            <input
              {...register('phone', { required: 'Required', pattern: { value: /^[6-9]\d{9}$/, message: 'Invalid Indian mobile number' } })}
              type="tel"
              className={`input-luxury flex-1 ${errors.phone ? 'input-error' : ''}`}
              placeholder="98765 43210"
              maxLength={10}
            />
          </div>
          {errors.phone && <p className="text-xs text-burgundy font-sans mt-1">{errors.phone.message}</p>}
        </div>

        <div>
          <label className="label-luxury">Address Line 1 *</label>
          <input
            {...register('address1', { required: 'Required' })}
            className={`input-luxury ${errors.address1 ? 'input-error' : ''}`}
            placeholder="House/Flat No., Street Name"
          />
          {errors.address1 && <p className="text-xs text-burgundy font-sans mt-1">{errors.address1.message}</p>}
        </div>

        <div>
          <label className="label-luxury">Address Line 2</label>
          <input {...register('address2')} className="input-luxury" placeholder="Landmark, Area (optional)" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="label-luxury">City *</label>
            <input
              {...register('city', { required: 'Required' })}
              className={`input-luxury ${errors.city ? 'input-error' : ''}`}
              placeholder="Mumbai"
            />
            {errors.city && <p className="text-xs text-burgundy font-sans mt-1">{errors.city.message}</p>}
          </div>
          <div>
            <label className="label-luxury">State *</label>
            <select {...register('state', { required: 'Required' })} className={`input-luxury ${errors.state ? 'input-error' : ''}`}>
              <option value="">Select</option>
              {['Andhra Pradesh','Delhi','Gujarat','Karnataka','Kerala','Maharashtra','Rajasthan','Tamil Nadu','Telangana','West Bengal'].map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
            {errors.state && <p className="text-xs text-burgundy font-sans mt-1">{errors.state.message}</p>}
          </div>
          <div>
            <label className="label-luxury">PIN Code *</label>
            <input
              {...register('pincode', { required: 'Required', pattern: { value: /^\d{6}$/, message: '6-digit PIN' } })}
              className={`input-luxury ${errors.pincode ? 'input-error' : ''}`}
              placeholder="400001"
              maxLength={6}
            />
            {errors.pincode && <p className="text-xs text-burgundy font-sans mt-1">{errors.pincode.message}</p>}
          </div>
        </div>

        <div className="pt-2">
          <button type="submit" className="btn-gold w-full flex items-center justify-center gap-2">
            Continue to Payment <ChevronRight size={14} />
          </button>
        </div>
      </form>
    </div>
  );
}

/* ── Payment Step ─────────────────────────────────────────────────────────── */
const PAYMENT_METHODS = [
  { id: 'razorpay', label: 'Pay Online',         sub: 'UPI · Cards · NetBanking · Wallets · EMI', Icon: CreditCard },
  { id: 'cod',      label: 'Cash on Delivery',   sub: 'Pay when your order arrives',              Icon: Banknote },
  { id: 'whatsapp', label: 'Pay via WhatsApp',   sub: 'For custom or high-value orders',          Icon: Smartphone },
];

function PaymentStep({ amount, items, customerInfo, onSuccess, onBack, grandTotal, codAvailable }) {
  const [selected, setSelected] = useState('razorpay');
  const [codConfirming, setCodConfirming] = useState(false);

  const handleCOD = () => {
    setCodConfirming(true);
    // Simulate a brief confirmation delay
    setTimeout(() => {
      onSuccess({ method: 'cod' });
    }, 800);
  };

  return (
    <div className="bg-white border border-ivory-dark p-6 md:p-8 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="font-serif text-2xl text-jet">Payment</h2>
        <div className="flex items-center gap-1 text-xs text-muted font-sans">
          <Lock size={12} className="text-gold" /> 100% Secure
        </div>
      </div>

      {/* Shipping summary */}
      {customerInfo && (
        <div className="bg-ivory-dark p-4 text-sm font-sans text-charcoal">
          <p className="font-medium text-jet mb-1">Delivering to:</p>
          <p>{customerInfo.firstName} {customerInfo.lastName} · +91 {customerInfo.phone}</p>
          <p>{customerInfo.address1}, {customerInfo.city}, {customerInfo.state} — {customerInfo.pincode}</p>
          <button onClick={onBack} className="text-gold text-xs mt-2 hover:text-gold-dark transition-colors">
            Edit address
          </button>
        </div>
      )}

      {/* Payment method selector */}
      <div>
        <p className="label-luxury mb-3">Select Payment Method</p>
        <div className="space-y-3">
          {PAYMENT_METHODS.map(({ id, label, sub, Icon }) => {
            const isCodDisabled = id === 'cod' && !codAvailable;
            return (
              <button
                key={id}
                onClick={() => !isCodDisabled && setSelected(id)}
                disabled={isCodDisabled}
                className={`w-full flex items-center gap-4 p-4 border-2 text-left transition-all duration-200 ${
                  selected === id
                    ? 'border-gold bg-gold/5'
                    : isCodDisabled
                    ? 'border-ivory-dark bg-ivory-dark/50 opacity-50 cursor-not-allowed'
                    : 'border-ivory-dark hover:border-gold/50'
                }`}
              >
                {/* Radio dot */}
                <span className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center ${
                  selected === id ? 'border-gold' : 'border-muted'
                }`}>
                  {selected === id && <span className="w-2 h-2 rounded-full bg-gold" />}
                </span>

                <Icon size={18} className={selected === id ? 'text-gold' : 'text-charcoal'} />

                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-sans font-medium ${selected === id ? 'text-jet' : 'text-charcoal'}`}>
                    {label}
                    {id === 'cod' && !codAvailable && (
                      <span className="ml-2 text-2xs text-muted font-normal normal-case tracking-normal">
                        (Not available above {formatINR(COD_LIMIT)})
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-muted font-sans mt-0.5">{sub}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ── Razorpay Panel ── */}
      <AnimatePresence mode="wait">
        {selected === 'razorpay' && (
          <motion.div key="razorpay" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }}>
            <RazorpayCheckoutButton
              amount={amount}
              cartItems={items}
              customerInfo={customerInfo}
              onSuccess={(data) => onSuccess({ ...data, method: 'razorpay' })}
              onFailure={(err) => console.error('Payment failed:', err)}
              label="Pay Now"
            />
          </motion.div>
        )}

        {/* ── COD Panel ── */}
        {selected === 'cod' && (
          <motion.div key="cod" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-4">
            {/* COD info card */}
            <div className="bg-ivory-dark border border-ivory-dark p-4 space-y-2">
              <div className="flex items-start gap-2">
                <Banknote size={16} className="text-gold flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-sans font-medium text-jet">Cash on Delivery</p>
                  <p className="text-xs text-charcoal font-sans mt-1 leading-relaxed">
                    Pay in cash when your order is delivered. Please keep the exact amount ready.
                  </p>
                </div>
              </div>
              <ul className="space-y-1 pl-6">
                {[
                  'Available for orders up to ₹5,00,000',
                  'Delivery in 5–7 business days',
                  'Our delivery partner will collect payment',
                  'No extra charges for COD',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2 text-xs font-sans text-charcoal">
                    <span className="text-gold mt-0.5 flex-shrink-0">·</span> {point}
                  </li>
                ))}
              </ul>
            </div>

            {/* Amount to pay */}
            <div className="flex items-center justify-between bg-white border border-ivory-dark px-4 py-3">
              <span className="text-sm font-sans text-charcoal">Amount to pay on delivery</span>
              <span className="font-serif text-xl text-jet">{formatINR(grandTotal)}</span>
            </div>

            <button
              onClick={handleCOD}
              disabled={codConfirming}
              className={`w-full flex items-center justify-center gap-2 py-4 text-xs tracking-widest uppercase font-sans font-medium transition-all duration-300 ${
                codConfirming
                  ? 'bg-ivory-dark text-muted cursor-not-allowed'
                  : 'bg-jet text-ivory hover:bg-gold active:scale-95'
              }`}
            >
              {codConfirming ? (
                <>
                  <span className="w-4 h-4 border-2 border-muted border-t-charcoal rounded-full animate-spin" />
                  Placing Order...
                </>
              ) : (
                <>
                  <Banknote size={15} />
                  Confirm Cash on Delivery
                </>
              )}
            </button>

            <p className="text-center text-2xs text-muted font-sans">
              By confirming, you agree to pay {formatINR(grandTotal)} upon delivery
            </p>
          </motion.div>
        )}

        {/* ── WhatsApp Pay Panel ── */}
        {selected === 'whatsapp' && (
          <motion.div key="whatsapp" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} className="space-y-4">
            <div className="bg-ivory-dark p-4 space-y-2">
              <p className="text-sm font-sans font-medium text-jet">How it works:</p>
              <ol className="space-y-1.5">
                {[
                  'Click the button below to open WhatsApp',
                  'Your order summary is pre-filled in the message',
                  'Our team confirms availability & shares payment link',
                  'Complete payment via UPI/bank transfer',
                  'Order is dispatched after payment confirmation',
                ].map((step, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs font-sans text-charcoal">
                    <span className="w-4 h-4 bg-gold text-white rounded-full flex items-center justify-center text-2xs flex-shrink-0 mt-0.5">{i + 1}</span>
                    {step}
                  </li>
                ))}
              </ol>
            </div>

            <a
              href={getOrderWhatsAppURL(items, grandTotal)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-4 bg-whatsapp text-white text-xs tracking-widest uppercase font-sans hover:bg-green-600 transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="currentColor" width="16" height="16">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Send Order on WhatsApp — {formatINR(grandTotal)}
            </a>
            <p className="text-2xs text-muted font-sans text-center">Our team responds within minutes during business hours</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ── Order Summary ────────────────────────────────────────────────────────── */
function OrderSummary({ items, subtotal, total, shipping, grandTotal, discount, promoCode }) {
  return (
    <div className="bg-white border border-ivory-dark p-5 lg:sticky lg:top-24">
      <h3 className="font-serif text-lg text-jet mb-4 pb-3 border-b border-ivory-dark">Order Summary</h3>

      <div className="space-y-3 mb-4">
        {items.map((item) => (
          <div key={item.key} className="flex gap-3">
            <div className="relative flex-shrink-0">
              <img src={item.images[0]} alt={item.name} className="w-14 h-16 object-cover bg-ivory-dark" />
              <span className="absolute -top-1.5 -right-1.5 bg-charcoal text-white text-2xs w-4 h-4 rounded-full flex items-center justify-center">
                {item.quantity}
              </span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-sans text-jet font-medium leading-snug line-clamp-2">{item.name}</p>
              {item.selectedSize && item.selectedSize !== 'One Size' && (
                <p className="text-2xs text-muted font-sans">Size: {item.selectedSize}</p>
              )}
              <p className="text-xs font-sans text-charcoal mt-0.5">{formatINR(item.price * item.quantity)}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="border-t border-ivory-dark pt-3 space-y-2">
        <div className="flex justify-between text-sm font-sans text-charcoal">
          <span>Subtotal</span><span>{formatINR(subtotal)}</span>
        </div>
        {discount > 0 && (
          <div className="flex justify-between text-sm font-sans text-emerald">
            <span>Promo ({promoCode})</span>
            <span>− {formatINR(subtotal - total)}</span>
          </div>
        )}
        <div className="flex justify-between text-sm font-sans text-charcoal">
          <span>Shipping</span>
          <span>{shipping === 0 ? <span className="text-emerald font-medium">Free</span> : formatINR(shipping)}</span>
        </div>
        <div className="flex justify-between items-center pt-2 border-t border-ivory-dark">
          <span className="font-sans text-sm font-medium text-jet">Total</span>
          <span className="font-serif text-xl text-jet">{formatINR(grandTotal)}</span>
        </div>
      </div>

      {shipping === 0 && (
        <p className="text-2xs text-emerald font-sans mt-2 flex items-center gap-1">
          <CheckCircle size={11} /> Free shipping applied
        </p>
      )}

      {/* Payment trust row */}
      <div className="mt-4 pt-3 border-t border-ivory-dark flex items-center justify-center gap-2 flex-wrap">
        <Lock size={10} className="text-gold" />
        <span className="text-2xs text-muted font-sans">Secure · Encrypted · Trusted</span>
      </div>
    </div>
  );
}
