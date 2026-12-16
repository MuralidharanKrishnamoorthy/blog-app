"use client";

import { LockOutlined } from "@ant-design/icons";
import { isAxiosError } from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import Skeleton from "react-loading-skeleton";
import { BackButton } from "../../../src/components/BackButton";
import { useAuth } from "../../../src/context/AuthContext";
import { createBlog } from "../../../src/services/blog.service";

const CreateBlogSkeleton = () => (
  <main className="blog-page blog-editor" aria-busy="true" aria-label="Loading blog editor">
    <BackButton className="editor-back-button" />
    <section className="card create-blog-skeleton">
      <Skeleton width={220} height={36} />
      <div className="create-skeleton-author">
        <Skeleton circle width={32} height={32} />
        <Skeleton width={132} height={14} />
      </div>
      <div className="create-skeleton-group">
        <Skeleton width={48} height={14} />
        <Skeleton height={46} />
        <Skeleton className="create-skeleton-count" width={58} height={14} />
      </div>
      <div className="create-skeleton-group">
        <Skeleton width={64} height={14} />
        <Skeleton height={246} />
      </div>
      <Skeleton height={44} borderRadius={999} />
    </section>
  </main>
);

const CreateBlogPage = () => {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const handleSubmit = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!title.trim()) {
      setError("Please enter a title.");
      return;
    }

    if (!content.trim()) {
      setError("Please enter your blog content.");
      return;
    }

    setError("");
    setSaving(true);

    try {
      await createBlog({ title: title.trim(), content: content.trim() });
      router.replace("/");
    } catch (error) {
      const message = isAxiosError(error) && error.response?.status === 429 && error.response.data?.error;
      setError(message || "Could not publish your blog. Please try again.");
      setSaving(false);
    }
  };

  if (isLoading) {
    return <CreateBlogSkeleton />;
  }

  if (!user) {
    return (
      <main className="blog-page blog-editor create-auth-required">
        <section className="card create-auth-card">
          <div className="create-auth-icon" aria-hidden="true">
            <LockOutlined />
          </div>
          <h1>Log in to create a blog</h1>
          <p>Sign in to start writing and share your story with the community.</p>
          <div className="create-auth-actions">
            <Link
              className="btn-primary"
              href="/login"
            >
              Log in
            </Link>
            <Link className="btn-outline" href="/register">
              Create account
            </Link>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="blog-page blog-editor">
      <BackButton className="editor-back-button" />
      <section className="card">
        <h1>Create a blog</h1>
        <p className="publishing-as">
          <span aria-hidden="true">{user.name.charAt(0).toUpperCase()}</span>
          Publishing as {user.name}
        </p>

        <form onSubmit={handleSubmit}>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="form-group">
            <label className="form-label" htmlFor="title">Title</label>
            <input
              className="form-input"
              id="title"
              placeholder="Enter your blog title"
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
              placeholder="Write your story..."
              rows={10}
              value={content}
              onChange={(event) => setContent(event.target.value)}
              required
            />
          </div>

          <button className="btn-primary" type="submit" disabled={saving}>
            {saving ? "Please wait..." : "Publish blog"}
          </button>
        </form>
      </section>
    </main>
  );
};

export default CreateBlogPage;
