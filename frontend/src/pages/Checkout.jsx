import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useCart } from '../context/CartContext';
import * as orderService from '../services/orderService';

const Checkout = () => {
  const { cart, subtotal, fetchCart } = useCart();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    fullName: '',
    address: '',
    city: '',
    postalCode: '',
    country: '',
    phone: '',
  });
  const [paymentMethod, setPaymentMethod] = useState('COD');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await orderService.placeOrder({ shippingAddress: form, paymentMethod });
      toast.success('Order placed successfully!');
      await fetchCart();
      navigate('/orders', { state: { newOrderId: res.data._id } });
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not place order');
    } finally {
      setLoading(false);
    }
  };

  if (!cart.products || cart.products.length === 0) {
    return (
      <div className="mx-auto max-w-xl px-4 py-16 text-center">
        <p className="text-slate-500 dark:text-slate-400">Your cart is empty. Add items before checking out.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Checkout</h1>

      <div className="mt-6 grid gap-8 lg:grid-cols-3">
        <form onSubmit={handleSubmit} className="card space-y-4 p-6 lg:col-span-2">
          <h2 className="font-display text-lg font-bold text-slate-800 dark:text-white">Shipping Address</h2>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">Full Name</label>
              <input name="fullName" required value={form.fullName} onChange={handleChange} className="input-field" />
            </div>
            <div className="sm:col-span-2">
              <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">Address</label>
              <input name="address" required value={form.address} onChange={handleChange} className="input-field" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">City</label>
              <input name="city" required value={form.city} onChange={handleChange} className="input-field" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">Postal Code</label>
              <input name="postalCode" required value={form.postalCode} onChange={handleChange} className="input-field" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">Country</label>
              <input name="country" required value={form.country} onChange={handleChange} className="input-field" />
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-slate-700 dark:text-slate-300">Phone</label>
              <input name="phone" required value={form.phone} onChange={handleChange} className="input-field" />
            </div>
          </div>

          <h2 className="pt-2 font-display text-lg font-bold text-slate-800 dark:text-white">Payment Method</h2>
          <div className="flex gap-3">
            {['COD', 'Card', 'PayPal'].map((method) => (
              <button
                type="button"
                key={method}
                onClick={() => setPaymentMethod(method)}
                className={`rounded-lg border px-4 py-2 text-sm font-medium ${
                  paymentMethod === method
                    ? 'border-brand-600 bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300'
                    : 'border-slate-300 dark:border-slate-600 text-slate-600 dark:text-slate-300'
                }`}
              >
                {method === 'COD' ? 'Cash on Delivery' : method}
              </button>
            ))}
          </div>

          <button type="submit" disabled={loading} className="btn-primary w-full">
            {loading ? 'Placing order...' : `Place Order - $${subtotal.toFixed(2)}`}
          </button>
        </form>

        <div className="card h-fit p-6">
          <h2 className="font-display text-lg font-bold text-slate-800 dark:text-white">Order Items</h2>
          <div className="mt-4 space-y-3">
            {cart.products.map((item) => (
              <div key={item.product._id} className="flex items-center gap-3 text-sm">
                <img src={item.product.image} alt={item.product.title} className="h-12 w-12 rounded object-cover" />
                <div className="flex-1">
                  <p className="font-medium text-slate-800 dark:text-white line-clamp-1">{item.product.title}</p>
                  <p className="text-slate-500 dark:text-slate-400">Qty: {item.quantity}</p>
                </div>
                <span className="font-semibold text-slate-800 dark:text-white">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="flex justify-between border-t border-slate-200 dark:border-slate-700 pt-3 font-bold text-slate-800 dark:text-white">
              <span>Total</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
