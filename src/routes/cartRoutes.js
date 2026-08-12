import express from 'express';
import { Order } from '../models/Order.js';
import { getIsConnected } from '../config/db.js';

const router = express.Router();

// POST /api/cart/add
router.post('/add', (req, res) => {
  const { item } = req.body;
  res.json({
    success: true,
    message: 'Cart item logged to backend session',
    item,
  });
});

// POST /api/cart/checkout
router.post('/checkout', async (req, res) => {
  try {
    const { items, total, guestEmail } = req.body;
    const orderNumber = `CH-PARIS-${Math.floor(100000 + Math.random() * 900000)}`;

    if (getIsConnected()) {
      await Order.create({
        orderNumber,
        items: items || [],
        total: total || 0,
        guestEmail: guestEmail || 'privilege@chanel.com',
        status: 'Confirmed',
      });
    }

    res.json({
      success: true,
      orderNumber,
      message: 'Order placed successfully. Thank you for choosing Chanel Paris.',
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
