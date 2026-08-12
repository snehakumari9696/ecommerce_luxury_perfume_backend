import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { seedDatabase } from './seed.js';

import healthRoutes from './routes/healthRoutes.js';
import perfumeRoutes from './routes/perfumeRoutes.js';
import harvestRoutes from './routes/harvestRoutes.js';
import authRoutes from './routes/authRoutes.js';
import cartRoutes from './routes/cartRoutes.js';
import appointmentRoutes from './routes/appointmentRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({ origin: true, credentials: true }));
app.use(express.json());

// Routes
app.use('/api/health', healthRoutes);
app.use('/api/perfumes', perfumeRoutes);
app.use('/api/harvest', harvestRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/cart', cartRoutes);
app.use('/api/atelier', appointmentRoutes);

// Root route
app.get('/', (_req, res) => {
  res.json({
    message: 'Chanel Haute Parfumerie MERN API Server',
    status: 'Active',
    endpoints: [
      '/api/health',
      '/api/perfumes',
      '/api/harvest',
      '/api/auth/login',
      '/api/auth/register',
      '/api/cart/add',
      '/api/cart/checkout',
      '/api/atelier/book',
      '/api/atelier/appointments',
    ],
  });
});

// Start Server & Connect Database
const startServer = async () => {
  await connectDB();
  await seedDatabase();

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`[MERN Backend Server] running on http://localhost:${PORT}`);
  });
};

startServer();
