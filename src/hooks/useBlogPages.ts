import { useEffect, useState } from "react";
import { getBlogs, type BlogPage } from "../services/blog.service";

export function useBlogPages(scope: "home" | "profile" | null, search = "") {
  const [result, setResult] = useState<BlogPage | null>(null);
  const [total, setTotal] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [request, setRequest] = useState({ page: 1, search });

  // A new search always starts on the first page.
  if (request.search !== search) {
    setRequest({ page: 1, search });
    setResult(null);
    setLoading(true);
    setError(false);
  }

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;

    async function load() {
      if (!scope) return;
      try {
        const data = await getBlogs(scope, request.page, request.search, signal);
        if (signal.aborted) return;
        if (!request.search) setTotal(data.total);
        setResult((previous) => {
          if (!previous || data.page === 1) return data;
          // New posts can shift the page boundary between requests.
          const seen = new Set(previous.blogs.map((blog) => blog.id));
          const next = data.blogs.filter((blog) => !seen.has(blog.id));
          return { ...data, blogs: [...previous.blogs, ...next] };
        });
      } catch {
        if (!signal.aborted) setError(true);
      } finally {
        if (!signal.aborted) setLoading(false);
      }
    }

    load();
    return () => controller.abort();
  }, [scope, request]);

  function loadPage(page: number) {
    setLoading(true);
    setError(false);
    setRequest({ page, search });
  }

  return {
    blogs: result?.blogs ?? [],
    total,
    loading,
    error,
    hasMore: !!result && result.page < result.totalPages,
    loadMore: () => loadPage((result?.page ?? 0) + 1),
    onDeleted: () => {
      setResult(null);
      if (search) setTotal((count) => count === null ? null : Math.max(0, count - 1));
      loadPage(1);
    },
  };
}
