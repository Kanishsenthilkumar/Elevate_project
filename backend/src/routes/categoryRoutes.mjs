import express from 'express';
import {
  getCategories,
  getCategory,
  createCategory,
  updateCategory,
  deleteCategory
} from '../controllers/categoryController.mjs';

const router = express.Router();

// Get all categories
router.get('/', getCategories);

// Get single category
router.get('/:id', getCategory);

// Create category
router.post('/', createCategory);

// Update category
router.put('/:id', updateCategory);

// Delete category (soft delete)
router.delete('/:id', deleteCategory);

export default router;