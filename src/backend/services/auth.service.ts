import bcrypt from "bcryptjs";
import { createUser, findUserByEmail, findUserById } from "../repositories/user.repository";
import { generateAccessToken, generateRefreshToken } from "../utils/jwt";
import { revokeRefreshToken, saveRefreshToken } from "./refresh-token.service";

export const getCurrentUser = (userId: string) => findUserById(userId);

export const registerUser = async (name: string, email: string, password: string) => {
  const existingUser = await findUserByEmail(email);
  if (existingUser) return null;

  const hashedPassword = await bcrypt.hash(password, 10);
  const user = await createUser(name, email, hashedPassword);
  return { id: user.get("id"), name, email };
};

export const loginUser = async (email: string, password: string) => {
  const user = await findUserByEmail(email);
  if (!user) return null;

  const matches = await bcrypt.compare(password, user.getDataValue("password"));
  if (!matches) return null;

  const userId = user.getDataValue("id");
  const accessToken = generateAccessToken(userId);
  const refreshToken = generateRefreshToken(userId);
  await saveRefreshToken(refreshToken);

  return { accessToken, refreshToken };
};

export const logoutUser = async (refreshToken?: string) => {
  if (refreshToken) await revokeRefreshToken(refreshToken);
};
