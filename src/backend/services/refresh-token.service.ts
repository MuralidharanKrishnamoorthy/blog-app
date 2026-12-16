import { createHash } from "node:crypto";
import jwt from "jsonwebtoken";
import type { Transaction } from "sequelize";
import { sequelize } from "../database";
import {
  findTokenByHash,
  revokeTokenByHash,
  storeTokenHash,
} from "../repositories/refresh-token.repository";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "../utils/jwt";

const hashToken = (token: string) =>
  createHash("sha256").update(token).digest("hex");

export const saveRefreshToken = async (token: string, transaction?: Transaction) => {
  const userId = verifyRefreshToken(token);
  if (!userId) throw new Error("Invalid or expired refresh token.");

  const payload = jwt.decode(token, { json: true });
  if (!payload?.exp) throw new Error("Missing refresh token expiry.");

  return storeTokenHash(hashToken(token), userId, new Date(payload.exp * 1000), transaction);
};

export const findRefreshToken = async (token: string) => {
  return findTokenByHash(hashToken(token));
};

export const revokeRefreshToken = async (token: string, transaction?: Transaction) => {
  return revokeTokenByHash(hashToken(token), transaction);
};

const getRefreshTokenUserId = async (token: string): Promise<string | null> => {
  const userId = verifyRefreshToken(token);
  if (!userId) return null;

  const record = await findRefreshToken(token);
  if (!record || record.get("userId") !== userId || record.get("revokedAt")) {
    return null;
  }

  const expiresAt = record.get("expiresAt");
  return expiresAt instanceof Date && expiresAt > new Date() ? userId : null;
};

export const isRefreshTokenValid = async (token: string): Promise<boolean> => {
  return (await getRefreshTokenUserId(token)) !== null;
};

export const rotateRefreshToken = async (token: string) => {
  const userId = await getRefreshTokenUserId(token);
  if (!userId) return null;

  return sequelize.transaction(async (transaction) => {
    const revoked = await revokeRefreshToken(token, transaction);
    if (!revoked) return null;

    const accessToken = generateAccessToken(userId);
    const refreshToken = generateRefreshToken(userId);
    await saveRefreshToken(refreshToken, transaction);

    return { accessToken, refreshToken };
  });
};
