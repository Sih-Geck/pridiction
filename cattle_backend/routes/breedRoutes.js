// const express = require('express');
// const router = express.Router();
// const path = require('path');
// const multer = require('multer');
// const { identifyBreed } = require('../controllers/breedController');

// const storage = multer.diskStorage({
//   destination: function (req, file, cb) {
//     cb(null, path.join(__dirname, '..', 'uploads'));
//   },
//   filename: function (req, file, cb) {
//     const ext = path.extname(file.originalname);
//     const name = Date.now() + '-' + Math.round(Math.random()*1E9) + ext;
//     cb(null, name);
//   }
// });
// const upload = multer({ storage });

// // POST /api/breed/identify -> { image: file }
// router.post('/identify', upload.single('image'), identifyBreed);

// module.exports = router;



const express = require("express");
const router = express.Router();
const path = require("path");
const multer = require("multer");
const { identifyBreed } = require("../controllers/breedController");

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, "..", "uploads"));
  },
  filename: function (req, file, cb) {
    // Agar extension na ho to default .jpg
    const ext = path.extname(file.originalname) || ".jpg";
    const name = Date.now() + "-" + Math.round(Math.random() * 1e9) + ext;
    cb(null, name);
  },
});

const upload = multer({ storage });

// ✅ Breed identify route
router.post("/identify", upload.single("image"), identifyBreed);

module.exports = router;
