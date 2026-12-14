import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Check, Minus, PackageCheck, Plus, RotateCcw, ShieldCheck, ShoppingBag, Star, Truck,
} from 'lucide-react';

interface Review {
  rating: number;
  comment: string;
  date: string;
  reviewerName: string;
}

interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage?: number;
  rating: number;
  stock: number;
  brand?: string;
  sku?: string;
  warrantyInformation?: string;
  shippingInformation?: string;
  returnPolicy?: string;
  thumbnail: string;
  images: string[];
  reviews?: Review[];
}

const ProductPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [product, setProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState<string>('');
  const [quantity, setQuantity] = useState<number>(1);
  const [added, setAdded] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    if (!id) return;
    setLoading(true);
    setQuantity(1);
    setAdded(false);

    axios
      .get<Product>(`https://dummyjson.com/products/${id}`)
      .then((res) => {
        setProduct(res.data);
        setSelectedImage(res.data.images?.[0] || res.data.thumbnail);
      })
      .catch((error) => {
        console.error('Error fetching product details:', error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [id]);

  const handleAddToCart = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 1800);
  };

  if (loading) {
    return (
      <section className="flex-1 min-w-0 max-w-6xl mx-auto p-4 sm:p-6">
        <div className="h-9 w-36 rounded-xl bg-indigo-500/10 animate-pulse mb-6" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 rounded-3xl border border-indigo-500/15 bg-white/[0.02] p-6 backdrop-blur-md">
          <div className="aspect-square rounded-2xl bg-indigo-500/10 animate-pulse" />
          <div className="space-y-4 py-2">
            <div className="h-5 w-24 rounded-full bg-indigo-500/10 animate-pulse" />
            <div className="h-9 w-3/4 rounded-xl bg-indigo-500/10 animate-pulse" />
            <div className="h-24 w-full rounded-xl bg-indigo-500/10 animate-pulse" />
            <div className="h-12 w-48 rounded-xl bg-indigo-500/10 animate-pulse mt-6" />
          </div>
        </div>
      </section>
    );
  }

  if (!product) {
    return (
      <section className="flex-1 min-w-0 max-w-6xl mx-auto p-6">
        <div className="rounded-3xl border border-indigo-500/20 bg-white/[0.02] p-10 text-center backdrop-blur-md">
          <p className="text-lg font-semibold text-tcolor mb-4">Product not found</p>
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-indigo-500 transition-colors"
          >
            <ArrowLeft size={16} />
            Back to Store
          </button>
        </div>
      </section>
    );
  }

  const originalPrice =
    product.discountPercentage && product.discountPercentage > 0
      ? product.price / (1 - product.discountPercentage / 100)
      : null;

  return (
    <section className="flex-1 min-w-0 max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
      {/* Top Back Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => navigate(-1)}
          className="group inline-flex items-center gap-2 rounded-xl border border-indigo-500/20 bg-white/[0.02] px-4 py-2 text-sm font-medium text-tcolor backdrop-blur-md transition-all hover:border-indigo-500/50 hover:bg-indigo-500/10"
        >
          <ArrowLeft
            size={16}
            className="text-indigo-400 transition-transform group-hover:-translate-x-0.5"
          />
          Back to Store
        </button>

        {product.sku && (
          <span className="text-xs font-mono uppercase tracking-wider text-tmuted">
            SKU: {product.sku}
          </span>
        )}
      </div>

      {/* Main Glass Product Container */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 rounded-3xl border border-indigo-500/20 bg-white/[0.02] p-5 sm:p-8 backdrop-blur-md shadow-[0_20px_50px_-20px_rgba(139,92,246,0.18)]">
        {/* Left: Studio Image Gallery (5 cols) */}
        <div className="lg:col-span-5 flex flex-col gap-3.5">
          <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-white p-6 shadow-inner">
            <img
              src={selectedImage}
              alt={product.title}
              className="h-full w-full object-contain transition-transform duration-500 hover:scale-105"
            />

            {product.discountPercentage && product.discountPercentage >= 5 && (
              <span className="absolute top-3.5 left-3.5 rounded-full bg-indigo-600 px-3 py-1 text-xs font-bold text-white shadow-md">
                -{Math.round(product.discountPercentage)}% OFF
              </span>
            )}
          </div>

          {/* Thumbnail Strip */}
          {product.images && product.images.length > 1 && (
            <div className="flex gap-2.5 overflow-x-auto pb-1">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`relative size-16 shrink-0 overflow-hidden rounded-xl bg-white p-1.5 transition-all ${
                    selectedImage === img
                      ? 'ring-2 ring-indigo-500 scale-105'
                      : 'opacity-65 hover:opacity-100'
                  }`}
                >
                  <img
                    src={img}
                    alt={`${product.title} view ${idx + 1}`}
                    className="h-full w-full object-contain"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Product Info & Actions (7 cols) */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            {/* Category & Brand Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-indigo-400">
                {product.category}
              </span>
              {product.brand && (
                <span className="rounded-full border border-indigo-500/15 bg-white/[0.03] px-3 py-1 text-xs font-medium text-tmuted">
                  {product.brand}
                </span>
              )}
              <span
                className={`ml-auto inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium ${
                  product.stock > 0
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                    : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
                }`}
              >
                <PackageCheck size={13} />
                {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
              </span>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-tcolor leading-tight">
              {product.title}
            </h1>

            {/* Rating Row */}
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1 text-amber-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={16}
                    className={
                      i < Math.round(product.rating)
                        ? 'fill-amber-400 text-amber-400'
                        : 'text-indigo-500/25'
                    }
                  />
                ))}
              </div>
              <span className="text-sm font-semibold text-tcolor">
                {product.rating.toFixed(1)}
              </span>
              {product.reviews && (
                <span className="text-xs text-tmuted">
                  ({product.reviews.length} customer reviews)
                </span>
              )}
            </div>

            {/* Price Block */}
            <div className="flex items-baseline gap-3 pt-1">
              <span className="text-3xl font-extrabold tracking-tight text-tcolor">
                £{product.price.toFixed(2)}
              </span>
              {originalPrice && (
                <span className="text-base text-tmuted line-through">
                  £{originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Description */}
            <p className="text-sm sm:text-base leading-relaxed text-tmuted pt-1">
              {product.description}
            </p>
          </div>

          {/* Quantity & Add to Cart */}
          <div className="space-y-5 pt-4 border-t border-indigo-500/15">
            <div className="flex flex-wrap items-center gap-3">
              {/* Quantity Stepper */}
              <div className="inline-flex items-center rounded-xl border border-indigo-500/25 bg-white/[0.03] p-1">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex size-9 items-center justify-center rounded-lg text-tcolor hover:bg-indigo-500/15 transition-colors"
                >
                  <Minus size={15} />
                </button>
                <span className="w-10 text-center text-sm font-bold text-tcolor">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity((q) => Math.min(product.stock || 99, q + 1))}
                  aria-label="Increase quantity"
                  className="flex size-9 items-center justify-center rounded-lg text-tcolor hover:bg-indigo-500/15 transition-colors"
                >
                  <Plus size={15} />
                </button>
              </div>

              {/* Primary CTA */}
              <button
                onClick={handleAddToCart}
                disabled={product.stock === 0}
                className={`flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 disabled:opacity-40 ${
                  added
                    ? 'bg-emerald-600 shadow-emerald-500/25'
                    : 'bg-indigo-600 hover:bg-indigo-500 shadow-indigo-500/30 hover:-translate-y-0.5'
                }`}
              >
                {added ? (
                  <>
                    <Check size={18} />
                    Added to Bag
                  </>
                ) : (
                  <>
                    <ShoppingBag size={18} />
                    Add to Bag — £{(product.price * quantity).toFixed(2)}
                  </>
                )}
              </button>
            </div>

            {/* Perks / Metadata Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              <div className="flex items-center gap-2 rounded-xl border border-indigo-500/15 bg-white/[0.02] px-3 py-2.5 text-xs text-tmuted">
                <Truck size={15} className="text-indigo-400 shrink-0" />
                <span className="truncate">
                  {product.shippingInformation || 'Fast tracked dispatch'}
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-indigo-500/15 bg-white/[0.02] px-3 py-2.5 text-xs text-tmuted">
                <ShieldCheck size={15} className="text-indigo-400 shrink-0" />
                <span className="truncate">
                  {product.warrantyInformation || 'Standard warranty'}
                </span>
              </div>
              <div className="flex items-center gap-2 rounded-xl border border-indigo-500/15 bg-white/[0.02] px-3 py-2.5 text-xs text-tmuted">
                <RotateCcw size={15} className="text-indigo-400 shrink-0" />
                <span className="truncate">
                  {product.returnPolicy || '30-day returns'}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      {product.reviews && product.reviews.length > 0 && (
        <div className="rounded-3xl border border-indigo-500/20 bg-white/[0.02] p-5 sm:p-7 backdrop-blur-md space-y-4">
          <h2 className="text-lg font-bold text-tcolor">Customer Reviews</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {product.reviews.map((review, index) => (
              <div
                key={index}
                className="flex flex-col justify-between rounded-2xl border border-indigo-500/15 bg-indigo-500/[0.03] p-4 space-y-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-0.5 text-amber-400">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          size={13}
                          className={
                            i < review.rating
                              ? 'fill-amber-400 text-amber-400'
                              : 'text-indigo-500/25'
                          }
                        />
                      ))}
                    </div>
                    <span className="text-[11px] text-tmuted">
                      {new Date(review.date).toLocaleDateString('en-GB', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                  <p className="text-sm text-tcolor leading-relaxed">
                    "{review.comment}"
                  </p>
                </div>
                <p className="text-xs font-semibold text-indigo-400">
                  — {review.reviewerName}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default ProductPage;

// import axios from 'axios';
// import { useEffect, useState } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';

// interface Product {
//   id: number;
//   title: string;
//   description: string;
//   price: number;
//   rating: number;
//   images: string[];
// };

// const ProductPage = () => {
//   const { id } = useParams<{id: string}>();
//   const navigate = useNavigate();
//   const [product, setProduct] = useState<Product | null>(null);

//   useEffect(() => {
//     if (id) {
//       axios
//         .get<Product>(`https://dummyjson.com/products/${id}`)
//         .then((res) => setProduct(res.data))
//         .catch(error => console.error(`Error fetching data: ${error}`))
//       ;
//     }
//   }, [id]);

//   if (!product) {
//     return <h1>Loading...</h1>
//   };

//   return (
//     <>
//       <div className='p-5 w-[70%]'>
//         <button 
//           onClick={() => navigate(-1)}
//             className='mb-5 px-4 py-2 bg-black text-white rounded'
//         >
//           Back
//         </button>

//         <img 
//           src={product.images[0]} 
//             alt={product.title}
//               className='w-[70%] h-auto mb-5'
//         />

//         <h1 className='text-2xl mb-4 font-bold'>{product.title}</h1>
//         <p className='mb-4 text-gray-700 w-[70%]'>{product.description}</p>
//         <div className="flex">
//           <p>Price: £{product.price}</p>
//           <p className="ml-10">Rating: {product.rating} 🌟</p>
//         </div>
//       </div>
//     </>
//   );
// };

// export default ProductPage;