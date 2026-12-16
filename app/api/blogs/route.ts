import { withAuth } from "../../../src/backend/middleware/auth.middleware";
import { getBlogsController, createBlogController } from "../../../src/backend/controllers/blogs.controller";

export const GET = getBlogsController;
export const POST = withAuth(createBlogController);
