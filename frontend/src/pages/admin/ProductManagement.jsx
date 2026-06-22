import { useEffect, useState, useCallback } from 'react';
import toast from 'react-hot-toast';
import { Plus, Pencil, Trash2, X } from 'lucide-react';
import * as productService from '../../services/productService';
import LoadingSpinner from '../../components/LoadingSpinner';
import EmptyState from '../../components/EmptyState';
import Pagination from '../../components/Pagination';

const EMPTY_FORM = { title: '', description: '', category: '', price: '', stock: '', brand: '', image: '' };

const ProductFormModal = ({ initial, onClose, onSaved }) => {
  const [form, setForm] = useState(initial || EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, price: Number(form.price), stock: Number(form.stock) };
      if (initial?._id) {
        await productService.updateProduct(initial._id, payload);
        toast.success('Product updated');
      } else {
        await productService.createProduct(payload);
        toast.success('Product created');
      }
      onSaved();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not save product');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="card w-full max-w-lg p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-lg font-bold text-slate-800 dark:text-white">
            {initial?._id ? 'Edit Product' : 'Add Product'}
          </h2>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600"><X size={20} /></button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[70vh] space-y-3 overflow-y-auto pr-1">
          <input name="title" required placeholder="Title" value={form.title} onChange={handleChange} className="input-field" />
          <textarea name="description" required placeholder="Description" value={form.description} onChange={handleChange} className="input-field" rows={3} />
          <div className="grid grid-cols-2 gap-3">
            <input name="category" required placeholder="Category" value={form.category} onChange={handleChange} className="input-field" />
            <input name="brand" placeholder="Brand" value={form.brand} onChange={handleChange} className="input-field" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <input name="price" type="number" min="0" step="0.01" required placeholder="Price" value={form.price} onChange={handleChange} className="input-field" />
            <input name="stock" type="number" min="0" required placeholder="Stock" value={form.stock} onChange={handleChange} className="input-field" />
          </div>
          <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} className="input-field" />
          <button type="submit" disabled={saving} className="btn-primary w-full">
            {saving ? 'Saving...' : 'Save Product'}
          </button>
        </form>
      </div>
    </div>
  );
};

const ProductManagement = () => {
  const [products, setProducts] = useState([]);
  const [meta, setMeta] = useState({ page: 1, pages: 1 });
  const [loading, setLoading] = useState(true);
  const [modalProduct, setModalProduct] = useState(undefined); // undefined = closed, null = create, object = edit

  const fetchProducts = useCallback(async (page = 1) => {
    setLoading(true);
    try {
      const res = await productService.getProducts({ page, limit: 10 });
      setProducts(res.data);
      setMeta({ page: res.page, pages: res.pages });
    } catch {
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return;
    try {
      await productService.deleteProduct(id);
      toast.success('Product deleted');
      fetchProducts(meta.page);
    } catch (err) {
      toast.error(err.response?.data?.message || 'Could not delete product');
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-lg font-bold text-slate-800 dark:text-white">Products</h2>
        <button onClick={() => setModalProduct(null)} className="btn-primary">
          <Plus size={16} /> Add Product
        </button>
      </div>

      {loading ? (
        <LoadingSpinner />
      ) : products.length === 0 ? (
        <EmptyState title="No products yet" description="Add your first product to get started." />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-slate-200 dark:border-slate-700 text-slate-500 dark:text-slate-400">
              <tr>
                <th className="px-4 py-3">Product</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Price</th>
                <th className="px-4 py-3">Stock</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
              {products.map((p) => (
                <tr key={p._id}>
                  <td className="flex items-center gap-3 px-4 py-3">
                    <img src={p.image} alt={p.title} className="h-10 w-10 rounded object-cover" />
                    <span className="line-clamp-1 font-medium text-slate-700 dark:text-slate-200">{p.title}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">{p.category}</td>
                  <td className="px-4 py-3 text-slate-600 dark:text-slate-300">${p.price.toFixed(2)}</td>
                  <td className="px-4 py-3">
                    <span className={p.stock < 5 ? 'font-semibold text-red-500' : 'text-slate-600 dark:text-slate-300'}>
                      {p.stock}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button onClick={() => setModalProduct(p)} className="mr-2 rounded-lg p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700">
                      <Pencil size={15} />
                    </button>
                    <button onClick={() => handleDelete(p._id)} className="rounded-lg p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20">
                      <Trash2 size={15} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <Pagination page={meta.page} pages={meta.pages} onPageChange={fetchProducts} />

      {modalProduct !== undefined && (
        <ProductFormModal
          initial={modalProduct}
          onClose={() => setModalProduct(undefined)}
          onSaved={() => {
            setModalProduct(undefined);
            fetchProducts(meta.page);
          }}
        />
      )}
    </div>
  );
};

export default ProductManagement;
