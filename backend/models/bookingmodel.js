const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  bookingId: {
    type: String,
    unique: true,
    required: true,
    default: () => `BKG-${Date.now()}-${Math.floor(Math.random() * 1000)}`
  },
  customer: {
    name: String,
    email: String,
    phone: String
  },
  vehicleType: String,
  pickupLocation: String,
  pickupDate: Date,
  durationHours: Number,
  driverNeeded: Boolean,
  bookingReference: String,
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Booking', bookingSchema);
