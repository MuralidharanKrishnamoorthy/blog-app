import type { QueryInterface } from "sequelize";

export const up = async ({ sequelize }: QueryInterface) => {
  await sequelize.query(`
    ALTER TABLE comments ALTER COLUMN "paragraphIndex" DROP NOT NULL;
    CREATE TABLE blog_likes (
      "blogId" UUID NOT NULL REFERENCES blogs(id) ON DELETE CASCADE,
      "userId" UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
      PRIMARY KEY ("blogId", "userId")
    );
  `);
};

export const down = async ({ sequelize }: QueryInterface) => {
  // Restoring the constraint fails safely if general comments still exist.
  await sequelize.query(`
    ALTER TABLE comments ALTER COLUMN "paragraphIndex" SET NOT NULL;
    DROP TABLE blog_likes;
  `);
};
