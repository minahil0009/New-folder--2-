import express from 'express';
import {
  fetchVendors,
  fetchVendor,
  addVendor,
  modifyVendor,
  removeVendor
} from '../controllers/vendorController.js';

const router = express.Router();

router.route('/')
  .get(fetchVendors)
  .post(addVendor);

router.route('/:id')
  .get(fetchVendor)
  .put(modifyVendor)
  .delete(removeVendor);

export default router;
