const mongoose = require("mongoose");

const timetableSchema = new mongoose.Schema({
  course: String,
  faculty: String,
  classroom: String,
  timeSlot: String,
  day: String
});

module.exports = mongoose.model("Timetable", timetableSchema);
