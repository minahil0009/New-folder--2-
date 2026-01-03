import express from 'express';
import departmentRoutes from './departmentRoutes.js';
import vendorRoutes from './vendorRoutes.js';
import itemRoutes from './itemRoutes.js';
import inventoryRoutes from './inventoryRoutes.js';

const router = express.Router();

// Mount routes
router.use('/departments', departmentRoutes);
router.use('/vendors', vendorRoutes);
router.use('/items', itemRoutes);
router.use('/inventory-logs', inventoryRoutes);

export default router;
