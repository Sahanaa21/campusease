const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
  message: String,
  role: { type: String, enum: ["student", "faculty", "admin"], default: "student" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Notification", notificationSchema);
