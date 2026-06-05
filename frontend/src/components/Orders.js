import React, { useState, useEffect } from 'react';
import { getOrders, createOrder, deleteOrder, getCustomers, getProducts } from '../api';

function Orders() {
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [products, setProducts] = useState([]);
  const [customerId, setCustomerId] = useState('');
  const [items, setItems] = useState([{ product_id: '', quantity: 1 }]);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    fetchOrders();
    getCustomers().then(res => setCustomers(res.data));
    getProducts().then(res => setProducts(res.data));
  }, []);

  const fetchOrders = () => {
    getOrders().then(res => setOrders(res.data)).catch(() => setError('Failed to load orders'));
  };

  const addItem = () => setItems([...items, { product_id: '', quantity: 1 }]);

  const updateItem = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const removeItem = (index) => setItems(items.filter((_, i) => i !== index));

  const handleSubmit = () => {
    setMessage(''); setError('');
    const data = {
      customer_id: parseInt(customerId),
      items: items.map(i => ({ product_id: parseInt(i.product_id), quantity: parseInt(i.quantity) }))
    };
    createOrder(data)
      .then(() => { setMessage('Order created!'); setCustomerId(''); setItems([{ product_id: '', quantity: 1 }]); fetchOrders(); })
      .catch(err => setError(err.response?.data?.detail || 'Error creating order'));
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this order?')) {
      deleteOrder(id).then(() => { setMessage('Order deleted!'); fetchOrders(); })
        .catch(() => setError('Error deleting order'));
    }
  };

  return (
    <div>
      <h2 className="page-title">Orders</h2>
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}
      <div className="card">
        <h3 style={{marginBottom: '1rem'}}>Create Order</h3>
        <div className="form-group">
          <label>Customer</label>
          <select value={customerId} onChange={e => setCustomerId(e.target.value)}>
            <option value="">Select a customer</option>
            {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <h4 style={{marginBottom: '0.5rem'}}>Order Items</h4>
        {items.map((item, index) => (
          <div key={index} style={{display: 'flex', gap: '1rem', marginBottom: '0.5rem', alignItems: 'center'}}>
            <select value={item.product_id} onChange={e => updateItem(index, 'product_id', e.target.value)} style={{flex: 2}}>
              <option value="">Select a product</option>
              {products.map(p => <option key={p.id} value={p.id}>{p.name} (Stock: {p.quantity})</option>)}
            </select>
            <input type="number" value={item.quantity} min="1"
              onChange={e => updateItem(index, 'quantity', e.target.value)}
              style={{flex: 1, padding: '0.5rem', border: '1px solid #ddd', borderRadius: '4px'}} />
            {items.length > 1 && <button className="btn btn-danger" onClick={() => removeItem(index)}>Remove</button>}
          </div>
        ))}
        <button className="btn btn-success" onClick={addItem} style={{marginBottom: '1rem'}}>+ Add Item</button>
        <br />
        <button className="btn btn-primary" onClick={handleSubmit}>Create Order</button>
      </div>
      <div className="card">
        <h3 style={{marginBottom: '1rem'}}>Order List</h3>
        <table>
          <thead>
            <tr><th>ID</th><th>Customer ID</th><th>Total Amount</th><th>Date</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {orders.map(o => (
              <tr key={o.id}>
                <td>{o.id}</td>
                <td>{o.customer_id}</td>
                <td>${o.total_amount.toFixed(2)}</td>
                <td>{new Date(o.created_at).toLocaleDateString()}</td>
                <td>
                  <button className="btn btn-danger" onClick={() => handleDelete(o.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Orders;