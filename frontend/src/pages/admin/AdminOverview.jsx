import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Users, Package, ClipboardList, DollarSign } from 'lucide-react';
import * as analyticsService from '../../services/analyticsService';
import LoadingSpinner from '../../components/LoadingSpinner';

const StatCard = ({ icon: Icon, label, value, color }) => (
  <div className="card flex items-center gap-4 p-5">
    <span className={`grid h-12 w-12 place-items-center rounded-xl ${color}`}>
      <Icon size={20} className="text-white" />
    </span>
    <div>
      <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
      <p className="font-display text-xl font-bold text-slate-800 dark:text-white">{value}</p>
    </div>
  </div>
);

const AdminOverview = () => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsService
      .getAnalyticsSummary()
      .then((res) => setSummary(res.data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={DollarSign} label="Total Revenue" value={`$${summary?.revenue?.toFixed(2) || '0.00'}`} color="bg-emerald-500" />
        <StatCard icon={ClipboardList} label="Total Orders" value={summary?.totalOrders || 0} color="bg-brand-600" />
        <StatCard icon={Package} label="Total Products" value={summary?.totalProducts || 0} color="bg-accent-500" />
        <StatCard icon={Users} label="Total Users" value={summary?.totalUsers || 0} color="bg-indigo-500" />
      </div>

      <div className="card p-6">
        <h2 className="font-display text-lg font-bold text-slate-800 dark:text-white">Quick Actions</h2>
        <div className="mt-4 flex flex-wrap gap-3">
          <Link to="/admin/products" className="btn-primary">Manage Products</Link>
          <Link to="/admin/orders" className="btn-outline">View Orders</Link>
          <Link to="/admin/users" className="btn-outline">View Users</Link>
          <Link to="/admin/analytics" className="btn-outline">Full Analytics</Link>
        </div>
      </div>

      {summary?.topProducts?.length > 0 && (
        <div className="card p-6">
          <h2 className="font-display text-lg font-bold text-slate-800 dark:text-white">Top Selling Products</h2>
          <ul className="mt-4 space-y-2">
            {summary.topProducts.map((p, idx) => (
              <li key={p._id} className="flex items-center justify-between text-sm">
                <span className="text-slate-600 dark:text-slate-300">{idx + 1}. {p.title}</span>
                <span className="font-semibold text-slate-800 dark:text-white">{p.totalSold} sold</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default AdminOverview;
