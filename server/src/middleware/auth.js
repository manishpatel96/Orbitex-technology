import jwt from "jsonwebtoken";
import prisma from "../config/database.js";

export const AUTH_COOKIE_NAME = "orbitex_token";

export function signAuthCookie(res, payload) {
  const token = jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "8h"
  });

  res.cookie(AUTH_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    maxAge: 8 * 60 * 60 * 1000,
    path: "/"
  });

  return token;
}

export function clearAuthCookie(res) {
  res.clearCookie(AUTH_COOKIE_NAME, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/"
  });
}

export async function requireAuth(req, res, next) {
  try {
    const token = req.cookies?.[AUTH_COOKIE_NAME];
    if (!token) {
      return res.status(401).json({
        success: false,
        message: "Authentication required"
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await prisma.user.findUnique({
      where: { id: decoded.userId },
      include: {
        role: {
          include: {
            permissions: {
              include: { permission: true }
            }
          }
        }
      }
    });

    if (!user || user.status !== "ACTIVE") {
      clearAuthCookie(res);
      return res.status(401).json({
        success: false,
        message: "Account is inactive or unavailable"
      });
    }

    const permissionKeys = new Set(
      user.role.permissions.map((rp) => rp.permission.key)
    );

    req.user = {
      id: user.id,
      name: user.name,
      email: user.email,
      status: user.status,
      avatarUrl: user.avatarUrl,
      role: user.role.name,
      roleLabel: user.role.label,
      permissions: Array.from(permissionKeys)
    };
    req.permissionSet = permissionKeys;

    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      message: "Invalid or expired session"
    });
  }
}

export function requirePermission(...requiredPermissions) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }

    if (req.user.role === "SUPER_ADMIN") {
      return next();
    }

    const hasAny = requiredPermissions.some((perm) =>
      req.permissionSet?.has(perm)
    );

    if (!hasAny) {
      return res.status(403).json({
        success: false,
        message: "Insufficient permissions for this action"
      });
    }

    next();
  };
}
