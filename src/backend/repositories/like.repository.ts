import { BlogLike } from "../database";

export const countLikes = (blogId: string) => BlogLike.count({ where: { blogId } });

export const findLike = (blogId: string, userId: string) =>
  BlogLike.findOne({ where: { blogId, userId } });

export const insertLike = (blogId: string, userId: string) =>
  BlogLike.findOrCreate({ where: { blogId, userId } });

export const deleteLike = (blogId: string, userId: string) =>
  BlogLike.destroy({ where: { blogId, userId } });
