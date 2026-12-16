"use client";

import { CloseOutlined, EditOutlined } from "@ant-design/icons";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BackButton } from "../../src/components/BackButton";
import { BackToTop } from "../../src/components/BackToTop";
import { useAuth } from "../../src/context/AuthContext";
import { BlogCard, BlogCardsSkeleton } from "../../src/components/BlogCard";
import { LoadMoreBlogs } from "../../src/components/LoadMoreBlogs";
import { useBlogPages } from "../../src/hooks/useBlogPages";

const ProfilePage = () => {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const searchInputRef = useRef<HTMLInputElement>(null);
  const { blogs, total, loading, error, hasMore, loadMore, onDeleted } =
    useBlogPages(!isLoading && user ? "profile" : null, debouncedSearch);

  useEffect(() => {
    if (!isLoading && !user) router.replace("/login");
  }, [isLoading, user, router]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedSearch(search.trim().toLowerCase());
    }, 300);
    return () => window.clearTimeout(timer);
  }, [search]);

  if (isLoading || !user) {
    return (
      <main className="profile-page profile-loading">
        <BlogCardsSkeleton count={3} />
      </main>
    );
  }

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
              <strong>{total ?? "…"}</strong> {total === 1 ? "blog" : "blogs"}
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
        {loading && !blogs.length && <BlogCardsSkeleton count={3} />}
        {!loading && !error && !blogs.length && (
          <div className="blog-message feed-message">
            <p>{debouncedSearch ? "No posts match your search." : "You have not written any blogs yet."}</p>
          </div>
        )}
        {blogs.map((blog) => (
          <BlogCard key={blog.id} blog={blog} onDeleted={onDeleted} />
        ))}
        {(hasMore || error) && <LoadMoreBlogs loading={loading} error={error} loadMore={loadMore} />}
      </section>
      <BackToTop />
    </main>
  );
};

export default ProfilePage;
