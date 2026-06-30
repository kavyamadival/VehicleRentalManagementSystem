const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const cors = require('cors');
const multer = require("multer"); 
const path = require("path");
const Driver = require('./models/Driver');
const Mechanic = require("./models/Mechanic");
const Booking = require('./models/bookingmodel'); // <-- Ensure this path is correct


const nodemailer = require("nodemailer");



const app = express();
app.use(express.json());
app.use(cors());


// Database Connection - Use vehicleManagement database consistently
mongoose.connect('mongodb://localhost:27017/vehicleManagement', {
  useNewUrlParser: true,
  useUnifiedTopology: true
})
.then(() => console.log('✅ Connected to MongoDB (vehicleManagement)'))
.catch(err => console.error('❌ MongoDB connection error:', err));

// User Schema (for multi-role auth)
const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true,
    trim: true
  },
  password: { type: String, required: true },
  role: { 
    type: String, 
    required: true, 
    enum: ['user', 'admin', 'driver', 'mechanic', 'owner'],
    default: 'user'
  }
});
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  },
});

const upload = multer({ storage });

// Staff Schema (for vehicle management system)
const staffSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { 
    type: String, 
    required: true, 
    unique: true,
    lowercase: true,
    trim: true
  },
  password: { type: String, required: true },
  role: { 
    type: String, 
    required: true,
    enum: ['Owner', 'Admin', 'Reception']
  }
});

// Add password hashing middleware to both schemas
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

staffSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  this.password = await bcrypt.hash(this.password, 10);
  next();
});

// Create models
const User = mongoose.model('User', userSchema);
const Staff = mongoose.models.Staff || mongoose.model('Staff', staffSchema);


// Vehicle Schema
const vehicleSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, enum: ['4-wheeler', 'tempo-traveller'], required: true },
  price: { type: Number, required: true },
  capacity: { type: Number, required: true },
  isAvailable: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

const Vehicle = mongoose.model('Vehicle', vehicleSchema);


// JWT Secret
const JWT_SECRET = 'your_jwt_secret_key';

// Authentication Middleware
const authMiddleware = async (req, res, next) => {
  let token;
  
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  
  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = await User.findById(decoded.id).select('-password');
    next();
  } catch (error) {
    console.error('Authentication error:', error);
    res.status(401).json({ message: 'Not authorized, token failed' });
  }
};

// Staff Authentication Middleware
const staffAuthMiddleware = async (req, res, next) => {
  let token;
  
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }
  
  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token' });
  }
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    req.staff = await Staff.findById(decoded.id).select('-password');
    next();
  } catch (error) {
    console.error('Staff authentication error:', error);
    res.status(401).json({ message: 'Not authorized, token failed' });
  }
};

// Authorization Middleware
const authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        message: `User role ${req.user.role} is not authorized to access this route` 
      });
    }
    next();
  };
};

// Staff Authorization Middleware
const staffAuthorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.staff.role)) {
      return res.status(403).json({ 
        message: `Staff role ${req.staff.role} is not authorized to access this route` 
      });
    }
    next();
  };
};
app.post('/api/register', async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);  // 🔐 HASHED

    const user = new User({
      name,
      email: email.toLowerCase().trim(),
      password: hashedPassword,
      role: 'user'
    });

    await user.save();
    res.status(201).json({ message: 'User registered successfully' });
  } catch (err) {
    console.error("Register error:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});
app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    console.log("Login attempt:", email);

    const user = await User.findOne({ email: email.toLowerCase().trim() });

    if (!user) {
      console.log("User not found");
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    console.log("Stored hashed password:", user.password);
    const isMatch = await bcrypt.compare(password, user.password);
    console.log("Password match:", isMatch);

    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: '1h' });
    res.json({ token, role: user.role });

  } catch (err) {
    console.error("Login error:", err.message);
    res.status(500).json({ message: 'Server error' });
  }
});

// Staff Login
app.post("/api/staff/login", async (req, res) => {
  console.log("🔹 Staff Login Request:", req.body);

  const { email, password, role } = req.body;

  if (!email || !password || !role) {
    return res.status(400).json({ 
      message: "Email, password and role are required" 
    });
  }

  try {
    const normalizedEmail = email.toLowerCase().trim();
    
    const staff = await Staff.findOne({ 
      email: normalizedEmail,
      role: role 
    });

    if (!staff) {
      console.log("❌ Staff not found:", normalizedEmail, role);
      return res.status(401).json({ 
        message: "Invalid credentials or role mismatch" 
      });
    }

    const isMatch = await bcrypt.compare(password, staff.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { 
        id: staff._id, 
        role: staff.role,
        isStaff: true
      },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    console.log("✅ Staff login successful:", staff.email);
    
    res.json({ 
      token, 
      role: staff.role,
      redirectTo: getDashboardPath(staff.role),
      message: "Login successful"
    });
  } catch (error) {
    console.error("🔥 Staff Login Error:", error);
    res.status(500).json({ 
      message: "Server error during staff login",
      error: error.message 
    });
  }
});

// Helper function to determine dashboard path
function getDashboardPath(role) {
  const paths = {
    'Owner': '/owner-dashboard',
    'Admin': '/admin-dashboard',
    'Reception': '/reception-dashboard'
  };
  return paths[role] || '/';
}

// Staff Dashboard Route
app.get('/api/staff/dashboard', staffAuthMiddleware, (req, res) => {
  res.json({ 
    message: `Welcome to ${req.staff.role} dashboard`,
    staff: {
      name: req.staff.name,
      email: req.staff.email,
      role: req.staff.role
    }
  });
});

// Seed Staff (Temporary - Remove in production)
app.post('/api/seed-staff', async (req, res) => {
  try {
    const staffData = [
      { name: "John Doe", email: "owner@gmail.com", password: "owner123", role: "Owner" },
      { name: "Alice Smith", email: "admin@gmail.com", password: "admin123", role: "Admin" },
      { name: "Bob Johnson", email: "reception@gmail.com", password: "dhanu", role: "Reception" }
    ];

    await Staff.deleteMany();
    
    const createdStaff = await Promise.all(
      staffData.map(async staff => {
        const hashedPassword = await bcrypt.hash(staff.password, 10);
        return Staff.create({
          ...staff,
          password: hashedPassword
        });
      })
    );

    res.json({
      message: "Staff seeded successfully",
      count: createdStaff.length,
      staff: createdStaff.map(s => ({
        name: s.name,
        email: s.email,
        role: s.role
      }))
    });
  } catch (error) {
    res.status(500).json({ 
      message: "Error seeding staff",
      error: error.message 
    });
  }
});


// Protected route example
app.get('/api/dashboard', authMiddleware, (req, res) => {
  res.json({ 
    message: 'Dashboard data',
    user: {
      name: req.user.name,
      email: req.user.email,
      role: req.user.role
    }
  });
});
// Routes
app.post('/api/bookings', async (req, res) => {
  try {
    const {
      customer,
      vehicleType,
      pickupLocation,
      pickupDate,
      durationHours,
      driverNeeded
    } = req.body;

    if (!customer.name || !customer.email || !customer.phone || !pickupLocation || !pickupDate) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const newBooking = new Booking({
      customer,
      vehicleType,
      pickupLocation,
      pickupDate,
      durationHours,
      driverNeeded,
      bookingReference: `REF-${Date.now()}`
    });

    await newBooking.save();

    res.status(201).json({ message: "Booking successful", booking: newBooking });
  } catch (err) {
    console.error('Error saving booking:', err);
    res.status(500).json({ message: "Internal Server Error" });
  }
});
app.get('/api/bookings', async (req, res) => {
  try {
    const bookings = await Booking.find();
    if (!bookings) {
      return res.status(404).json({ message: 'No bookings found' });
    }
    res.json(bookings);
  } catch (err) {
    console.error('Error fetching bookings:', err);
    res.status(500).json({ message: 'Error fetching bookings' });
  }
});


app.put('/admin/assign-driver/:bookingId', async (req, res) => {
  const { bookingId } = req.params;
  const { driverId } = req.body;

  try {
    const booking = await Booking.findByIdAndUpdate(
      bookingId,
      { driverId },
      { new: true }
    );

    if (!booking) {
      return res.status(404).json({ message: 'Booking not found' });
    }

    const driver = await Driver.findById(driverId);
    const driverName = driver ? driver.fullName : '';

    res.json({ message: 'Driver assigned successfully', driverName });
  } catch (error) {
    console.error('Error assigning driver:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});
app.get('/api/drivers', async (req, res) => {
  try {
    const { status, available, vehicleType } = req.query;

    const query = {
      status: 'Approved',
      available: true,
      ...(vehicleType && { vehicleType })
    };

    const drivers = await Driver.find(query);
    res.status(200).json(drivers);
  } catch (error) {
    res.status(500).json({ message: "Error fetching available drivers", error });
  }
});

// Set driver as unavailable
app.put('/api/driver/:id/unavailable', async (req, res) => {
  try {
    await Driver.findByIdAndUpdate(req.params.id, { available: false });
    res.status(200).json({ message: "Driver marked as unavailable" });
  } catch (error) {
    res.status(500).json({ message: "Error updating driver", error });
  }
});

// Set driver as available
app.put('/api/driver/:id/available', async (req, res) => {
  try {
    await Driver.findByIdAndUpdate(req.params.id, { available: true });
    res.status(200).json({ message: "Driver marked as available" });
  } catch (error) {
    res.status(500).json({ message: "Error updating driver", error });
  }
});

// API: Submit Driver Application
app.post("/apply/driver", upload.fields([{ name: "license" }, { name: "resume" }]), async (req, res) => {
  try {
    const { fullName, age, email, phone, experience } = req.body;
    const license = req.files["license"] ? req.files["license"][0].path : "";
    const resume = req.files["resume"] ? req.files["resume"][0].path : "";

    const newDriver = new Driver({ fullName, age, email, phone, experience, license, resume });
    await newDriver.save();

    res.status(201).json({ message: "Application submitted successfully!" });
  } catch (error) {
    res.status(500).json({ message: "Error submitting application", error });
  }
});

// API: Get All Drivers for Admin Dashboard
app.get("/admin/drivers", async (req, res) => {
  try {
    const drivers = await Driver.find();
    res.status(200).json(drivers);
  } catch (error) {
    res.status(500).json({ message: "Error fetching drivers", error });
  }
});

// API: Approve or Reject Driver
app.put("/admin/driver/:id", async (req, res) => {
  try {
    const { status } = req.body;
    await Driver.findByIdAndUpdate(req.params.id, { status });
    res.status(200).json({ message: `Driver application ${status}` });
  } catch (error) {
    res.status(500).json({ message: "Error updating application", error });
  }
});
app.put("/admin/drivers/:id", async (req, res) => {
  try {
    const { action } = req.body;
    const driver = await Driver.findById(req.params.id);
    if (!driver) return res.status(404).json({ message: "Driver not found" });

    if (action === "approve") {
      driver.status = "Approved";

      // Set a default password if not set
      if (!driver.password) {
        driver.password = "Driver@123"; // customize if needed
      }

      // Save driver to DB
      await driver.save();

      // Email setup
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: "dhanushpoojary7d@gmail.com",
          pass: "wqytebtttpzslfpq", // App Password, not Gmail login password
        },
      });

      const mailOptions = {
        from: "dhanushpoojary7d@gmail.com",
        to: driver.email,
        subject: "Driver Account Approved - Login Info",
        html: `
          <h3>Your Driver Account has been Approved!</h3>
          <p><strong>Email:</strong> ${driver.email}</p>
          <p><strong>Password:</strong> ${driver.password}</p>
          <p>Please login at: <a href="http://localhost:3000/driver/login">Driver Login</a></p>
        `,
      };

      await transporter.sendMail(mailOptions);
    } else if (action === "reject") {
      driver.status = "Rejected";
      await driver.save();
    } else {
      return res.status(400).json({ message: "Invalid action" });
    }

    res.status(200).json({ message: `Driver ${action}d successfully` });
  } catch (error) {
    console.error("Error processing driver approval:", error);
    res.status(500).json({ message: "Internal Server Error", error });
  }
});
app.get('/admin/drivers', async (req, res) => {
  try {
      const drivers = await Driver.find(); // Fetch all drivers
      res.json(drivers);  // Send response to the frontend
  } catch (error) {
      res.status(500).json({ message: "Error fetching drivers" });
  }
});
app.post('/login/driver', async (req, res) => {
  const { email, password } = req.body;

  try {
    const driver = await Driver.findOne({ email });
    console.log("🔍 Driver Found:", driver);

    if (!driver) {
      return res.status(404).json({ message: 'Driver not found' });
    }

    if (driver.password !== password) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    res.status(200).json({
      message: 'Login successful',
      driver: {
        id: driver._id,
        email: driver.email,
        name: driver.name,
        status: driver.status,
      },
    });
  } catch (error) {
    console.error("Driver Login Error:", error);
    res.status(500).json({ message: 'Server error' });
  }
});


app.post("/apply/mechanic", upload.fields([{ name: "certifications" }, { name: "resume" }]), async (req, res) => {
  try {
    const { fullName, age, email, phone, expertise, experience } = req.body;
    const certifications = req.files["certifications"] ? req.files["certifications"][0].path : "";
    const resume = req.files["resume"] ? req.files["resume"][0].path : "";

    const newMechanic = new Mechanic({
      fullName,
      age,
      email,
      phone,
      expertise,
      experience,
      certifications,
      resume,
    });

    await newMechanic.save();
    res.status(201).json({ message: "Mechanic application submitted successfully!" });
  } catch (error) {
    console.error("Mechanic Application Error:", error);
    res.status(500).json({ message: "Error submitting mechanic application", error });
  }
});
app.listen(5000, () => console.log('Server running on port 5000'));
// 📌 GET: Fetch All Mechanics (Admin Panel)
app.get("/admin/mechanics", async (req, res) => {
  try {
    const mechanics = await Mechanic.find();
    res.status(200).json(mechanics);
  } catch (error) {
    res.status(500).json({ message: "Error fetching mechanics", error });
  }
});
app.put("/admin/mechanics/:id", async (req, res) => {
  try {
    const { action } = req.body;
    const mechanic = await Mechanic.findById(req.params.id);
    if (!mechanic) return res.status(404).json({ message: "Mechanic not found" });

    if (action === "approve") {
      mechanic.status = "Approved";

      // Set a default password if not set (you can customize this logic)
      if (!mechanic.password) {
        mechanic.password = "Mechanic@123"; // set any default or generate one
      }

      // Save mechanic to ensure password is saved
      await mechanic.save();

      // Email setup
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: "dhanushpoojary7d@gmail.com", // ✅ your Gmail (App Password enabled)
          pass: "wqytebtttpzslfpq",            // ✅ Gmail App Password (not regular password!)
        },
      });

      const mailOptions = {
        from: "dhanushpoojary7d@gmail.com",
        to: mechanic.email,
        subject: "Mechanic Account Approved - Login Info",
        html: `
          <h3>Your Mechanic Account has been Approved!</h3>
          <p><strong>Email:</strong> ${mechanic.email}</p>
          <p><strong>Password:</strong> ${mechanic.password}</p>
          <p>Please login at: <a href="http://localhost:3000/mechanic/login">Mechanic Login</a></p>
        `,
      };

      await transporter.sendMail(mailOptions);
    } else if (action === "reject") {
      mechanic.status = "Rejected";
      await mechanic.save();
    } else {
      return res.status(400).json({ message: "Invalid action" });
    }

    res.status(200).json({ message: `Mechanic ${action}d successfully` });
  } catch (error) {
    console.error("Error sending email or saving mechanic:", error);
    res.status(500).json({ message: "Internal Server Error", error });
  }
});
app.post('/login/mechanic', async (req, res) => {
  const { email, password } = req.body;

  try {
    const mechanic = await Mechanic.findOne({ email });
    console.log("🔍 Mechanic Found:", mechanic); // 👈 add this

    if (!mechanic) {
      return res.status(404).json({ message: 'Mechanic not found' });
    }

    if (mechanic.password !== password) {
      return res.status(401).json({ message: 'Invalid password' });
    }

    res.status(200).json({
      message: 'Login successful',
      mechanic: {
        id: mechanic._id,
        email: mechanic.email,
        name: mechanic.name,
        status: mechanic.status,
      },
    });
  } catch (error) {
    console.error("Mechanic Login Error:", error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Start server
const PORT = 5001;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
// Enhanced driver assignment endpoint
app.put('/admin/assign-driver/:bookingId', async (req, res) => {
  const { bookingId } = req.params;
  const { driverId } = req.body;

  try {
    // 1. Find the booking and driver
    const booking = await Booking.findById(bookingId);
    const driver = await Driver.findById(driverId);

    if (!booking || !driver) {
      return res.status(404).json({ 
        success: false,
        message: 'Booking or driver not found' 
      });
    }

    // 2. Update booking with driver assignment and trip details
    const updatedBooking = await Booking.findByIdAndUpdate(
      bookingId,
      { 
        driverId,
        status: 'Assigned',
        assignedAt: new Date(),
        tripDetails: {
          pickupLocation: booking.pickupLocation,
          pickupTime: booking.pickupDate,
          customerName: booking.customer.name,
          customerPhone: booking.customer.phone,
          vehicleType: booking.vehicleType,
          duration: booking.durationHours
        }
      },
      { new: true }
    ).populate('driverId', 'fullName phone email');

    // 3. Update driver's current assignment
    await Driver.findByIdAndUpdate(driverId, {
      currentAssignment: {
        bookingId: booking._id,
        status: 'Assigned',
        ...updatedBooking.tripDetails
      },
      isAvailable: false
    });

    // 4. Send notification to driver (email or in-app)
    try {
      const transporter = nodemailer.createTransport({
        service: "gmail",
        auth: {
          user: "dhanushpoojary7d@gmail.com",
          pass: "wqytebtttpzslfpq",
        },
      });

      const mailOptions = {
        from: "dhanushpoojary7d@gmail.com",
        to: driver.email,
        subject: "New Trip Assignment",
        html: `
          <h3>You've been assigned a new trip!</h3>
          <p><strong>Customer:</strong> ${booking.customer.name}</p>
          <p><strong>Pickup Location:</strong> ${booking.pickupLocation}</p>
          <p><strong>Pickup Time:</strong> ${new Date(booking.pickupDate).toLocaleString()}</p>
          <p><strong>Contact:</strong> ${booking.customer.phone}</p>
          <p><strong>Vehicle Type:</strong> ${booking.vehicleType}</p>
          <p><strong>Duration:</strong> ${booking.durationHours} hours</p>
          <p>Please check your dashboard for more details.</p>
        `,
      };

      await transporter.sendMail(mailOptions);
    } catch (emailError) {
      console.error("Failed to send email notification:", emailError);
    }

    res.json({
      success: true,
      message: 'Driver assigned successfully',
      booking: updatedBooking
    });

  } catch (error) {
    console.error('Assignment error:', error);
    res.status(500).json({ 
      success: false,
      message: 'Failed to assign driver',
      error: error.message 
    });
  }
});
// Get driver's current assignment
app.get('/api/driver/assignments', authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== 'driver') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const driver = await Driver.findById(req.user.id)
      .populate('currentAssignment.bookingId');

    if (!driver) {
      return res.status(404).json({ message: 'Driver not found' });
    }

    res.json({
      currentAssignment: driver.currentAssignment,
      upcomingAssignments: [] // Can implement later
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});

// Update trip status (started, completed, etc.)
app.put('/api/driver/assignments/:id/status', authMiddleware, async (req, res) => {
  try {
    const { status } = req.body;
    const driver = await Driver.findById(req.user.id);

    if (!driver || !driver.currentAssignment) {
      return res.status(404).json({ message: 'No active assignment' });
    }

    // Update driver's assignment status
    driver.currentAssignment.status = status;
    await driver.save();

    // If trip completed, mark driver as available
    if (status === 'Completed') {
      await Driver.findByIdAndUpdate(req.user.id, {
        isAvailable: true,
        $unset: { currentAssignment: 1 }
      });

      // Update booking status
      await Booking.findByIdAndUpdate(driver.currentAssignment.bookingId, {
        status: 'Completed',
        completedAt: new Date()
      });
    }

    res.json({ 
      success: true,
      message: `Trip marked as ${status}` 
    });

  } catch (error) {
    res.status(500).json({ message: 'Server error', error });
  }
});
