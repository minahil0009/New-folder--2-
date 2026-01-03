import Vendor from '../models/Vendor.js';

// @desc    Fetch all vendors
// @route   GET /api/vendors
// @access  Public
const fetchVendors = async (req, res) => {
  try {
    const vendors = await Vendor.find();
    res.status(200).json({
      success: true,
      total: vendors.length,
      vendors: vendors
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Fetch single vendor
// @route   GET /api/vendors/:id
// @access  Public
const fetchVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findById(req.params.id);
    
    if (!vendor) {
      return res.status(404).json({
        success: false,
        error: 'Vendor not found'
      });
    }
    
    res.status(200).json({
      success: true,
      vendor: vendor
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Add new vendor
// @route   POST /api/vendors
// @access  Private
const addVendor = async (req, res) => {
  try {
    const vendor = await Vendor.create(req.body);
    
    res.status(201).json({
      success: true,
      vendor: vendor
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Modify vendor
// @route   PUT /api/vendors/:id
// @access  Private
const modifyVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );
    
    if (!vendor) {
      return res.status(404).json({
        success: false,
        error: 'Vendor not found'
      });
    }
    
    res.status(200).json({
      success: true,
      vendor: vendor
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Remove vendor
// @route   DELETE /api/vendors/:id
// @access  Private
const removeVendor = async (req, res) => {
  try {
    const vendor = await Vendor.findByIdAndDelete(req.params.id);
    
    if (!vendor) {
      return res.status(404).json({
        success: false,
        error: 'Vendor not found'
      });
    }
    
    res.status(200).json({
      success: true,
      vendor: {}
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export {
  fetchVendors,
  fetchVendor,
  addVendor,
  modifyVendor,
  removeVendor
};
