"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { BackButton } from "../../src/components/BackButton";
import { BlogCard, BlogCardsSkeleton } from "../../src/components/BlogCard";
import type { Blog } from "../../src/services/blog.service";
import { getBookmarks } from "../../src/services/bookmark.service";
import { useAuth } from "../../src/context/AuthContext";

const BookmarkPageHeading = () => (
  <div className="bookmark-page-heading">
    <BackButton className="bookmark-back-button" />
    <div>
      <h1>Saved blogs</h1>
      <p>Stories you have bookmarked.</p>
    </div>
  </div>
);

const BookmarksPage = () => {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    if (isLoading) return;
    if (!user) {
      router.replace("/login?next=%2Fbookmarks");
      return;
    }

    let active = true;
    getBookmarks()
      .then((result) => {
        if (!active) return;
        setBlogs(result.blogs);
        setPage(result.page);
        setTotalPages(result.totalPages);
      })
      .catch(() => {
        if (active) setError(true);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => { active = false; };
  }, [isLoading, retry, router, user]);

  const loadMore = async () => {
    if (loadingMore || page >= totalPages) return;
    setLoadingMore(true);
    setError(false);
    try {
      const result = await getBookmarks(page + 1);
      setBlogs((current) => [...current, ...result.blogs]);
      setPage(result.page);
      setTotalPages(result.totalPages);
    } catch {
      setError(true);
    } finally {
      setLoadingMore(false);
    }
  };

  if (isLoading || loading) {
    return (
      <main className="blog-page bookmark-page">
        <BookmarkPageHeading />
        <BlogCardsSkeleton count={3} />
      </main>
    );
  }

  if (error && blogs.length === 0) {
    return (
      <main className="blog-page bookmark-page">
        <BookmarkPageHeading />
        <div className="blog-message">
          <p>Could not load your saved blogs. Please try again.</p>
          <button
            className="btn-outline"
            type="button"
            onClick={() => {
              setError(false);
              setLoading(true);
              setRetry((value) => value + 1);
            }}
          >
            Try again
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="blog-page bookmark-page">
      <BookmarkPageHeading />
      {blogs.length === 0 ? (
        <div className="blog-message">
          <p>You have not saved any blogs yet.</p>
          <Link className="btn-primary" href="/">Explore blogs</Link>
        </div>
      ) : (
        <div className="blog-feed">
          {blogs.map((blog) => (
            <BlogCard
              key={blog.id}
              blog={blog}
              initiallyBookmarked
              onBookmarkChange={(bookmarked) => {
                if (!bookmarked) {
                  setBlogs((current) => current.filter((item) => item.id !== blog.id));
                }
              }}
            />
          ))}
        </div>
      )}
      {error && <p className="bookmark-page-error" role="alert">Could not load more blogs. Please try again.</p>}
      {page < totalPages && (
        <button className="btn-outline bookmark-load-more" type="button" onClick={loadMore} disabled={loadingMore}>
          {loadingMore ? "Loading..." : "Load more"}
        </button>
      )}
    </main>
  );
};

export default BookmarksPage;
