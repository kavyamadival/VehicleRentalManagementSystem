const mongoose = require("mongoose");

const driverSchema = new mongoose.Schema({
  fullName: String,
  age: Number,
  email: String,
  phone: String,
  experience: Number,
  license: String,
  resume: String,
  password: String, // <-- Add this
  status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending"
  } // <-- And this
});

module.exports = mongoose.model("Driver", driverSchema);
