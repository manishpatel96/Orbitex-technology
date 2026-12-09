import { PrismaClient } from "@prisma/client";

/**
 * Normalizes DATABASE_URL to recover cleanly from pasted quotes, whitespace,
 * or accidental "DATABASE_URL=" prefixes in cloud dashboards, and enforces TLS
 * (?sslaccept=strict) when connecting to TiDB Cloud Serverless.
 */
export function normalizeDatabaseUrl(rawValue = process.env.DATABASE_URL) {
  if (!rawValue) return "";
  let url = String(rawValue).trim();

  // Strip accidental "DATABASE_URL =" prefix if pasted into an env value field
  url = url.replace(/^DATABASE_URL\s*=\s*/i, "").trim();

  // Strip matching single or double quotes
  if (
    (url.startsWith('"') && url.endsWith('"')) ||
    (url.startsWith("'") && url.endsWith("'"))
  ) {
    url = url.slice(1, -1).trim();
  }

  // TiDB Cloud Serverless rejects unencrypted transport unless sslaccept is present
  if (/\.tidbcloud\.com/i.test(url) && !/[?&]sslaccept=/i.test(url)) {
    url += (url.includes("?") ? "&" : "?") + "sslaccept=strict";
  }

  process.env.DATABASE_URL = url;
  return url;
}

const resolvedDatabaseUrl = normalizeDatabaseUrl();

const prisma = new PrismaClient({
  ...(resolvedDatabaseUrl
    ? { datasources: { db: { url: resolvedDatabaseUrl } } }
    : {}),
  log: process.env.NODE_ENV === "development" ? ["warn", "error"] : ["error"]
});

export default prisma;
