import { privateApi, publicApi } from "../api/axios";

export type BlogComment = {
  id: string;
  userId: string;
  author: { name: string };
  paragraphIndex: number | null;
  createdAt: string;
  content: string;
};

export const getCommentCounts = async (blogId: string) => {
  const { data } = await publicApi.get<Record<string, number>>(`/blogs/${blogId}/comments`);
  return data;
};

export const getComments = async (blogId: string, paragraphIndex: number | null, offset = 0) => {
  const { data } = await publicApi.get<{ comments: BlogComment[]; total: number }>(
    `/blogs/${blogId}/comments`, { params: { paragraphIndex: paragraphIndex ?? "general", offset } },
  );
  return data;
};

export const addComment = async (blogId: string, paragraphIndex: number | null, content: string) => {
  const { data } = await privateApi.post<BlogComment>(`/blogs/${blogId}/comments`, {
    paragraphIndex, content,
  });
  return data;
};

export const deleteComment = async (id: string) => {
  await privateApi.delete(`/comments/${id}`);
};
