const Report = require('../models/Report');

const createReport = async (req, res, next) => {
  try {
    const { animalId, type, details } = req.body;
    if (!animalId) return res.status(400).json({ message: 'animalId required' });

    const report = await Report.create({
      animal: animalId,
      type,
      details,
      createdBy: req.user ? req.user._id : null
    });
    res.status(201).json(report);
  } catch (err) { next(err); }
};

const getReports = async (req, res, next) => {
  try {
    const reports = await Report.find().populate('animal').populate('createdBy', 'name email');
    res.json(reports);
  } catch (err) { next(err); }
};

module.exports = { createReport, getReports };
