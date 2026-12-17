import { ISSUE_CATEGORIES, ISSUE_STATUS } from '../../utils/constants';

const IssueFilter = ({ filters, onFilterChange }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onFilterChange({ ...filters, [name]: value, page: 1 });
  };

  const handleClear = () => {
    onFilterChange({
      category: '',
      status: '',
      search: '',
      page: 1
    });
  };

  return (
    <div className="glass-strong rounded-2xl p-4 sm:p-5 md:p-6 mb-8 border border-white/[0.08] relative overflow-hidden">
      <div className="absolute top-0 right-0 w-40 h-40 bg-teal-glow/[0.04] rounded-full blur-3xl pointer-events-none" />
      <div className="relative z-10 mb-5 flex items-center justify-between gap-3">
        <div>
          <h2 className="text-sm font-semibold text-white">Find a report</h2>
          <p className="text-xs text-slate-500 mt-1">Narrow results by keyword, category, or status.</p>
        </div>
        <span className="hidden sm:inline-flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-slate-500">
          <span className="w-1.5 h-1.5 rounded-full bg-teal-light" />
          Filters
        </span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_minmax(0,1fr)_auto] gap-3 md:gap-4">
        {/* Search */}
        <div>
          <label htmlFor="issue-search" className="block text-xs font-medium text-slate-400 mb-2">
            Search
          </label>
          <input
            type="text"
            id="issue-search"
            name="search"
            value={filters.search || ''}
            onChange={handleChange}
            placeholder="Try a title or location"
            className="input-field py-3"
          />
        </div>

        {/* Category Filter */}
        <div>
          <label htmlFor="issue-category" className="block text-xs font-medium text-slate-400 mb-2">
            Category
          </label>
          <select
            id="issue-category"
            name="category"
            value={filters.category || ''}
            onChange={handleChange}
            className="input-field py-3 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%24%2024%22%20fill%3D%22none%22%20stroke%3D%22%2394a3b8%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[position:right_1rem_center] bg-[length:1em]"
          >
            <option value="" className="bg-civic-900">All Categories</option>
            {ISSUE_CATEGORIES.map((cat) => (
              <option key={cat.value} value={cat.value} className="bg-civic-900 text-white">
                {cat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label htmlFor="issue-status" className="block text-xs font-medium text-slate-400 mb-2">
            Status
          </label>
          <select
            id="issue-status"
            name="status"
            value={filters.status || ''}
            onChange={handleChange}
            className="input-field py-3 appearance-none bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2224%22%20height%3D%2224%22%20viewBox%3D%220%200%24%2024%22%20fill%3D%22none%22%20stroke%3D%22%2394a3b8%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%20stroke-linejoin%3D%22round%22%3E%3Cpolyline%20points%3D%226%209%2012%2015%2018%209%22%3E%3C%2Fpolyline%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[position:right_1rem_center] bg-[length:1em]"
          >
            <option value="" className="bg-civic-900">All Status</option>
            {ISSUE_STATUS.map((stat) => (
              <option key={stat.value} value={stat.value} className="bg-civic-900 text-white">
                {stat.label}
              </option>
            ))}
          </select>
        </div>

        {/* Clear Button */}
        <div className="flex items-end">
          <button
            type="button"
            onClick={handleClear}
            className="w-full btn-secondary py-3 px-4 text-xs whitespace-nowrap"
          >
            Clear
          </button>
        </div>
      </div>
    </div>
  );
};

export default IssueFilter;