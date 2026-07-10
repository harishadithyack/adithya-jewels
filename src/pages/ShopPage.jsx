import { useState, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal, Grid3X3, List, X, ChevronDown, MessageCircle } from 'lucide-react';
import ProductCard from '../components/product/ProductCard';
import { ProductGridSkeleton } from '../components/ui/Skeleton';
import { products, metals, gemstones, formatINR, getProductWhatsAppURL } from '../utils/products';

const ITEMS_PER_PAGE = 8;

const sortOptions = [
  { value: 'featured',   label: 'Featured' },
  { value: 'newest',     label: 'Newest First' },
  { value: 'price-asc',  label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'rating',     label: 'Top Rated' },
];

const priceRanges = [
  { label: 'Under ₹1 Lakh',       min: 0,      max: 100000 },
  { label: '₹1L – ₹3L',           min: 100000, max: 300000 },
  { label: '₹3L – ₹6L',           min: 300000, max: 600000 },
  { label: 'Above ₹6 Lakh',       min: 600000, max: Infinity },
];

export default function ShopPage() {
  const [searchParams] = useSearchParams();
  const [filterOpen,  setFilterOpen]  = useState(false);
  const [gridView,    setGridView]    = useState(true);
  const [sort,        setSort]        = useState('featured');
  const [page,        setPage]        = useState(1);
  const [filters, setFilters] = useState({
    categories:  [],
    metals:      [],
    gemstones:   [],
    priceRange:  null,
    inStockOnly: false,
  });

  const categoryParam = searchParams.get('category');
  const filterParam   = searchParams.get('filter');
  const searchParam   = searchParams.get('search');

  const toggleArr = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key].includes(value) ? prev[key].filter((v) => v !== value) : [...prev[key], value],
    }));
    setPage(1);
  };

  const clearFilters = () => {
    setFilters({ categories: [], metals: [], gemstones: [], priceRange: null, inStockOnly: false });
    setPage(1);
  };

  const filtered = useMemo(() => {
    let result = [...products];

    // URL-based category filter
    if (categoryParam && filters.categories.length === 0) {
      result = result.filter((p) => p.category === categoryParam);
    } else if (filters.categories.length > 0) {
      result = result.filter((p) => filters.categories.includes(p.category));
    }

    if (filterParam === 'new')        result = result.filter((p) => p.isNew);
    if (filterParam === 'bestseller') result = result.filter((p) => p.isBestseller);

    if (searchParam) {
      const q = searchParam.toLowerCase();
      result = result.filter((p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.metal?.toLowerCase().includes(q) ||
        p.gemstone?.toLowerCase().includes(q)
      );
    }

    if (filters.metals.length > 0)    result = result.filter((p) => filters.metals.includes(p.metal));
    if (filters.gemstones.length > 0) result = result.filter((p) => filters.gemstones.includes(p.gemstone));
    if (filters.inStockOnly)          result = result.filter((p) => p.inStock);
    if (filters.priceRange) {
      result = result.filter((p) => p.price >= filters.priceRange.min && p.price <= filters.priceRange.max);
    }

    switch (sort) {
      case 'newest':     return result.sort((a, b) => b.isNew - a.isNew);
      case 'price-asc':  return result.sort((a, b) => a.price - b.price);
      case 'price-desc': return result.sort((a, b) => b.price - a.price);
      case 'rating':     return result.sort((a, b) => b.rating - a.rating);
      default:           return result.sort((a, b) => b.isBestseller - a.isBestseller);
    }
  }, [filters, sort, categoryParam, filterParam, searchParam]);

  const paginated  = filtered.slice(0, page * ITEMS_PER_PAGE);
  const hasMore    = paginated.length < filtered.length;
  const activeCount = filters.categories.length + filters.metals.length + filters.gemstones.length +
    (filters.inStockOnly ? 1 : 0) + (filters.priceRange ? 1 : 0);

  const pageTitle = categoryParam
    ? categoryParam.charAt(0).toUpperCase() + categoryParam.slice(1)
    : filterParam === 'new'        ? 'New Arrivals'
    : filterParam === 'bestseller' ? 'Bestsellers'
    : searchParam                  ? `Results for "${searchParam}"`
    : 'All Collections';

  return (
    <div className="min-h-screen bg-ivory pt-18">
      {/* Page Header */}
      <div className="bg-ivory-dark py-14 text-center">
        <p className="section-subtitle mb-3">Adithya Fine Jewels</p>
        <h1 className="section-title">{pageTitle}</h1>
        <div className="gold-divider" />
        <p className="text-muted font-sans text-sm mt-2">{filtered.length} pieces</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Toolbar */}
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-ivory-dark">
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="flex items-center gap-2 text-xs tracking-widest uppercase font-sans text-jet hover:text-gold transition-colors"
            aria-expanded={filterOpen}
          >
            <SlidersHorizontal size={14} />
            Filters
            {activeCount > 0 && (
              <span className="bg-gold text-white text-2xs w-5 h-5 rounded-full flex items-center justify-center">{activeCount}</span>
            )}
          </button>

          <div className="flex items-center gap-5">
            {/* Sort dropdown */}
            <div className="relative group">
              <button className="flex items-center gap-1 text-xs tracking-widest uppercase font-sans text-jet hover:text-gold transition-colors">
                Sort <ChevronDown size={11} />
              </button>
              <div className="absolute right-0 top-full mt-2 bg-ivory border border-ivory-dark shadow-card min-w-[190px] py-2 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
                {sortOptions.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setSort(opt.value)}
                    className={`block w-full text-left px-4 py-2 text-xs font-sans tracking-wide hover:bg-ivory-dark transition-colors ${sort === opt.value ? 'text-gold font-medium' : 'text-charcoal'}`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* View toggle */}
            <div className="flex gap-1 border border-ivory-dark">
              <button
                onClick={() => setGridView(true)}
                aria-label="Grid view"
                className={`p-2 transition-colors ${gridView ? 'bg-gold text-white' : 'text-muted hover:text-jet'}`}
              >
                <Grid3X3 size={14} />
              </button>
              <button
                onClick={() => setGridView(false)}
                aria-label="List view"
                className={`p-2 transition-colors ${!gridView ? 'bg-gold text-white' : 'text-muted hover:text-jet'}`}
              >
                <List size={14} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filter Sidebar */}
          <AnimatePresence>
            {filterOpen && (
              <motion.aside
                initial={{ width: 0, opacity: 0 }}
                animate={{ width: 256, opacity: 1 }}
                exit={{ width: 0, opacity: 0 }}
                transition={{ duration: 0.28 }}
                className="flex-shrink-0 overflow-hidden"
                aria-label="Product filters"
              >
                <div className="w-64 pr-4">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-xs tracking-widest uppercase font-sans font-medium text-jet">Filters</h2>
                    {activeCount > 0 && (
                      <button onClick={clearFilters} className="text-xs text-gold hover:text-gold-dark font-sans flex items-center gap-1">
                        <X size={11} /> Clear all
                      </button>
                    )}
                  </div>

                  <FilterGroup title="Category">
                    {['rings', 'necklaces', 'earrings', 'bracelets', 'bridal'].map((cat) => (
                      <FilterCheckbox
                        key={cat}
                        label={cat.charAt(0).toUpperCase() + cat.slice(1)}
                        checked={filters.categories.includes(cat)}
                        onChange={() => toggleArr('categories', cat)}
                      />
                    ))}
                  </FilterGroup>

                  <FilterGroup title="Metal Type">
                    {metals.map((m) => (
                      <FilterCheckbox key={m} label={m} checked={filters.metals.includes(m)} onChange={() => toggleArr('metals', m)} />
                    ))}
                  </FilterGroup>

                  <FilterGroup title="Gemstone">
                    {gemstones.map((g) => (
                      <FilterCheckbox key={g} label={g} checked={filters.gemstones.includes(g)} onChange={() => toggleArr('gemstones', g)} />
                    ))}
                  </FilterGroup>

                  <FilterGroup title="Price Range">
                    {priceRanges.map((range) => (
                      <FilterCheckbox
                        key={range.label}
                        label={range.label}
                        checked={filters.priceRange?.label === range.label}
                        onChange={() => setFilters((f) => ({
                          ...f,
                          priceRange: f.priceRange?.label === range.label ? null : range,
                        }))}
                      />
                    ))}
                  </FilterGroup>

                  <label className="flex items-center gap-2 cursor-pointer mt-2">
                    <input
                      type="checkbox"
                      checked={filters.inStockOnly}
                      onChange={(e) => setFilters((f) => ({ ...f, inStockOnly: e.target.checked }))}
                      className="accent-gold"
                    />
                    <span className="text-xs font-sans text-charcoal tracking-wide">In Stock Only</span>
                  </label>
                </div>
              </motion.aside>
            )}
          </AnimatePresence>

          {/* Product Grid */}
          <div className="flex-1 min-w-0">
            {filtered.length === 0 ? (
              <div className="text-center py-24">
                <p className="font-serif text-2xl text-charcoal mb-2">No pieces found</p>
                <p className="text-sm text-muted font-sans mb-6">Try adjusting your filters or search terms</p>
                <button onClick={clearFilters} className="btn-outline">Clear Filters</button>
              </div>
            ) : gridView ? (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {paginated.map((product, i) => (
                    <ProductCard key={product.id} product={product} index={i} />
                  ))}
                </div>
                {hasMore && (
                  <div className="text-center mt-12">
                    <button onClick={() => setPage((p) => p + 1)} className="btn-outline">
                      Load More ({filtered.length - paginated.length} remaining)
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="space-y-6">
                {paginated.map((product) => (
                  <ListProductCard key={product.id} product={product} />
                ))}
                {hasMore && (
                  <div className="text-center mt-8">
                    <button onClick={() => setPage((p) => p + 1)} className="btn-outline">Load More</button>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FilterGroup({ title, children }) {
  const [open, setOpen] = useState(true);
  return (
    <div className="border-b border-ivory-dark pb-4 mb-4">
      <button onClick={() => setOpen(!open)} className="flex items-center justify-between w-full mb-3">
        <span className="text-xs tracking-widest uppercase font-sans font-medium text-jet">{title}</span>
        <ChevronDown size={11} className={`text-muted transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && <div className="space-y-2">{children}</div>}
    </div>
  );
}

function FilterCheckbox({ label, checked, onChange }) {
  return (
    <label className="flex items-center gap-2 cursor-pointer group">
      <input type="checkbox" checked={checked} onChange={onChange} className="accent-gold" />
      <span className={`text-xs font-sans tracking-wide transition-colors ${checked ? 'text-gold font-medium' : 'text-charcoal group-hover:text-jet'}`}>
        {label}
      </span>
    </label>
  );
}

function ListProductCard({ product }) {
  return (
    <div className="flex gap-6 border-b border-ivory-dark pb-6 group">
      <Link to={`/product/${product.id}`} className="flex-shrink-0">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-32 h-40 object-cover bg-ivory-dark group-hover:opacity-90 transition-opacity"
          loading="lazy"
        />
      </Link>
      <div className="flex-1 min-w-0">
        <p className="text-2xs text-muted tracking-widest uppercase font-sans">{product.metal}</p>
        <Link to={`/product/${product.id}`}>
          <h3 className="font-serif text-xl text-jet mt-1 hover:text-gold transition-colors">{product.name}</h3>
        </Link>
        <p className="text-sm text-charcoal font-sans mt-2 leading-relaxed line-clamp-2">{product.description}</p>
        <div className="flex items-center gap-4 mt-4 flex-wrap">
          <span className="font-sans text-lg font-medium text-jet">{formatINR(product.price)}</span>
          {product.originalPrice && (
            <span className="font-sans text-sm text-muted line-through">{formatINR(product.originalPrice)}</span>
          )}
          <Link to={`/product/${product.id}`} className="btn-dark py-2 px-5 text-xs">View Details</Link>
          <a
            href={getProductWhatsAppURL(product)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-xs text-whatsapp border border-whatsapp px-4 py-2 hover:bg-whatsapp hover:text-white transition-all duration-200 font-sans tracking-wide"
          >
            <MessageCircle size={12} /> Enquire
          </a>
        </div>
      </div>
    </div>
  );
}
