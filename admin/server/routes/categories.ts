import express from 'express';
import { Category } from '../models';
import { v4 as uuidv4 } from 'uuid';

const router = express.Router();

// In-memory storage for when MongoDB is unavailable
const mockCategories: any[] = [];

// Helper function to generate slug from name
function generateSlug(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

router.get('/', async (req, res) => {
  try {
    const categories = await Promise.race([
      Category.find().sort({ createdAt: -1 }),
      new Promise((_, reject) => setTimeout(() => reject(new Error('timeout')), 1000))
    ]);
    res.json(categories);
  } catch (error: any) {
    console.log('Using mock categories data');
    res.json(mockCategories);
  }
});

router.post('/', async (req, res) => {
  try {
    // Generate slug if not provided
    if (!req.body.slug && req.body.name) {
      let slug = generateSlug(req.body.name);
      // Ensure unique slug
      let counter = 1;
      while (await Category.findOne({ slug })) {
        slug = `${generateSlug(req.body.name)}-${counter}`;
        counter++;
      }
      req.body.slug = slug;
    }
    
    const category = new Category(req.body);
    await category.save();
    res.status(201).json(category);
  } catch (error) {
    console.error('Error creating category:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    // Generate slug if name is being updated and slug is not provided
    if (req.body.name && !req.body.slug) {
      const currentCategory = await Category.findById(req.params.id);
      if (currentCategory && currentCategory.name !== req.body.name) {
        let slug = generateSlug(req.body.name);
        // Ensure unique slug (excluding current category)
        let counter = 1;
        while (await Category.findOne({ slug, _id: { $ne: req.params.id } })) {
          slug = `${generateSlug(req.body.name)}-${counter}`;
          counter++;
        }
        req.body.slug = slug;
      }
    }
    
    const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!category) return res.status(404).json({ error: 'Category not found' });
    res.json(category);
  } catch (error) {
    console.error('Error updating category:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ error: 'Category not found' });
    res.json({ message: 'Category deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;