import { Comment } from "../database";

const author = { association: "author", attributes: ["name"] };

export const countComments = (blogId: string) =>
  Comment.count({ where: { blogId }, group: ["paragraphIndex"] });

export const findComments = (blogId: string, paragraphIndex: number | null, offset: number) =>
  Comment.findAndCountAll({
    where: { blogId, paragraphIndex },
    include: [author],
    order: [["createdAt", "DESC"], ["id", "DESC"]],
    limit: 10,
    offset,
  });

export const insertComment = async (
  userId: string, blogId: string, paragraphIndex: number | null, content: string,
) => {
  const comment = await Comment.create({ userId, blogId, paragraphIndex, content });
  return comment.reload({ include: [author] });
};

export const deleteOwnedComment = (userId: string, id: string) =>
  Comment.destroy({ where: { id, userId } });
