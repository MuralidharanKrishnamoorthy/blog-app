"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import {
  addBookmark,
  getBookmarkedBlogIds,
  removeBookmark,
} from "../services/bookmark.service";

type Props = {
  blogId: string;
  initiallyBookmarked?: boolean;
  onChange?: (bookmarked: boolean) => void;
};

type BookmarkStatus = {
  key: string;
  bookmarked: boolean;
};

type BookmarkError = {
  key: string;
  message: string;
};

export const BookmarkIcon = ({ filled = false }: { filled?: boolean }) => (
  <svg
    aria-hidden="true"
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M6 4.75A1.75 1.75 0 0 1 7.75 3h8.5A1.75 1.75 0 0 1 18 4.75V21l-6-4-6 4V4.75Z" />
  </svg>
);

export const BookmarkButton = ({
  blogId,
  initiallyBookmarked = false,
  onChange,
}: Props) => {
  const { user, isLoading: authLoading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();
  const userId = user?.id;
  const statusKey = `${userId ?? "guest"}:${blogId}`;
  const [bookmarkStatus, setBookmarkStatus] = useState<BookmarkStatus | null>(null);
  const [saving, setSaving] = useState(false);
  const [requestError, setRequestError] = useState<BookmarkError | null>(null);
  const statusLoaded = bookmarkStatus?.key === statusKey;
  const error = requestError?.key === statusKey ? requestError.message : "";
  const loading = authLoading || Boolean(user && !statusLoaded && !error);
  const bookmarked = bookmarkStatus?.key === statusKey
    ? bookmarkStatus.bookmarked
    : Boolean(user && initiallyBookmarked);

  useEffect(() => {
    let active = true;

    if (authLoading || !userId) return () => { active = false; };
    const key = `${userId}:${blogId}`;
    getBookmarkedBlogIds(userId)
      .then((ids) => {
        if (active) {
          setBookmarkStatus({ key, bookmarked: ids.has(blogId) });
          setRequestError((current) => current?.key === key ? null : current);
        }
      })
      .catch(() => {
        if (active) setRequestError({ key, message: "Could not load bookmark status." });
      });

    return () => { active = false; };
  }, [authLoading, blogId, userId]);

  const handleClick = async () => {
    if (authLoading || loading || saving) return;
    if (!user) {
      const currentPath = `${pathname}${window.location.search}${window.location.hash}`;
      router.push(`/login?next=${encodeURIComponent(currentPath)}`);
      return;
    }

    setSaving(true);
    setRequestError(null);
    try {
      if (bookmarked) {
        await removeBookmark(user.id, blogId);
      } else {
        await addBookmark(user.id, blogId);
      }
      const nextState = !bookmarked;
      setBookmarkStatus({ key: statusKey, bookmarked: nextState });
      onChange?.(nextState);
    } catch {
      setRequestError({
        key: statusKey,
        message: "Could not update this bookmark. Please try again.",
      });
    } finally {
      setSaving(false);
    }
  };

  const label = loading
    ? "Loading bookmark status"
    : !user
      ? "Log in to save bookmark"
      : bookmarked
        ? "Remove bookmark"
        : "Save bookmark";

  return (
    <div className="bookmark-control">
      <button
        className={`bookmark-button${bookmarked ? " is-bookmarked" : ""}`}
        type="button"
        onClick={handleClick}
        disabled={authLoading || loading || saving}
        aria-label={label}
        aria-pressed={bookmarked}
        title={label}
      >
        <BookmarkIcon filled={bookmarked} />
      </button>
      {error && <span className="bookmark-error" role="alert">{error}</span>}
    </div>
  );
};
