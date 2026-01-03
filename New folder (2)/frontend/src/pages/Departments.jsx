
import { useState, useEffect } from 'react';
import { fetchDepartments, addDepartment, modifyDepartment, removeDepartment } from '../api/api';

const Departments = () => {
  const [departments, setDepartments] = useState([]);
  const [formData, setFormData] = useState({ departmentName: '', details: '' });
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);

  useEffect(() => {
    fetchDepartmentsData();
  }, []);

  const fetchDepartmentsData = async () => {
    try {
      const response = await fetchDepartments();
      setDepartments(response.data.departments);
    } catch (error) {
      console.error('Error fetching departments:', error);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        await modifyDepartment(editingId, formData);
      } else {
        await addDepartment(formData);
      }
      setFormData({ departmentName: '', details: '' });
      setEditingId(null);
      setShowForm(false);
      fetchDepartmentsData();
    } catch (error) {
      console.error('Error saving department:', error);
      alert('Failed to save department');
    }
  };

  const handleEdit = (department) => {
    setFormData({ departmentName: department.departmentName, details: department.details || '' });
    setEditingId(department._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to remove this department?')) {
      try {
        await removeDepartment(id);
        fetchDepartmentsData();
      } catch (error) {
        console.error('Error removing department:', error);
        alert('Failed to remove department');
      }
    }
  };

  const handleCancel = () => {
    setFormData({ departmentName: '', details: '' });
    setEditingId(null);
    setShowForm(false);
  };

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Departments</h1>
        <button 
          className="btn btn-primary" 
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? 'Close' : 'Add Department'}
        </button>
      </div>

      {showForm && (
        <div className="form-container" style={{ marginBottom: '2rem' }}>
          <h3>{editingId ? 'Edit Department' : 'Add New Department'}</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Department Name *</label>
              <input
                type="text"
                value={formData.departmentName}
                onChange={(e) => setFormData({...formData, departmentName: e.target.value})}
                required
              />
            </div>
            <div className="form-group">
              <label>Details</label>
              <textarea
                value={formData.details}
                onChange={(e) => setFormData({...formData, details: e.target.value})}
                rows="3"
              />
            </div>
            <div className="form-actions">
              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary">
                {editingId ? 'Update' : 'Create'}
              </button>
            </div>
          </form>
        </div>
      )}

      {departments.length === 0 ? (
        <div className="empty-state">
          <p>No departments found. Add your first department!</p>
        </div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Department Name</th>
                <th>Details</th>
                <th>Status</th>
                <th>Created</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {departments.map(department => (
                <tr key={department._id}>
                  <td><strong>{department.departmentName}</strong></td>
                  <td>{department.details || '-'}</td>
                  <td>
                    <span className={`badge ${department.status ? 'badge-success' : 'badge-warning'}`}>
                      {department.status ? 'Active' : 'Inactive'}
                    </span>
                  </td>
                  <td>{new Date(department.createdAt).toLocaleDateString()}</td>
                  <td>
                    <div className="action-buttons">
                      <button 
                        className="btn-icon" 
                        onClick={() => handleEdit(department)}
                        title="Edit"
                      >
                        Edit
                      </button>
                      <button 
                        className="btn-icon btn-danger" 
                        onClick={() => handleDelete(department._id)}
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

export default Departments;
