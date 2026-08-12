import express from 'express';
import { Perfume } from '../models/Perfume.js';
import { BOUTIQUE_CATALOG } from '../data/initialData.js';
import { getIsConnected } from '../config/db.js';

const router = express.Router();

// GET /api/perfumes - Retrieve catalog
router.get('/', async (req, res) => {
  try {
    if (getIsConnected()) {
      const perfumes = await Perfume.find({});
      if (perfumes && perfumes.length > 0) {
        return res.json({ success: true, catalog: perfumes, source: 'MongoDB' });
      }
    }
    return res.json({ success: true, catalog: BOUTIQUE_CATALOG, source: 'Fallback' });
  } catch (error) {
    return res.json({ success: true, catalog: BOUTIQUE_CATALOG, source: 'Fallback' });
  }
});

// GET /api/perfumes/:id - Get specific perfume details
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    if (getIsConnected()) {
      const perfume = await Perfume.findOne({ id });
      if (perfume) {
        return res.json({ success: true, perfume });
      }
    }
    const perfume = BOUTIQUE_CATALOG.find((p) => p.id === id);
    if (!perfume) {
      return res.status(404).json({ success: false, message: 'Perfume not found' });
    }
    return res.json({ success: true, perfume });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
