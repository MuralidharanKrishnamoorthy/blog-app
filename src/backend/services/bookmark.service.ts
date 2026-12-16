import { UniqueConstraintError } from "sequelize";
import { findBlogById } from "../repositories/blog.repository";
import { deleteBookmark, findBookmarks, insertBookmark } from "../repositories/bookmark.repository";

export const getBookmarks = async (userId: string, page: number, limit: number) => {
  const offset = (page - 1) * limit;
  const { rows, count } = await findBookmarks(userId, limit, offset);
  const blogs = rows.map((bookmark) => bookmark.get("blog"));

  return { blogs, page, limit, total: count, totalPages: Math.ceil(count / limit) };
};

export const saveBookmark = async (userId: string, blogId: string) => {
  const blog = await findBlogById(blogId);
  if (!blog) return "missing";

  try {
    await insertBookmark(userId, blogId);
    return "saved";
  } catch (error) {
    // The composite key also prevents duplicates from simultaneous requests.
    if (error instanceof UniqueConstraintError) return "duplicate";
    throw error;
  }
};

export const removeBookmark = async (userId: string, blogId: string) => {
  const count = await deleteBookmark(userId, blogId);
  return count > 0;
};
