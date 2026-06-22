import { Link } from 'react-router-dom';
import { Star, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const ProductCard = ({ product }) => {
  const { addItem } = useCart();
  const { user } = useAuth();

  const handleAddToCart = async (e) => {
    e.preventDefault();
    if (!user) {
      toast.error('Please log in to add items to your cart');
      return;
    }
    if (product.stock < 1) return;
    await addItem(product._id, 1);
  };

  return (
    <Link to={`/products/${product._id}`} className="card group flex flex-col overflow-hidden transition hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative aspect-square overflow-hidden bg-slate-100 dark:bg-slate-700">
        <img
          src={product.image}
          alt={product.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        {product.stock < 1 && (
          <span className="absolute left-2 top-2 rounded-full bg-slate-800/90 px-2 py-1 text-[11px] font-semibold text-white">
            Out of stock
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-1 p-4">
        <span className="text-xs font-medium uppercase tracking-wide text-brand-600">{product.category}</span>
        <h3 className="line-clamp-2 font-display text-sm font-semibold text-slate-800 dark:text-white">
          {product.title}
        </h3>

        <div className="flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400">
          <Star size={13} className="fill-amber-400 text-amber-400" />
          {product.rating?.toFixed(1) || '0.0'} ({product.numReviews || 0})
        </div>

        <div className="mt-auto flex items-center justify-between pt-2">
          <span className="font-display text-lg font-bold text-slate-800 dark:text-white">
            ${product.price?.toFixed(2)}
          </span>
          <button
            onClick={handleAddToCart}
            disabled={product.stock < 1}
            aria-label="Add to cart"
            className="grid h-9 w-9 place-items-center rounded-lg bg-brand-50 text-brand-700 transition hover:bg-brand-600 hover:text-white disabled:cursor-not-allowed disabled:opacity-40 dark:bg-brand-900/30 dark:text-brand-300"
          >
            <ShoppingCart size={16} />
          </button>
        </div>
      </div>
    </Link>
  );
};

export default ProductCard;
