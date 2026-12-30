import IssueCard from './IssueCard';
import Loader from '../common/Loader';
import RequestError from '../common/RequestError';

const IssueList = ({ issues, loading, error, onRetry }) => {
  if (loading) {
    return <Loader />;
  }

  if (error) {
    return <RequestError message={error} onRetry={onRetry} />;
  }

  if (!issues || issues.length === 0) {
    return (
      <div className="text-center py-16 glass-strong rounded-2xl border border-foreground/10">
        <div className="w-12 h-1 rounded-full bg-teal-glow/60 mx-auto mb-6" />
        <h3 className="text-2xl font-display font-bold text-foreground mb-2">No issues found</h3>
        <p className="text-secondary max-w-md mx-auto">Try adjusting your filters or be the first to report an issue in this area!</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {issues.map((issue) => (
        <IssueCard key={issue._id} issue={issue} />
      ))}
    </div>
  );
};

export default IssueList;