const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');
const multer = require('multer');
const path = require('path');
const { createAnimal, getAnimals, getAnimalById, updateAnimal, deleteAnimal } = require('../controllers/animalController');

// multer setup
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, path.join(__dirname, '..', 'uploads'));
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const name = Date.now() + '-' + Math.round(Math.random()*1E9) + ext;
    cb(null, name);
  }
});
const upload = multer({ storage });

// public get list
router.get('/', protect, getAnimals);
router.get('/:id', protect, getAnimalById);

// protected create (images)
router.post('/', protect, upload.array('images', 5), createAnimal);
router.put('/:id', protect, upload.array('images', 5), updateAnimal);
router.delete('/:id', protect, deleteAnimal);

module.exports = router;
