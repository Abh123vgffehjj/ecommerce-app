import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { PackageX, ChevronDown, ChevronUp } from 'lucide-react';
import * as orderService from '../services/orderService';
import LoadingSpinner from '../components/LoadingSpinner';
import EmptyState from '../components/EmptyState';
import ErrorState from '../components/ErrorState';
import StatusBadge from '../components/StatusBadge';
import Pagination from '../components/Pagination';

const STATUS_STEPS = ['Pending', 'Processing', 'Shipped', 'Delivered'];

const OrderTimeline = ({ status }) => {
  const currentIndex = STATUS_STEPS.indexOf(status);
  if (status === 'Cancelled') {
    return <p className="mt-3 text-sm font-semibold text-red-500">This order was cancelled.</p>;
  }
  return (
    <div className="mt-4 flex items-center">
      {STATUS_STEPS.map((step, idx) => (
        <div key={step} className="flex flex-1 items-center last:flex-none">
          <div className="flex flex-col items-center">
            <div
              className={`grid h-6 w-6 place-items-center rounded-full text-[10px] font-bold ${
                idx <= currentIndex ? 'bg-brand-600 text-white' : 'bg-slate-200 dark:bg-slate-700 text-slate-500'
              }`}
            >
              {idx + 1}
            </div>
            <span className="mt-1 text-[11px] text-slate-500 dark:text-slate-400">{step}</span>
          </div>
          {idx < STATUS_STEPS.length - 1 && (
            <div className={`mx-1 h-0.5 flex-1 ${idx < currentIndex ? 'bg-brand-600' : 'bg-slate-200 dark:bg-slate-700'}`} />
          )}
        </div>
      ))}
    </div>
  );
};

const MyOrders = () => {
  const [orders, setOrders] = useState([]);
  const [meta, setMeta] = useState({ page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [expanded, setExpanded] = useState(null);

  const fetchOrders = async (page = 1) => {
    setLoading(true);
    setError(null);
    try {
      const res = await orderService.getMyOrders({ page, limit: 8 });
      setOrders(res.data);
      setMeta({ page: res.page, pages: res.pages });
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  if (loading) return <LoadingSpinner fullScreen />;
  if (error) return <div className="mx-auto max-w-3xl px-4 py-12"><ErrorState message={error} onRetry={() => fetchOrders()} /></div>;

  if (orders.length === 0) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16">
        <EmptyState
          icon={PackageX}
          title="No orders yet"
          description="When you place an order, it will show up here."
          action={<Link to="/products" className="btn-primary">Start Shopping</Link>}
        />
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <h1 className="font-display text-2xl font-bold text-slate-800 dark:text-white">My Orders</h1>

      <div className="mt-6 space-y-4">
        {orders.map((order) => (
          <div key={order._id} className="card p-5">
            <button
              onClick={() => setExpanded(expanded === order._id ? null : order._id)}
              className="flex w-full items-center justify-between text-left"
            >
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Order #{order._id.slice(-8).toUpperCase()}</p>
                <p className="text-xs text-slate-400">{new Date(order.createdAt).toLocaleDateString()}</p>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={order.orderStatus} />
                <span className="font-display font-bold text-slate-800 dark:text-white">${order.totalAmount.toFixed(2)}</span>
                {expanded === order._id ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </div>
            </button>

            {expanded === order._id && (
              <div className="mt-4 border-t border-slate-200 dark:border-slate-700 pt-4">
                <OrderTimeline status={order.orderStatus} />

                <div className="mt-5 space-y-2">
                  {order.products.map((item) => (
                    <div key={item.product} className="flex items-center gap-3 text-sm">
                      <img src={item.image} alt={item.title} className="h-10 w-10 rounded object-cover" />
                      <span className="flex-1 text-slate-700 dark:text-slate-200">{item.title}</span>
                      <span className="text-slate-500 dark:text-slate-400">x{item.quantity}</span>
                      <span className="font-semibold text-slate-800 dark:text-white">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-4 text-sm text-slate-500 dark:text-slate-400">
                  Shipping to: {order.shippingAddress.fullName}, {order.shippingAddress.address}, {order.shippingAddress.city}, {order.shippingAddress.country}
                </div>
                <div className="mt-1 text-sm">
                  Payment: <StatusBadge status={order.paymentStatus} /> via {order.paymentMethod}
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <Pagination page={meta.page} pages={meta.pages} onPageChange={fetchOrders} />
    </div>
  );
};

export default MyOrders;
