"use client";

import { ArrowLeftOutlined } from "@ant-design/icons";
import { useRouter } from "next/navigation";

type Props = {
  className?: string;
};

export const BackButton = ({ className = "" }: Props) => {
  const router = useRouter();

  const handleBack = () => {
    if (window.history.length > 1) {
      router.back();
    } else {
      router.push("/");
    }
  };

  return (
    <button
      className={`page-back-button ${className}`.trim()}
      type="button"
      onClick={handleBack}
      aria-label="Go back"
      title="Go back"
    >
      <ArrowLeftOutlined aria-hidden="true" />
    </button>
  );
};
