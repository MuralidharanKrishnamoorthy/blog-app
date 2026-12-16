import { Bookmark } from "../database";

export const findBookmarks = (userId: string, limit: number, offset: number) =>
  Bookmark.findAndCountAll({
    where: { userId },
    include: [{
      association: "blog",
      include: [{ association: "author", attributes: ["id", "name"] }],
    }],
    order: [
      ["createdAt", "DESC"],
      ["blogId", "DESC"],
    ],
    limit,
    offset,
  });

export const insertBookmark = (userId: string, blogId: string) =>
  Bookmark.create({ userId, blogId });

export const deleteBookmark = (userId: string, blogId: string) =>
  Bookmark.destroy({ where: { userId, blogId } });
