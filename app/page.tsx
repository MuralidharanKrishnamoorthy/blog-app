"use client";

import { EditOutlined } from "@ant-design/icons";
import Link from "next/link";
import { useEffect, useState } from "react";
import { BlogCard, type Blog } from "../src/components/BlogCard";
import { getBlogs } from "../src/services/blog.service";

const Home = () => {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const loadBlogs = async () => {
      try {
        const data = await getBlogs();
        setBlogs(data);
      } catch {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    loadBlogs();
  }, []);

  if (loading) {
    return (
      <main className="blog-message feed-message">
        <h1>Latest Blogs</h1>
        <p>Loading blogs...</p>
      </main>
    );
  }

  if (error) {
    return (
      <main className="blog-message feed-message">
        <h1>Latest Blogs</h1>
        <p>Could not load blogs. Please try again.</p>
      </main>
    );
  }

  if (blogs.length === 0) {
    return (
      <main className="blog-message feed-message">
        <h1>Latest Blogs</h1>
        <p>No blogs yet.</p>
        <Link className="btn-primary" href="/blogs/create">Write a Blog</Link>
      </main>
    );
  }

  return (
    <main className="blog-layout">
      <div className="feed-intro">
        <p className="feed-label">Community Feed</p>
        <h1 className="feed-title">Latest Blogs<span aria-hidden="true">.</span></h1>
        <p className="feed-subtitle">Stories and ideas from the BlogNest community.</p>
      </div>

      <section className="blog-feed">
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} />
        ))}
      </section>

      <aside className="blog-sidebar">
        <section className="card sidebar-card">
          <h2>Share your story</h2>
          <p>Write about something you learned, built, or can’t stop thinking about.</p>
          <Link className="btn-primary" href="/blogs/create">
            <EditOutlined aria-hidden="true" /> Write a Blog
          </Link>
        </section>
      </aside>
    </main>
  );
};

export default Home;
