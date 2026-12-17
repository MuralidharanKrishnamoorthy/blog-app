import { findBlogById } from "../repositories/blog.repository";
import { countLikes, deleteLike, findLike, insertLike } from "../repositories/like.repository";

export const getLikes = async (blogId: string, userId: string | null) => {
  const liked = userId ? Boolean(await findLike(blogId, userId)) : false;
  return { liked, count: await countLikes(blogId) };
};

export const setLike = async (blogId: string, userId: string, liked: boolean) => {
  if (!await findBlogById(blogId)) return null;
  if (liked) await insertLike(blogId, userId);
  else await deleteLike(blogId, userId);
  return { liked, count: await countLikes(blogId) };
};
