const express    = require('express');
const Razorpay   = require('razorpay');
const crypto     = require('crypto');
const cors       = require('cors');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors({ origin: process.env.FRONTEND_URL || 'http://localhost:3000' }));

// ─── Razorpay Instance ────────────────────────────────────────────────────────
const razorpay = new Razorpay({
  key_id:     process.env.RAZORPAY_KEY_ID     || 'rzp_test_XXXXXXXXXXXXXXXX',
  key_secret: process.env.RAZORPAY_KEY_SECRET || 'XXXXXXXXXXXXXXXXXXXXXXXX',
});

// ─── POST /api/create-order ───────────────────────────────────────────────────
// Creates a Razorpay order and returns order_id to frontend
app.post('/api/create-order', async (req, res) => {
  try {
    const { amount, currency = 'INR', receipt, notes = {} } = req.body;

    if (!amount || amount < 100) {
      return res.status(400).json({ error: 'Invalid amount. Minimum is ₹1 (100 paise).' });
    }

    const order = await razorpay.orders.create({
      amount:   Math.round(amount), // amount in paise
      currency,
      receipt:  receipt || `rcpt_${Date.now()}`,
      notes,
    });

    console.log('Order created:', order.id);
    res.json(order);
  } catch (err) {
    console.error('Order creation error:', err);
    res.status(500).json({ error: 'Failed to create order', details: err.message });
  }
});

// ─── POST /api/verify-payment ─────────────────────────────────────────────────
// Verifies Razorpay payment signature using HMAC SHA256
app.post('/api/verify-payment', (req, res) => {
  try {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    if (!razorpay_order_id || !razorpay_payment_id || !razorpay_signature) {
      return res.status(400).json({ verified: false, error: 'Missing payment fields' });
    }

    const body      = `${razorpay_order_id}|${razorpay_payment_id}`;
    const expected  = crypto
      .createHmac('sha256', process.env.RAZORPAY_KEY_SECRET || 'XXXXXXXXXXXXXXXXXXXXXXXX')
      .update(body)
      .digest('hex');

    const verified = expected === razorpay_signature;

    if (verified) {
      console.log('Payment verified:', razorpay_payment_id);
      // TODO: Save order to database here
      res.json({ verified: true, paymentId: razorpay_payment_id });
    } else {
      console.warn('Signature mismatch for payment:', razorpay_payment_id);
      res.status(400).json({ verified: false, error: 'Signature verification failed' });
    }
  } catch (err) {
    console.error('Verification error:', err);
    res.status(500).json({ verified: false, error: err.message });
  }
});

// ─── POST /api/webhook ────────────────────────────────────────────────────────
// Razorpay webhook for payment.captured / payment.failed events
app.post('/api/webhook', express.raw({ type: 'application/json' }), (req, res) => {
  const webhookSecret   = process.env.RAZORPAY_WEBHOOK_SECRET || '';
  const receivedSig     = req.headers['x-razorpay-signature'];
  const body            = req.body.toString();

  if (webhookSecret) {
    const expectedSig = crypto
      .createHmac('sha256', webhookSecret)
      .update(body)
      .digest('hex');

    if (expectedSig !== receivedSig) {
      console.warn('Webhook signature mismatch');
      return res.status(400).json({ error: 'Invalid signature' });
    }
  }

  const event = JSON.parse(body);
  console.log('Webhook event:', event.event);

  switch (event.event) {
    case 'payment.captured':
      // TODO: Update order status to 'paid' in database
      // TODO: Send confirmation email / WhatsApp message
      console.log('Payment captured:', event.payload.payment.entity.id);
      break;
    case 'payment.failed':
      // TODO: Update order status to 'failed'
      console.log('Payment failed:', event.payload.payment.entity.id);
      break;
    default:
      console.log('Unhandled event:', event.event);
  }

  res.json({ received: true });
});

// ─── Health check ─────────────────────────────────────────────────────────────
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`\n🚀 Adithya Jewels API running on http://localhost:${PORT}`);
  console.log(`   Razorpay mode: ${process.env.RAZORPAY_KEY_ID?.startsWith('rzp_live') ? '🟢 LIVE' : '🟡 TEST'}\n`);
});
