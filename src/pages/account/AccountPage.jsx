import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { User, Package, Heart, MapPin, LogOut, Eye, EyeOff } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuthStore, useWishlistStore, useOrderStore } from '../../context/store';
import { formatINR } from '../../utils/products';
import ProductCard from '../../components/product/ProductCard';

const tabs = [
  { id: 'orders',   label: 'Orders',   Icon: Package },
  { id: 'wishlist', label: 'Wishlist',  Icon: Heart },
  { id: 'address',  label: 'Addresses', Icon: MapPin },
];

export default function AccountPage() {
  const { isLoggedIn, user, login, logout } = useAuthStore();
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'register'
  const [activeTab, setActiveTab] = useState('orders');

  if (!isLoggedIn) {
    return <AuthSection mode={authMode} setMode={setAuthMode} onLogin={login} />;
  }

  return (
    <div className="min-h-screen bg-ivory pt-18">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <div>
            <p className="section-subtitle mb-1">Welcome back</p>
            <h1 className="font-serif text-3xl text-jet font-light">{user?.firstName} {user?.lastName}</h1>
            <p className="text-sm text-muted font-sans mt-1">{user?.email}</p>
          </div>
          <button
            onClick={logout}
            className="flex items-center gap-2 text-xs tracking-widest uppercase font-sans text-charcoal hover:text-burgundy transition-colors"
          >
            <LogOut size={14} /> Sign Out
          </button>
        </div>

        {/* Tabs */}
        <div className="flex gap-0 border-b border-ivory-dark mb-8">
          {tabs.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setActiveTab(id)}
              className={`flex items-center gap-2 px-5 py-3 text-xs tracking-widest uppercase font-sans transition-all border-b-2 -mb-px ${
                activeTab === id
                  ? 'border-gold text-gold font-medium'
                  : 'border-transparent text-muted hover:text-jet'
              }`}
            >
              <Icon size={13} /> {label}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
          >
            {activeTab === 'orders'   && <OrdersTab />}
            {activeTab === 'wishlist' && <WishlistTab />}
            {activeTab === 'address'  && <AddressTab />}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ── Auth Section ─────────────────────────────────────────────────────────── */
function AuthSection({ mode, setMode, onLogin }) {
  const [showPass, setShowPass] = useState(false);
  const { register, handleSubmit, formState: { errors } } = useForm();

  const onSubmit = (data) => {
    onLogin({
      firstName: data.firstName || data.email.split('@')[0],
      lastName:  data.lastName  || '',
      email:     data.email,
      phone:     data.phone     || '',
    });
  };

  return (
    <div className="min-h-screen bg-ivory pt-18 flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <p className="section-subtitle mb-3">My Account</p>
          <h1 className="section-title">{mode === 'login' ? 'Welcome Back' : 'Create Account'}</h1>
          <div className="gold-divider" />
        </div>

        <div className="bg-white border border-ivory-dark p-8">
          {/* Toggle */}
          <div className="flex mb-6 border border-ivory-dark">
            {['login', 'register'].map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`flex-1 py-2.5 text-xs tracking-widest uppercase font-sans transition-colors ${
                  mode === m ? 'bg-gold text-white' : 'text-muted hover:text-jet'
                }`}
              >
                {m === 'login' ? 'Sign In' : 'Register'}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {mode === 'register' && (
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="label-luxury">First Name *</label>
                  <input {...register('firstName', { required: 'Required' })} className="input-luxury" placeholder="Priya" />
                  {errors.firstName && <p className="text-xs text-burgundy mt-1">{errors.firstName.message}</p>}
                </div>
                <div>
                  <label className="label-luxury">Last Name *</label>
                  <input {...register('lastName', { required: 'Required' })} className="input-luxury" placeholder="Sharma" />
                  {errors.lastName && <p className="text-xs text-burgundy mt-1">{errors.lastName.message}</p>}
                </div>
              </div>
            )}

            {mode === 'register' && (
              <div>
                <label className="label-luxury">Phone *</label>
                <div className="flex">
                  <span className="border border-ivory-dark border-r-0 px-3 flex items-center text-sm font-sans text-charcoal bg-ivory-dark">+91</span>
                  <input
                    {...register('phone', { required: 'Required', pattern: { value: /^[6-9]\d{9}$/, message: 'Invalid number' } })}
                    type="tel"
                    className="input-luxury flex-1"
                    placeholder="98765 43210"
                    maxLength={10}
                  />
                </div>
                {errors.phone && <p className="text-xs text-burgundy mt-1">{errors.phone.message}</p>}
              </div>
            )}

            <div>
              <label className="label-luxury">Email Address *</label>
              <input
                {...register('email', { required: 'Required', pattern: { value: /^\S+@\S+\.\S+$/, message: 'Invalid email' } })}
                type="email"
                className={`input-luxury ${errors.email ? 'input-error' : ''}`}
                placeholder="priya@example.com"
              />
              {errors.email && <p className="text-xs text-burgundy mt-1">{errors.email.message}</p>}
            </div>

            <div>
              <label className="label-luxury">Password *</label>
              <div className="relative">
                <input
                  {...register('password', { required: 'Required', minLength: { value: 6, message: 'Min 6 characters' } })}
                  type={showPass ? 'text' : 'password'}
                  className={`input-luxury pr-10 ${errors.password ? 'input-error' : ''}`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-jet transition-colors"
                >
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-burgundy mt-1">{errors.password.message}</p>}
            </div>

            <button type="submit" className="btn-gold w-full mt-2">
              {mode === 'login' ? 'Sign In' : 'Create Account'}
            </button>
          </form>

          {mode === 'login' && (
            <p className="text-center text-xs text-muted font-sans mt-4">
              <button className="text-gold hover:text-gold-dark transition-colors">Forgot password?</button>
            </p>
          )}
        </div>

        <p className="text-center text-xs text-muted font-sans mt-4">
          {mode === 'login' ? "Don't have an account? " : 'Already have an account? '}
          <button onClick={() => setMode(mode === 'login' ? 'register' : 'login')} className="text-gold hover:text-gold-dark transition-colors">
            {mode === 'login' ? 'Register' : 'Sign In'}
          </button>
        </p>
      </div>
    </div>
  );
}

/* ── Orders Tab ───────────────────────────────────────────────────────────── */
function OrdersTab() {
  const orders = useOrderStore((s) => s.orders);

  if (orders.length === 0) {
    return (
      <div className="text-center py-16">
        <Package size={48} className="text-ivory-dark mx-auto mb-4" />
        <p className="font-serif text-xl text-charcoal mb-2">No orders yet</p>
        <p className="text-sm text-muted font-sans mb-6">Your order history will appear here</p>
        <Link to="/shop" className="btn-gold">Start Shopping</Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {orders.map((order) => (
        <div key={order.id} className="bg-white border border-ivory-dark p-5">
          <div className="flex items-start justify-between mb-4 flex-wrap gap-2">
            <div>
              <p className="font-sans text-sm font-medium text-jet">Order #{order.id}</p>
              <p className="text-xs text-muted font-sans">{new Date(order.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
            <div className="text-right">
              <span className="text-xs bg-emerald/10 text-emerald px-2 py-1 font-sans font-medium capitalize">{order.status}</span>
              <p className="font-sans text-sm font-medium text-jet mt-1">{formatINR(order.total)}</p>
            </div>
          </div>
          <div className="flex gap-2 flex-wrap">
            {order.items.map((item) => (
              <img key={item.key} src={item.images[0]} alt={item.name} className="w-14 h-16 object-cover bg-ivory-dark" title={item.name} />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

/* ── Wishlist Tab ─────────────────────────────────────────────────────────── */
function WishlistTab() {
  const items = useWishlistStore((s) => s.items);

  if (items.length === 0) {
    return (
      <div className="text-center py-16">
        <Heart size={48} className="text-ivory-dark mx-auto mb-4" />
        <p className="font-serif text-xl text-charcoal mb-2">Your wishlist is empty</p>
        <p className="text-sm text-muted font-sans mb-6">Save pieces you love for later</p>
        <Link to="/shop" className="btn-gold">Explore Collections</Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {items.map((product, i) => (
        <ProductCard key={product.id} product={product} index={i} />
      ))}
    </div>
  );
}

/* ── Address Tab ──────────────────────────────────────────────────────────── */
function AddressTab() {
  return (
    <div className="text-center py-16">
      <MapPin size={48} className="text-ivory-dark mx-auto mb-4" />
      <p className="font-serif text-xl text-charcoal mb-2">No saved addresses</p>
      <p className="text-sm text-muted font-sans">Addresses saved during checkout will appear here</p>
    </div>
  );
}
