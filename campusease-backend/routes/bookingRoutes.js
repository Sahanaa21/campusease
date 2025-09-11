// backend/routes/bookingRoutes.js
const express = require("express");
const Booking = require("../models/Booking");
const Classroom = require("../models/Classroom");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// Create a booking
router.post("/", auth, async (req, res) => {
  try {
    const { classroomId, timeSlot } = req.body;

    // Validate classroom
    const classroom = await Classroom.findById(classroomId);
    if (!classroom) {
      return res.status(404).json({ message: "Classroom not found" });
    }

    // Prevent duplicate booking for the same slot
    const existing = await Booking.findOne({ classroom: classroomId, timeSlot });
    if (existing) {
      return res.status(400).json({ message: "Classroom already booked for this slot" });
    }

    const booking = new Booking({
      classroom: classroomId,
      bookedBy: req.user._id, // user comes from auth middleware
      timeSlot
    });

    await booking.save();

    res.status(201).json({ message: "Booking created successfully", booking });
  } catch (err) {
    console.error("Booking error:", err);
    res.status(500).json({ message: "Booking failed", error: err.message });
  }
});

// Get all bookings
router.get("/", async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("classroom", "name location")
      .populate("bookedBy", "name email role");

    res.json(bookings);
  } catch (err) {
    console.error("Fetch bookings error:", err);
    res.status(500).json({ message: "Failed to fetch bookings", error: err.message });
  }
});

module.exports = router;
