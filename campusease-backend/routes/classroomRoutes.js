const express = require("express");
const Classroom = require("../models/Classroom");
const router = express.Router();

// Add classroom (admin use)
router.post("/", async (req, res) => {
  const room = new Classroom(req.body);
  await room.save();
  res.json(room);
});

// Get all classrooms
router.get("/", async (req, res) => {
  const rooms = await Classroom.find();
  res.json(rooms);
});

module.exports = router;
