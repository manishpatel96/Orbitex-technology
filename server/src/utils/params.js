/**
 * Parse and validate positive integer route parameters.
 * Throws a structured 400 error instead of passing NaN into Prisma.
 */
export function parsePositiveId(raw, label = "ID") {
  const num = Number(raw);
  if (!Number.isInteger(num) || num <= 0) {
    const err = new Error(`Invalid ${label} parameter`);
    err.statusCode = 400;
    throw err;
  }
  return num;
}
