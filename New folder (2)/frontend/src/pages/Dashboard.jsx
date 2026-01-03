import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { fetchItems, getReorderAlerts, fetchInventoryLogs } from '../api/api';
import '../styles/Dashboard.css';

const DEFAULT_IMAGE_URL = 'https://via.placeholder.com/150?text=No+Image';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalItems: 0,
    reorderAlerts: 0,
    totalLogs: 0,
  });
  const [reorderItems, setReorderItems] = useState([]);
  const [recentLogs, setRecentLogs] = useState([]);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [itemsRes, reorderRes, logsRes] = await Promise.all([
        fetchItems(),
        getReorderAlerts(),
        fetchInventoryLogs()
      ]);

      setStats({
        totalItems: itemsRes.data.total,
        reorderAlerts: reorderRes.data.total,
        totalLogs: logsRes.data.total,
      });

      setReorderItems(reorderRes.data.items.slice(0, 5));
      setRecentLogs(logsRes.data.logs.slice(0, 5));
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    }
  };

  return (
    <div className="dashboard">
      <h1>Operations Dashboard</h1>
      
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon">📦</div>
          <div className="stat-info">
            <h3>{stats.totalItems}</h3>
            <p>Total Items</p>
          </div>
        </div>
        
        <div className="stat-card alert">
          <div className="stat-icon">⚠️</div>
          <div className="stat-info">
            <h3>{stats.reorderAlerts}</h3>
            <p>Reorder Alerts</p>
          </div>
        </div>
        
        <div className="stat-card">
          <div className="stat-icon">📋</div>
          <div className="stat-info">
            <h3>{stats.totalLogs}</h3>
            <p>Total Logs</p>
          </div>
        </div>
      </div>

      <div className="dashboard-content">
        <div className="dashboard-section">
          <div className="section-header">
            <h2>Reorder Alerts</h2>
            <Link to="/items">View All</Link>
          </div>
          {reorderItems.length === 0 ? (
            <p className="empty-state">No items need reordering</p>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Image</th>
                    <th>Item Name</th>
                    <th>Current Stock</th>
                    <th>Reorder Level</th>
                  </tr>
                </thead>
                <tbody>
                  {reorderItems.map(item => (
                    <tr key={item._id}>
                      <td>
                        <img 
                          src={item.imageUrl || DEFAULT_IMAGE_URL} 
                          alt={item.itemName}
                          className="product-image-small"
                          onError={(e) => {
                            e.target.src = DEFAULT_IMAGE_URL;
                          }}
                        />
                      </td>
                      <td>{item.itemName}</td>
                      <td className="stock-low">{item.stockQuantity}</td>
                      <td>{item.reorderLevel}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="dashboard-section">
          <div className="section-header">
            <h2>Recent Activity</h2>
          </div>
          {recentLogs.length === 0 ? (
            <p className="empty-state">No recent activity</p>
          ) : (
            <div className="table-container">
              <table>
                <thead>
                  <tr>
                    <th>Item</th>
                    <th>Type</th>
                    <th>Amount</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {recentLogs.map(log => (
                    <tr key={log._id}>
                      <td>{log.item?.itemName || 'N/A'}</td>
                      <td>
                        <span className={`badge badge-${log.transactionType}`}>
                          {log.transactionType === 'incoming' ? 'Incoming' : 'Outgoing'}
                        </span>
                      </td>
                      <td>{log.amount}</td>
                      <td>{new Date(log.createdAt).toLocaleDateString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
