import { ERRORS } from "../constants/errors";
import { requireAuth } from "../middleware/auth.middleware";
import { getLikes, setLike } from "../services/like.service";
import { errorResponse } from "../utils/error-response";
import { isBlogId } from "../validators/blog.validator";

type Context = { params: Promise<{ id: string }> };

export const getLikesController = async (request: Request, { params }: Context) => {
  const { id } = await params;
  if (!isBlogId(id)) return errorResponse(ERRORS.INVALID_BLOG_ID);
  try {
    const result = await getLikes(id, requireAuth(request));
    return Response.json(result, { headers: { "Cache-Control": "private, no-store" } });
  } catch {
    return errorResponse(ERRORS.LIKES_FAILED);
  }
};

export const updateLikeController = async (userId: string, request: Request, { params }: Context) => {
  const { id } = await params;
  if (!isBlogId(id)) return errorResponse(ERRORS.INVALID_BLOG_ID);
  try {
    const result = await setLike(id, userId, request.method === "POST");
    if (!result) return errorResponse(ERRORS.BLOG_NOT_FOUND);
    return Response.json(result);
  } catch {
    return errorResponse(ERRORS.LIKES_FAILED);
  }
};
