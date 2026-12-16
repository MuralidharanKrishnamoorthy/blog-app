import { withAuth } from "../../../../src/backend/middleware/auth.middleware";
import { getBlogController, updateBlogController, deleteBlogController } from "../../../../src/backend/controllers/blogs.controller";

export const GET = getBlogController;
export const PUT = withAuth(updateBlogController);
export const DELETE = withAuth(deleteBlogController);
