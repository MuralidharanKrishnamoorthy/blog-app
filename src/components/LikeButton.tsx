"use client";

import { HeartFilled, HeartOutlined } from "@ant-design/icons";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { getLikes, setLike, type Likes } from "../services/like.service";
import styles from "./Comments.module.css";

export const LikeButton = ({ blogId }: { blogId: string }) => {
  const { user, isLoading } = useAuth();
  const [likes, setLikes] = useState<Likes | null>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (isLoading) return;
    let cancelled = false;
    getLikes(blogId, Boolean(user))
      .then((data) => { if (!cancelled) setLikes(data); })
      .catch(() => { if (!cancelled) setError("Could not load likes."); });
    return () => { cancelled = true; };
  }, [blogId, user, isLoading]);

  const toggleLike = async () => {
    if (!likes || busy) return;
    setBusy(true);
    setError("");
    try {
      setLikes(await setLike(blogId, !likes.liked));
    } catch {
      setError("Could not update like. Try again.");
    } finally {
      setBusy(false);
    }
  };

  if (!likes) return <small role="status">{error || "Loading likes…"}</small>;
  if (!user) return (
    <Link href="/login" className={styles.like} aria-label={`Sign in to like. ${likes.count} likes`}>
      <HeartOutlined /> {likes.count}
    </Link>
  );

  return (
    <div>
      <button className={styles.like} type="button" aria-pressed={likes.liked}
        aria-label={`Like blog, ${likes.count} likes`} disabled={busy} onClick={toggleLike}>
        {likes.liked ? <HeartFilled /> : <HeartOutlined />} {likes.count}
      </button>
      {error && <small role="alert">{error}</small>}
    </div>
  );
};
