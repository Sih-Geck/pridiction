const Animal = require('../models/Animal');
const fs = require('fs');
const path = require('path');

// Create animal record (multipart/form-data with images)
const createAnimal = async (req, res, next) => {
  try {
    const { tagId, ownerName, species, breed, sex, ageMonths, weightKg, notes } = req.body;
    if (!tagId || !species) return res.status(400).json({ message: 'tagId and species required' });

    const images = (req.files || []).map(f => `/uploads/${f.filename}`);

    const newAnimal = await Animal.create({
      tagId,
      ownerName,
      species,
      breed,
      sex,
      ageMonths: ageMonths ? Number(ageMonths) : undefined,
      weightKg: weightKg ? Number(weightKg) : undefined,
      notes,
      images,
      registeredBy: req.user ? req.user._id : null
    });
    res.status(201).json(newAnimal);
  } catch (err) {
    next(err);
  }
};

const getAnimals = async (req, res, next) => {
  try {
    const animals = await Animal.find().populate('registeredBy', 'name email');
    res.json(animals);
  } catch (err) { next(err); }
};

const getAnimalById = async (req, res, next) => {
  try {
    const animal = await Animal.findById(req.params.id).populate('registeredBy', 'name email');
    if (!animal) return res.status(404).json({ message: 'Animal not found' });
    res.json(animal);
  } catch (err) { next(err); }
};

const updateAnimal = async (req, res, next) => {
  try {
    const animal = await Animal.findById(req.params.id);
    if (!animal) return res.status(404).json({ message: 'Animal not found' });

    // update allowed fields
    const fields = ['ownerName','breed','breedConfidence','sex','ageMonths','weightKg','notes'];
    fields.forEach(f => {
      if (req.body[f] !== undefined) animal[f] = req.body[f];
    });

    // if new files
    if (req.files && req.files.length) {
      animal.images = animal.images.concat(req.files.map(f => `/uploads/${f.filename}`));
    }

    await animal.save();
    res.json(animal);
  } catch (err) { next(err); }
};

const deleteAnimal = async (req, res, next) => {
  try {
    const animal = await Animal.findById(req.params.id);
    if (!animal) return res.status(404).json({ message: 'Animal not found' });

    // optionally delete image files from disk
    (animal.images || []).forEach(imgPath => {
      const full = path.join(__dirname, '..', imgPath);
      if (fs.existsSync(full)) fs.unlinkSync(full);
    });

    await animal.remove();
    res.json({ message: 'Animal removed' });
  } catch (err) { next(err); }
};

module.exports = { createAnimal, getAnimals, getAnimalById, updateAnimal, deleteAnimal };
