const AuditLog = require('../models/AuditLog');

const audit = (action) => async (req, res, next) => {
  try {
    const user = req.user ? req.user._id : null;
    const ip = req.ip || req.headers['x-forwarded-for'] || req.connection.remoteAddress;
    await AuditLog.create({
      user,
      action,
      resourceType: req.baseUrl ? req.baseUrl.replace('/api/', '') : null,
      resourceId: req.params.id || null,
      data: req.body || null,
      ip,
      userAgent: req.get('User-Agent') || null
    });
  } catch (err) {
    // do not block request on audit failure
    console.error('Audit error', err.message);
  }
  next();
};

module.exports = audit;
