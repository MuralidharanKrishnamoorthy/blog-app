"use client";

import { isAxiosError } from "axios";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useAuth } from "../../../src/context/AuthContext";
import { DeleteBlogButton } from "../../../src/components/DeleteBlogButton";
import { EditBlogButton } from "../../../src/components/EditBlogButton";
import { getBlogById } from "../../../src/services/blog.service";

type Blog = {
  userId: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
};

const BlogDetail = () => {
  const { id } = useParams<{ id: string }>();
  const { user } = useAuth();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadBlog = async () => {
      try {
        const data = await getBlogById(id);
        setBlog(data);
      } catch (error) {
        if (isAxiosError(error) && error.response?.status === 404) {
          setError("Blog not found.");
        } else {
          setError("Could not load this blog. Please try again.");
        }
      }
    };

    loadBlog();
  }, [id]);

  if (error) {
    return <p className="blog-message">{error}</p>;
  }

  if (!blog) {
    return <p className="blog-message">Loading blog...</p>;
  }

  // Only blog owner can see Edit and Delete buttons
  const isOwner = user !== null && user.id === blog.userId;

  const dateFormat = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  return (
    <article className="blog-card blog-detail">
      <h1 className="blog-heading">{blog.title}</h1>
      <p className="blog-meta">
        {isOwner && <strong>{user.name} &middot; </strong>}
        Published {dateFormat.format(new Date(blog.createdAt))}
        {blog.updatedAt && blog.updatedAt !== blog.createdAt && (
          <> &middot; Edited {dateFormat.format(new Date(blog.updatedAt))}</>
        )}
      </p>
      <div className="blog-content">{blog.content}</div>
      {isOwner && (
        <div className="blog-actions">
          <EditBlogButton id={id} />
          <DeleteBlogButton id={id} onDeleted={() => window.location.replace("/profile")} />
        </div>
      )}
    </article>
  );
};

const BlogPage = () => (
  <main className="blog-page">
    <Link className="read-more" href="/">&larr; Back to blogs</Link>
    <Suspense fallback={<p className="blog-message">Loading blog...</p>}>
      <BlogDetail />
    </Suspense>
  </main>
);

export default BlogPage;
