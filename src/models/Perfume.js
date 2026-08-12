import mongoose from 'mongoose';

const PerfumeSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true },
    title: { type: String, required: true },
    category: {
      type: String,
      required: true,
      enum: ['icons', 'exclusifs', 'leseaux', 'homme'],
    },
    subtitle: { type: String, required: true },
    year: { type: String, required: true },
    perfumer: { type: String, required: true },
    price: { type: String, required: true },
    numericPrice: { type: Number, required: true },
    concentration: {
      type: String,
      required: true,
      enum: ['Parfum', 'Eau de Parfum', 'Eau de Toilette'],
    },
    image: { type: String, required: true },
    notes: {
      top: [{ type: String }],
      heart: [{ type: String }],
      base: [{ type: String }],
    },
    olfactoryFamily: { type: String, required: true },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

export const Perfume = mongoose.model('Perfume', PerfumeSchema);
