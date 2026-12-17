import { removeCommentController } from "../../../../src/backend/controllers/comment.controller";
import { withAuth } from "../../../../src/backend/middleware/auth.middleware";

export const DELETE = withAuth(removeCommentController);
