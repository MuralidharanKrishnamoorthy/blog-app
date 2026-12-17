import { Comment } from "../database";

const author = { association: "author", attributes: ["name"] };

export const findComments = (blogId: string, offset: number) =>
  Comment.findAndCountAll({
    where: { blogId },
    include: [author],
    order: [["createdAt", "DESC"], ["id", "DESC"]],
    limit: 10,
    offset,
  });

export const insertComment = async (userId: string, blogId: string, content: string) => {
  const comment = await Comment.create({ userId, blogId, content });
  return comment.reload({ include: [author] });
};

export const deleteOwnedComment = (userId: string, id: string) =>
  Comment.destroy({ where: { id, userId } });
