import express from 'express';
import { Harvest } from '../models/Harvest.js';
import { GRASSE_HARVEST } from '../data/initialData.js';
import { getIsConnected } from '../config/db.js';

const router = express.Router();

// GET /api/harvest - Retrieve Grasse Harvest Calendar
router.get('/', async (req, res) => {
  try {
    if (getIsConnected()) {
      const seasons = await Harvest.find({});
      if (seasons && seasons.length > 0) {
        return res.json({
          success: true,
          location: "Grasse, Provence-Alpes-Côte d'Azur, France",
          seasons,
          source: 'MongoDB',
        });
      }
    }
    return res.json({
      success: true,
      location: "Grasse, Provence-Alpes-Côte d'Azur, France",
      seasons: GRASSE_HARVEST,
      source: 'Fallback',
    });
  } catch (error) {
    return res.json({
      success: true,
      location: "Grasse, Provence-Alpes-Côte d'Azur, France",
      seasons: GRASSE_HARVEST,
      source: 'Fallback',
    });
  }
});

export default router;
