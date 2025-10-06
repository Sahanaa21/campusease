const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();
const app = express();

// ✅ Middleware
app.use(cors({ origin: "*", credentials: true }));
app.use(express.json());

// ✅ Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/classrooms", require("./routes/classroomRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));
app.use("/api/timetable", require("./routes/timetableRoutes"));
app.use("/api/faculty", require("./routes/facultyRoutes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));

// ✅ Test route
app.get("/", (req, res) => {
  res.send("CampusEase Backend is Running ✅");
});

// ✅ MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.error("❌ MongoDB Connection Error:", err.message));

// ✅ Start server
const PORT = process.env.PORT || 5000;

// IMPORTANT: use "0.0.0.0" so it’s accessible from your phone/web
app.listen(PORT, "0.0.0.0", () => {
  console.log(`🚀 Backend running on http://0.0.0.0:${PORT}`);
});
