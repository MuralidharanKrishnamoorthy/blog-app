import { removeBookmarkController, saveBookmarkController } from "../../../../src/backend/controllers/bookmark.controller";
import { withAuth } from "../../../../src/backend/middleware/auth.middleware";

export const POST = withAuth(saveBookmarkController);
export const DELETE = withAuth(removeBookmarkController);
