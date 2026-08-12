import dotenv from 'dotenv';
import mongoose from 'mongoose';
import dns from 'dns';
import { Perfume } from './models/Perfume.js';
import { Harvest } from './models/Harvest.js';
import { BOUTIQUE_CATALOG, GRASSE_HARVEST } from './data/initialData.js';

try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {
  // Ignore
}

dotenv.config();

export const seedDatabase = async () => {
  try {
    const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/chanel_parfums';
    console.log(`[Database Seeder]: Connecting to MongoDB at ${mongoUri}...`);
    
    if (mongoose.connection.readyState === 0) {
      await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 10000 });
    }

    // Seed Perfumes catalog
    const count = await Perfume.countDocuments();
    if (count === 0) {
      await Perfume.insertMany(BOUTIQUE_CATALOG);
      console.log(`[Database Seeder]: Successfully seeded ${BOUTIQUE_CATALOG.length} perfumes into MongoDB.`);
    } else {
      console.log(`[Database Seeder]: Catalog already populated with ${count} perfumes.`);
    }

    // Seed Harvest calendar
    const harvestCount = await Harvest.countDocuments();
    if (harvestCount === 0) {
      await Harvest.insertMany(GRASSE_HARVEST);
      console.log(`[Database Seeder]: Successfully seeded Grasse harvest data into MongoDB.`);
    }

    if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
      await mongoose.connection.close();
      console.log('[Database Seeder]: Completed successfully.');
      process.exit(0);
    }
  } catch (error) {
    console.warn(`[Database Seeder Warning]: ${error.message}`);
    if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
      process.exit(0);
    }
  }
};

if (process.argv[1] && process.argv[1].endsWith('seed.js')) {
  seedDatabase();
}
