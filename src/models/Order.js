import mongoose from 'mongoose';

const OrderSchema = new mongoose.Schema(
  {
    orderNumber: { type: String, required: true, unique: true },
    items: { type: Array, default: [] },
    total: { type: Number, default: 0 },
    guestEmail: { type: String },
    status: { type: String, default: 'Confirmed' },
  },
  { timestamps: true }
);

export const Order = mongoose.model('Order', OrderSchema);
