export const ERRORS = {
  INVALID_REGISTRATION: { message: "Invalid name, email or password.", status: 400 },
  EMAIL_ALREADY_REGISTERED: { message: "Email already registered.", status: 409 },
  REGISTRATION_FAILED: { message: "Unable to register.", status: 500 },
  MISSING_CREDENTIALS: { message: "Email and password are required.", status: 400 },
  INVALID_CREDENTIALS: { message: "Invalid email or password.", status: 401 },
  LOGIN_FAILED: { message: "Unable to log in.", status: 500 },
  CURRENT_USER_FAILED: { message: "Unable to fetch current user.", status: 500 },
  INVALID_REFRESH_TOKEN: { message: "Invalid or expired refresh token.", status: 401 },
  REFRESH_FAILED: { message: "Unable to refresh token.", status: 500 },
  LOGOUT_FAILED: { message: "Unable to revoke refresh token.", status: 500 },
  UNAUTHORIZED: { message: "Authentication required.", status: 401 },
  TOO_MANY_REQUESTS: { message: "Too many requests.", status: 429 },

  FETCH_BLOGS_FAILED: { message: "Unable to fetch blogs.", status: 500 },
  INVALID_AUTHOR_ID: { message: "Invalid author ID.", status: 400 },
  AUTHOR_NOT_FOUND: { message: "Author not found.", status: 404 },
  FETCH_AUTHOR_FAILED: { message: "Unable to fetch author profile.", status: 500 },
  INVALID_PAGINATION: { message: "Use a positive page number and a limit from 1 to 100.", status: 400 },
  INVALID_BLOG: { message: "A title (up to 120 characters) and content are required.", status: 400 },
  CREATE_BLOG_FAILED: { message: "Unable to create blog.", status: 500 },
  INVALID_BLOG_ID: { message: "Invalid blog ID.", status: 400 },
  BLOG_NOT_FOUND: { message: "Blog not found.", status: 404 },
  FORBIDDEN: { message: "Only the blog owner can do this.", status: 403 },
  FETCH_BLOG_FAILED: { message: "Unable to fetch blog.", status: 500 },
  UPDATE_BLOG_FAILED: { message: "Unable to update blog.", status: 500 },
  DELETE_BLOG_FAILED: { message: "Unable to delete blog.", status: 500 },

  ALREADY_BOOKMARKED: { message: "Blog already bookmarked.", status: 409 },
  SAVE_BOOKMARK_FAILED: { message: "Unable to save bookmark.", status: 500 },
  BOOKMARK_NOT_FOUND: { message: "Bookmark not found.", status: 404 },
  FETCH_BOOKMARKS_FAILED: { message: "Unable to fetch bookmarks.", status: 500 },
  REMOVE_BOOKMARK_FAILED: { message: "Unable to remove bookmark.", status: 500 },
  INVALID_COMMENT: { message: "Enter a comment of 1 to 1000 characters.", status: 400 },
  INVALID_PARAGRAPH: { message: "Paragraph not found. Refresh the blog.", status: 400 },
  COMMENT_NOT_FOUND: { message: "Comment not found.", status: 404 },
  FETCH_COMMENTS_FAILED: { message: "Unable to load comments.", status: 500 },
  ADD_COMMENT_FAILED: { message: "Unable to post comment.", status: 500 },
  DELETE_COMMENT_FAILED: { message: "Unable to delete comment.", status: 500 },
  LIKES_FAILED: { message: "Unable to process blog likes.", status: 500 },
} as const;

export function rateLimitError(seconds: number) {
  const { message, status } = ERRORS.TOO_MANY_REQUESTS;
  return Response.json(
    { error: `${message} Try again in ${seconds} seconds.` },
    { status, headers: { "Retry-After": String(seconds) } }
  );
}
