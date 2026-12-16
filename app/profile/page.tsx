"use client";

import { CloseOutlined, EditOutlined } from "@ant-design/icons";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BackButton } from "../../src/components/BackButton";
import { BackToTop } from "../../src/components/BackToTop";
import { useAuth } from "../../src/context/AuthContext";
import { BlogCard, BlogCardsSkeleton, type Blog } from "../../src/components/BlogCard";
import { getBlogs } from "../../src/services/blog.service";

const ProfilePage = () => {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isLoading) return;

    if (!user) {
      router.replace("/login");
      return;
    }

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
  }, [isLoading, user, router]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(search.trim().toLowerCase());
    }, 300);
    return () => window.clearTimeout(timer);
  }, [search]);

  if (isLoading || !user || loading) {
    return (
      <main className="profile-page profile-loading">
        <BlogCardsSkeleton count={3} />
      </main>
    );
  }

  if (error) {
    return <main className="blog-message">Could not load your blogs. Please try again.</main>;
  }

  // Profile shows only my own blogs
  const myBlogs = blogs.filter((blog) => blog.userId === user.id);
  const filteredBlogs = myBlogs.filter((blog) =>
    `${blog.title}\n${blog.content}`.toLowerCase().includes(debouncedSearch),
  );

  return (
    <main className="profile-page">
      <BackButton className="profile-back-button" />
      <section className="card profile-card">
        <div className="profile-banner" />
        <div className="profile-header-content">
          <div className="profile-avatar" aria-hidden="true">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="profile-details">
            <h1 className="profile-name">{user.name}</h1>
            {user.email && <p className="profile-email">{user.email}</p>}
          </div>
          <div className="profile-summary">
            <p className="profile-count">
              <strong>{myBlogs.length}</strong> {myBlogs.length === 1 ? "blog" : "blogs"}
            </p>
            <Link className="btn-primary" href="/blogs/create">
              <EditOutlined aria-hidden="true" /> Write a blog
            </Link>
          </div>
        </div>
      </section>

      <section className="profile-blogs">
        <header className="profile-blogs-header">
          <h2>My blogs</h2>
          <div className="profile-search-field">
            <input
              ref={searchInputRef}
              className="profile-blog-search"
              type="search"
              aria-label="Search your posts"
              placeholder="Search your posts"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
            {search && (
              <button
                className="profile-search-clear owner-icon-button"
                type="button"
                aria-label="Clear search"
                title="Clear search"
                onClick={() => {
                  setSearch("");
                  searchInputRef.current?.focus();
                }}
              >
                <CloseOutlined aria-hidden="true" />
              </button>
            )}
          </div>
        </header>
        {myBlogs.length === 0 ? (
          <div className="blog-message feed-message">
            <p>You have not written any blogs yet.</p>
          </div>
        ) : filteredBlogs.length === 0 ? (
          <div className="blog-message feed-message">
            <p>No posts match your search.</p>
          </div>
        ) : filteredBlogs.map((blog) => (
          <BlogCard
            key={blog.id}
            blog={blog}
            onDeleted={() => setBlogs((current) => current.filter((item) => item.id !== blog.id))}
          />
        ))}
      </section>
      <BackToTop />
    </main>
  );
};

export default ProfilePage;
