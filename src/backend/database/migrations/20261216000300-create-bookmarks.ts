import type { QueryInterface } from "sequelize";

export const up = async ({ sequelize }: QueryInterface) => {
  await sequelize.query(`
    CREATE TABLE bookmarks (
      "userId" UUID NOT NULL REFERENCES users(id) ON UPDATE CASCADE ON DELETE CASCADE,
      "blogId" UUID NOT NULL REFERENCES blogs(id) ON UPDATE CASCADE ON DELETE CASCADE,
      "createdAt" TIMESTAMPTZ NOT NULL,
      "updatedAt" TIMESTAMPTZ NOT NULL,
      PRIMARY KEY ("userId", "blogId")
    )
  `);
};

export const down = async ({ sequelize }: QueryInterface) => {
  await sequelize.query("DROP TABLE bookmarks");
};
