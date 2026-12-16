import { EditOutlined } from "@ant-design/icons";
import Link from "next/link";

type Props = { id: string; from: "profile" | "details" | "profile-details" };

export const EditBlogButton = ({ id, from }: Props) => (
  <Link
    href={`/blogs/${id}/edit?from=${from}`}
    replace={from === "profile-details"}
    className="btn-primary blog-icon-button"
    aria-label="Edit blog"
    title="Edit blog"
  >
    <EditOutlined aria-hidden="true" />
  </Link>
);
