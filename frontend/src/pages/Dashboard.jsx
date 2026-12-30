import { useState, useEffect } from 'react';
import IssueList from '../components/issues/IssueList';
import IssueFilter from '../components/issues/IssueFilter';
import issueService from '../services/issueService';
import RequestError from '../components/common/RequestError';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    category: '',
    status: '',
    search: '',
    page: 1,
    limit: 9
  });
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    fetchIssues();
  }, [filters]);

  const fetchIssues = async() => {
    setLoading(true);
    setError('');
    try {
        const response = await issueService.getAllIssues(filters);
        setIssues(response.data);
        setTotalPages(response.pages);
    }
    catch (error) {
        console.error('Error fetching issues: ', error);
        setError('We couldn’t retrieve community issues. Check your connection and try again.');
    }
    finally {
        setLoading(false);
    }
  };

  const handleFilterChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handlePageChange = (newPage) => {
    setFilters({...filters, page: newPage});
    window.scrollTo({top: 0, behavior: 'smooth'});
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
              onRetry={fetchIssues}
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