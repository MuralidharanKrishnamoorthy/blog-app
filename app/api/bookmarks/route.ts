import { getBookmarksController } from "../../../src/backend/controllers/bookmark.controller";
import { withAuth } from "../../../src/backend/middleware/auth.middleware";

export const GET = withAuth(getBookmarksController);
