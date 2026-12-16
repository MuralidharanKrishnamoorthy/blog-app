import Link from "next/link";
import Skeleton from "react-loading-skeleton";
import { useAuth } from "../context/AuthContext";
import type { Blog } from "../services/blog.service";
import { BookmarkButton } from "./BookmarkButton";
import { DeleteBlogButton } from "./DeleteBlogButton";
import { EditBlogButton } from "./EditBlogButton";

export type { Blog } from "../services/blog.service";

type Props = {
  blog: Blog;
  onDeleted?: () => void;
  initiallyBookmarked?: boolean;
  onBookmarkChange?: (bookmarked: boolean) => void;
};

type AuthorRowProps = {
  name?: string;
  createdAt: string;
  updatedAt?: string;
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const AuthorRow = ({ name, createdAt, updatedAt }: AuthorRowProps) => (
  <div className="author-row">
    {name ? (
      <>
        <span className="author-avatar" aria-hidden="true">
          {name.charAt(0).toUpperCase()}
        </span>
        <strong>{name}</strong>
      </>
    ) : (
      <span className="author-avatar author-avatar-community" aria-hidden="true">B</span>
    )}
    <time dateTime={createdAt}>Published {formatDate(createdAt)}</time>
    {updatedAt && updatedAt !== createdAt && (
      <span className="edited-date">Edited {formatDate(updatedAt)}</span>
    )}
  </div>
);

export const BlogCardsSkeleton = ({ count = 3 }: { count?: number }) => (
  <div className="skeleton-card-list" aria-label="Loading blogs" aria-busy="true">
    {Array.from({ length: count }, (_, index) => (
      <article className="blog-card skeleton-blog-card" key={index}>
        <div className="skeleton-author-row">
          <Skeleton circle width={32} height={32} />
          <Skeleton width={100} height={13} />
          <Skeleton width={92} height={13} />
        </div>
        <Skeleton width="72%" height={24} />
        <Skeleton count={2} height={14} />
      </article>
    ))}
  </div>
);

export const BlogCard = ({
  blog,
  onDeleted,
  initiallyBookmarked = false,
  onBookmarkChange,
}: Props) => {
  const { user } = useAuth();
  const isOwner = user !== null && user.id === blog.userId;
  const showActions = isOwner && onDeleted !== undefined;
  const Title = showActions ? "h3" : "h2";

  return (
    <article className="blog-card">
      <AuthorRow
        name={isOwner ? user.name : undefined}
        createdAt={blog.createdAt}
        updatedAt={blog.updatedAt}
      />
      <Link className="blog-title-link" href={`/blogs/${blog.id}${showActions ? "?from=profile" : ""}`}>
        <Title className="blog-title">{blog.title}</Title>
      </Link>
      <p className="blog-preview">
        {blog.content.slice(0, 180)}
        {blog.content.length > 180 && "..."}
      </p>
      <div className="blog-card-controls">
        <BookmarkButton
          blogId={blog.id}
          initiallyBookmarked={initiallyBookmarked}
          onChange={onBookmarkChange}
        />
        {showActions && (
          <div className="blog-actions my-blog-actions">
            <div className="owner-actions" aria-label="Blog owner actions">
              <EditBlogButton id={blog.id} from="profile" />
              <DeleteBlogButton id={blog.id} onDeleted={onDeleted} />
            </div>
          </div>
        )}
      </div>
    </article>
  );
};
