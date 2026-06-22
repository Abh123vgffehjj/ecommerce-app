const mongoose = require('mongoose');

/**
 * Records administrative actions for traceability (e.g. product deletion,
 * order status changes, user role updates).
 */
const auditLogSchema = new mongoose.Schema(
  {
    admin: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    action: { type: String, required: true }, // e.g. "DELETE_PRODUCT"
    targetType: { type: String, required: true }, // e.g. "Product", "Order", "User"
    targetId: { type: mongoose.Schema.Types.ObjectId },
    details: { type: mongoose.Schema.Types.Mixed },
  },
  { timestamps: true }
);

module.exports = mongoose.model('AuditLog', auditLogSchema);
