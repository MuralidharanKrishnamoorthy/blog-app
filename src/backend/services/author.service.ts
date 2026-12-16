import { findPublicAuthor } from "../repositories/user.repository";
import { getPaginatedBlogs } from "./blogs.service";

export const getAuthorProfile = async (
  userId: string,
  search: string,
  pagination: { page: number; limit: number },
) => {
  const author = await findPublicAuthor(userId);
  if (!author) return null;

  const result = await getPaginatedBlogs({ userId, search }, pagination);
  return { author, ...result };
};
