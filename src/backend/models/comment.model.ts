import { DataTypes } from "sequelize";
import { sequelize } from "../database/sequelize";

export const Comment = sequelize.define(
  "Comment",
  {
    id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
    blogId: { type: DataTypes.UUID, allowNull: false },
    userId: { type: DataTypes.UUID, allowNull: false },
    paragraphIndex: { type: DataTypes.INTEGER, allowNull: true },
    content: { type: DataTypes.STRING(1000), allowNull: false },
  },
  { tableName: "comments", updatedAt: false },
);
