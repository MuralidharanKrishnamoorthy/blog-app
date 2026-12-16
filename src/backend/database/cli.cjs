if (!process.env.DATABASE_URL && process.getBuiltinModule("fs").existsSync(".env")) {
  process.loadEnvFile();
}

if (!process.env.DATABASE_URL?.trim()) {
  throw new Error("Set DATABASE_URL in the project root .env file.");
}

const url = process.env.DATABASE_URL.trim().replace(/^postgresql:/, "postgres:");
if (!url.startsWith("postgres://") || new URL(url).pathname.length < 2) {
  throw new Error("DATABASE_URL must specify a PostgreSQL database name.");
}

module.exports = { url };
