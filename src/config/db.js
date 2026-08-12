import mongoose from 'mongoose';
import dns from 'dns';

// Fix Node.js SRV record lookup for MongoDB Atlas on Windows
try {
  dns.setServers(['8.8.8.8', '1.1.1.1']);
} catch (e) {
  // Ignore if custom DNS setting is restricted
}

let isConnected = false;

export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb+srv://yt:NbabB9yp7ghKO8MM@yt-complete-backend.jtglvjr.mongodb.net/ecommerce?retryWrites=true&w=majority', {
      serverSelectionTimeoutMS: 10000,
    });
    isConnected = true;
    console.log(`[MongoDB Connected]: Host: ${conn.connection.host} | DB Name: ${conn.connection.name}`);
  } catch (error) {
    isConnected = false;
    console.warn(`[MongoDB Connection Warning]: Could not connect to MongoDB Atlas (${error.message}). Operating in fallback mode.`);
  }
};

export const getIsConnected = () => isConnected;
