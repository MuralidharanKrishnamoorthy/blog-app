"use client";

import { DeleteOutlined, LoadingOutlined } from "@ant-design/icons";
import { useState } from "react";
import { deleteBlog } from "../services/blog.service";

type Props = {
  id: string;
  onDeleted: () => void;
};

export const DeleteBlogButton = ({ id, onDeleted }: Props) => {
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!window.confirm("Delete this blog? This cannot be undone.")) return;

    setDeleting(true);
    try {
      await deleteBlog(id);
      onDeleted();
    } catch {
      setDeleting(false);
      window.alert("Could not delete this blog. Please try again.");
    }
  };

  return (
    <button
      className="btn-danger blog-icon-button"
      type="button"
      onClick={handleDelete}
      disabled={deleting}
      aria-label={deleting ? "Deleting blog" : "Delete blog"}
      title="Delete blog"
    >
      {deleting ? <LoadingOutlined spin aria-hidden="true" /> : <DeleteOutlined aria-hidden="true" />}
    </button>
  );
};
