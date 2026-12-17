import { getParagraphs } from "../../shared/paragraphs";
import { findBlogById } from "../repositories/blog.repository";
import { countComments, deleteOwnedComment, findComments, insertComment } from "../repositories/comment.repository";

export const getComments = async (blogId: string, params: URLSearchParams) => {
  const blog = await findBlogById(blogId);
  if (!blog) return null;

  const paragraph = params.get("paragraphIndex");
  if (paragraph === null) {
    const counts = await countComments(blogId);
    return Object.fromEntries(counts.map((row) => [row.paragraphIndex ?? "general", Number(row.count)]));
  }

  const index = paragraph === "general" ? null : Number(paragraph);
  const paragraphs = getParagraphs(blog.get("content") as string);
  if (index !== null && (!paragraph.trim() || !Number.isInteger(index) || index < 0 || index >= paragraphs.length)) {
    return "paragraph";
  }
  const offset = Number(params.get("offset") ?? 0);
  if (!Number.isSafeInteger(offset) || offset < 0) return "pagination";

  const { rows, count } = await findComments(blogId, index, offset);
  return { comments: rows, total: count };
};

export const addComment = async (userId: string, blogId: string, body: unknown) => {
  if (!body || typeof body !== "object" || !("content" in body) || !("paragraphIndex" in body)) {
    return "invalid";
  }

  const content = typeof body.content === "string" ? body.content.trim() : "";
  if (!content || content.length > 1000) return "invalid";

  const index = body.paragraphIndex;
  if (index !== null && (typeof index !== "number" || !Number.isInteger(index) || index < 0)) return "paragraph";

  const blog = await findBlogById(blogId);
  if (!blog) return "missing";
  const paragraphs = getParagraphs(blog.get("content") as string);
  if (index !== null && index >= paragraphs.length) return "paragraph";

  return insertComment(userId, blogId, index, content);
};

export const removeComment = async (userId: string, id: string) => {
  const count = await deleteOwnedComment(userId, id);
  return count > 0;
};
