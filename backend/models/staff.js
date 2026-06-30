const mongoose = require("mongoose");

const StaffSchema = new mongoose.Schema({
    name: String,
    email: { type: String, unique: true },
    password: String,
    role: { type: String, enum: ["Owner", "Admin", "Reception"] }
});

module.exports = mongoose.model("Staff", StaffSchema);
