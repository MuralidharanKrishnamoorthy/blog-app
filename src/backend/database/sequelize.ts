import { Sequelize } from "sequelize";

const getDatabaseUrl = (): string => {
  const url = process.env.DATABASE_URL?.trim();
  if (!url) {
    throw new Error("Set DATABASE_URL in the project root .env file.");
  }
  return url;
};

export const sequelize = new Sequelize(getDatabaseUrl(), {
  dialect: "postgres",
  logging: false,
  pool: {
    max: 5,
    min: 0,
    idle: 10_000,
    acquire: 30_000
  },
});
