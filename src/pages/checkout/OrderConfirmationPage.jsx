import { useLocation, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Package, MessageCircle, ArrowRight } from 'lucide-react';
import { formatINR, WHATSAPP_NUMBER } from '../../utils/products';

export default function OrderConfirmationPage() {
  const { state } = useLocation();
  const order = state?.order;

  if (!order) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-18 bg-ivory">
        <div className="text-center">
          <p className="font-serif text-2xl text-charcoal mb-4">No order found</p>
          <Link to="/" className="btn-gold">Go Home</Link>
        </div>
      </div>
    );
  }

  const whatsappMsg = `Hi! My order *${order.id}* has been placed successfully for ${formatINR(order.total)}. Payment ID: ${order.paymentId}. Please confirm dispatch details.`;

  return (
    <div className="min-h-screen bg-ivory pt-18">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-16 text-center">
        {/* Success icon */}
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', stiffness: 200, damping: 15 }}
          className="w-20 h-20 bg-emerald/10 rounded-full flex items-center justify-center mx-auto mb-6"
        >
          <CheckCircle size={40} className="text-emerald" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
          <p className="section-subtitle mb-3">
            {order.paymentMethod === 'cod' ? 'Order Placed' : 'Order Confirmed'}
          </p>
          <h1 className="font-serif text-3xl text-jet font-light mb-2">Thank You for Your Order</h1>

          {/* COD-specific notice */}
          {order.paymentMethod === 'cod' && (
            <div className="bg-gold/10 border border-gold/30 px-4 py-3 mb-4 text-left">
              <p className="text-sm font-sans font-medium text-jet mb-1">💵 Cash on Delivery Order</p>
              <p className="text-xs font-sans text-charcoal leading-relaxed">
                Please keep <strong>{new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(order.total)}</strong> ready at the time of delivery.
                Our delivery partner will collect the payment.
              </p>
            </div>
          )}

          <p className="text-charcoal font-sans text-sm mb-6">
            Your order <strong className="text-gold">{order.id}</strong> has been placed successfully.
            A confirmation will be sent to <strong>{order.shippingData?.email}</strong>.
          </p>

          {/* Order details card */}
          <div className="bg-white border border-ivory-dark p-6 text-left mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Package size={16} className="text-gold" />
              <h2 className="font-sans text-sm font-medium text-jet tracking-wide uppercase">Order Details</h2>
            </div>

            <div className="space-y-3 mb-4">
              {order.items.map((item) => (
                <div key={item.key} className="flex gap-3 items-center">
                  <img src={item.images[0]} alt={item.name} className="w-12 h-14 object-cover bg-ivory-dark flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-sans text-jet font-medium line-clamp-1">{item.name}</p>
                    <p className="text-xs text-muted font-sans">Qty: {item.quantity} {item.selectedSize !== 'One Size' ? `· Size: ${item.selectedSize}` : ''}</p>
                  </div>
                  <p className="text-sm font-sans text-jet font-medium flex-shrink-0">{formatINR(item.price * item.quantity)}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-ivory-dark pt-3 space-y-1">
              <div className="flex justify-between text-sm font-sans">
                <span className="text-charcoal">Total Paid</span>
                <span className="font-medium text-jet">{formatINR(order.total)}</span>
              </div>
              {order.paymentId && (
                <div className="flex justify-between text-xs font-sans">
                  <span className="text-muted">Payment ID</span>
                  <span className="text-charcoal font-mono">{order.paymentId}</span>
                </div>
              )}
              <div className="flex justify-between text-xs font-sans">
                <span className="text-muted">Payment Method</span>
                <span className="text-charcoal capitalize font-medium">
                  {order.paymentMethod === 'cod' ? '💵 Cash on Delivery'
                    : order.paymentMethod === 'whatsapp' ? '💬 WhatsApp Pay'
                    : '💳 Online Payment'}
                </span>
              </div>
            </div>
          </div>

          {/* Shipping address */}
          <div className="bg-ivory-dark p-4 text-left text-sm font-sans text-charcoal mb-6">
            <p className="font-medium text-jet mb-1">Delivering to:</p>
            <p>{order.shippingData.firstName} {order.shippingData.lastName}</p>
            <p>{order.shippingData.address1}{order.shippingData.address2 ? `, ${order.shippingData.address2}` : ''}</p>
            <p>{order.shippingData.city}, {order.shippingData.state} — {order.shippingData.pincode}</p>
          </div>

          {/* CTAs */}
          <div className="space-y-3">
            <a
              href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMsg)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-3 bg-whatsapp text-white text-xs tracking-widest uppercase font-sans hover:bg-green-600 transition-colors"
            >
              <MessageCircle size={14} />
              Get WhatsApp Receipt
            </a>
            <Link to="/account" className="btn-outline w-full flex items-center justify-center gap-2">
              View My Orders <ArrowRight size={14} />
            </Link>
            <Link to="/shop" className="btn-ghost w-full block text-center">
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
