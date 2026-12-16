import { randomUUID } from "node:crypto";
import jwt from "jsonwebtoken";

export const generateAccessToken = (userId: string) => {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error("JWT_SECRET is required.");

  return jwt.sign({ userId, type: "access" }, secret, { expiresIn: "15m" });
};

export const generateRefreshToken = (userId: string) => {
  const secret = process.env.JWT_REFRESH_SECRET;
  if (!secret) throw new Error("JWT_REFRESH_SECRET is required.");

  return jwt.sign({ userId, type: "refresh" }, secret, {
    expiresIn: "7d",
    jwtid: randomUUID(),
  });
};

const verify = (token: string, type: "access" | "refresh"): string | null => {
  const secret = type === "access" ? process.env.JWT_SECRET : process.env.JWT_REFRESH_SECRET;
  if (!secret) return null;

  try {
    const payload = jwt.verify(token, secret, { algorithms: ["HS256"] });

    if (
      typeof payload === "string" ||
      payload.type !== type ||
      typeof payload.exp !== "number" ||
      typeof payload.userId !== "string" ||
      !payload.userId.trim()
    ) {
      return null;
    }

    return payload.userId;
  } catch {
    return null;
  }
};

export const verifyAccessToken = (token: string) => verify(token, "access");
export const verifyRefreshToken = (token: string) => verify(token, "refresh");

export { generateAccessToken as generateToken, verifyAccessToken as verifyToken };
