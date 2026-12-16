"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { useAuth } from "../../src/context/AuthContext";
import { BlogCard, type Blog } from "../../src/components/BlogCard";
import { getBlogs } from "../../src/services/blog.service";

const ProfilePage = () => {
  const router = useRouter();
  const { user, isLoading } = useAuth();
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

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

  if (isLoading || !user || loading) {
    return <main className="blog-message">Loading your blogs...</main>;
  }

  if (error) {
    return <main className="blog-message">Could not load your blogs. Please try again.</main>;
  }

  // Profile shows only my own blogs
  const myBlogs = blogs.filter((blog) => blog.userId === user.id);

  return (
    <main className="profile-page">
      <section className="card profile-card">
        <div className="profile-banner" />
        <div className="profile-avatar" aria-hidden="true">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <h1 className="profile-name">u/{user.name}</h1>
        {user.email && <p className="profile-email">{user.email}</p>}
        <p className="profile-count">
          {myBlogs.length} {myBlogs.length === 1 ? "blog" : "blogs"}
        </p>
      </section>

      <section className="blog-feed">
        <h2 className="profile-tab">My Blogs</h2>
        {myBlogs.length === 0 && (
          <div className="blog-message feed-message">
            <p>You have not written any blogs yet.</p>
            <Link href="/blogs/create" className="btn-primary">Write a Blog</Link>
          </div>
        )}

        {myBlogs.map((blog) => (
          <BlogCard
            key={blog.id}
            blog={blog}
            onDeleted={() => setBlogs((current) => current.filter((item) => item.id !== blog.id))}
          />
        ))}
      </section>
    </main>
  );
};

export default ProfilePage;
