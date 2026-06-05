import React, { useState, useEffect } from 'react';
import { getDashboard } from '../api';

function Dashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getDashboard()
      .then(res => setData(res.data))
      .catch(() => setError('Could not connect to backend'));
  }, []);

  return (
    <div>
      <h2 className="page-title">Dashboard</h2>
      {error && <div className="alert alert-error">{error}</div>}
      {data && (
        <>
          <div className="dashboard-grid">
            <div className="stat-card">
              <h3>Total Products</h3>
              <p>{data.total_products}</p>
            </div>
            <div className="stat-card">
              <h3>Total Customers</h3>
              <p>{data.total_customers}</p>
            </div>
            <div className="stat-card">
              <h3>Total Orders</h3>
              <p>{data.total_orders}</p>
            </div>
          </div>
          <div className="card">
            <h3 style={{marginBottom: '1rem'}}>Low Stock Products</h3>
            {data.low_stock_products.length === 0 ? (
              <p>No low stock products</p>
            ) : (
              <table>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Quantity</th>
                  </tr>
                </thead>
                <tbody>
                  {data.low_stock_products.map(p => (
                    <tr key={p.id}>
                      <td>{p.name}</td>
                      <td className="low-stock">{p.quantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;