import { getMyBlogsController } from "../../../../src/backend/controllers/blogs.controller";
import { withAuth } from "../../../../src/backend/middleware/auth.middleware";

export const GET = withAuth(getMyBlogsController);
