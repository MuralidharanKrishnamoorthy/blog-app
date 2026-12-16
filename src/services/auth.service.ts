import { privateApi, publicApi } from "../api/axios";

export const registerUser = async (input: {
  name: string;
  email: string;
  password: string;
}) => {
  const { data } = await publicApi.post("/auth/register", input);
  return data;
};

export const loginUser = async (credentials: {
  email: string;
  password: string;
}) => {
  const { data } = await publicApi.post("/auth/login", credentials);
  return data;
};

export const refreshAccessToken = async () => {
  const { data } = await publicApi.post("/auth/refresh");
  return data;
};

export const getCurrentUser = async () => {
  const { data } = await privateApi.get("/auth/me");
  return data;
};

export const logoutUser = async () => {
  const { data } = await publicApi.post("/auth/logout");
  return data;
};
