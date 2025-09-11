const mongoose = require("mongoose");

const classroomSchema = new mongoose.Schema({
  name: String,
  building: String,
  capacity: Number,
  isBooked: { type: Boolean, default: false }
});

module.exports = mongoose.model("Classroom", classroomSchema);
