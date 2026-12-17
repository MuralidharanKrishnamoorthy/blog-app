import { getLikesController, updateLikeController } from "../../../../../src/backend/controllers/like.controller";
import { withAuth } from "../../../../../src/backend/middleware/auth.middleware";

export const GET = getLikesController;
export const POST = withAuth(updateLikeController);
export const DELETE = withAuth(updateLikeController);
