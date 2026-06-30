const mongoose = require("mongoose");

const mechanicSchema = new mongoose.Schema({
  fullName: String,
  age: Number,
  email: String,
  phone: String,
  expertise: String,
  experience: Number,
  certifications: String,
  resume: String,
  password: String, // <-- Add this

  status: {
    type: String,
    enum: ["Pending", "Approved", "Rejected"],
    default: "Pending"
  } // <-- And this
});
const Mechanic = mongoose.model("Mechanic", mechanicSchema);
module.exports = Mechanic;
