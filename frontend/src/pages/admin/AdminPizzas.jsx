import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiEdit2, FiTrash2, FiToggleLeft, FiToggleRight, FiX, FiSave } from 'react-icons/fi';
import { pizzaAPI } from '../../services/api';
import toast from 'react-hot-toast';

const CATEGORIES = ['Veg', 'Non-Veg', 'Specialty'];

const EMPTY_FORM = {
  name: '', description: '', price: '', category: 'Veg', imageUrl: '', isAvailable: true,
};

const AdminPizzas = () => {
  const [pizzas, setPizzas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editPizza, setEditPizza] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);

  const fetchPizzas = async () => {
    try {
      const { data } = await pizzaAPI.getAll({ available: 'all' });
      setPizzas(data.data);
    } catch {
      toast.error('Failed to load pizzas');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchPizzas(); }, []);

  const openCreate = () => {
    setEditPizza(null);
    setForm(EMPTY_FORM);
    setErrors({});
    setShowModal(true);
  };

  const openEdit = (pizza) => {
    setEditPizza(pizza);
    setForm({
      name: pizza.name,
      description: pizza.description,
      price: pizza.price,
      category: pizza.category,
      imageUrl: pizza.imageUrl,
      isAvailable: pizza.isAvailable,
    });
    setErrors({});
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditPizza(null);
    setForm(EMPTY_FORM);
    setErrors({});
  };

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Name is required';
    if (!form.description.trim()) errs.description = 'Description is required';
    if (!form.price || isNaN(form.price) || Number(form.price) < 0) errs.price = 'Valid price is required';
    if (!form.category) errs.category = 'Category is required';
    if (!form.imageUrl.trim()) errs.imageUrl = 'Image URL is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSaving(true);
    try {
      const payload = { ...form, price: Number(form.price) };
      if (editPizza) {
        await pizzaAPI.update(editPizza._id, payload);
        toast.success('Pizza updated successfully!');
      } else {
        await pizzaAPI.create(payload);
        toast.success('Pizza created successfully! 🍕');
      }
      closeModal();
      fetchPizzas();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const handleToggleAvailability = async (pizza) => {
    try {
      await pizzaAPI.update(pizza._id, { isAvailable: !pizza.isAvailable });
      toast.success(`${pizza.name} is now ${!pizza.isAvailable ? 'available' : 'unavailable'}`);
      fetchPizzas();
    } catch {
      toast.error('Failed to update availability');
    }
  };

  const handleDelete = async (pizza) => {
    if (!window.confirm(`Delete "${pizza.name}"? This action cannot be undone.`)) return;
    setDeletingId(pizza._id);
    try {
      await pizzaAPI.delete(pizza._id);
      toast.success('Pizza deleted');
      fetchPizzas();
    } catch {
      toast.error('Failed to delete pizza');
    } finally {
      setDeletingId(null);
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm((f) => ({ ...f, [name]: type === 'checkbox' ? checked : value }));
    if (errors[name]) setErrors((errs) => ({ ...errs, [name]: '' }));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="container-main">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="section-title">Pizza Catalogue</h1>
            <p className="text-gray-500 mt-1">{pizzas.length} pizzas in catalogue</p>
          </div>
          <button onClick={openCreate} className="btn-primary flex items-center gap-2">
            <FiPlus size={18} /> Add Pizza
          </button>
        </div>

        {/* Table */}
        {loading ? (
          <div className="card p-6 space-y-3">
            {Array(5).fill(0).map((_, i) => (
              <div key={i} className="skeleton h-16 rounded-xl" />
            ))}
          </div>
        ) : pizzas.length === 0 ? (
          <div className="card p-16 text-center">
            <div className="text-5xl mb-4">🍕</div>
            <h3 className="text-xl font-semibold text-gray-700 mb-2">No pizzas yet</h3>
            <p className="text-gray-500 mb-6">Add your first pizza to get started</p>
            <button onClick={openCreate} className="btn-primary inline-flex items-center gap-2">
              <FiPlus /> Add First Pizza
            </button>
          </div>
        ) : (
          <div className="card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-50 border-b border-gray-100">
                  <tr>
                    {['Pizza', 'Category', 'Price', 'Available', 'Rating', 'Actions'].map((h) => (
                      <th key={h} className="text-left px-5 py-4 text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {pizzas.map((pizza) => (
                    <motion.tr
                      key={pizza._id}
                      layout
                      className="hover:bg-orange-50/40 transition-colors"
                    >
                      {/* Pizza info */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl overflow-hidden bg-orange-50 flex-shrink-0">
                            <img
                              src={pizza.imageUrl}
                              alt={pizza.name}
                              className="w-full h-full object-cover"
                              onError={(e) => { e.target.style.display = 'none'; }}
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-dark truncate max-w-[180px]">{pizza.name}</p>
                            <p className="text-xs text-gray-400 truncate max-w-[180px]">{pizza.description}</p>
                          </div>
                        </div>
                      </td>

                      {/* Category */}
                      <td className="px-5 py-4">
                        <span className={`badge text-xs ${
                          pizza.category === 'Veg' ? 'bg-green-100 text-green-700' :
                          pizza.category === 'Non-Veg' ? 'bg-red-100 text-red-700' :
                          'bg-purple-100 text-purple-700'
                        }`}>
                          {pizza.category}
                        </span>
                      </td>

                      {/* Price */}
                      <td className="px-5 py-4 font-bold text-primary-500">₹{pizza.price}</td>

                      {/* Available Toggle */}
                      <td className="px-5 py-4">
                        <button
                          onClick={() => handleToggleAvailability(pizza)}
                          className={`flex items-center gap-1.5 text-xs font-semibold transition-colors ${
                            pizza.isAvailable ? 'text-green-600 hover:text-green-800' : 'text-gray-400 hover:text-gray-600'
                          }`}
                        >
                          {pizza.isAvailable
                            ? <FiToggleRight size={22} className="text-green-500" />
                            : <FiToggleLeft size={22} />
                          }
                          {pizza.isAvailable ? 'Live' : 'Hidden'}
                        </button>
                      </td>

                      {/* Rating */}
                      <td className="px-5 py-4">
                        <span className="text-yellow-500">⭐</span>
                        <span className="ml-1 text-gray-700 font-medium">{pizza.ratings?.toFixed(1)}</span>
                      </td>

                      {/* Actions */}
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => openEdit(pizza)}
                            className="p-2 rounded-lg text-blue-500 hover:bg-blue-50 transition-colors"
                            title="Edit"
                          >
                            <FiEdit2 size={15} />
                          </button>
                          <button
                            onClick={() => handleDelete(pizza)}
                            disabled={deletingId === pizza._id}
                            className="p-2 rounded-lg text-red-500 hover:bg-red-50 transition-colors disabled:opacity-50"
                            title="Delete"
                          >
                            {deletingId === pizza._id
                              ? <div className="w-3.5 h-3.5 border border-red-400 border-t-transparent rounded-full animate-spin" />
                              : <FiTrash2 size={15} />
                            }
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* ── Create / Edit Modal ────────────────────────────────────────────── */}
      <AnimatePresence>
        {showModal && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50"
              onClick={closeModal}
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
                {/* Modal Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                  <h2 className="font-display font-bold text-xl">
                    {editPizza ? '✏️ Edit Pizza' : '🍕 Add New Pizza'}
                  </h2>
                  <button onClick={closeModal} className="p-2 rounded-xl hover:bg-gray-100 transition-colors">
                    <FiX size={20} />
                  </button>
                </div>

                {/* Modal Body */}
                <form onSubmit={handleSubmit} className="p-6 space-y-5">
                  {/* Name */}
                  <div>
                    <label className="label">Pizza Name *</label>
                    <input
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="e.g. Margherita Classic"
                      className={`input-field ${errors.name ? 'input-error' : ''}`}
                    />
                    {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
                  </div>

                  {/* Description */}
                  <div>
                    <label className="label">Description *</label>
                    <textarea
                      name="description"
                      value={form.description}
                      onChange={handleChange}
                      rows={3}
                      placeholder="Describe the pizza ingredients and flavour..."
                      className={`input-field resize-none ${errors.description ? 'input-error' : ''}`}
                    />
                    {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description}</p>}
                  </div>

                  {/* Price + Category */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="label">Price (₹) *</label>
                      <input
                        name="price"
                        type="number"
                        min="0"
                        value={form.price}
                        onChange={handleChange}
                        placeholder="299"
                        className={`input-field ${errors.price ? 'input-error' : ''}`}
                      />
                      {errors.price && <p className="text-red-500 text-xs mt-1">{errors.price}</p>}
                    </div>
                    <div>
                      <label className="label">Category *</label>
                      <select
                        name="category"
                        value={form.category}
                        onChange={handleChange}
                        className={`input-field bg-white ${errors.category ? 'input-error' : ''}`}
                      >
                        {CATEGORIES.map((c) => (
                          <option key={c} value={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Image URL */}
                  <div>
                    <label className="label">Image URL *</label>
                    <input
                      name="imageUrl"
                      value={form.imageUrl}
                      onChange={handleChange}
                      placeholder="https://example.com/pizza.jpg"
                      className={`input-field ${errors.imageUrl ? 'input-error' : ''}`}
                    />
                    {errors.imageUrl && <p className="text-red-500 text-xs mt-1">{errors.imageUrl}</p>}
                    {/* Preview */}
                    {form.imageUrl && (
                      <div className="mt-2 w-20 h-20 rounded-xl overflow-hidden bg-orange-50">
                        <img
                          src={form.imageUrl}
                          alt="Preview"
                          className="w-full h-full object-cover"
                          onError={(e) => { e.target.style.display = 'none'; }}
                        />
                      </div>
                    )}
                  </div>

                  {/* Availability Toggle */}
                  <div className="flex items-center justify-between bg-gray-50 rounded-2xl p-4">
                    <div>
                      <p className="font-medium text-gray-800">Available on Menu</p>
                      <p className="text-xs text-gray-500">Customers can see and order this pizza</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        name="isAvailable"
                        checked={form.isAvailable}
                        onChange={handleChange}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:ring-2 peer-focus:ring-primary-300 rounded-full peer peer-checked:bg-primary-500 transition-colors after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:after:translate-x-5" />
                    </label>
                  </div>

                  {/* Buttons */}
                  <div className="flex gap-3 pt-2">
                    <button type="button" onClick={closeModal} className="btn-outline flex-1">
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={saving}
                      className="btn-primary flex-1 flex items-center justify-center gap-2"
                    >
                      {saving ? (
                        <><div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" /> Saving...</>
                      ) : (
                        <><FiSave size={16} /> {editPizza ? 'Save Changes' : 'Create Pizza'}</>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminPizzas;
