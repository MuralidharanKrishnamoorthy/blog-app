import { EditOutlined } from "@ant-design/icons";
import Link from "next/link";

export const EditBlogButton = ({ id }: { id: string }) => (
  <Link
    href={`/blogs/${id}/edit`}
    className="btn-primary blog-icon-button"
    aria-label="Edit blog"
    title="Edit blog"
  >
    <EditOutlined aria-hidden="true" />
  </Link>
);
