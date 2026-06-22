import { Link } from 'react-router-dom';
import { Github, Mail, ShoppingBag } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="mt-16 border-t border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-brand-600 font-display text-sm font-bold text-white">S</span>
            <span className="font-display text-lg font-bold text-slate-800 dark:text-white">ShopEase</span>
          </div>
          <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">
            A modern full-stack e-commerce demo built with the MERN stack.
          </p>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-slate-800 dark:text-white">Shop</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-500 dark:text-slate-400">
            <li><Link to="/products" className="hover:text-brand-600">All Products</Link></li>
            <li><Link to="/cart" className="hover:text-brand-600">Cart</Link></li>
            <li><Link to="/orders" className="hover:text-brand-600">Order History</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-slate-800 dark:text-white">Account</h4>
          <ul className="mt-3 space-y-2 text-sm text-slate-500 dark:text-slate-400">
            <li><Link to="/login" className="hover:text-brand-600">Login</Link></li>
            <li><Link to="/register" className="hover:text-brand-600">Register</Link></li>
            <li><Link to="/wishlist" className="hover:text-brand-600">Wishlist</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-semibold text-slate-800 dark:text-white">Connect</h4>
          <div className="mt-3 flex gap-3 text-slate-500 dark:text-slate-400">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-brand-600"><Github size={18} /></a>
            <a href="mailto:support@shopease.com" className="hover:text-brand-600"><Mail size={18} /></a>
            <ShoppingBag size={18} />
          </div>
        </div>
      </div>

      <div className="border-t border-slate-200 dark:border-slate-700 py-4 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} ShopEase. Built for educational & portfolio purposes.
      </div>
    </footer>
  );
};

export default Footer;
