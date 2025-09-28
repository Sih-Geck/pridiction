// routes/authRoutes.js
const express = require('express');
const router = express.Router();
const { registerUser, loginUser } = require('../controllers/authController');

router.post('/register', registerUser);
router.post('/login', loginUser);

module.exports = router;



// const express = require("express");
// const RefreshToken = require("../models/RefreshToken");
// const { generateAccessToken } = require("../utils/token");
// const User = require("../models/User");
// const { registerUser, loginUser } = require("../controllers/authController");

// const router = express.Router();

// // Register
// router.post("/register", registerUser);

// // Login
// router.post("/login", loginUser);

// // Refresh endpoint
// router.post("/refresh", async (req, res) => {
//   try {
//     const refreshToken = req.cookies.refreshToken;
//     if (!refreshToken) return res.status(401).json({ message: "No refresh token" });

//     const tokenDoc = await RefreshToken.findOne({ token: refreshToken });
//     if (!tokenDoc || tokenDoc.expiresAt < new Date()) {
//       return res.status(403).json({ message: "Invalid or expired refresh token" });
//     }

//     const user = await User.findById(tokenDoc.user);
//     if (!user) return res.status(404).json({ message: "User not found" });

//     const accessToken = generateAccessToken(user);
//     res.json({ accessToken });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// });

// module.exports = router;
