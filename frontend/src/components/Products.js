import React, { useState, useEffect } from 'react';
import { getProducts, createProduct, updateProduct, deleteProduct } from '../api';

function Products() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({ name: '', sku: '', price: '', quantity: '' });
  const [editing, setEditing] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => { fetchProducts(); }, []);

  const fetchProducts = () => {
    getProducts().then(res => setProducts(res.data)).catch(() => setError('Failed to load products'));
  };

  const handleSubmit = () => {
    setMessage(''); setError('');
    const data = { ...form, price: parseFloat(form.price), quantity: parseInt(form.quantity) };
    if (editing) {
      updateProduct(editing, data)
        .then(() => { setMessage('Product updated!'); setEditing(null); setForm({ name: '', sku: '', price: '', quantity: '' }); fetchProducts(); })
        .catch(err => setError(err.response?.data?.detail || 'Error updating product'));
    } else {
      createProduct(data)
        .then(() => { setMessage('Product created!'); setForm({ name: '', sku: '', price: '', quantity: '' }); fetchProducts(); })
        .catch(err => setError(err.response?.data?.detail || 'Error creating product'));
    }
  };

  const handleEdit = (p) => {
    setEditing(p.id);
    setForm({ name: p.name, sku: p.sku, price: p.price, quantity: p.quantity });
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this product?')) {
      deleteProduct(id).then(() => { setMessage('Product deleted!'); fetchProducts(); })
        .catch(() => setError('Error deleting product'));
    }
  };

  return (
    <div>
      <h2 className="page-title">Products</h2>
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}
      <div className="card">
        <h3 style={{marginBottom: '1rem'}}>{editing ? 'Edit Product' : 'Add Product'}</h3>
        <div className="form-group">
          <label>Name</label>
          <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Product name" />
        </div>
        <div className="form-group">
          <label>SKU</label>
          <input value={form.sku} onChange={e => setForm({...form, sku: e.target.value})} placeholder="Unique SKU code" />
        </div>
        <div className="form-group">
          <label>Price</label>
          <input type="number" value={form.price} onChange={e => setForm({...form, price: e.target.value})} placeholder="Price" />
        </div>
        <div className="form-group">
          <label>Quantity</label>
          <input type="number" value={form.quantity} onChange={e => setForm({...form, quantity: e.target.value})} placeholder="Quantity in stock" />
        </div>
        <button className="btn btn-primary" onClick={handleSubmit}>{editing ? 'Update' : 'Add Product'}</button>
        {editing && <button className="btn" onClick={() => { setEditing(null); setForm({ name: '', sku: '', price: '', quantity: '' }); }}>Cancel</button>}
      </div>
      <div className="card">
        <h3 style={{marginBottom: '1rem'}}>Product List</h3>
        <table>
          <thead>
            <tr><th>Name</th><th>SKU</th><th>Price</th><th>Quantity</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {products.map(p => (
              <tr key={p.id}>
                <td>{p.name}</td>
                <td>{p.sku}</td>
                <td>${p.price}</td>
                <td>{p.quantity}</td>
                <td>
                  <button className="btn btn-primary" onClick={() => handleEdit(p)}>Edit</button>
                  <button className="btn btn-danger" onClick={() => handleDelete(p.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Products;