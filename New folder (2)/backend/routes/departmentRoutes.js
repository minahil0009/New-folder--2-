import express from 'express';
import {
  fetchDepartments,
  fetchDepartment,
  addDepartment,
  modifyDepartment,
  removeDepartment
} from '../controllers/departmentController.js';

const router = express.Router();

router.route('/')
  .get(fetchDepartments)
  .post(addDepartment);

router.route('/:id')
  .get(fetchDepartment)
  .put(modifyDepartment)
  .delete(removeDepartment);

export default router;
