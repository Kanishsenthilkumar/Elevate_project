import express from 'express';
import { DiscountCode } from '../models';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const discountCodes = await DiscountCode.find().sort({ createdAt: -1 });
    res.json(discountCodes);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.post('/', async (req, res) => {
  try {
    const discountCode = new DiscountCode(req.body);
    await discountCode.save();
    res.status(201).json(discountCode);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    const discountCode = await DiscountCode.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!discountCode) return res.status(404).json({ error: 'Discount code not found' });
    res.json(discountCode);
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const discountCode = await DiscountCode.findByIdAndDelete(req.params.id);
    if (!discountCode) return res.status(404).json({ error: 'Discount code not found' });
    res.json({ message: 'Discount code deleted successfully' });
  } catch (error) {
    res.status(500).json({ error: 'Internal server error' });
  }
});

export default router;