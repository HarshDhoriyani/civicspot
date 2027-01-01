const control = 'h-10 rounded-xl border border-foreground/10 bg-foreground/5 text-body hover:bg-foreground/10 disabled:opacity-40 disabled:cursor-not-allowed';

const IssuePagination = ({ page, totalPages, onChange }) => {
  if (!(totalPages > 1)) return null;

  const count = Math.min(5, totalPages);
  const start = Math.max(1, Math.min(page - 2, totalPages - count + 1));

  return (
    <nav aria-label="Issue pages" className="mt-10 flex flex-col items-center gap-3 text-sm font-medium">
      <span className="text-muted" aria-live="polite">Page {page} of {totalPages}</span>
      <div className="flex flex-wrap justify-center items-center gap-2">
        <button type="button" aria-label="Previous page" disabled={page <= 1}
          onClick={() => onChange(page - 1)} className={`${control} px-2 sm:px-4`}>
          ← <span className="hidden sm:inline">Previous</span>
        </button>
        {Array.from({ length: count }, (_, index) => start + index).map(number => (
          <button key={number} type="button" aria-label={`Page ${number}`}
            aria-current={page === number ? 'page' : undefined}
            onClick={() => onChange(number)}
            className={`min-w-8 sm:min-w-10 px-1 h-10 rounded-xl ${page === number ? 'bg-teal-700 text-white' : control}`}>
            {number}
          </button>
        ))}
        <button type="button" aria-label="Next page" disabled={page >= totalPages}
          onClick={() => onChange(page + 1)} className={`${control} px-2 sm:px-4`}>
          <span className="hidden sm:inline">Next</span> →
        </button>
      </div>
    </nav>
  );
};

export default IssuePagination;
