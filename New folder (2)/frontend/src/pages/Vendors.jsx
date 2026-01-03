
import { useState, useEffect } from 'react';
import { fetchVendors, addVendor, modifyVendor, removeVendor } from '../api/api';

const Vendors = () => {
  const [vendors, setVendors] = useState([]);
  const [formData, setFormData] = useState({
    companyName: '',
    contactEmail: '',
    contactPhone: '',
    location: {
      streetAddress: '',
      cityName: '',
      stateName: '',
      postalCode: '',
      countryName: ''
    }
  });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchVendorsData();
  }, []);

  const fetchVendorsData = async () => {
    try {
      const response = await fetchVendors();
      setVendors(response.data.vendors);
    } catch (error) {
      console.error('Error fetching vendors:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await modifyVendor(editingId, formData);
      } else {
        await addVendor(formData);
      }
      resetForm();
      fetchVendorsData();
    } catch (error) {
      console.error('Error saving vendor:', error);
      alert('Failed to save vendor');
    }
  };

  const handleEdit = (vendor) => {
    setFormData({
      companyName: vendor.companyName,
      contactEmail: vendor.contactEmail,
      contactPhone: vendor.contactPhone,
      location: vendor.location || {
        streetAddress: '',
        cityName: '',
        stateName: '',
        postalCode: '',
        countryName: ''
      }
    });
    setEditingId(vendor._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to remove this vendor?')) {
      try {
        await removeVendor(id);
        fetchVendorsData();
      } catch (error) {
        console.error('Error removing vendor:', error);
        alert('Failed to remove vendor');
      }
    }
  };

  const resetForm = () => {
    setFormData({
      companyName: '',
      contactEmail: '',
      contactPhone: '',
      location: {
        streetAddress: '',
        cityName: '',
        stateName: '',
        postalCode: '',
        countryName: ''
      }
    });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Vendors</h1>
        <button 
          className="btn btn-primary" 
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Close' : 'Add Vendor'}
        </button>
      </div>

      {showForm && (
        <div className="form-container" style={{ marginBottom: '2rem' }}>
          <h3>{editingId ? 'Edit Vendor' : 'Add New Vendor'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-grid">
              <div className="form-group">
                <label>Company Name *</label>
                <input
                  type="text"
                  value={formData.companyName}
                  onChange={(e) => setFormData({...formData, companyName: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Contact Email *</label>
                <input
                  type="email"
                  value={formData.contactEmail}
                  onChange={(e) => setFormData({...formData, contactEmail: e.target.value})}
                  required
                />
              </div>
              <div className="form-group">
                <label>Contact Phone *</label>
                <input
                  type="tel"
                  value={formData.contactPhone}
                  onChange={(e) => setFormData({...formData, contactPhone: e.target.value})}
                  required
                />
              </div>
              <div className="form-group full-width">
                <label>Street Address</label>
                <input
                  type="text"
                  value={formData.location.streetAddress}
                  onChange={(e) => setFormData({
                    ...formData, 
                    location: {...formData.location, streetAddress: e.target.value}
                  })}
                />
              </div>
              <div className="form-group">
                <label>City</label>
                <input
                  type="text"
                  value={formData.location.cityName}
                  onChange={(e) => setFormData({
                    ...formData, 
                    location: {...formData.location, cityName: e.target.value}
                  })}
                />
              </div>
              <div className="form-group">
                <label>State</label>
                <input
                  type="text"
                  value={formData.location.stateName}
                  onChange={(e) => setFormData({
                    ...formData, 
                    location: {...formData.location, stateName: e.target.value}
                  })}
                />
              </div>
              <div className="form-group">
                <label>Postal Code</label>
                <input
                  type="text"
                  value={formData.location.postalCode}
                  onChange={(e) => setFormData({
                    ...formData, 
                    location: {...formData.location, postalCode: e.target.value}
                  })}
                />
              </div>
              <div className="form-group">
                <label>Country</label>
                <input
                  type="text"
                  value={formData.location.countryName}
                  onChange={(e) => setFormData({
                    ...formData, 
                    location: {...formData.location, countryName: e.target.value}
                  })}
                />
              </div>
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={resetForm}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Update' : 'Create'}
              </button>
            </div>
          </form>
        </div>
      )}

      {vendors.length === 0 ? (
        <div className="empty-state">
          <p>No vendors found. Add your first vendor!</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Company Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Location</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {vendors.map(vendor => (
                <tr key={vendor._id}>
                  <td><strong>{vendor.companyName}</strong></td>
                  <td>{vendor.contactEmail}</td>
                  <td>{vendor.contactPhone}</td>
                  <td>
                    {vendor.location?.cityName && vendor.location?.countryName
                      ? `${vendor.location.cityName}, ${vendor.location.countryName}`
                      : '-'}
                  </td>
                  <td>
                    <span className={`badge ${vendor.status ? 'badge-success' : 'badge-warning'}`}>
                      {vendor.status ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn-icon" 
                        onClick={() => handleEdit(vendor)}
                        title="Edit"
                      >
                        Edit
                      </button>
                      <button 
                        className="btn-icon btn-danger" 
                        onClick={() => handleDelete(vendor._id)}
                        title="Delete"
                      >
                        Remove
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Vendors;
