"use client";

import { useRef } from "react";
import { useAuth } from "../context/AuthContext";
import { ConfirmModal } from "./ConfirmModal";

export function LogoutButton({ className }: { className: string }) {
  const { user, logout } = useAuth();
  const dialogRef = useRef<HTMLDialogElement>(null);

  return (
    <>
      {user && (
        <button type="button" className={className} onClick={() => dialogRef.current?.showModal()}>
          Log out
        </button>
      )}
      <ConfirmModal
        dialogRef={dialogRef}
        title="Log out?"
        message="You’ll need to log in again to access your profile and saved posts."
        confirmLabel="Log out"
        errorMessage="Could not confirm logout. Check your connection and try again."
        onConfirm={logout}
      />
    </>
  );
}
