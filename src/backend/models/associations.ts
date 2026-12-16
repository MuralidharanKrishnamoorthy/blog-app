import { User } from "./user.model";
import { Blog } from "./blog.model";
import { RefreshToken } from "./refresh-token.model";

export const setupAssociations = () => {
  User.hasMany(Blog, { foreignKey: "userId" });
  Blog.belongsTo(User, { foreignKey: "userId" });

  User.hasMany(RefreshToken, { foreignKey: "userId" });
  RefreshToken.belongsTo(User, { foreignKey: "userId" });
};
