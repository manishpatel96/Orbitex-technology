import prisma from "../config/database.js";

/**
 * Record an administrative or system action in the audit_logs table.
 */
export async function logAudit({ userId = null, action, entity, entityId = null, details = null, req = null }) {
  try {
    const ipAddress =
      req?.headers?.["x-forwarded-for"]?.toString()?.split(",")[0]?.trim() ||
      req?.ip ||
      null;

    await prisma.auditLog.create({
      data: {
        userId,
        action,
        entity,
        entityId: entityId !== null && entityId !== undefined ? String(entityId) : null,
        details: details ? (typeof details === "string" ? details : JSON.stringify(details)) : null,
        ipAddress
      }
    });
  } catch (err) {
    console.error("Audit log failed:", err.message);
  }
}
