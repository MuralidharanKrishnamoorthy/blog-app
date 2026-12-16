import { ArrowRightOutlined } from "@ant-design/icons";
import Link from "next/link";
import { useAuth } from "../context/AuthContext";
import { DeleteBlogButton } from "./DeleteBlogButton";
import { EditBlogButton } from "./EditBlogButton";

export type Blog = {
  id: string;
  userId: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt?: string;
};

type Props = {
  blog: Blog;
  onDeleted?: () => void;
};

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

export const BlogCard = ({ blog, onDeleted }: Props) => {
  const { user } = useAuth();
  const isOwner = user !== null && user.id === blog.userId;
  const showActions = isOwner && onDeleted !== undefined;
  const Title = showActions ? "h3" : "h2";

  return (
    <article className="blog-card">
      <div className="blog-card-top">
        <p className="blog-meta">
          {isOwner ? (
            <>
              <span className="nav-avatar" aria-hidden="true">{user.name.charAt(0).toUpperCase()}</span>
              <strong>{user.name}</strong>
            </>
          ) : (
            <span className="brand-logo" aria-hidden="true" />
          )}
          <time dateTime={blog.createdAt}>{formatDate(blog.createdAt)}</time>
        </p>
      </div>
      <Title className="blog-title">{blog.title}</Title>
      <p className="blog-preview">
        {blog.content.slice(0, 180)}
        {blog.content.length > 180 && "..."}
      </p>
      <div className={showActions ? "blog-actions my-blog-actions" : "blog-card-bottom"}>
        <Link className="read-more" href={`/blogs/${blog.id}`} aria-label={`Read more: ${blog.title}`}>
          Read more <ArrowRightOutlined aria-hidden="true" />
        </Link>
        {showActions && (
          <>
            <EditBlogButton id={blog.id} />
            <DeleteBlogButton id={blog.id} onDeleted={onDeleted} />
          </>
        )}
        {!showActions && blog.updatedAt && blog.updatedAt !== blog.createdAt && (
          <span className="blog-meta">Edited {formatDate(blog.updatedAt)}</span>
        )}
      </div>
    </article>
  );
};
