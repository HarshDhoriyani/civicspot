import { Link, useLocation } from 'react-router-dom';
import { formatDate, getCategoryInfo, getStatusInfo } from '../../utils/helpers';
import { ISSUE_CATEGORIES, ISSUE_STATUS } from '../../utils/constants';

const IssueCard = ({ issue }) => {
  const { search } = useLocation();
  const category = getCategoryInfo(issue.category, ISSUE_CATEGORIES);
  const status = getStatusInfo(issue.status, ISSUE_STATUS);

  return (
    <Link to={`/issues/${issue._id}`} state={{ boardSearch: search }} className="block group h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-light focus-visible:ring-offset-2 focus-visible:ring-offset-civic-950">
      <div className="h-full flex flex-col rounded-2xl overflow-hidden border border-foreground/[0.07] bg-civic-800/55 backdrop-blur transition-all duration-300 group-hover:-translate-y-1 group-hover:border-teal-glow/30 group-hover:shadow-2xl">
        <div className="relative h-44 shrink-0 overflow-hidden bg-linear-to-br from-civic-800 to-civic-900">
          {issue.images?.length > 0 ? (
            <>
              <img
                src={issue.images[0].url}
                alt={issue.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10" />
            </>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className={`absolute inset-0 ${category.color} opacity-[0.08]`} />
              <span className="relative text-sm font-semibold uppercase tracking-[0.18em] text-secondary">
                {category.label}
              </span>
            </div>
          )}
          <div className="absolute top-3 right-3 rounded-full bg-civic-800">
            <span className={`badge ${status.color} border border-current/20`}>
              {status.label}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-5">
          {/* Category + Date */}
          <div className="flex items-center justify-between mb-3">
            <span className="badge bg-teal-glow/10 text-teal-light border border-current/20">
              {category.label}
            </span>
            <span className="text-[11px] text-muted">{formatDate(issue.createdAt)}</span>
          </div>

          {/* Title */}
          <h3 className="font-display font-bold text-foreground text-[15px] leading-snug mb-2 group-hover:text-teal-light transition-colors line-clamp-2">
            {issue.title}
          </h3>

          {/* Description */}
          <p className="text-secondary text-xs leading-5 line-clamp-2 flex-1 mb-4">
            {issue.description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between gap-2 pt-3 border-t border-foreground/10">
            <div className="flex items-center gap-1.5 text-muted text-[11px] min-w-0">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-glow/70 shrink-0" />
              <span className="truncate">{issue.location?.address}</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1 text-xs text-muted hover:text-amber-light transition-colors">
                <span className="font-semibold">Upvotes {issue.upvoteCount || 0}</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-muted hover:text-teal-light transition-colors">
                <span className="font-semibold">Comments {issue.comments?.length || 0}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default IssueCard;