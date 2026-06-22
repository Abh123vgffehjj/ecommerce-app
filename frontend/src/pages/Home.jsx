import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Truck, RotateCcw, ArrowRight } from 'lucide-react';
import * as productService from '../services/productService';
import ProductCard from '../components/ProductCard';
import LoadingSpinner from '../components/LoadingSpinner';

const Home = () => {
  const [featured, setFeatured] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    productService
      .getProducts({ limit: 8, sort: '-rating' })
      .then((res) => setFeatured(res.data))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-brand-700 via-brand-600 to-brand-800 text-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-2 md:py-24 lg:px-8">
          <div className="flex flex-col justify-center">
            <span className="mb-3 inline-flex w-fit items-center rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase tracking-wide">
              New season arrivals
            </span>
            <h1 className="font-display text-4xl font-extrabold leading-tight sm:text-5xl">
              Everything you need, <br /> delivered with ease.
            </h1>
            <p className="mt-4 max-w-md text-brand-50/90">
              Discover curated electronics, fashion, home goods and more — all in one
              fast, secure storefront.
            </p>
            <div className="mt-6 flex gap-3">
              <Link to="/products" className="btn-accent">
                Shop Now <ArrowRight size={16} />
              </Link>
              <Link to="/register" className="btn-outline border-white/40 bg-white/10 text-white hover:bg-white/20">
                Create Account
              </Link>
            </div>
          </div>
          <div className="hidden items-center justify-center md:flex">
            <img
              src="https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600"
              alt="Featured products showcase"
              className="max-h-80 rounded-2xl object-cover shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* Trust badges */}
      <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid gap-6 sm:grid-cols-3">
          {[
            { icon: Truck, title: 'Fast Shipping', desc: 'Get your orders delivered quickly and reliably.' },
            { icon: ShieldCheck, title: 'Secure Payments', desc: 'Your transactions are encrypted and protected.' },
            { icon: RotateCcw, title: 'Easy Returns', desc: '30-day hassle-free return policy on all items.' },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card flex items-start gap-3 p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-brand-50 text-brand-700 dark:bg-brand-900/30 dark:text-brand-300">
                <Icon size={20} />
              </span>
              <div>
                <h3 className="font-display text-sm font-semibold text-slate-800 dark:text-white">{title}</h3>
                <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Featured products */}
      <section className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="font-display text-2xl font-bold text-slate-800 dark:text-white">Top Rated Products</h2>
          <Link to="/products" className="flex items-center gap-1 text-sm font-semibold text-brand-600 hover:underline">
            View all <ArrowRight size={14} />
          </Link>
        </div>

        {loading ? (
          <LoadingSpinner />
        ) : (
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
            {featured.map((p) => (
              <ProductCard key={p._id} product={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Home;
