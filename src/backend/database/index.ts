import { setupAssociations } from "../models/associations";

setupAssociations();

export { sequelize } from "./sequelize";
export { User } from "../models/user.model";
export { Blog } from "../models/blog.model";
export { Bookmark } from "../models/bookmark.model";
export { RefreshToken } from "../models/refresh-token.model";
