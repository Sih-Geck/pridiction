const mongoose = require('mongoose');

const AnimalSchema = new mongoose.Schema({
  tagId: { type: String, required: true, unique: true }, // unique tag/ID
  ownerName: { type: String },
  species: { type: String, enum: ['cattle','buffalo'], required: true },
  breed: { type: String }, // suggested or selected breed
  breedConfidence: { type: Number, default: 0 }, // confidence from model (0-1)
  sex: { type: String, enum: ['male','female','unknown'], default: 'unknown' },
  ageMonths: { type: Number },
  weightKg: { type: Number },
  notes: { type: String },
  images: [{ type: String }], // stored file paths (relative to /uploads)
  registeredBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Animal', AnimalSchema);
