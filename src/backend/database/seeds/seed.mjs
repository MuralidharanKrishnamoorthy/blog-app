import bcrypt from "bcryptjs";
import pg from "pg";
import config from "../cli.cjs";
import { posts, discussion } from "./posts.mjs";

const accounts = [
  { id: "af729e23-63cb-4a37-9ce1-6bf2363a6281", name: "Ananya Rao", email: "ananya@example.com" },
  { id: "ab637336-63cf-4c5a-9a54-c73fedb3bb42", name: "Kavin Das", email: "kavin@example.com" },
];
const password = "BlogNest@123";
const db = new pg.Client({ connectionString: config.url });

const seed = async () => {
  if (process.env.NODE_ENV === "production") {
    throw new Error("Public demo accounts are disabled in production.");
  }

  await db.connect();
  await db.query("BEGIN");
  try {
    for (const account of accounts) {
      const hash = await bcrypt.hash(password, 10);
      await db.query(
        `INSERT INTO users (id, name, email, password, "createdAt", "updatedAt")
         VALUES ($1, $2, $3, $4, NOW(), NOW()) ON CONFLICT (id) DO NOTHING`,
        [account.id, account.name, account.email, hash],
      );
      const { rows } = await db.query("SELECT email, password FROM users WHERE id = $1", [account.id]);
      if (rows[0].email !== account.email || !(await bcrypt.compare(password, rows[0].password))) {
        throw new Error("A demo account has changed. Existing credentials were left untouched.");
      }
    }

    for (const [index, post] of posts.entries()) {
      const author = accounts[post.author];
      const reader = accounts[1 - post.author];
      const date = new Date(Date.now() - (index + 1) * 86400000);
      const result = await db.query(
        `INSERT INTO blogs (id, "userId", title, content, "createdAt", "updatedAt")
         VALUES ($1, $2, $3, $4, $5, $5) ON CONFLICT (id) DO NOTHING`,
        [post.id, author.id, post.title, post.content, date],
      );
      // Leave existing posts and their discussions untouched on repeat runs.
      if (!result.rowCount) continue;

      await db.query('INSERT INTO blog_likes ("blogId", "userId") VALUES ($1, $2)', [post.id, reader.id]);
      if (index < 6) {
        await db.query(
          `INSERT INTO bookmarks ("blogId", "userId", "createdAt", "updatedAt") VALUES ($1, $2, $3, $3)`,
          [post.id, reader.id, date],
        );
      }

      const messages = index === 0 ? discussion : [post.comment];
      for (const [position, message] of messages.entries()) {
        const commenter = position % 2 === 0 ? reader : author;
        const paragraph = position === 0 ? null : 0;
        const createdAt = new Date(date.getTime() + (position + 1) * 3600000);
        await db.query(
          `INSERT INTO comments (id, "blogId", "userId", "paragraphIndex", content, "createdAt")
           VALUES (gen_random_uuid(), $1, $2, $3, $4, $5)`,
          [post.id, commenter.id, paragraph, message, createdAt],
        );
      }
    }
    await db.query("COMMIT");
    console.log("BlogNest demo ready. See README.md for both local logins.");
  } catch (error) {
    await db.query("ROLLBACK");
    throw error;
  }
};

try {
  await seed();
} catch (error) {
  console.error("Demo seed failed:", error.message);
  process.exitCode = 1;
} finally {
  await db.end();
}
