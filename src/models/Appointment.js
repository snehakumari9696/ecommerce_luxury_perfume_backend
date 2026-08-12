import mongoose from 'mongoose';

const AppointmentSchema = new mongoose.Schema(
  {
    appointmentId: { type: String, required: true, unique: true },
    boutique: { type: String, required: true, default: 'Place Vendôme, Paris' },
    date: { type: String, required: true },
    time: { type: String, required: true },
    guestName: { type: String, required: true },
    guestEmail: { type: String, required: true },
    desiredService: { type: String, default: 'Private Haute Parfumerie Consultation' },
    status: { type: String, default: 'Confirmed' },
  },
  { timestamps: true }
);

export const Appointment = mongoose.model('Appointment', AppointmentSchema);
