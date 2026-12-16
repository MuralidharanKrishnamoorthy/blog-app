import { test } from "node:test";

// Node runs the TypeScript source directly and requires the file extension.
const moduleUrl = new URL("./sequelize.ts", import.meta.url);
const { sequelize }: typeof import("./sequelize") = await import(moduleUrl.href);

test("PostgreSQL accepts the configured Sequelize connection", async () => {
  try {
    await sequelize.authenticate();
  } finally {
    await sequelize.close();
  }
});
