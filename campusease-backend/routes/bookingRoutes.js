const express = require("express");
const Booking = require("../models/Booking");
const Classroom = require("../models/Classroom");
const auth = require("../middleware/authMiddleware");

const router = express.Router();

// Create a booking (faculty/admin only)
router.post("/", auth, async (req, res) => {
  try {
    if (req.user.role !== "faculty" && req.user.role !== "admin") {
      return res.status(403).json({ message: "Only faculty can book classrooms" });
    }

    const { classroomId, timeSlot } = req.body;

    if (!classroomId || !timeSlot) {
      return res.status(400).json({ message: "classroomId and timeSlot are required" });
    }

    // Check if classroom exists
    const classroom = await Classroom.findById(classroomId);
    if (!classroom) {
      return res.status(404).json({ message: "Classroom not found" });
    }

    // Create booking
    const booking = new Booking({
      classroom: classroomId,
      bookedBy: req.user.id, // fixed to match schema
      timeSlot,
    });

    await booking.save();

    res.json({ message: "Booking created successfully", booking });
  } catch (err) {
    console.error("Booking error:", err);
    res.status(500).json({ message: "Booking failed", error: err.message });
  }
});

// Get all bookings (any logged-in user)
router.get("/", auth, async (req, res) => {
  try {
    const bookings = await Booking.find()
      .populate("classroom", "name location")
      .populate("bookedBy", "name email role"); // must match model field

    res.json(bookings);
  } catch (err) {
    console.error("Get bookings error:", err);
    res.status(500).json({ message: "Failed to fetch bookings", error: err.message });
  }
});

module.exports = router;
