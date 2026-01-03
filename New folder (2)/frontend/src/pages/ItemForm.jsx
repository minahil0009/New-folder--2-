import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { addItem, modifyItem, fetchItem, fetchDepartments, fetchVendors } from '../api/api';
import '../styles/ProductForm.css';

const DEFAULT_IMAGE_URL = 'https://via.placeholder.com/150?text=No+Image';

const ItemForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  const [formData, setFormData] = useState({
    itemName: '',
    details: '',
    department: '',
    vendor: '',
    sellingPrice: '',
    purchasePrice: '',
    stockQuantity: '',
    reorderLevel: '',
    measurementUnit: 'unit',
    batchNumber: '',
    expiryDate: '',
    location: 'Main Warehouse'
  });

  const [departments, setDepartments] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [existingImage, setExistingImage] = useState(null);
  const [removeImage, setRemoveImage] = useState(false);

  useEffect(() => {
    fetchDropdownData();
    if (isEdit) {
      fetchItemData();
    }
  }, [id]);

  const fetchDropdownData = async () => {
    try {
      const [departmentsRes, vendorsRes] = await Promise.all([
        fetchDepartments(),
        fetchVendors()
      ]);
      setDepartments(departmentsRes.data.departments);
      setVendors(vendorsRes.data.vendors);
    } catch (error) {
      console.error('Error fetching dropdown data:', error);
    }
  };

  const fetchItemData = async () => {
    try {
      const response = await fetchItem(id);
      const item = response.data.item;
      setFormData({
        itemName: item.itemName || '',
        details: item.details || '',
        department: item.department?._id || item.department || '',
        vendor: item.vendor?._id || item.vendor || '',
        sellingPrice: item.sellingPrice || '',
        purchasePrice: item.purchasePrice || '',
        stockQuantity: item.stockQuantity || '',
        reorderLevel: item.reorderLevel || '',
        measurementUnit: item.measurementUnit || 'unit',
        batchNumber: item.batchNumber || '',
        expiryDate: item.expiryDate ? item.expiryDate.split('T')[0] : '',
        location: item.location || 'Main Warehouse'
      });
      if (item.imageUrl) {
        setExistingImage(item.imageUrl);
      }
    } catch (error) {
      console.error('Error fetching item:', error);
      alert('Failed to load item. Redirecting...');
      navigate('/items');
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      let dataToSend = { ...formData };
      if (imageFile) {
        const base64 = await toBase64(imageFile);
        dataToSend.imageBase64 = base64;
      } else if (removeImage && isEdit) {
        dataToSend.imageBase64 = '';
      }
      if (isEdit) {
        await modifyItem(id, dataToSend);
      } else {
        await addItem(dataToSend);
      }
      navigate('/items');
    } catch (error) {
      console.error('Error saving item:', error);
      alert('Failed to save item');
    }
  };

  const toBase64 = (file) => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = () => resolve(reader.result);
      reader.onerror = (error) => reject(error);
    });
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="page-container">
      <div className="form-container">
        <h1>{isEdit ? 'Edit Item' : 'Add New Item'}</h1>
        
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label>Item Name *</label>
              <input
                type="text"
                name="itemName"
                value={formData.itemName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Details</label>
              <textarea
                name="details"
                value={formData.details}
                onChange={handleChange}
                rows="3"
              />
            </div>

            <div className="form-group">
              <label>Department *</label>
              <select
                name="department"
                value={formData.department}
                onChange={handleChange}
                required
              >
                <option value="">Select Department</option>
                {departments.map(dept => (
                  <option key={dept._id} value={dept._id}>{dept.departmentName}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Vendor *</label>
              <select
                name="vendor"
                value={formData.vendor}
                onChange={handleChange}
                required
              >
                <option value="">Select Vendor</option>
                {vendors.map(vendor => (
                  <option key={vendor._id} value={vendor._id}>{vendor.companyName}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label>Purchase Price *</label>
              <input
                type="number"
                name="purchasePrice"
                value={formData.purchasePrice}
                onChange={handleChange}
                step="0.01"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label>Selling Price *</label>
              <input
                type="number"
                name="sellingPrice"
                value={formData.sellingPrice}
                onChange={handleChange}
                step="0.01"
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label>Initial Stock Quantity *</label>
              <input
                type="number"
                name="stockQuantity"
                value={formData.stockQuantity}
                onChange={handleChange}
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label>Reorder Level *</label>
              <input
                type="number"
                name="reorderLevel"
                value={formData.reorderLevel}
                onChange={handleChange}
                min="0"
                required
              />
            </div>

            <div className="form-group">
              <label>Measurement Unit *</label>
              <select
                name="measurementUnit"
                value={formData.measurementUnit}
                onChange={handleChange}
                required
              >
                <option value="unit">Unit</option>
                <option value="carton">Carton</option>
                <option value="kilogram">Kilogram</option>
                <option value="litre">Litre</option>
                <option value="metre">Metre</option>
              </select>
            </div>

            <div className="form-group">
              <label>Batch Number</label>
              <input
                type="text"
                name="batchNumber"
                value={formData.batchNumber}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Expiry Date</label>
              <input
                type="date"
                name="expiryDate"
                value={formData.expiryDate}
                onChange={handleChange}
              />
            </div>

            <div className="form-group">
              <label>Warehouse Location *</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Item Image</label>
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
              />
              <div className="image-preview">
                <img 
                  src={imagePreview || (removeImage ? DEFAULT_IMAGE_URL : existingImage) || DEFAULT_IMAGE_URL} 
                  alt="Item preview"
                  className="preview-image"
                />
                {(imagePreview || existingImage) && (
                  <button
                    type="button"
                    className="btn-remove-image"
                    onClick={() => {
                      setImageFile(null);
                      setImagePreview(null);
                      setExistingImage(null);
                      setRemoveImage(true);
                      const fileInput = document.querySelector('input[type="file"]');
                      if (fileInput) {
                        fileInput.value = '';
                      }
                    }}
                  >
                    Remove
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button 
              type="button" 
              className="btn btn-secondary" 
              onClick={() => navigate('/items')}
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="btn btn-primary"
            >
              {isEdit ? 'Update Item' : 'Add Item'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ItemForm;
