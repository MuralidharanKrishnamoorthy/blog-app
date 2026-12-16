import { getCurrentUserController } from "../../../../src/backend/controllers/auth.controller";
import { withAuth } from "../../../../src/backend/middleware/auth.middleware";

export const GET = withAuth(getCurrentUserController);
