import { useState } from 'react';
import { Shield } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatINR } from '../../utils/products';

// Loads Razorpay script dynamically
const loadRazorpay = () =>
  new Promise((resolve) => {
    if (window.Razorpay) { resolve(true); return; }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload  = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });

export default function RazorpayCheckoutButton({
  amount,        // in paise (INR × 100)
  cartItems,
  customerInfo,  // { name, email, phone }
  onSuccess,
  onFailure,
  disabled = false,
  label = 'Pay Securely',
}) {
  const [loading, setLoading] = useState(false);

  const handlePayment = async () => {
    setLoading(true);

    // 1. Load Razorpay SDK
    const loaded = await loadRazorpay();
    if (!loaded) {
      toast.error('Payment gateway failed to load. Please refresh.');
      setLoading(false);
      return;
    }

    try {
      // 2. Create order on backend
      const res = await fetch('/api/create-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount, currency: 'INR', receipt: `order_${Date.now()}` }),
      });

      if (!res.ok) throw new Error('Order creation failed');
      const order = await res.json();

      // 3. Open Razorpay modal
      const options = {
        key: process.env.REACT_APP_RAZORPAY_KEY_ID || 'rzp_test_XXXXXXXXXXXXXXXX',
        amount: order.amount,
        currency: order.currency,
        name: 'Adithya Fine Jewels',
        description: `Order for ${cartItems?.length || 1} item(s)`,
        image: '/logo192.png',
        order_id: order.id,
        prefill: {
          name:  customerInfo?.name  || '',
          email: customerInfo?.email || '',
          contact: customerInfo?.phone || '',
        },
        notes: { address: 'Adithya Fine Jewels, India' },
        theme: { color: '#C9A959' },
        modal: {
          ondismiss: () => {
            setLoading(false);
            toast('Payment cancelled', { icon: '⚠️' });
          },
        },
        handler: async (response) => {
          // 4. Verify payment on backend
          try {
            const verifyRes = await fetch('/api/verify-payment', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                razorpay_order_id:   response.razorpay_order_id,
                razorpay_payment_id: response.razorpay_payment_id,
                razorpay_signature:  response.razorpay_signature,
              }),
            });
            const result = await verifyRes.json();
            if (result.verified) {
              toast.success('Payment successful! 🎉', {
                style: { background: '#1A1A1A', color: '#FAF7F2', fontFamily: 'Montserrat' },
              });
              onSuccess?.({ ...response, orderId: order.id });
            } else {
              throw new Error('Signature verification failed');
            }
          } catch {
            toast.error('Payment verification failed. Contact support.');
            onFailure?.('verification_failed');
          } finally {
            setLoading(false);
          }
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.on('payment.failed', (resp) => {
        toast.error(`Payment failed: ${resp.error.description}`);
        onFailure?.(resp.error);
        setLoading(false);
      });
      rzp.open();
    } catch (err) {
      toast.error('Could not initiate payment. Please try again.');
      setLoading(false);
    }
  };

  return (
    <div className="space-y-3">
      <button
        onClick={handlePayment}
        disabled={disabled || loading}
        className={`w-full flex items-center justify-center gap-2 py-4 text-sm tracking-widest uppercase font-sans font-medium transition-all duration-300
          ${disabled || loading
            ? 'bg-ivory-dark text-muted cursor-not-allowed'
            : 'bg-gold text-white hover:bg-gold-dark active:scale-95 shadow-luxury'
          }`}
      >
        {loading ? (
          <>
            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            Processing...
          </>
        ) : (
          <>
            <Shield size={15} />
            {label} — {formatINR(amount / 100)}
          </>
        )}
      </button>

      {/* Trust badges */}
      <div className="flex items-center justify-center gap-3 flex-wrap">
        <div className="flex items-center gap-1">
          <Shield size={11} className="text-gold" />
          <span className="text-2xs text-muted font-sans">100% Secure</span>
        </div>
        {['UPI', 'Cards', 'NetBanking', 'Wallets', 'EMI'].map((m) => (
          <span key={m} className="text-2xs text-muted border border-ivory-dark px-1.5 py-0.5 font-sans">{m}</span>
        ))}
      </div>
      <p className="text-center text-2xs text-muted font-sans">
        Powered by <span className="text-gold font-medium">Razorpay</span> · PCI DSS Compliant
      </p>
    </div>
  );
}
