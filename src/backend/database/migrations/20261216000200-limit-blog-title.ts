import type { QueryInterface } from "sequelize";

export const up = async ({ sequelize }: QueryInterface) => {
  await sequelize.query("ALTER TABLE blogs ALTER COLUMN title TYPE VARCHAR(120)");
};

export const down = async ({ sequelize }: QueryInterface) => {
  await sequelize.query("ALTER TABLE blogs ALTER COLUMN title TYPE VARCHAR(255)");
};
