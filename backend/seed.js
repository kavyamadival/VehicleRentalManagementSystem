const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const Staff = require("./models/staff");  // Import the Staff model
 // Ensure correct path

// 🔗 Connect to MongoDB
mongoose.connect("mongodb://127.0.0.1:27017/vehicleManagement", {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log("✅ Connected to MongoDB"))
.catch(err => console.log("❌ DB Connection Error:", err));

// 📌 Predefined staff members
const staffData = [
  { name: "John Doe", email: "owner@gmail.com", password: "owner123", role: "Owner" },
  { name: "Alice Smith", email: "admin@gmail.com", password: "admin123", role: "Admin" },
  { name: "Bob Johnson", email: "reception@gmail.com", password: "dhanu", role: "Reception" }
];

const seedStaff = async () => {
  try {
    console.log("🔄 Seeding staff data...");

    await Staff.deleteMany(); // Clear previous data
    console.log("🗑️ Existing staff deleted");

    for (let staff of staffData) {
      console.log(`➡️ Creating staff: ${staff.name} - ${staff.email}`);
      staff.password = await bcrypt.hash(staff.password, 10); // Hash password
      const newStaff = new Staff(staff);
      await newStaff.save();
      console.log(`✅ Saved: ${newStaff.email}`);
    }

    console.log("✅ Staff accounts successfully created!");
    mongoose.connection.close();
  } catch (error) {
    console.error("❌ Seeding Error:", error);
    mongoose.connection.close();
  }
};

// 🚀 Run seeding function
seedStaff();
