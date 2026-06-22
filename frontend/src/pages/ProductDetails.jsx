import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Star, Heart, ShoppingCart, Minus, Plus } from 'lucide-react';
import * as productService from '../services/productService';
import * as wishlistService from '../services/wishlistService';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorState from '../components/ErrorState';
import StarRatingInput from '../components/StarRatingInput';

const ProductDetails = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [qty, setQty] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 0, comment: '' });
  const [submittingReview, setSubmittingReview] = useState(false);
  const { addItem } = useCart();
  const { user } = useAuth();

  const fetchProduct = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await productService.getProductById(id);
      setProduct(res.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load product');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
    setQty(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      toast.error('Please log in to add items to your cart');
      return;
    }
    await addItem(product._id, qty);
  };

  const handleWishlist = async () => {
    if (!user) {
      toast.error('Please log in to use your wishlist');
      return;
    }
    try {
      await wishlistService.addToWishlist(product._id);
      toast.success('Added to wishlist');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not add to wishlist');
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    if (!reviewForm.rating || !reviewForm.comment.trim()) {
      toast.error('Please provide a rating and comment');
      return;
    }
    setSubmittingReview(true);
    try {
      await productService.addProductReview(id, reviewForm);
      toast.success('Review submitted');
      setReviewForm({ rating: 0, comment: '' });
      fetchProduct();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not submit review');
    } finally {
      setSubmittingReview(false);
    }
  };

  if (loading) return <LoadingSpinner fullScreen />;
  if (error) return <div className="mx-auto max-w-3xl px-4 py-12"><ErrorState message={error} onRetry={fetchProduct} /></div>;
  if (!product) return null;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav className="mb-6 text-sm text-slate-500 dark:text-slate-400">
        <Link to="/products" className="hover:text-brand-600">Products</Link> / <span>{product.category}</span>
      </nav>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="card overflow-hidden">
          <img src={product.image} alt={product.title} className="aspect-square w-full object-cover" />
        </div>

        <div>
          <span className="text-xs font-semibold uppercase tracking-wide text-brand-600">{product.category}</span>
          <h1 className="mt-1 font-display text-3xl font-bold text-slate-800 dark:text-white">{product.title}</h1>

          <div className="mt-2 flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
            <div className="flex items-center gap-1">
              <Star size={15} className="fill-amber-400 text-amber-400" />
              {product.rating?.toFixed(1) || '0.0'}
            </div>
            <span>·</span>
            <span>{product.numReviews || 0} reviews</span>
            <span>·</span>
            <span>Brand: {product.brand}</span>
          </div>

          <p className="mt-4 font-display text-3xl font-bold text-slate-800 dark:text-white">
            ${product.price?.toFixed(2)}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-slate-600 dark:text-slate-300">{product.description}</p>

          <p className={`mt-4 text-sm font-semibold ${product.stock > 0 ? 'text-emerald-600' : 'text-red-500'}`}>
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>

          <div className="mt-6 flex items-center gap-4">
            <div className="flex items-center rounded-lg border border-slate-300 dark:border-slate-600">
              <button onClick={() => setQty((q) => Math.max(1, q - 1))} className="p-2.5 text-slate-600 dark:text-slate-300">
                <Minus size={14} />
              </button>
              <span className="w-10 text-center text-sm font-semibold">{qty}</span>
              <button onClick={() => setQty((q) => Math.min(product.stock, q + 1))} className="p-2.5 text-slate-600 dark:text-slate-300">
                <Plus size={14} />
              </button>
            </div>

            <button onClick={handleAddToCart} disabled={product.stock < 1} className="btn-primary flex-1">
              <ShoppingCart size={16} /> Add to Cart
            </button>

            <button onClick={handleWishlist} aria-label="Add to wishlist" className="btn-outline px-3">
              <Heart size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-14 max-w-3xl">
        <h2 className="font-display text-xl font-bold text-slate-800 dark:text-white">Customer Reviews</h2>

        {user && (
          <form onSubmit={handleReviewSubmit} className="card mt-4 space-y-3 p-5">
            <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">Write a review</h3>
            <StarRatingInput value={reviewForm.rating} onChange={(r) => setReviewForm({ ...reviewForm, rating: r })} />
            <textarea
              value={reviewForm.comment}
              onChange={(e) => setReviewForm({ ...reviewForm, comment: e.target.value })}
              className="input-field"
              rows={3}
              placeholder="Share your thoughts about this product..."
            />
            <button type="submit" disabled={submittingReview} className="btn-primary">
              {submittingReview ? 'Submitting...' : 'Submit Review'}
            </button>
          </form>
        )}

        <div className="mt-6 space-y-4">
          {product.reviews?.length === 0 && (
            <p className="text-sm text-slate-500 dark:text-slate-400">No reviews yet. Be the first to review this product!</p>
          )}
          {product.reviews?.slice().reverse().map((review) => (
            <div key={review._id} className="card p-4">
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-800 dark:text-white">{review.name}</span>
                <div className="flex items-center gap-1 text-amber-400">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} size={13} className={i < review.rating ? 'fill-amber-400' : 'text-slate-300'} />
                  ))}
                </div>
              </div>
              <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">{review.comment}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;
