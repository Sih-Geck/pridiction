const mongoose = require('mongoose');

const AuditLogSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  action: { type: String, required: true }, // e.g., 'CREATE_ANIMAL', 'LOGIN'
  resourceType: { type: String }, // 'Animal' / 'Report'
  resourceId: { type: String },
  data: { type: mongoose.Schema.Types.Mixed }, // optional snapshot / metadata
  ip: { type: String },
  userAgent: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('AuditLog', AuditLogSchema);
