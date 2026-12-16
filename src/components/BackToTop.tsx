import { ArrowUpOutlined } from "@ant-design/icons";

export const BackToTop = () => (
  <button
    type="button"
    className="btn-primary back-to-top"
    onClick={(event) => {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const options: ScrollToOptions = { top: 0, behavior: reducedMotion ? "instant" : "smooth" };
      const page = event.currentTarget.closest("main");
      page
        ?.querySelectorAll<HTMLElement>(".feed-column, .profile-blogs, .left-sidebar, .blog-sidebar")
        .forEach((scrollable) => scrollable.scrollTo(options));
      page?.scrollTo(options);
      window.scrollTo(options);
    }}
  >
    <ArrowUpOutlined aria-hidden="true" /> Top
  </button>
);
