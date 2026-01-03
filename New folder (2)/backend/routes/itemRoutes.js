import express from 'express';
import {
  fetchItems,
  fetchItem,
  getReorderAlerts,
  addItem,
  modifyItem,
  removeItem
} from '../controllers/itemController.js';


const router = express.Router();

// Special route for reorder alerts - must come before /:id
router.get('/alerts/reorder', getReorderAlerts);

router.route('/')
  .get(fetchItems)
  .post(addItem);

router.route('/:id')
  .get(fetchItem)
  .put(modifyItem)
  .delete(removeItem);

export default router;
