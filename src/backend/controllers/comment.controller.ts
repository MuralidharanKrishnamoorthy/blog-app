import { ERRORS } from "../constants/errors";
import { addComment, getComments, removeComment } from "../services/comment.service";
import { errorResponse } from "../utils/error-response";
import { isUuid } from "../validators/blog.validator";

type Context = { params: Promise<{ id: string }> };

export const getCommentsController = async (request: Request, { params }: Context) => {
  const { id } = await params;
  if (!isUuid(id)) return errorResponse(ERRORS.INVALID_BLOG_ID);

  try {
    const comments = await getComments(id, new URL(request.url).searchParams);
    if (comments === "paragraph") return errorResponse(ERRORS.INVALID_PARAGRAPH);
    if (comments === "pagination") return errorResponse(ERRORS.INVALID_PAGINATION);
    if (!comments) return errorResponse(ERRORS.BLOG_NOT_FOUND);
    return Response.json(comments);
  } catch {
    return errorResponse(ERRORS.FETCH_COMMENTS_FAILED);
  }
};

export const addCommentController = async (userId: string, request: Request, { params }: Context) => {
  const { id } = await params;
  if (!isUuid(id)) return errorResponse(ERRORS.INVALID_BLOG_ID);

  try {
    const body = await request.json().catch(() => null);
    const comment = await addComment(userId, id, body);
    if (comment === "missing") return errorResponse(ERRORS.BLOG_NOT_FOUND);
    if (comment === "invalid") return errorResponse(ERRORS.INVALID_COMMENT);
    if (comment === "paragraph") return errorResponse(ERRORS.INVALID_PARAGRAPH);
    return Response.json(comment, { status: 201 });
  } catch {
    return errorResponse(ERRORS.ADD_COMMENT_FAILED);
  }
};

export const removeCommentController = async (userId: string, _request: Request, { params }: Context) => {
  const { id } = await params;
  if (!isUuid(id)) return errorResponse(ERRORS.COMMENT_NOT_FOUND);

  try {
    const removed = await removeComment(userId, id);
    if (!removed) return errorResponse(ERRORS.COMMENT_NOT_FOUND);
    return new Response(null, { status: 204 });
  } catch {
    return errorResponse(ERRORS.DELETE_COMMENT_FAILED);
  }
};
