import { Op } from "sequelize";
import { Blog } from "../database";

const author = { association: "author", attributes: ["id", "name"] };

export type BlogFilters = { search: string; userId?: string };

const blogFilter = ({ search, userId }: BlogFilters) => {
  const owner = userId ? { userId } : {};
  if (!search) return owner;

  // Treat %, _ and backslash as literal search text in PostgreSQL.
  const pattern = "%" + search.replace(/[\\%_]/g, "\\$&") + "%";
  return {
    ...owner,
    [Op.or]: [
      { title: { [Op.iLike]: pattern } },
      { content: { [Op.iLike]: pattern } },
    ],
  };
};

export const countBlogs = (filters: BlogFilters) => Blog.count({ where: blogFilter(filters) });

export const findAllBlogs = (filters: BlogFilters, limit?: number, offset?: number) =>
  Blog.findAll({
    where: blogFilter(filters),
    limit,
    offset,
    include: [author],
    order: [
      ["createdAt", "DESC"],
      ["id", "DESC"],
    ],
  });

export const findBlogById = (id: string) => Blog.findByPk(id, { include: [author] });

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
