import { privateApi, publicApi } from "../api/axios";

export type Likes = { liked: boolean; count: number };

export const getLikes = async (blogId: string, signedIn: boolean) => {
  const api = signedIn ? privateApi : publicApi;
  const { data } = await api.get<Likes>(`/blogs/${blogId}/likes`);
  return data;
};

export const setLike = async (blogId: string, liked: boolean) => {
  const url = `/blogs/${blogId}/likes`;
  const response = liked ? await privateApi.post<Likes>(url) : await privateApi.delete<Likes>(url);
  return response.data;
};
