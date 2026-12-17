"use client";

import { isAxiosError } from "axios";
import { useParams, useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import { useAuth } from "../../../src/context/AuthContext";
import { AuthorRow, BlogCardsSkeleton } from "../../../src/components/BlogCard";
import { BackButton } from "../../../src/components/BackButton";
import { BookmarkButton } from "../../../src/components/BookmarkButton";
import { LikeButton } from "../../../src/components/LikeButton";
import { Comments } from "../../../src/components/Comments";
import { MessageOutlined } from "@ant-design/icons";
import { getParagraphs } from "../../../src/shared/paragraphs";
import { getCommentCounts } from "../../../src/services/comment.service";
import styles from "../../../src/components/Comments.module.css";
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
  const fromProfile = useSearchParams().get("from") === "profile";
  const { user } = useAuth();
  const [blog, setBlog] = useState<Blog | null>(null);
  const [error, setError] = useState("");
  const [counts, setCounts] = useState<Record<string, number> | null>(null);
  const [selected, setSelected] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    getCommentCounts(id)
      .then((data) => { if (!cancelled) setCounts(data); })
      .catch(() => { if (!cancelled) setCounts(null); });
    return () => { cancelled = true; };
  }, [id]);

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
    return (
      <main className="blog-page">
        <BlogCardsSkeleton count={1} />
      </main>
    );
  }

  // Only blog owner can see Edit and Delete buttons
  const isOwner = user !== null && user.id === blog.userId;
  const paragraphs = getParagraphs(blog.content);

  const showComments = (index: number | null) => {
    setSelected(index);
    if (window.matchMedia("(max-width: 900px)").matches) {
      document.getElementById("discussion")?.scrollIntoView();
    }
  };

  return (
    <div className={styles.layout}>
      <article className="blog-card blog-detail">
        <h1 className="blog-heading">{blog.title}</h1>
        <AuthorRow
          name={isOwner ? user.name : undefined}
          createdAt={blog.createdAt}
          updatedAt={blog.updatedAt}
        />
        <div className="blog-content">
          {paragraphs.map((paragraph, index) => {
            const count = counts ? counts[index] ?? 0 : "–";
            return (
              <div className={styles.paragraph} key={index}>
                <p className={selected === index ? styles.selected : undefined}>{paragraph}</p>
                <button
                  type="button"
                  aria-label={`Paragraph ${index + 1} comments (${count})`}
                  aria-controls="discussion"
                  aria-pressed={selected === index}
                  onClick={() => showComments(index)}
                >
                  <MessageOutlined /> {count}
                </button>
              </div>
            );
          })}
        </div>
        <div className={`blog-card-controls ${styles.controls}`}>
          <LikeButton blogId={id} />
          <button type="button" className={styles.like} onClick={() => showComments(null)}>
            <MessageOutlined /> Blog comments {counts && (counts.general ?? 0)}
          </button>
          <BookmarkButton blogId={id} />
          {isOwner && (
            <div className="blog-actions">
              <EditBlogButton id={id} from={fromProfile ? "profile-details" : "details"} />
              <DeleteBlogButton id={id} onDeleted={() => window.location.replace("/profile")} />
            </div>
          )}
        </div>
      </article>
      <div id="discussion" className={styles.discussion}>
        <Comments
          key={selected ?? "general"}
          blogId={id}
          paragraphIndex={selected}
          paragraph={selected === null ? undefined : paragraphs[selected]}
          onGeneral={() => showComments(null)}
          onCountChange={(count) => setCounts((current) => ({ ...current, [selected ?? "general"]: count }))}
        />
      </div>
    </div>
  );
};

const BlogPage = () => (
  <main className={`blog-page ${styles.page}`}>
    <BackButton />
    <Suspense fallback={<main className="blog-page"><BlogCardsSkeleton count={1} /></main>}>
      <BlogDetail />
    </Suspense>
  </main>
);

export default BlogPage;
