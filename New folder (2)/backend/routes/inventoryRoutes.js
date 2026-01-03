import express from 'express';
import {
  fetchInventoryLogs,
  fetchItemLogs,
  recordIncoming,
  recordOutgoing
} from '../controllers/inventoryController.js';

const router = express.Router();

// Get all inventory logs
router.get('/', fetchInventoryLogs);

// Get logs for specific item
router.get('/item/:itemId', fetchItemLogs);

// Record incoming stock
router.post('/incoming', recordIncoming);

// Record outgoing stock
router.post('/outgoing', recordOutgoing);

export default router;
