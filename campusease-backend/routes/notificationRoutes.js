const express = require("express");
const Notification = require("../models/Notification");
const router = express.Router();

// Get all notifications
router.get("/", async (req, res) => {
  const notes = await Notification.find().sort({ createdAt: -1 });
  res.json(notes);
});

module.exports = router;
