import mongoose from 'mongoose';

const UserSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    vipStatus: { type: String, default: 'Privilège Chanel Member' },
    memberSince: { type: String, default: () => new Date().getFullYear().toString() },
    savedAddress: {
      street: { type: String, default: '31 Rue Cambon' },
      city: { type: String, default: 'Paris' },
      country: { type: String, default: 'France' },
      postalCode: { type: String, default: '75001' },
    },
  },
  { timestamps: true }
);

export const User = mongoose.model('User', UserSchema);
