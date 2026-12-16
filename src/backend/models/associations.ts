import { User } from "./user.model";
import { Blog } from "./blog.model";
import { Bookmark } from "./bookmark.model";
import { RefreshToken } from "./refresh-token.model";

export const setupAssociations = () => {
  // Development reloads can reuse models that already have associations.
  if (!Blog.associations.author) {
    User.hasMany(Blog, { foreignKey: "userId" });
    Blog.belongsTo(User, { foreignKey: "userId", as: "author" });
  }

  if (!Bookmark.associations.blog) {
    User.hasMany(Bookmark, { foreignKey: "userId", onDelete: "CASCADE" });
    Bookmark.belongsTo(User, { foreignKey: "userId", onDelete: "CASCADE" });
    Blog.hasMany(Bookmark, { foreignKey: "blogId", onDelete: "CASCADE" });
    Bookmark.belongsTo(Blog, { foreignKey: "blogId", as: "blog", onDelete: "CASCADE" });
  }

  if (!RefreshToken.associations.User) {
    User.hasMany(RefreshToken, { foreignKey: "userId" });
    RefreshToken.belongsTo(User, { foreignKey: "userId" });
  }
};
