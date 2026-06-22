import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import toast from 'react-hot-toast';
import * as wishlistService from '../services/wishlistService';
import { useCart } from '../context/CartContext';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';

const Wishlist = () => {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const { addItem } = useCart();

  const fetchWishlist = async () => {
    setLoading(true);
    try {
      const res = await wishlistService.getWishlist();
      setItems(res.data);
    } catch {
      toast.error('Failed to load wishlist');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWishlist();
  }, []);

  const handleRemove = async (id) => {
    await wishlistService.removeFromWishlist(id);
    setItems((prev) => prev.filter((p) => p._id !== id));
  };

  if (loading) return <LoadingSpinner fullScreen />;

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          icon={Heart}
          title="Your wishlist is empty"
          description="Save items you love so you can find them later."
          action={<Link to="/products" className="btn-primary">Browse Products</Link>}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">My Wishlist</h1>

      <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.map((product) => (
          <div key={product._id} className="card overflow-hidden">
            <Link to={`/products/${product._id}`}>
              <img src={product.image} alt={product.title} className="aspect-square w-full object-cover" />
            </Link>
            <div className="p-3">
              <Link to={`/products/${product._id}`} className="line-clamp-1 text-sm font-semibold text-slate-800 dark:text-white hover:text-brand-600">
                {product.title}
              </Link>
              <div className="mt-2 flex items-center justify-between">
                <span className="font-display font-bold text-slate-800 dark:text-white">${product.price?.toFixed(2)}</span>
                <div className="flex gap-1">
                  <button onClick={() => addItem(product._id, 1)} className="btn-outline px-2 py-1.5 text-xs">Add</button>
                  <button onClick={() => handleRemove(product._id)} className="rounded-lg p-1.5 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20">
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Wishlist;
