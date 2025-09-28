// const axios = require('axios');
// const path = require('path');
// const fs = require('fs');

// const BREED_MODEL_URL = process.env.BREED_MODEL_URL || null;

// // This controller accepts an image (multer), saves it, then either:
// // - calls external ML server via HTTP POST to get predicted breed
// // - or uses a placeholder/dummy response if model not configured
// const identifyBreed = async (req, res, next) => {
//   try {
//     if (!req.file) return res.status(400).json({ message: 'No image provided' });

//     const localPath = path.join(__dirname, '..', 'uploads', req.file.filename);

//     if (BREED_MODEL_URL) {
//       // Example: send multipart/form-data to model server
//       const form = new FormData();
//       const imageStream = fs.createReadStream(localPath);
//       form.append('image', imageStream);

//       const headers = form.getHeaders ? form.getHeaders() : {};
//       const response = await axios.post(BREED_MODEL_URL, form, { headers });
//       // expected response { breed: 'Sahiwal', confidence: 0.87, species: 'cattle' }
//       return res.json(response.data);
//     } else {
//       // Placeholder/dummy response if no model configured
//       return res.json({
//         breed: 'Unknown / Model not configured',
//         confidence: 0,
//         species: 'unknown',
//         imageUrl: `/uploads/${req.file.filename}`
//       });
//     }
//   } catch (err) {
//     next(err);
//   }
// };

// module.exports = { identifyBreed };

const axios = require("axios");
const path = require("path");
const fs = require("fs");
const FormData = require("form-data");

const BREED_MODEL_URL =
  process.env.BREED_MODEL_URL || "http://127.0.0.1:8000/predict";

const identifyBreed = async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: "No image provided" });
    }

    const localPath = path.join(__dirname, "..", "uploads", req.file.filename);

    const form = new FormData();
    const imageStream = fs.createReadStream(localPath);
    form.append("image", imageStream);

    const headers = form.getHeaders
      ? form.getHeaders()
      : { "Content-Type": "multipart/form-data" };

    const response = await axios.post(BREED_MODEL_URL, form, {
      headers,
      timeout: 30000, // prevent hanging requests
    });

    // Attach local image path for frontend reference
    const result = response.data;
    result.localImage = `/uploads/${req.file.filename}`;

    return res.json(result);
  } catch (err) {
    console.error("breedController error:", err.message || err);
    next(err);
  }
};

module.exports = { identifyBreed };
