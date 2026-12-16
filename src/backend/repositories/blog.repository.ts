import { Blog } from "../database";

export const findAllBlogs = () => Blog.findAll();

export const findBlogById = (id: string) => Blog.findByPk(id);

export const insertBlog = (userId: string, title: string, content: string) =>
  Blog.create({ title, content, userId });

export const updateOwnedBlog = async (
  id: string,
  userId: string,
  title: string,
  content: string,
) => {
  const [, blogs] = await Blog.update(
    { title, content },
    { where: { id, userId }, returning: true },
  );
  return blogs[0] ?? null;
};

export const deleteOwnedBlog = (id: string, userId: string) =>
  Blog.destroy({ where: { id, userId } });
