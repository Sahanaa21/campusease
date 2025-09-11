const express = require("express");
const Timetable = require("../models/Timetable");
const router = express.Router();

router.get("/", async (req, res) => {
  const data = await Timetable.find();
  res.json(data);
});

module.exports = router;
