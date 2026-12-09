import "dotenv/config";

import app from "./app.js";
import prisma, { normalizeDatabaseUrl } from "./config/database.js";

const PORT = Number(process.env.PORT) || 5050;
let httpServer = null;

function validateEnvironment() {
  normalizeDatabaseUrl();
  const required = ["DATABASE_URL", "JWT_SECRET"];
  const missing = required.filter((key) => !process.env[key] || !String(process.env[key]).trim());
  if (missing.length > 0) {
    throw new Error(`Missing required environment variables: ${missing.join(", ")}`);
  }
}

async function startServer() {
  try {
    validateEnvironment();
    await prisma.$connect();
    console.log("MySQL (orbitex_db) connected successfully");

    httpServer = app.listen(PORT, () => {
      console.log(`Orbitex Technologies API running at http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Server startup failed:", error);
    await prisma.$disconnect();
    process.exit(1);
  }
}

startServer();

async function shutdown(signal) {
  console.log(`${signal} received, shutting down gracefully...`);
  if (httpServer) {
    httpServer.close(async () => {
      await prisma.$disconnect();
      process.exit(0);
    });
  } else {
    await prisma.$disconnect();
    process.exit(0);
  }
}

process.on("SIGINT", () => shutdown("SIGINT"));
process.on("SIGTERM", () => shutdown("SIGTERM"));
