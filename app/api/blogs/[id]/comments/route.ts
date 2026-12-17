import { addCommentController, getCommentsController } from "../../../../../src/backend/controllers/comment.controller";
import { withAuth } from "../../../../../src/backend/middleware/auth.middleware";

export const GET = getCommentsController;
export const POST = withAuth(addCommentController);
