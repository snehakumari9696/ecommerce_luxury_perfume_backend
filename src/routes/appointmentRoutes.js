import express from 'express';
import { Appointment } from '../models/Appointment.js';
import { getIsConnected } from '../config/db.js';

const router = express.Router();

// In-Memory Appointments Fallback Store
const fallbackAppointments = [];

// POST /api/atelier/book
router.post('/book', async (req, res) => {
  try {
    const { boutique, date, time, guestName, guestEmail, desiredService } = req.body;
    const appointmentId = `APT-${Date.now()}`;

    const appointmentData = {
      appointmentId,
      boutique: boutique || 'Place Vendôme, Paris',
      date: date || '2026-09-15',
      time: time || '14:00',
      guestName: guestName || 'Valued Client',
      guestEmail: guestEmail || 'client@chanel.com',
      desiredService: desiredService || 'Private Haute Parfumerie Consultation',
      status: 'Confirmed',
    };

    if (getIsConnected()) {
      await Appointment.create(appointmentData);
    } else {
      fallbackAppointments.push(appointmentData);
    }

    res.json({
      success: true,
      message: `Appointment confirmed at Chanel ${appointmentData.boutique}`,
      appointment: appointmentData,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// GET /api/atelier/appointments
router.get('/appointments', async (req, res) => {
  try {
    if (getIsConnected()) {
      const appointments = await Appointment.find({}).sort({ createdAt: -1 });
      return res.json({ success: true, appointments });
    }
    return res.json({ success: true, appointments: fallbackAppointments });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

export default router;
