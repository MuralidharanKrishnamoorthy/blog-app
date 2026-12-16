export const validatePagination = (params: URLSearchParams) => {
  const page = params.get("page") ?? "1";
  const limit = params.get("limit") ?? "10";
  if (!/^[1-9]\d*$/.test(page) || !/^[1-9]\d*$/.test(limit)) return null;
  if (Number(limit) > 100 || !Number.isSafeInteger(Number(page) * Number(limit))) return null;

  return { page: Number(page), limit: Number(limit) };
};

export const isUuid = (id: string) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

export const isBlogId = isUuid;

export const validateBlog = (body: unknown) => {
  if (!body || typeof body !== "object" || !("title" in body) || !("content" in body)) {
    return null;
  }

  const { title, content } = body;
  if (typeof title !== "string" || !title.trim() || title.length > 120) return null;
  if (typeof content !== "string" || !content.trim()) return null;

  return { title: title.trim(), content };
};
