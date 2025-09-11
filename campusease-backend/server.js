const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/classrooms", require("./routes/classroomRoutes"));
app.use("/api/bookings", require("./routes/bookingRoutes"));
app.use("/api/timetable", require("./routes/timetableRoutes"));
app.use("/api/faculty", require("./routes/facultyRoutes"));
app.use("/api/notifications", require("./routes/notificationRoutes"));

// MongoDB connection
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB Connected"))
  .catch(err => console.log(err));

app.listen(5000, () => console.log("🚀 Backend running on port 5000"));
