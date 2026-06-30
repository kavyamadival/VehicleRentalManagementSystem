const express = require("express");
const Driver = require("../models/Driver");

const router = express.Router();

// Add Driver API
router.post("/add-driver", async (req, res) => {
    try {
      console.log("Received data:", req.body); // Log request body
  
      const { name, email, mobile, license, salary } = req.body;
      if (!name || !email || !mobile || !license || !salary) {
        return res.status(400).json({ message: "All fields are required." });
      }
  
      const newDriver = new Driver({ name, email, mobile, license, salary });
      await newDriver.save();
  
      res.status(201).json({ message: "Driver added successfully!" });
    } catch (error) {
      console.error("Error adding driver:", error);
      res.status(500).json({ message: "Failed to add driver.", error });
    }
  });
  

// Get All Drivers
router.get("/drivers", async (req, res) => {
  try {
    const drivers = await Driver.find();
    res.json(drivers);
  } catch (error) {
    console.error("Error fetching drivers:", error);
    res.status(500).json({ message: "Error fetching drivers." });
  }
});

module.exports = router;
// Update driver by ID
router.put("/:id", async (req, res) => {
  try {
    const updatedDriver = await Driver.findByIdAndUpdate(
      req.params.id,
      req.body,  // Update all fields dynamically
      { new: true }
    );

    if (!updatedDriver) {
      return res.status(404).json({ message: "Driver not found" });
    }

    res.json(updatedDriver);
  } catch (error) {
    res.status(500).json({ message: "Error updating driver", error });
  }
});

// Delete driver by ID
router.delete("/:id", async (req, res) => {
  try {
    const deletedDriver = await Driver.findByIdAndDelete(req.params.id);
    if (!deletedDriver) {
      return res.status(404).json({ message: "Driver not found" });
    }
    res.json({ message: "Driver deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: "Error deleting driver", error });
  }
});

module.exports = router;