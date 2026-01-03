import Department from '../models/Department.js';

// @desc    Fetch all departments
// @route   GET /api/departments
// @access  Public
const fetchDepartments = async (req, res) => {
  try {
    const departments = await Department.find();
    res.status(200).json({
      success: true,
      total: departments.length,
      departments: departments
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Fetch single department
// @route   GET /api/departments/:id
// @access  Public
const fetchDepartment = async (req, res) => {
  try {
    const department = await Department.findById(req.params.id);
    
    if (!department) {
      return res.status(404).json({
        success: false,
        error: 'Department not found'
      });
    }
    
    res.status(200).json({
      success: true,
      department: department
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Add new department
// @route   POST /api/departments
// @access  Private
const addDepartment = async (req, res) => {
  try {
    const department = await Department.create(req.body);
    
    res.status(201).json({
      success: true,
      department: department
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Modify department
// @route   PUT /api/departments/:id
// @access  Private
const modifyDepartment = async (req, res) => {
  try {
    const department = await Department.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );
    
    if (!department) {
      return res.status(404).json({
        success: false,
        error: 'Department not found'
      });
    }
    
    res.status(200).json({
      success: true,
      department: department
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Remove department
// @route   DELETE /api/departments/:id
// @access  Private
const removeDepartment = async (req, res) => {
  try {
    const department = await Department.findByIdAndDelete(req.params.id);
    
    if (!department) {
      return res.status(404).json({
        success: false,
        error: 'Department not found'
      });
    }
    
    res.status(200).json({
      success: true,
      department: {}
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

export {
  fetchDepartments,
  fetchDepartment,
  addDepartment,
  modifyDepartment,
  removeDepartment
};
