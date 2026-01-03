import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { fetchItem, recordIncoming, recordOutgoing, fetchItemLogs } from '../api/api';
import '../styles/StockManagement.css';

const DEFAULT_IMAGE_URL = 'https://via.placeholder.com/150?text=No+Image';

const InventoryControl = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [logs, setLogs] = useState([]);
  const [formData, setFormData] = useState({
    amount: '',
    notes: '',
    type: 'incoming'
  });

  useEffect(() => {
    fetchData();
  }, [id]);

  const fetchData = async () => {
    try {
      const [itemRes, logsRes] = await Promise.all([
        fetchItem(id),
        fetchItemLogs(id)
      ]);
      setItem(itemRes.data.item);
      setLogs(logsRes.data.logs);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const data = {
        item: id,
        amount: parseInt(formData.amount),
        notes: formData.notes
      };

      if (formData.type === 'incoming') {
        await recordIncoming(data);
      } else {
        await recordOutgoing(data);
      }

      setFormData({ amount: '', notes: '', type: 'incoming' });
      fetchData();
    } catch (error) {
      console.error('Error updating inventory:', error);
      alert(error.response?.data?.error || 'Failed to update inventory');
    }
  };

  if (!item) {
    return null;
  }

  return (
    <div className="page-container">
      <div className="stock-header">
        <div>
          <h1>Inventory Control</h1>
          <h2>{item.itemName}</h2>
        </div>
        <button className="btn btn-secondary" onClick={() => navigate('/items')}>
          ← Back to Items
        </button>
      </div>

      <div className="stock-grid">
        <div className="stock-info-card">
          <h3>Current Inventory Information</h3>
          <div className="product-image-container">
            <img 
              src={item.imageUrl || DEFAULT_IMAGE_URL} 
              alt={item.itemName}
              className="product-image-large"
              onError={(e) => {
                e.target.src = DEFAULT_IMAGE_URL;
              }}
            />
          </div>
          <div className="info-grid">
            <div className="info-item">
              <span className="label">Current Quantity:</span>
              <span className="value">{item.stockQuantity} {item.measurementUnit}</span>
            </div>
            <div className="info-item">
              <span className="label">Reorder Level:</span>
              <span className="value">{item.reorderLevel} {item.measurementUnit}</span>
            </div>
            <div className="info-item">
              <span className="label">Status:</span>
              <span className="value">
                {item.stockQuantity === 0 ? (
                  <span className="badge badge-danger">Out of Stock</span>
                ) : item.needsReorder ? (
                  <span className="badge badge-warning">Needs Reorder</span>
                ) : (
                  <span className="badge badge-success">Available</span>
                )}
              </span>
            </div>
            <div className="info-item">
              <span className="label">Department:</span>
              <span className="value">{item.department?.departmentName || 'N/A'}</span>
            </div>
            <div className="info-item">
              <span className="label">Vendor:</span>
              <span className="value">{item.vendor?.companyName || 'N/A'}</span>
            </div>
            <div className="info-item">
              <span className="label">Selling Price:</span>
              <span className="value">${item.sellingPrice.toFixed(2)}</span>
            </div>
            {item.batchNumber && (
              <div className="info-item">
                <span className="label">Batch Number:</span>
                <span className="value">{item.batchNumber}</span>
              </div>
            )}
            {item.expiryDate && (
              <div className="info-item">
                <span className="label">Expiry Date:</span>
                <span className="value">{new Date(item.expiryDate).toLocaleDateString()}</span>
              </div>
            )}
            <div className="info-item">
              <span className="label">Location:</span>
              <span className="value">{item.location}</span>
            </div>
          </div>
        </div>

        <div className="stock-form-card">
          <h3>Update Inventory</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Transaction Type</label>
              <div className="radio-group">
                <label className="radio-label">
                  <input
                    type="radio"
                    value="incoming"
                    checked={formData.type === 'incoming'}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                  />
                  Incoming
                </label>
                <label className="radio-label">
                  <input
                    type="radio"
                    value="outgoing"
                    checked={formData.type === 'outgoing'}
                    onChange={(e) => setFormData({...formData, type: e.target.value})}
                  />
                  Outgoing
                </label>
              </div>
            </div>

            <div className="form-group">
              <label>Amount *</label>
              <input
                type="number"
                value={formData.amount}
                onChange={(e) => setFormData({...formData, amount: e.target.value})}
                min="1"
                required
              />
            </div>

            <div className="form-group">
              <label>Notes</label>
              <textarea
                value={formData.notes}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
                rows="3"
                placeholder="Enter notes for this transaction..."
              />
            </div>

            <button type="submit" className="btn btn-primary">
              Update Inventory
            </button>
          </form>
        </div>
      </div>

      <div className="transactions-section">
        <h3>Activity Log</h3>
        {logs.length === 0 ? (
          <p className="empty-state">No activity recorded yet</p>
        ) : (
          <div className="table-container">
            <table>
              <thead>
                <tr>
                  <th>Date</th>
                  <th>Type</th>
                  <th>Amount</th>
                  <th>Before</th>
                  <th>After</th>
                  <th>Notes</th>
                </tr>
              </thead>
              <tbody>
                {logs.map(log => (
                  <tr key={log._id}>
                    <td>{new Date(log.createdAt).toLocaleString()}</td>
                    <td>
                      <span className={`badge badge-${log.transactionType}`}>
                        {log.transactionType === 'incoming' ? 'Incoming' : 'Outgoing'}
                      </span>
                    </td>
                    <td>{log.amount}</td>
                    <td>{log.beforeQuantity}</td>
                    <td>{log.afterQuantity}</td>
                    <td>{log.notes || '-'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default InventoryControl;
