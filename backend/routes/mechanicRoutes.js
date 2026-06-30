const express = require("express");
const router = express.Router();
const Mechanic = require("../models/Mechanic");

router.post("/add-mechanic", async (req, res) => {
  try {
    console.log("Received request:", req.body); // Debugging log

    const { name, email, mobile, salary } = req.body;

    if (!name || !email || !mobile || !salary) {
      console.log("Missing fields:", { name, email, mobile, salary });
      return res.status(400).json({ message: "All fields are required." });
    }

    const existingMechanic = await Mechanic.findOne({ email });
    if (existingMechanic) {
      console.log("Mechanic already exists with email:", email);
      return res.status(400).json({ message: "Mechanic already exists." });
    }

    const newMechanic = new Mechanic({ name, email, mobile, salary });
    await newMechanic.save();

    console.log("Mechanic added:", newMechanic);
    res.status(201).json({ message: "Mechanic added successfully!" });
  } catch (error) {
    console.error("Error adding mechanic:", error);
    res.status(500).json({ message: "Failed to add mechanic.", error: error.message });
  }
});
router.get("/api/mechanics", async (req, res) => {
  try {
    const mechanics = await Mechanic.find();
    res.json(mechanics);
  } catch (error) {
    res.status(500).json({ message: "Failed to retrieve mechanics", error });
  }
});

module.exports = router;


module.exports = router;

// Update mechanic by ID
router.put("/:id", async (req, res) => {
  try {
    const updatedMechanic = await Mechanic.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(updatedMechanic);
  } catch (err) {
    res.status(500).json({ message: "Failed to update mechanic" });
  }
});

// Delete mechanic by ID
router.delete("/:id", async (req, res) => {
  try {
    await Mechanic.findByIdAndDelete(req.params.id);
    res.json({ message: "Mechanic deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete mechanic" });
  }
});

module.exports = router;