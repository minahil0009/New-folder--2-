import InventoryLog from '../models/InventoryLog.js';
import Item from '../models/Item.js';

// @desc    Fetch all inventory logs
// @route   GET /api/inventory-logs
// @access  Public
const fetchInventoryLogs = async (req, res) => {
  try {
    const logs = await InventoryLog.find()
      .populate('item', 'itemName')
      .populate('recordedBy', 'name email')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      total: logs.length,
      logs: logs
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Fetch inventory logs for an item
// @route   GET /api/inventory-logs/item/:itemId
// @access  Public
const fetchItemLogs = async (req, res) => {
  try {
    const logs = await InventoryLog.find({ 
      item: req.params.itemId 
    })
      .populate('item', 'itemName')
      .populate('recordedBy', 'name email')
      .sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      total: logs.length,
      logs: logs
    });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
};

// @desc    Record incoming stock
// @route   POST /api/inventory-logs/incoming
// @access  Private
const recordIncoming = async (req, res) => {
  try {
    const { item: itemId, amount, notes } = req.body;
    
    const item = await Item.findById(itemId);
    
    if (!item) {
      return res.status(404).json({
        success: false,
        error: 'Item not found in warehouse'
      });
    }
    
    const beforeQuantity = item.stockQuantity;
    const afterQuantity = beforeQuantity + amount;
    
    // Update item quantity
    item.stockQuantity = afterQuantity;
    await item.save();
    
    // Create log record
    const log = await InventoryLog.create({
      item: itemId,
      transactionType: 'incoming',
      amount,
      beforeQuantity,
      afterQuantity,
      notes,
      recordedBy: req.body.recordedBy
    });
    
    res.status(201).json({
      success: true,
      log: log
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

// @desc    Record outgoing stock
// @route   POST /api/inventory-logs/outgoing
// @access  Private
const recordOutgoing = async (req, res) => {
  try {
    const { item: itemId, amount, notes } = req.body;
    
    const item = await Item.findById(itemId);
    
    if (!item) {
      return res.status(404).json({
        success: false,
        error: 'Item not found in warehouse'
      });
    }
    
    if (item.stockQuantity < amount) {
      return res.status(400).json({
        success: false,
        error: 'Insufficient stock available'
      });
    }
    
    const beforeQuantity = item.stockQuantity;
    const afterQuantity = beforeQuantity - amount;
    
    // Update item quantity
    item.stockQuantity = afterQuantity;
    await item.save();
    
    // Create log record
    const log = await InventoryLog.create({
      item: itemId,
      transactionType: 'outgoing',
      amount,
      beforeQuantity,
      afterQuantity,
      notes,
      recordedBy: req.body.recordedBy
    });
    
    res.status(201).json({
      success: true,
      log: log
    });
  } catch (error) {
    res.status(400).json({ success: false, error: error.message });
  }
};

export {
  fetchInventoryLogs,
  fetchItemLogs,
  recordIncoming,
  recordOutgoing
};
