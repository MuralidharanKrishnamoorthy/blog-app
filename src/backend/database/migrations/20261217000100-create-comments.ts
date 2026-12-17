import type { QueryInterface } from "sequelize";

export const up = async ({ sequelize }: QueryInterface) => {
  await sequelize.query(`
    CREATE TABLE comments (
      id UUID PRIMARY KEY,
      "blogId" UUID NOT NULL REFERENCES blogs(id) ON UPDATE CASCADE ON DELETE CASCADE,
      "userId" UUID NOT NULL REFERENCES users(id) ON UPDATE CASCADE ON DELETE CASCADE,
      "paragraphIndex" INTEGER NOT NULL CHECK ("paragraphIndex" >= 0),
      content VARCHAR(1000) NOT NULL,
      "createdAt" TIMESTAMPTZ NOT NULL
    );
    CREATE INDEX comments_blog_id ON comments ("blogId");
  `);
};

export const down = async ({ sequelize }: QueryInterface) => {
  await sequelize.query("DROP TABLE comments");
};
