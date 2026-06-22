import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingCart, Menu, X, Sun, Moon, User, LogOut, LayoutDashboard, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useTheme } from '../context/ThemeContext';
import SearchBar from './SearchBar';

const Navbar = () => {
  const { user, logout, isAdmin } = useAuth();
  const { itemCount } = useCart();
  const { theme, toggleTheme } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate('/');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 dark:border-slate-700 bg-white/90 dark:bg-slate-900/90 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-brand-600 font-display text-lg font-bold text-white">
            S
          </span>
          <span className="font-display text-xl font-bold text-slate-800 dark:text-white">
            Shop<span className="text-brand-600">Ease</span>
          </span>
        </Link>

        <div className="hidden flex-1 md:block">
          <SearchBar />
        </div>

        <nav className="hidden items-center gap-1 md:flex">
          <Link to="/products" className="rounded-lg px-3 py-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
            Shop
          </Link>

          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            className="rounded-lg p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
          >
            {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
          </button>

          {user && (
            <Link to="/wishlist" className="rounded-lg p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
              <Heart size={18} />
            </Link>
          )}

          <Link to="/cart" className="relative rounded-lg p-2 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800">
            <ShoppingCart size={18} />
            {itemCount > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 w-5 place-items-center rounded-full bg-accent-500 text-[10px] font-bold text-white">
                {itemCount}
              </span>
            )}
          </Link>

          {!user ? (
            <div className="ml-2 flex items-center gap-2">
              <Link to="/login" className="btn-outline px-3 py-2">Log in</Link>
              <Link to="/register" className="btn-primary px-3 py-2">Sign up</Link>
            </div>
          ) : (
            <div className="group relative ml-2">
              <button className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800">
                <User size={16} />
                {user.name.split(' ')[0]}
              </button>
              <div className="invisible absolute right-0 mt-1 w-48 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 py-1 opacity-0 shadow-lg transition group-hover:visible group-hover:opacity-100">
                <Link to="/orders" className="block px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700">
                  My Orders
                </Link>
                {isAdmin && (
                  <Link to="/admin" className="flex items-center gap-2 px-4 py-2 text-sm text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700">
                    <LayoutDashboard size={14} /> Admin Dashboard
                  </Link>
                )}
                <button
                  onClick={handleLogout}
                  className="flex w-full items-center gap-2 px-4 py-2 text-left text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                >
                  <LogOut size={14} /> Logout
                </button>
              </div>
            </div>
          )}
        </nav>

        <button
          className="ml-auto rounded-lg p-2 text-slate-700 dark:text-slate-200 md:hidden"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {menuOpen && (
        <div className="border-t border-slate-200 dark:border-slate-700 px-4 py-4 md:hidden">
          <SearchBar onSearch={() => setMenuOpen(false)} />
          <div className="mt-4 flex flex-col gap-2">
            <Link to="/products" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800">Shop</Link>
            <Link to="/cart" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800">Cart ({itemCount})</Link>
            {user && <Link to="/wishlist" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800">Wishlist</Link>}
            {user && <Link to="/orders" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800">My Orders</Link>}
            {isAdmin && <Link to="/admin" onClick={() => setMenuOpen(false)} className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800">Admin Dashboard</Link>}
            <button onClick={toggleTheme} className="rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-slate-100 dark:hover:bg-slate-800">
              Switch to {theme === 'light' ? 'Dark' : 'Light'} mode
            </button>
            {!user ? (
              <div className="mt-2 flex gap-2">
                <Link to="/login" onClick={() => setMenuOpen(false)} className="btn-outline flex-1">Log in</Link>
                <Link to="/register" onClick={() => setMenuOpen(false)} className="btn-primary flex-1">Sign up</Link>
              </div>
            ) : (
              <button onClick={handleLogout} className="mt-2 rounded-lg bg-red-50 px-3 py-2 text-left text-sm font-medium text-red-600 dark:bg-red-900/20">
                Logout
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
