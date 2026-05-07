const express = require("express");
const router = express.Router();
const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

// ======================
// ✅ SIGNUP ROUTE
// ======================
router.post("/signup", async (req, res) => {
  try {
    const { username, email, password } = req.body;

    // 🔍 check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ message: "Email already exists" });
    }

    // 🔐 hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // 💾 create user
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    });

    const savedUser = await newUser.save();

    // 🚫 remove password from response
    const { password: _, ...userData } = savedUser._doc;

    res.status(201).json({
      message: "User created successfully",
      user: userData,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ======================
// ✅ LOGIN ROUTE
// ======================
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    // 🔍 check user exists
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }

    // 🔐 compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ message: "Invalid password" });
    }

    // 🎟️ create JWT token
    const token = jwt.sign(
      { id: user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    // 🚫 remove password from response
    const { password: _, ...userData } = user._doc;

    // 🚀 send response
    res.status(200).json({
      message: "Login successful",
      token,
      user: userData,
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;

