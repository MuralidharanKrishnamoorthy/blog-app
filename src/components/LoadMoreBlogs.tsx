type Props = {
  loading: boolean;
  error: boolean;
  loadMore: () => void;
};

export function LoadMoreBlogs({ loading, error, loadMore }: Props) {
  return (
    <div className="blog-pagination">
      {error && <p className="field-error" role="alert">Could not load blogs.</p>}
      <button type="button" className="btn-outline" disabled={loading} onClick={loadMore}>
        {loading ? "Loading…" : error ? "Try again" : "Load more"}
      </button>
    </div>
  );
}
