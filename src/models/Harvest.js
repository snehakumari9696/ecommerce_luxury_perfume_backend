import mongoose from 'mongoose';

const HarvestSchema = new mongoose.Schema(
  {
    month: { type: String, required: true },
    flower: { type: String, required: true },
    harvest: { type: String, required: true },
    yield: { type: String, required: true },
  },
  { timestamps: true }
);

export const Harvest = mongoose.model('Harvest', HarvestSchema);
