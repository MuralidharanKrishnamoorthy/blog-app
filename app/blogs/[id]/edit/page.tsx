"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { Suspense, useEffect, useState, type SubmitEvent } from "react";
import { useAuth } from "../../../../src/context/AuthContext";
import { getBlogById, updateBlog } from "../../../../src/services/blog.service";

const EditBlog = () => {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const [authorId, setAuthorId] = useState("");
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loadError, setLoadError] = useState(false);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isLoading && !user) router.replace("/login");
  }, [isLoading, user, router]);

  useEffect(() => {
    const loadBlog = async () => {
      try {
        const blog = await getBlogById(id);
        setAuthorId(blog.userId);
        setTitle(blog.title);
        setContent(blog.content);
      } catch {
        setLoadError(true);
      }
    };

    loadBlog();
  }, [id]);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim() || title.length > 120) {
      setError("Enter a title between 1 and 120 characters.");
      return;
    }
    if (!content.trim()) {
      setError("Please enter your blog content.");
      return;
    }

    setError("");
    setSaving(true);
    try {
      await updateBlog(id, { title: title.trim(), content: content.trim() });
      window.location.replace(`/blogs/${id}`);
    } catch {
      setError("Could not save your changes. Please try again.");
      setSaving(false);
    }
  };

  if (loadError) {
    return <main className="blog-message">Could not load this blog. Please try again.</main>;
  }

  if (isLoading || !user || !authorId) {
    return <main className="blog-message">Loading blog...</main>;
  }

  if (user.id !== authorId) {
    return <main className="blog-message">Only the author can edit this blog.</main>;
  }

  return (
    <main className="blog-page blog-editor">
      <section className="card">
        <h1 className="blog-heading">Edit blog</h1>
        <form onSubmit={handleSubmit}>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-group">
            <label className="form-label" htmlFor="title">Title</label>
            <input
              className="form-input"
              id="title"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={120}
              required
            />
            <p className="title-count">{title.length} / 120</p>
          </div>
          <div className="form-group">
            <label className="form-label" htmlFor="content">Content</label>
            <textarea
              className="form-input"
              id="content"
              rows={10}
              value={content}
              onChange={(event) => setContent(event.target.value)}
              required
            />
          </div>
          <button className="btn-primary" type="submit" disabled={saving}>
            {saving ? "Please wait..." : "Save changes"}
          </button>
        </form>
        <p className="auth-footer"><Link href={`/blogs/${id}`}>Cancel</Link></p>
      </section>
    </main>
  );
};

const EditBlogPage = () => (
  <Suspense fallback={<main className="blog-message">Loading blog...</main>}>
    <EditBlog />
  </Suspense>
);

export default EditBlogPage;
