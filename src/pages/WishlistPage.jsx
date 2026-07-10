import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import { useWishlistStore } from '../context/store';
import ProductCard from '../components/product/ProductCard';

export default function WishlistPage() {
  const items = useWishlistStore((s) => s.items);

  return (
    <div className="min-h-screen bg-ivory pt-18">
      <div className="bg-ivory-dark py-14 text-center">
        <p className="section-subtitle mb-3">Your Saved Pieces</p>
        <h1 className="section-title">Wishlist</h1>
        <div className="gold-divider" />
        {items.length > 0 && (
          <p className="text-muted font-sans text-sm mt-2">{items.length} {items.length === 1 ? 'piece' : 'pieces'} saved</p>
        )}
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <Heart size={56} className="text-ivory-dark mx-auto mb-5" />
            <p className="font-serif text-2xl text-charcoal mb-2">Your wishlist is empty</p>
            <p className="text-sm text-muted font-sans mb-8">
              Save pieces you love by clicking the heart icon on any product
            </p>
            <Link to="/shop" className="btn-gold">Explore Collections</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {items.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
