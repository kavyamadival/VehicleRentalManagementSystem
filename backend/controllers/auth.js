const User = require("../models/User");
const jwt = require("jsonwebtoken");

// Hardcoded admin/owner credentials (use env vars in production)
const ADMIN_EMAIL = "admin@system.com";
const ADMIN_PASSWORD = "admin123";
const OWNER_EMAIL = "owner@system.com";
const OWNER_PASSWORD = "owner123";

// In backend (authController.js)
exports.register = async (req, res) => {
  try {
    const { email } = req.body;
    const userExists = await User.findOne({ email });
    
    if (userExists) {
      console.log("User already exists:", email); // Debug log
      return res.status(400).json({ error: "Email already registered" });
    }
    
    const user = await User.create(req.body);
    console.log("New user created:", user); // Debug log
    res.status(201).json(user);
  } catch (err) {
    console.error("Registration error:", err.message); // Critical
    res.status(500).json({ error: "Server error during registration" });
  }
};
exports.login = async (req, res) => {
  const { email, password } = req.body;
  console.log("Login attempt for:", email); // Debug log

  const user = await User.findOne({ email });
  if (!user) {
    console.log("User not found:", email); // Debug log
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const isMatch = await bcrypt.compare(password, user.password);
  console.log("Password match:", isMatch); // Debug log

  if (!isMatch) {
    return res.status(401).json({ error: "Invalid credentials" });
  }

  const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, { expiresIn: "1h" });
  res.json({ token });
};