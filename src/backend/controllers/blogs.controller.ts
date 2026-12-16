import { ERRORS } from "../constants/errors";
import { limitBlogCreation } from "../middleware/rate-limit.middleware";
import { errorResponse } from "../utils/error-response";
import { createBlog, deleteBlog, getBlogById, getBlogs, updateBlog } from "../services/blogs.service";
import { isBlogId, validateBlog, validatePagination } from "../validators/blog.validator";

const listBlogs = async (request: Request, userId?: string): Promise<Response> => {
  try {
    const params = new URL(request.url).searchParams;
    const search = params.get("search")?.trim() ?? "";
    if (!params.has("page") && !params.has("limit")) {
      return Response.json(await getBlogs({ search, userId }));
    }

    const pagination = validatePagination(params);
    if (!pagination) return errorResponse(ERRORS.INVALID_PAGINATION);

    return Response.json(await getBlogs({ search, userId }, pagination));
  } catch {
    return errorResponse(ERRORS.FETCH_BLOGS_FAILED);
  }
};

export const getBlogsController = (request: Request) => listBlogs(request);

export const getMyBlogsController = (userId: string, request: Request) =>
  listBlogs(request, userId);

export const createBlogController = async (userId: string, request: Request): Promise<Response> => {
  const input = validateBlog(await request.json().catch(() => null));
  if (!input) {
    return errorResponse(ERRORS.INVALID_BLOG);
  }

  const blocked = limitBlogCreation(userId);
  if (blocked) return blocked;

  try {
    const blog = await createBlog(userId, input);
    return Response.json(blog, { status: 201 });
  } catch {
    return errorResponse(ERRORS.CREATE_BLOG_FAILED);
  }
};

type BlogContext = { params: Promise<{ id: string }> };

export const getBlogController = async (_request: Request, { params }: BlogContext): Promise<Response> => {
  const { id } = await params;
  if (!isBlogId(id)) return errorResponse(ERRORS.INVALID_BLOG_ID);

  try {
    const blog = await getBlogById(id);
    if (!blog) return errorResponse(ERRORS.BLOG_NOT_FOUND);
    return Response.json(blog);
  } catch {
    return errorResponse(ERRORS.FETCH_BLOG_FAILED);
  }
};

export const updateBlogController = async (userId: string, request: Request, { params }: BlogContext): Promise<Response> => {
  const { id } = await params;
  if (!isBlogId(id)) return errorResponse(ERRORS.INVALID_BLOG_ID);
  const input = validateBlog(await request.json().catch(() => null));
  if (!input) {
    return errorResponse(ERRORS.INVALID_BLOG);
  }

  try {
    const result = await updateBlog(id, userId, input);
    if (result === "missing") return errorResponse(ERRORS.BLOG_NOT_FOUND);
    if (result === "forbidden") return errorResponse(ERRORS.FORBIDDEN);
    return Response.json(result);
  } catch {
    return errorResponse(ERRORS.UPDATE_BLOG_FAILED);
  }
};

export const deleteBlogController = async (userId: string, _request: Request, { params }: BlogContext): Promise<Response> => {
  const { id } = await params;
  if (!isBlogId(id)) return errorResponse(ERRORS.INVALID_BLOG_ID);

  try {
    const result = await deleteBlog(id, userId);
    if (result === "missing") return errorResponse(ERRORS.BLOG_NOT_FOUND);
    if (result === "forbidden") return errorResponse(ERRORS.FORBIDDEN);
    return Response.json({ message: "Blog deleted." });
  } catch {
    return errorResponse(ERRORS.DELETE_BLOG_FAILED);
  }
};
