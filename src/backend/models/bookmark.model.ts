import { DataTypes } from "sequelize";
import { sequelize } from "../database/sequelize";
import { Blog } from "./blog.model";
import { User } from "./user.model";

export const Bookmark = sequelize.define(
  "Bookmark",
  {
    userId: {
      type: DataTypes.UUID,
      primaryKey: true,
      allowNull: false,
      references: { model: User, key: "id" },
    },
    blogId: {
      type: DataTypes.UUID,
      primaryKey: true,
      allowNull: false,
      references: { model: Blog, key: "id" },
    },
  },
  { timestamps: true, tableName: "bookmarks" },
);
