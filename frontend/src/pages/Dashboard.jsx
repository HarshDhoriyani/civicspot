import { useState, useEffect, useMemo } from 'react';
import IssueList from '../components/issues/IssueList';
import IssueFilter from '../components/issues/IssueFilter';
import issueService from '../services/issueService';
import { ISSUE_CATEGORIES, ISSUE_STATUS } from '../utils/constants';
import { Link, useSearchParams } from 'react-router-dom';

function readFilters(params) {
  const category = params.get('category');
  const status = params.get('status');
  const page = Number(params.get('page'));
  return {
    category: ISSUE_CATEGORIES.some(item => item.value === category) ? category : '',
    status: ISSUE_STATUS.some(item => item.value === status) ? status : '',
    search: params.get('search') || '',
    page: Number.isSafeInteger(page) && page > 0 ? page : 1,
  };
}

const Dashboard = () => {
  const [params, setParams] = useSearchParams();
  const filters = useMemo(() => readFilters(params), [params]);
  const [result, setResult] = useState(null);
  const [retry, setRetry] = useState(0);
  const loading = result?.filters !== filters || result?.retry !== retry;
  const { issues, error, totalPages } = loading ? {} : result;

  useEffect(() => {
    const controller = new AbortController();
    const { signal } = controller;
    const timer = setTimeout(async () => {
      try {
        const response = await issueService.getAllIssues({ ...filters, limit: 9 }, signal);
        if (signal.aborted) return;
        const lastPage = Math.max(1, response.pages);
        if (filters.page > lastPage) {
          const corrected = new URLSearchParams(params);
          corrected.set('page', String(lastPage));
          setParams(corrected, { replace: true });
          return;
        }
        setResult({ filters, retry, issues: response.data, totalPages: lastPage });
      } catch {
        if (!signal.aborted) {
          setResult({ filters, retry, error: 'We couldn’t retrieve community issues. Check your connection and try again.' });
        }
      }
    }, filters.search ? 300 : 0);

    return () => {
      clearTimeout(timer);
      controller.abort();
    };
  }, [filters, params, retry, setParams]);

  const handleFilterChange = (next) => {
    const query = new URLSearchParams();
    for (const key of ['category', 'status', 'search']) {
      if (next[key]) query.set(key, next[key]);
    }
    if (next.page > 1) query.set('page', String(next.page));
    setParams(query, { replace: next.search !== filters.search });
  };

  const handlePageChange = (page) => {
    handleFilterChange({ ...filters, page });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-civic-950 py-10 md:py-14 relative overflow-hidden">
        <div className="hero-glow w-[500px] h-[500px] bg-teal-glow/10 top-[-100px] right-[-100px]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="mb-8 md:mb-10 flex flex-col sm:flex-row sm:items-end sm:justify-between gap-5">
                <div>
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-teal-glow/[0.08] border border-teal-glow/20 text-teal-light text-[11px] font-semibold tracking-[0.14em] uppercase mb-4">
                    Community board
                  </div>
                  <h1 className="text-3xl md:text-4xl font-display font-bold tracking-tight text-foreground">Community issues</h1>
                  <p className="text-secondary mt-2 text-sm md:text-base">Browse local reports and follow their progress.</p>
                </div>
                <Link to="/report" className="btn-primary py-3 px-5 text-sm w-full sm:w-auto">
                  Report an issue <span aria-hidden="true">→</span>
                </Link>
            </div>
            <IssueFilter filters={filters} onFilterChange={handleFilterChange} />
            <IssueList
              issues={issues}
              loading={loading}
              error={error}
              onRetry={() => setRetry(value => value + 1)}
            />

            {/* Pagination */}
            {!error && totalPages > 1 && (
                <nav aria-label="Issue pages" className="mt-10 flex flex-wrap items-center justify-center gap-2">
                    <button
                        type="button"
                        onClick={() => handlePageChange(filters.page - 1)}
                        disabled={filters.page === 1}
                        className="px-4 py-2.5 bg-foreground/[0.04] border border-foreground/10 rounded-xl text-body hover:bg-foreground/[0.08] hover:text-foreground transition-colors disabled:opacity-40 disabled:cursor-not-allowed font-medium text-sm">
                        Previous
                    </button>
                
                <div className="flex gap-2">
                    {Array.from({ length: totalPages }, (_, index) => (
                        <button 
                            type="button"
                            key={index + 1}
                            onClick={() => handlePageChange(index + 1)}
                            aria-current={filters.page === index + 1 ? 'page' : undefined}
                            className={`w-10 h-10 flex items-center justify-center rounded-xl font-semibold text-sm transition-colors ${
                                filters.page === index + 1 ? 'bg-teal-700 text-white shadow-[0_0_15px_rgba(20,184,166,0.3)]' : 'bg-foreground/[0.04] border border-foreground/10 text-body hover:bg-foreground/[0.08] hover:text-foreground'
                            }`}
                            >
                                {index + 1}
                        </button>
                    ))}
                </div> 

                <button
                    type="button"
                    onClick={() => handlePageChange(filters.page + 1)}
                    disabled={filters.page === totalPages}
                    className="px-4 py-2.5 bg-foreground/[0.04] border border-foreground/10 rounded-xl text-body hover:bg-foreground/[0.08] hover:text-foreground transition-colors disabled:opacity-40 disabled:cursor-not-allowed font-medium text-sm"
                >
                    Next
                </button>
                </nav>
            )}
        </div>
    </div>
  );
};

export default Dashboard;