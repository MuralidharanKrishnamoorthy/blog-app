import { findBlogById } from "../repositories/blog.repository";
import { deleteOwnedComment, findComments, insertComment } from "../repositories/comment.repository";

export const getComments = async (blogId: string, params: URLSearchParams) => {
  const blog = await findBlogById(blogId);
  if (!blog) return null;

  const offset = Number(params.get("offset") ?? 0);
  if (!Number.isSafeInteger(offset) || offset < 0) return "pagination";

  const { rows, count } = await findComments(blogId, offset);
  return { comments: rows, total: count };
};

export const addComment = async (userId: string, blogId: string, body: unknown) => {
  if (!body || typeof body !== "object" || !("content" in body)) {
    return "invalid";
  }

  const content = typeof body.content === "string" ? body.content.trim() : "";
  if (!content || content.length > 1000) return "invalid";

  const blog = await findBlogById(blogId);
  if (!blog) return "missing";

  return insertComment(userId, blogId, content);
};

export const removeComment = async (userId: string, id: string) => {
  const count = await deleteOwnedComment(userId, id);
  return count > 0;
};
