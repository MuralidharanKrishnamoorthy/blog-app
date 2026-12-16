"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import { useAuth } from "../../../src/context/AuthContext";
import { createBlog } from "../../../src/services/blog.service";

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
    } catch {
      setError("Could not publish your blog. Please try again.");
      setSaving(false);
    }
  };

  if (isLoading) {
    return <main className="blog-message">Loading...</main>;
  }

  if (!user) {
    return (
      <main className="blog-message">
        Please <Link href="/login">log in</Link> to create a blog.
      </main>
    );
  }

  return (
    <main className="blog-page blog-editor">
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
