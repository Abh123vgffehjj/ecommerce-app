import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import toast from 'react-hot-toast';
import * as cartService from '../services/cartService';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { user } = useAuth();
  const [cart, setCart] = useState({ products: [] });
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!user) {
      setCart({ products: [] });
      return;
    }
    setLoading(true);
    try {
      const { data } = await cartService.getCart();
      setCart(data);
    } catch {
      // Silently ignore - cart will simply appear empty
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addItem = async (productId, quantity = 1) => {
    try {
      const { data } = await cartService.addToCart(productId, quantity);
      setCart(data);
      toast.success('Added to cart');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not add to cart');
      throw err;
    }
  };

  const updateItem = async (productId, quantity) => {
    try {
      const { data } = await cartService.updateCartItem(productId, quantity);
      setCart(data);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not update cart');
    }
  };

  const removeItem = async (productId) => {
    try {
      const { data } = await cartService.removeFromCart(productId);
      setCart(data);
      toast.success('Item removed');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not remove item');
    }
  };

  const clear = async () => {
    try {
      await cartService.clearCart();
      setCart({ products: [] });
    } catch {
      // no-op
    }
  };

  const itemCount = cart.products?.reduce((sum, p) => sum + p.quantity, 0) || 0;
  const subtotal = cart.products?.reduce((sum, p) => sum + p.price * p.quantity, 0) || 0;

  return (
    <CartContext.Provider
      value={{ cart, loading, itemCount, subtotal, fetchCart, addItem, updateItem, removeItem, clear }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};
