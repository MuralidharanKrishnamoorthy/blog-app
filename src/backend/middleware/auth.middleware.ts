import { ERRORS } from "../constants/errors";
import { errorResponse } from "../utils/error-response";
import { verifyAccessToken } from "../utils/jwt";

export const requireAuth = (request: Request): string | null => {
  const authorization = request.headers.get("authorization");
  const token = authorization?.match(/^Bearer +([^\s]+)$/i)?.[1];
  return token ? verifyAccessToken(token) : null;
};

export const withAuth = <Args extends unknown[]>(
  controller: (userId: string, request: Request, ...args: Args) => Promise<Response>,
) => {
  return async (request: Request, ...args: Args): Promise<Response> => {
    const userId = requireAuth(request);
    if (!userId) return errorResponse(ERRORS.UNAUTHORIZED);

    return controller(userId, request, ...args);
  };
};
