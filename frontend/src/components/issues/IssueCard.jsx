import { Link } from 'react-router-dom';
import { formatDate, getCategoryInfo, getStatusInfo } from '../../utils/helpers';
import { ISSUE_CATEGORIES, ISSUE_STATUS } from '../../utils/constants';

const STATUS_STYLES = {
  pending:     { bg: 'rgba(245,158,11,0.12)',  border: 'rgba(245,158,11,0.3)',  color: '#fbbf24' },
  in_progress: { bg: 'rgba(74,127,212,0.12)',  border: 'rgba(74,127,212,0.3)',  color: '#7aa8e8' },
  resolved:    { bg: 'rgba(34,197,94,0.12)',   border: 'rgba(34,197,94,0.3)',   color: '#4ade80' },
  rejected:    { bg: 'rgba(239,68,68,0.12)',   border: 'rgba(239,68,68,0.3)',   color: '#f87171' },
};

const IssueCard = ({ issue }) => {
  const category = getCategoryInfo(issue.category, ISSUE_CATEGORIES);
  const status = getStatusInfo(issue.status, ISSUE_STATUS);
  const statusStyle = STATUS_STYLES[issue.status] || STATUS_STYLES.pending;

  return (
    <Link to={`/issues/${issue._id}`} className="block group h-full rounded-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-light focus-visible:ring-offset-2 focus-visible:ring-offset-civic-950">
      <div className="h-full flex flex-col rounded-2xl overflow-hidden border border-white/[0.07] bg-civic-800/55 backdrop-blur transition-all duration-300 group-hover:-translate-y-1 group-hover:border-teal-glow/30 group-hover:shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
        {/* Image or placeholder */}
        {issue.images && issue.images.length > 0 ? (
          <div className="relative h-44 overflow-hidden shrink-0">
            <img
              src={issue.images[0].url}
              alt={issue.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-civic-950/70 via-transparent to-civic-950/10" />
            {/* Status badge on image */}
            <div className="absolute top-3 right-3">
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                style={{ background: statusStyle.bg, border: `1px solid ${statusStyle.border}`, color: statusStyle.color }}>
                {status.label}
              </span>
            </div>
          </div>
        ) : (
          <div className="relative h-44 shrink-0 flex items-center justify-center overflow-hidden"
            style={{ background: 'linear-gradient(135deg, rgba(17,29,51,0.8), rgba(10,17,32,0.9))' }}>
            <div className={`absolute inset-0 ${category.color} opacity-[0.08]`} />
            <span className="relative z-10 text-sm font-semibold uppercase tracking-[0.18em] text-slate-400">
              {category.label}
            </span>
            {/* Status badge */}
            <div className="absolute top-3 right-3">
              <span className="px-2.5 py-1 rounded-full text-xs font-semibold"
                style={{ background: statusStyle.bg, border: `1px solid ${statusStyle.border}`, color: statusStyle.color }}>
                {status.label}
              </span>
            </div>
          </div>
        )}

        {/* Content */}
        <div className="flex flex-col flex-1 p-5">
          {/* Category + Date */}
          <div className="flex items-center justify-between mb-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded-full"
              style={{ background: 'rgba(20,184,166,0.08)', border: '1px solid rgba(20,184,166,0.15)', color: '#2dd4bf' }}>
              {category.label}
            </span>
            <span className="text-[11px] text-slate-500">{formatDate(issue.createdAt)}</span>
          </div>

          {/* Title */}
          <h3 className="font-display font-bold text-white text-[15px] leading-snug mb-2 group-hover:text-teal-light transition-colors line-clamp-2">
            {issue.title}
          </h3>

          {/* Description */}
          <p className="text-slate-400/80 text-xs leading-5 line-clamp-2 flex-1 mb-4">
            {issue.description}
          </p>

          {/* Footer */}
          <div className="flex items-center justify-between gap-2 pt-3"
            style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <div className="flex items-center gap-1.5 text-slate-500 text-[11px] min-w-0">
              <span className="h-1.5 w-1.5 rounded-full bg-teal-glow/70 shrink-0" />
              <span className="truncate">{issue.location?.address}</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="flex items-center gap-1 text-xs text-slate-500 hover:text-amber-light transition-colors">
                <span className="font-semibold">Upvotes {issue.upvoteCount || 0}</span>
              </div>
              <div className="flex items-center gap-1 text-xs text-slate-500 hover:text-teal-light transition-colors">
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