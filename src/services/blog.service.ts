import { privateApi, publicApi } from "../api/axios";

export type Blog = {
  id: string;
  userId: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
};

export type BlogPage = {
  blogs: Blog[];
  page: number;
  total: number;
  totalPages: number;
};

export const getBlogs = async (
  scope: "home" | "profile",
  page: number,
  search: string,
  signal: AbortSignal,
) => {
  const mine = scope === "profile";
  const api = mine ? privateApi : publicApi;
  const { data } = await api.get<BlogPage>(mine ? "/blogs/me" : "/blogs", {
    params: { page, limit: 10, search: search || undefined },
    signal,
  });
  return data;
};

export const getBlogById = async (id: string) => {
  const { data } = await publicApi.get<Blog>(`/blogs/${id}`);
  return data;
};

export const createBlog = async (input: { title: string; content: string }) => {
  const { title, content } = input;
  const { data } = await privateApi.post("/blogs", { title, content });
  return data;
};

export const updateBlog = async (id: string, input: { title: string; content: string }) => {
  const { title, content } = input;
  const { data } = await privateApi.put(`/blogs/${id}`, { title, content });
  return data;
};

export const deleteBlog = async (id: string) => {
  const { data } = await privateApi.delete(`/blogs/${id}`);
  return data;
};
