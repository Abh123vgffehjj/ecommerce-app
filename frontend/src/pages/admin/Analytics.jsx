import { useEffect, useState } from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Line, Pie } from 'react-chartjs-2';
import toast from 'react-hot-toast';
import * as analyticsService from '../../services/analyticsService';
import LoadingSpinner from '../../components/LoadingSpinner';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, BarElement, ArcElement, Title, Tooltip, Legend);

const Analytics = () => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    analyticsService
      .getAnalyticsSummary()
      .then((res) => setSummary(res.data))
      .catch(() => toast.error('Failed to load analytics'))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner />;
  if (!summary) return null;

  const salesLineData = {
    labels: summary.salesByDay.map((d) => d._id),
    datasets: [
      {
        label: 'Revenue ($)',
        data: summary.salesByDay.map((d) => d.total),
        borderColor: '#0f766e',
        backgroundColor: 'rgba(15, 118, 110, 0.15)',
        fill: true,
        tension: 0.35,
      },
    ],
  };

  const statusPieData = {
    labels: summary.ordersByStatus.map((s) => s._id),
    datasets: [
      {
        data: summary.ordersByStatus.map((s) => s.count),
        backgroundColor: ['#fbbf24', '#60a5fa', '#818cf8', '#34d399', '#f87171'],
      },
    ],
  };

  return (
    <div className="space-y-6">
      <h2 className="font-display text-lg font-bold text-slate-800 dark:text-white">Analytics</h2>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="card p-6">
          <h3 className="mb-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Revenue (Last 14 Days)</h3>
          {summary.salesByDay.length > 0 ? (
            <Line data={salesLineData} options={{ responsive: true, plugins: { legend: { display: false } } }} />
          ) : (
            <p className="text-sm text-slate-400">No sales data yet for this period.</p>
          )}
        </div>

        <div className="card p-6">
          <h3 className="mb-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Orders by Status</h3>
          {summary.ordersByStatus.length > 0 ? (
            <Pie data={statusPieData} options={{ responsive: true }} />
          ) : (
            <p className="text-sm text-slate-400">No orders yet.</p>
          )}
        </div>
      </div>

      <div className="card p-6">
        <h3 className="mb-4 text-sm font-semibold text-slate-600 dark:text-slate-300">Top Selling Products</h3>
        <ul className="space-y-2">
          {summary.topProducts.map((p, idx) => (
            <li key={p._id} className="flex items-center justify-between rounded-lg bg-slate-50 dark:bg-slate-700/40 px-4 py-2 text-sm">
              <span className="text-slate-700 dark:text-slate-200">{idx + 1}. {p.title}</span>
              <span className="font-semibold text-slate-800 dark:text-white">{p.totalSold} units sold</span>
            </li>
          ))}
          {summary.topProducts.length === 0 && <p className="text-sm text-slate-400">No sales recorded yet.</p>}
        </ul>
      </div>
    </div>
  );
};

export default Analytics;
