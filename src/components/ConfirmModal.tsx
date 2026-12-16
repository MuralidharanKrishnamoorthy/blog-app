"use client";

import { useId, useState, type RefObject } from "react";

type Props = {
  dialogRef: RefObject<HTMLDialogElement | null>;
  title: string;
  message: string;
  confirmLabel: string;
  errorMessage: string;
  onConfirm: () => Promise<void>;
  danger?: boolean;
};

export function ConfirmModal({
  dialogRef, title, message, confirmLabel, errorMessage, onConfirm, danger,
}: Props) {
  const id = useId();
  const [pending, setPending] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleConfirm = async () => {
    setPending(true);
    setFailed(false);
    try {
      await onConfirm();
      dialogRef.current?.close();
    } catch {
      setFailed(true);
    } finally {
      setPending(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      className="confirm-dialog"
      aria-labelledby={id}
      aria-describedby={id + "-message"}
      onClose={() => setFailed(false)}
      onCancel={(event) => {
        if (pending) event.preventDefault();
      }}
    >
      <div className="confirm-dialog-content">
        <h2 id={id}>{title}</h2>
        <p id={id + "-message"}>{message}</p>
        {failed && <p role="alert" className="field-error">{errorMessage}</p>}
      </div>
      <div className="confirm-dialog-actions">
        <button type="button" className="btn-outline" disabled={pending}
          onClick={() => dialogRef.current?.close()}>
          Cancel
        </button>
        <button type="button" className={danger ? "btn-danger" : "btn-primary"}
          disabled={pending} onClick={handleConfirm}>
          {pending ? "Please wait…" : confirmLabel}
        </button>
      </div>
    </dialog>
  );
}
