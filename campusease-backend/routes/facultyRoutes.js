const express = require("express");
const User = require("../models/User");
const router = express.Router();

// List faculty with cabins
router.get("/", async (req, res) => {
  const faculty = await User.find({ role: "faculty" });
  res.json(faculty);
});

module.exports = router;
