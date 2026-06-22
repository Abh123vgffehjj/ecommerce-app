import { Link, useNavigate } from 'react-router-dom';
import { Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext';
import EmptyState from '../components/EmptyState';
import LoadingSpinner from '../components/LoadingSpinner';

const Cart = () => {
  const { cart, loading, subtotal, updateItem, removeItem } = useCart();
  const navigate = useNavigate();

  if (loading) return <LoadingSpinner fullScreen />;

  if (!cart.products || cart.products.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          description="Looks like you haven't added anything yet. Start exploring our products."
          action={<Link to="/products" className="btn-primary">Browse Products</Link>}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Your Cart</h1>

      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          {cart.products.map((item) => (
            <div key={item.product._id} className="card flex items-center gap-4 p-4">
              <img src={item.product.image} alt={item.product.title} className="h-20 w-20 rounded-lg object-cover" />
              <div className="flex-1">
                <Link to={`/products/${item.product._id}`} className="font-semibold text-slate-800 dark:text-white hover:text-brand-600">
                  {item.product.title}
                </Link>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">${item.price.toFixed(2)} each</p>

                <div className="mt-2 flex items-center gap-3">
                  <div className="flex items-center rounded-lg border border-slate-300 dark:border-slate-600">
                    <button
                      onClick={() => updateItem(item.product._id, Math.max(1, item.quantity - 1))}
                      className="p-1.5 text-slate-600 dark:text-slate-300"
                    >
                      <Minus size={13} />
                    </button>
                    <span className="w-8 text-center text-sm font-semibold">{item.quantity}</span>
                    <button
                      onClick={() => updateItem(item.product._id, Math.min(item.product.stock, item.quantity + 1))}
                      className="p-1.5 text-slate-600 dark:text-slate-300"
                    >
                      <Plus size={13} />
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.product._id)}
                    className="flex items-center gap-1 text-sm text-red-500 hover:underline"
                  >
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              </div>
              <span className="font-display font-bold text-slate-800 dark:text-white">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
            </div>
          ))}
        </div>

        <div className="card h-fit p-6">
          <h2 className="font-display text-lg font-bold text-slate-800 dark:text-white">Order Summary</h2>
          <div className="mt-4 space-y-2 text-sm">
            <div className="flex justify-between text-slate-600 dark:text-slate-300">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-600 dark:text-slate-300">
              <span>Shipping</span>
              <span>Free</span>
            </div>
            <div className="flex justify-between border-t border-slate-200 dark:border-slate-700 pt-2 font-bold text-slate-800 dark:text-white">
              <span>Total</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
          </div>
          <button onClick={() => navigate('/checkout')} className="btn-primary mt-6 w-full">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Cart;
