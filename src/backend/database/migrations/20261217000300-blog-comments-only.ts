import type { QueryInterface } from "sequelize";

export const up = async ({ sequelize }: QueryInterface) => {
  await sequelize.query('ALTER TABLE comments DROP COLUMN "paragraphIndex"');
};

export const down = async ({ sequelize }: QueryInterface) => {
  await sequelize.query('ALTER TABLE comments ADD COLUMN "paragraphIndex" INTEGER CHECK ("paragraphIndex" >= 0)');
};
