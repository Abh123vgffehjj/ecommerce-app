const AuditLog = require('../models/AuditLog');

/**
 * Writes an audit trail entry for an admin action.
 * Never throws - logging failures must not break the main operation.
 */
const logAdminAction = async ({ adminId, action, targetType, targetId, details }) => {
  try {
    await AuditLog.create({ admin: adminId, action, targetType, targetId, details });
  } catch (error) {
    console.error('Audit log write failed:', error.message);
  }
};

module.exports = logAdminAction;
