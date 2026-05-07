const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const authRoutes = require("./routes/auth");
const postRoutes = require("./routes/post");
const commentRoutes = require("./routes/comment");

const app = express();

// ✅ MIDDLEWARE (VERY IMPORTANT ORDER)
app.use(cors());
app.use(express.json()); // 👈 must be BEFORE routes

// ✅ ROUTES
app.use("/api/auth", authRoutes);
app.use("/api/posts", postRoutes);
app.use("/api/comments", commentRoutes);

// ✅ TEST ROUTE
app.get("/", (req, res) => {
  res.send("API is running");
});

// ✅ DEBUG ROUTE (optional)
const User = require("./models/User");
app.get("/users", async (req, res) => {
  const users = await User.find();
  res.json(users);
});

// ✅ CONNECT DB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch(err => console.log("DB Error:", err));

// ✅ START SERVER
app.listen(5000, () => {
  console.log("Server running on port 5000");
});