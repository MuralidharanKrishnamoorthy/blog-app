"use client";

import Link from "next/link";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { DeleteOutlined, DownOutlined, MessageFilled } from "@ant-design/icons";
import { useAuth } from "../context/AuthContext";
import { addComment, deleteComment, getComments, type BlogComment } from "../services/comment.service";
import styles from "./Comments.module.css";

type Props = {
  blogId: string;
  paragraphIndex: number | null;
  paragraph?: string;
  onGeneral: () => void;
  onCountChange: (total: number) => void;
};

export const Comments = ({ blogId, paragraphIndex, paragraph, onGeneral, onCountChange }: Props) => {
  const { user, isLoading } = useAuth();
  const list = useRef<HTMLDivElement>(null);
  const [comments, setComments] = useState<BlogComment[]>([]);
  const [total, setTotal] = useState(0);
  const [offset, setOffset] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [draft, setDraft] = useState("");
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  const reportCount = useEffectEvent(onCountChange);

  useEffect(() => {
    let cancelled = false;
    getComments(blogId, paragraphIndex)
      .then((data) => {
        if (cancelled) return;
        setComments(data.comments);
        setOffset(data.comments.length);
        setLoaded(true);
        setTotal(data.total);
        reportCount(data.total);
      })
      .catch(() => { if (!cancelled) setError("Could not load comments. Refresh to retry."); })
      .finally(() => { if (!cancelled) setBusy(false); });

    return () => {
      cancelled = true;
    };
  }, [blogId, paragraphIndex]);

  const updateCount = (count: number) => {
    setTotal(count);
    onCountChange(count);
  };

  const loadMore = async () => {
    setBusy(true);
    setError("");
    try {
      const data = await getComments(blogId, paragraphIndex, offset);
      // New posts can push previously loaded comments onto the next page.
      const newComments = data.comments.filter((item) => !comments.some((old) => old.id === item.id));
      setComments([...comments, ...newComments]);
      setOffset(offset + data.comments.length);
      updateCount(data.total);
    } catch {
      setError("Could not load more comments. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const submit = async () => {
    if (!draft.trim() || busy) return;
    setBusy(true);
    setError("");
    try {
      const comment = await addComment(blogId, paragraphIndex, draft.trim());
      setComments([comment, ...comments]);
      setOffset(offset + 1);
      updateCount(total + 1);
      setDraft("");
      list.current?.scrollTo(0, 0);
    } catch {
      setError("Could not post your comment. Please try again.");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (id: string) => {
    setBusy(true);
    setError("");
    try {
      await deleteComment(id);
      setComments(comments.filter((comment) => comment.id !== id));
      setOffset(offset - 1);
      updateCount(total - 1);
    } catch {
      setError("Could not delete this comment.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <aside className={styles.panel} aria-labelledby="discussion-title">
      <div className={styles.heading}>
        <MessageFilled />
        <h2 id="discussion-title">{paragraphIndex === null ? "Blog comments" : "Paragraph comments"}</h2>
      </div>
      {paragraphIndex !== null && (
        <>
          <button className={styles.general} onClick={onGeneral}>← Blog comments</button>
          <blockquote>
            <small>Paragraph {paragraphIndex + 1}</small>
            “{paragraph}”
          </blockquote>
        </>
      )}
      <div ref={list} className={styles.list}>
        {total > 0 && <strong>{total} {total === 1 ? "comment" : "comments"}</strong>}
        {!total && !busy && !error && <p>No comments yet.</p>}
        {comments.map((comment) => (
          <div key={comment.id} className={styles.comment}>
            <span aria-hidden="true" className={styles.avatar}>{comment.author.name.charAt(0)}</span>
            <div>
              <strong>{comment.author.name}</strong>{" "}
              <time dateTime={comment.createdAt}>
                {new Date(comment.createdAt).toLocaleDateString(undefined, { dateStyle: "medium" })}
              </time>
              <p>{comment.content}</p>
            </div>
            {user?.id === comment.userId && (
              <button aria-label="Delete comment" disabled={busy} onClick={() => remove(comment.id)}>
                <DeleteOutlined />
              </button>
            )}
          </div>
        ))}
        {offset < total && (
          <button className={styles.more} disabled={busy} onClick={loadMore}>
            <DownOutlined /> Load more comments
          </button>
        )}
        {busy && <small role="status">Loading…</small>}
      </div>
      {error && <small role="alert">{error}</small>}
      {loaded && (user ? (
        <form onSubmit={(event) => { event.preventDefault(); submit(); }}>
          <textarea
            rows={2}
            aria-label="Comment"
            placeholder="Add your comment here…"
            maxLength={1000}
            value={draft}
            disabled={busy}
            onChange={(event) => setDraft(event.target.value)}
          />
          <button type="submit" disabled={busy || !draft.trim()}>Post Comment</button>
        </form>
      ) : !isLoading && <div><Link href="/login">Sign in</Link> to comment.</div>)}
    </aside>
  );
};
