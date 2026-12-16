"use client";

import { DeleteOutlined } from "@ant-design/icons";
import { useRef } from "react";
import { deleteBlog } from "../services/blog.service";
import { ConfirmModal } from "./ConfirmModal";

type Props = {
  id: string;
  onDeleted: () => void;
};

export const DeleteBlogButton = ({ id, onDeleted }: Props) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  return (
    <>
      <button
        className="owner-icon-button delete-icon-button"
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        aria-label="Delete blog"
        title="Delete blog"
      >
        <DeleteOutlined aria-hidden="true" />
      </button>
      <ConfirmModal
        dialogRef={dialogRef}
        title="Delete this blog?"
        message="This cannot be undone."
        confirmLabel="Delete blog"
        errorMessage="Could not delete this blog. Please try again."
        danger
        onConfirm={async () => {
          await deleteBlog(id);
          onDeleted();
        }}
      />
    </>
  );
};
