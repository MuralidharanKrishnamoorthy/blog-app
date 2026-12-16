import { privateApi } from "../api/axios";
import type { Blog } from "./blog.service";

export type BookmarkPage = {
  blogs: Blog[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
};

const bookmarkIdsByUser = new Map<string, Set<string>>();
const bookmarkIdRequests = new Map<string, Promise<ReadonlySet<string>>>();

export const getBookmarks = async (page = 1, limit = 20) => {
  const { data } = await privateApi.get<BookmarkPage>("/bookmarks", {
    params: { page, limit },
  });
  return data;
};

export const getBookmarkedBlogIds = (userId: string) => {
  const cached = bookmarkIdsByUser.get(userId);
  if (cached) return Promise.resolve(cached);

  const pending = bookmarkIdRequests.get(userId);
  if (pending) return pending;

  const request = (async () => {
    const firstPage = await getBookmarks(1, 100);
    const pages = await Promise.all(
      Array.from({ length: Math.max(0, firstPage.totalPages - 1) }, (_, index) =>
        getBookmarks(index + 2, 100),
      ),
    );
    const ids = new Set([
      ...firstPage.blogs.map((blog) => blog.id),
      ...pages.flatMap(({ blogs }) => blogs.map((blog) => blog.id)),
    ]);
    bookmarkIdsByUser.set(userId, ids);
    return ids;
  })().finally(() => {
    bookmarkIdRequests.delete(userId);
  });

  bookmarkIdRequests.set(userId, request);
  return request;
};

export const addBookmark = async (userId: string, blogId: string) => {
  await privateApi.post(`/bookmarks/${blogId}`);
  bookmarkIdsByUser.get(userId)?.add(blogId);
};

export const removeBookmark = async (userId: string, blogId: string) => {
  await privateApi.delete(`/bookmarks/${blogId}`);
  bookmarkIdsByUser.get(userId)?.delete(blogId);
};
