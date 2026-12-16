import { ERRORS } from "../constants/errors";
import { getBookmarks, removeBookmark, saveBookmark } from "../services/bookmark.service";
import { errorResponse } from "../utils/error-response";
import { isBlogId, validatePagination } from "../validators/blog.validator";

type BookmarkContext = { params: Promise<{ blogId: string }> };

export const getBookmarksController = async (userId: string, request: Request) => {
  const pagination = validatePagination(new URL(request.url).searchParams);
  if (!pagination) return errorResponse(ERRORS.INVALID_PAGINATION);

  try {
    const result = await getBookmarks(userId, pagination.page, pagination.limit);
    return Response.json(result, { headers: { "Cache-Control": "no-store" } });
  } catch {
    return errorResponse(ERRORS.FETCH_BOOKMARKS_FAILED);
  }
};

export const saveBookmarkController = async (
  userId: string,
  _request: Request,
  { params }: BookmarkContext,
) => {
  const { blogId } = await params;
  if (!isBlogId(blogId)) return errorResponse(ERRORS.INVALID_BLOG_ID);

  try {
    const result = await saveBookmark(userId, blogId);
    if (result === "missing") return errorResponse(ERRORS.BLOG_NOT_FOUND);
    if (result === "duplicate") return errorResponse(ERRORS.ALREADY_BOOKMARKED);

    return Response.json({ message: "Bookmark saved." }, { status: 201 });
  } catch {
    return errorResponse(ERRORS.SAVE_BOOKMARK_FAILED);
  }
};

export const removeBookmarkController = async (
  userId: string,
  _request: Request,
  { params }: BookmarkContext,
) => {
  const { blogId } = await params;
  if (!isBlogId(blogId)) return errorResponse(ERRORS.INVALID_BLOG_ID);

  try {
    const removed = await removeBookmark(userId, blogId);
    if (!removed) return errorResponse(ERRORS.BOOKMARK_NOT_FOUND);

    return Response.json({ message: "Bookmark removed." });
  } catch {
    return errorResponse(ERRORS.REMOVE_BOOKMARK_FAILED);
  }
};
