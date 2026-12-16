import {
  deleteOwnedBlog,
  findAllBlogs,
  findBlogById,
  insertBlog,
  updateOwnedBlog,
} from "../repositories/blog.repository";

type BlogInput = { title: string; content: string };

export const getBlogs = () => findAllBlogs();

export const getBlogById = (id: string) => findBlogById(id);

export const createBlog = (userId: string, { title, content }: BlogInput) =>
  insertBlog(userId, title, content);

const missingOrForbidden = async (id: string) => {
  const blog = await findBlogById(id);
  return blog ? "forbidden" : "missing";
};

export const updateBlog = async (id: string, userId: string, { title, content }: BlogInput) => {
  const blog = await updateOwnedBlog(id, userId, title, content);
  if (!blog) return missingOrForbidden(id);
  return blog;
};

export const deleteBlog = async (id: string, userId: string) => {
  const count = await deleteOwnedBlog(id, userId);
  if (!count) return missingOrForbidden(id);
  return "deleted";
};
