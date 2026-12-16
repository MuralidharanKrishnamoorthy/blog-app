export const isBlogId = (id: string) =>
  /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id);

export const validateBlog = (body: unknown) => {
  if (!body || typeof body !== "object" || !("title" in body) || !("content" in body)) {
    return null;
  }

  const { title, content } = body;
  if (typeof title !== "string" || !title.trim() || title.trim().length > 255) return null;
  if (typeof content !== "string" || !content.trim()) return null;

  return { title: title.trim(), content };
};
