import { ERRORS } from "../constants/errors";
import { limitLogin } from "../middleware/rate-limit.middleware";
import { errorResponse } from "../utils/error-response";
import { type NextRequest, NextResponse } from "next/server";
import { getCurrentUser, loginUser, logoutUser, registerUser } from "../services/auth.service";
import { rotateRefreshToken } from "../services/refresh-token.service";
import { validateCredentials, validateRegistration } from "../validators/auth.validator";

const refreshCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "strict",
  path: "/api/auth",
} as const;

const tokenResponse = (accessToken: string, refreshToken: string, message?: string) => {
  const response = NextResponse.json(
    { message, accessToken },
    { headers: { "Cache-Control": "no-store" } },
  );
  response.cookies.set("refreshToken", refreshToken, {
    ...refreshCookieOptions,
    maxAge: 7 * 24 * 60 * 60,
  });
  return response;
};

export const getCurrentUserController = async (userId: string): Promise<Response> => {
  try {
    const user = await getCurrentUser(userId);
    if (!user) return errorResponse(ERRORS.UNAUTHORIZED);

    return Response.json({ user }, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return errorResponse(ERRORS.CURRENT_USER_FAILED);
  }
};

export const registerController = async (request: Request): Promise<Response> => {
  const input = validateRegistration(await request.json().catch(() => null));
  if (!input) {
    return errorResponse(ERRORS.INVALID_REGISTRATION);
  }

  try {
    const user = await registerUser(input.name, input.email, input.password);
    if (!user) {
      return errorResponse(ERRORS.EMAIL_ALREADY_REGISTERED);
    }
    return Response.json({ message: "Registration successful", user }, { status: 201 });
  } catch {
    return errorResponse(ERRORS.REGISTRATION_FAILED);
  }
};

export const loginController = async (request: Request): Promise<Response> => {
  const body = await request.json().catch(() => null);
  const credentials = validateCredentials(body);

  if (!credentials) {
    return errorResponse(ERRORS.MISSING_CREDENTIALS);
  }

  const blocked = limitLogin(credentials.email);
  if (blocked) return blocked;

  try {
    const tokens = await loginUser(credentials.email, credentials.password);
    if (!tokens) {
      return errorResponse(ERRORS.INVALID_CREDENTIALS);
    }

    return tokenResponse(tokens.accessToken, tokens.refreshToken, "Login successful");
  } catch {
    return errorResponse(ERRORS.LOGIN_FAILED);
  }
};

export const refreshController = async (request: NextRequest): Promise<Response> => {
  const token = request.cookies.get("refreshToken")?.value;

  try {
    const tokens = token ? await rotateRefreshToken(token) : null;
    if (!tokens) {
      return errorResponse(ERRORS.INVALID_REFRESH_TOKEN);
    }

    return tokenResponse(tokens.accessToken, tokens.refreshToken);
  } catch {
    return errorResponse(ERRORS.REFRESH_FAILED);
  }
};

export const logoutController = async (request: NextRequest): Promise<Response> => {
  const token = request.cookies.get("refreshToken")?.value;
  let response: NextResponse;

  try {
    await logoutUser(token);
    response = NextResponse.json({ message: "Logout successful" });
  } catch {
    response = errorResponse(ERRORS.LOGOUT_FAILED);
  }

  response.cookies.set("refreshToken", "", { ...refreshCookieOptions, maxAge: 0 });
  return response;
};
