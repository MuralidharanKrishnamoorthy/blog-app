import { privateApi, publicApi } from "../api/axios";

export type BlogComment = {
  id: string;
  userId: string;
  author: { name: string };
  createdAt: string;
  content: string;
};

export const getComments = async (blogId: string, offset = 0) => {
  const { data } = await publicApi.get<{ comments: BlogComment[]; total: number }>(
    `/blogs/${blogId}/comments`, { params: { offset } },
  );
  return data;
};

export const addComment = async (blogId: string, content: string) => {
  const { data } = await privateApi.post<BlogComment>(`/blogs/${blogId}/comments`, { content });
  return data;
};

export const deleteComment = async (id: string) => {
  await privateApi.delete(`/comments/${id}`);
};
