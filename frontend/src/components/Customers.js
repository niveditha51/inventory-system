import React, { useState, useEffect } from 'react';
import { getCustomers, createCustomer, deleteCustomer } from '../api';

function Customers() {
  const [customers, setCustomers] = useState([]);
  const [form, setForm] = useState({ name: '', email: '', phone: '' });
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => { fetchCustomers(); }, []);

  const fetchCustomers = () => {
    getCustomers().then(res => setCustomers(res.data)).catch(() => setError('Failed to load customers'));
  };

  const handleSubmit = () => {
    setMessage(''); setError('');
    createCustomer(form)
      .then(() => { setMessage('Customer created!'); setForm({ name: '', email: '', phone: '' }); fetchCustomers(); })
      .catch(err => setError(err.response?.data?.detail || 'Error creating customer'));
  };

  const handleDelete = (id) => {
    if (window.confirm('Delete this customer?')) {
      deleteCustomer(id).then(() => { setMessage('Customer deleted!'); fetchCustomers(); })
        .catch(() => setError('Error deleting customer'));
    }
  };

  return (
    <div>
      <h2 className="page-title">Customers</h2>
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-error">{error}</div>}
      <div className="card">
        <h3 style={{marginBottom: '1rem'}}>Add Customer</h3>
        <div className="form-group">
          <label>Full Name</label>
          <input value={form.name} onChange={e => setForm({...form, name: e.target.value})} placeholder="Full name" />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} placeholder="Email address" />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} placeholder="Phone number" />
        </div>
        <button className="btn btn-primary" onClick={handleSubmit}>Add Customer</button>
      </div>
      <div className="card">
        <h3 style={{marginBottom: '1rem'}}>Customer List</h3>
        <table>
          <thead>
            <tr><th>Name</th><th>Email</th><th>Phone</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {customers.map(c => (
              <tr key={c.id}>
                <td>{c.name}</td>
                <td>{c.email}</td>
                <td>{c.phone}</td>
                <td>
                  <button className="btn btn-danger" onClick={() => handleDelete(c.id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Customers;