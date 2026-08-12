import express from 'express';
import { getIsConnected } from '../config/db.js';

const router = express.Router();

router.get('/', (_req, res) => {
  res.json({
    status: 'ok',
    framework: 'MERN Stack (MongoDB + Express + Node.js)',
    dbConnected: getIsConnected(),
    timestamp: new Date().toISOString(),
  });
});

export default router;
