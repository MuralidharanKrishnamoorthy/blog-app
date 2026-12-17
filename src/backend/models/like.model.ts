import { DataTypes } from "sequelize";
import { sequelize } from "../database/sequelize";

export const BlogLike = sequelize.define("BlogLike", {
  blogId: { type: DataTypes.UUID, primaryKey: true },
  userId: { type: DataTypes.UUID, primaryKey: true },
}, { tableName: "blog_likes", timestamps: false });
