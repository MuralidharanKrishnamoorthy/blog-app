"use client";

import { EditOutlined, HomeOutlined, UserOutlined } from "@ant-design/icons";
import Link from "next/link";
import Skeleton from "react-loading-skeleton";
import { BackToTop } from "../src/components/BackToTop";
import { BookmarkIcon } from "../src/components/BookmarkButton";
import { BlogCard, BlogCardsSkeleton } from "../src/components/BlogCard";
import { LoadMoreBlogs } from "../src/components/LoadMoreBlogs";
import { LogoutButton } from "../src/components/LogoutButton";
import { useAuth } from "../src/context/AuthContext";
import { useBlogPages } from "../src/hooks/useBlogPages";

const FeedNavigation = () => {
  const { user } = useAuth();

  return (
    <aside className="left-sidebar" aria-label="Feed navigation">
      <nav className="left-sidebar-links">
        <Link className="left-sidebar-link" href="/" aria-current="page">
          <HomeOutlined aria-hidden="true" /> Home
        </Link>
        <Link className="left-sidebar-link" href="/bookmarks">
          <BookmarkIcon /> Saved
        </Link>
        <Link
          className="left-sidebar-link"
          href="/profile"
          aria-label={user ? `Profile of ${user.name}` : "Profile"}
        >
          <UserOutlined aria-hidden="true" /> Profile
        </Link>
        <LogoutButton className="left-sidebar-link" />
      </nav>
    </aside>
  );
};

const Home = () => {
  const { blogs, loading, error, hasMore, loadMore } = useBlogPages("home");

  if (loading && !blogs.length) {
    return (
      <main className="blog-layout feed-loading-layout">
        <FeedNavigation />
        <section className="feed-column" aria-label="Community feed" aria-busy="true">
          <header className="feed-header">
            <Skeleton width={110} height={12} />
            <Skeleton width={150} height={24} />
          </header>
          <div className="blog-feed">
            <BlogCardsSkeleton count={4} />
          </div>
        </section>
        <aside className="blog-sidebar" aria-hidden="true">
          <section className="card share-story-card home-sidebar-skeleton">
            <Skeleton width="34%" height={12} />
            <Skeleton width="76%" height={24} />
            <Skeleton height={14} />
            <Skeleton width="84%" height={14} />
            <Skeleton width="62%" height={14} />
            <Skeleton height={44} borderRadius={999} />
          </section>
        </aside>
      </main>
    );
  }

  if (error && !blogs.length) {
    return (
      <main className="blog-message feed-message feed-home-state">
        <h1>Latest Blogs</h1>
        <LoadMoreBlogs loading={loading} error={error} loadMore={loadMore} />
      </main>
    );
  }

  if (blogs.length === 0) {
    return (
      <main className="blog-message feed-message feed-home-state">
        <h1>Latest Blogs</h1>
        <p>No blogs yet.</p>
        <Link className="btn-primary" href="/blogs/create">Write a Blog</Link>
      </main>
    );
  }

  return (
    <main className="blog-layout">
      <FeedNavigation />

      <section className="feed-column">
        <header className="feed-header">
          <span>Community feed</span>
          <h1>Latest blogs</h1>
        </header>
        <div className="blog-feed">
          {blogs.map((blog) => (
            <BlogCard key={blog.id} blog={blog} />
          ))}
          {hasMore && <LoadMoreBlogs loading={loading} error={error} loadMore={loadMore} />}
        </div>
      </section>

      <aside className="blog-sidebar">
        <section className="card share-story-card">
          <p className="rail-eyebrow">BlogNest</p>
          <h2>Share your story</h2>
          <p>Write about something you learned, built, or cannot stop thinking about.</p>
          <Link className="btn-primary" href="/blogs/create">
            <EditOutlined aria-hidden="true" /> Write a blog
          </Link>
        </section>
      </aside>
      <BackToTop />
    </main>
  );
};

export default Home;
