import { useCallback, useEffect, useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import issueService from '../services/issueService';
import Loader from '../components/common/Loader';
import Toast from '../components/common/Toast';
import { formatDateTime, getTimeAgo, getCategoryInfo, getStatusInfo } from '../utils/helpers';
import { ISSUE_CATEGORIES, ISSUE_STATUS } from '../utils/constants';

const IssueDetails = () => {
  const { state } = useLocation();
  const boardSearch = state?.boardSearch || '';
  const { id } = useParams();
  const { user, isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [issue, setIssue] = useState(null);
  const [loading, setLoading] = useState(true);
  const [commentText, setCommentText] = useState('');
  const [submittingComment, setSubmittingComment] = useState(false);
  const [updatingUpvote, setUpdatingUpvote] = useState(false);
  const [actionError, setActionError] = useState('');
  const [toast, setToast] = useState(null);

  const fetchIssue = useCallback(async () => {
    try {
      const response = await issueService.getIssueById(id);
      setIssue(response.data);
    } catch (error) {
      console.error('Error fetching issue:', error);
      setActionError('We couldn’t load this issue. Please go back and try again.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchIssue();
  }, [fetchIssue]);

  const handleUpvote = async () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    setUpdatingUpvote(true);
    setActionError('');

    const wasUpvoted = issue.upvotes?.some((upvote) =>
      (typeof upvote === 'object' ? upvote._id : upvote)?.toString() === user.id
    );
    const previousIssue = issue;

    setIssue((current) => ({
      ...current,
      upvoteCount: Math.max(0, (current.upvoteCount || 0) + (wasUpvoted ? -1 : 1)),
      upvotes: wasUpvoted
        ? current.upvotes.filter((upvote) =>
            (typeof upvote === 'object' ? upvote._id : upvote)?.toString() !== user.id
          )
        : [...(current.upvotes || []), user.id]
    }));

    try {
      const response = await issueService.upvoteIssue(id);
      setIssue((current) => ({
        ...current,
        upvoteCount: response.data.upvoteCount,
        upvotes: response.data.isUpvoted
          ? [...(current.upvotes || []), user.id]
          : (current.upvotes || []).filter((upvote) =>
              (typeof upvote === 'object' ? upvote._id : upvote)?.toString() !== user.id
            )
      }));
    } catch (error) {
      console.error('Error upvoting:', error);
      setIssue(previousIssue);
      setActionError(error.response?.data?.message || 'Couldn’t update your upvote. Please try again.');
    } finally {
      setUpdatingUpvote(false);
    }
  };

  const handleCommentSubmit = async (e) => {
    e.preventDefault();
    const text = commentText.trim();
    if (!text) return;

    setSubmittingComment(true);
    setActionError('');
    try {
      const response = await issueService.addComment(id, text);
      setCommentText('');
      setIssue((current) => ({ ...current, comments: response.data }));
      setToast({ message: 'Comment posted successfully.', type: 'success' });
    } catch (error) {
      console.error('Error adding comment:', error);
      setActionError(error.response?.data?.message || 'Couldn’t post your comment. Please try again.');
    } finally {
      setSubmittingComment(false);
    }
  };

  if (loading) {
    return <Loader fullScreen />;
  }

  if (!issue) {
    return (
      <div className="min-h-screen bg-civic-950 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-display font-bold text-foreground">Issue not found</h2>
          <button type="button" onClick={() => navigate({ pathname: '/issues', search: boardSearch })} className="mt-4 text-teal-light hover:text-foreground transition-colors">
            ← Go back to issues
          </button>
        </div>
      </div>
    );
  }

  const category = getCategoryInfo(issue.category, ISSUE_CATEGORIES);
  const status = getStatusInfo(issue.status, ISSUE_STATUS);
  const isUpvoted = issue.upvotes?.some((upvote) =>
    (typeof upvote === 'object' ? upvote._id : upvote)?.toString() === user?.id
  );

  return (
    <div className="min-h-screen bg-civic-950 py-12 relative overflow-hidden">
      {toast && (
        <Toast
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
      <div className="hero-glow w-[600px] h-[600px] bg-teal-glow/10 top-[-200px] left-[-200px] animate-pulse-glow" />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Back Button */}
        <button
          type="button"
          onClick={() => navigate({ pathname: '/issues', search: boardSearch })}
          className="mb-8 flex items-center text-secondary hover:text-foreground transition-colors text-sm font-medium"
        >
          <span className="mr-2">←</span>
          Back to Issues
        </button>

        {/* Main Card */}
        <div className="glass-strong rounded-3xl shadow-2xl overflow-hidden border border-foreground/10">
          {/* Images */}
          {issue.images && issue.images.length > 0 && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2 p-4">
              {issue.images.map((image, index) => (
                <img
                  key={index}
                  src={image.url}
                  alt={`Issue image ${index + 1}`}
                  className="w-full h-64 object-cover rounded-lg"
                />
              ))}
            </div>
          )}

          {/* Content */}
          <div className="p-8 md:p-10">
            {/* Header */}
            <div className="flex flex-col md:flex-row items-start justify-between gap-6 mb-8">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-4">
                  <span className={`badge bg-teal-glow/10 text-teal-light border border-current/20`}>
                    {category.label}
                  </span>
                  <span className={`badge ${status.color} border border-current/20`}>
                    {status.label}
                  </span>
                </div>
                <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-3">{issue.title}</h1>
                <div className="flex items-center gap-4 text-sm text-secondary">
                  <span>Reported {formatDateTime(issue.createdAt)}</span>
                  <span>By {issue.reportedBy?.name}</span>
                </div>
              </div>

              {/* Upvote Button */}
              <button
                type="button"
                onClick={handleUpvote}
                disabled={updatingUpvote}
                aria-pressed={isUpvoted}
                className={`flex flex-col items-center justify-center min-w-[90px] p-4 rounded-2xl border transition-all duration-300 ${
                  isUpvoted
                    ? 'border-teal-500/50 bg-teal-500/10 text-teal-light shadow-[0_0_15px_rgba(20,184,166,0.15)]'
                    : 'border-foreground/10 bg-foreground/5 hover:border-foreground/30 hover:bg-foreground/10 text-body'
                } disabled:opacity-60 disabled:cursor-not-allowed`}
              >
                <span className="text-sm font-semibold mb-1">{updatingUpvote ? 'Updating...' : isUpvoted ? 'Upvoted' : 'Upvote'}</span>
                <span className="font-display font-bold text-xl">{issue.upvoteCount || 0}</span>
                <span className="text-[10px] uppercase tracking-wider font-semibold opacity-70">Upvotes</span>
              </button>
            </div>

            {actionError && (
              <div className="mb-8 rounded-xl border border-red-500/25 bg-red-500/10 px-4 py-3" role="alert">
                <p className="text-sm text-danger">{actionError}</p>
              </div>
            )}

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-lg font-semibold text-foreground mb-3">Description</h2>
              <p className="text-body leading-relaxed bg-foreground/5 border border-foreground/10 rounded-2xl p-5">{issue.description}</p>
            </div>

            {/* Location */}
            <div className="mb-10">
              <h2 className="text-lg font-semibold text-foreground mb-3">Location</h2>
              <p className="text-body bg-foreground/5 border border-foreground/10 rounded-2xl p-5">{issue.location.address}</p>
            </div>

            {/* Comments Section */}
            <div className="border-t border-foreground/10 pt-8 mt-8">
              <h2 className="text-xl font-display font-bold text-foreground mb-6">
                Discussion ({issue.comments?.length || 0})
              </h2>

              {/* Add Comment Form */}
              {isAuthenticated && (
                <form onSubmit={handleCommentSubmit} className="mb-8">
                  <textarea
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value.slice(0, 500))}
                    placeholder="Join the discussion..."
                    className="input-field resize-none mb-3"
                    rows="3"
                    maxLength={500}
                  />
                  <div className="flex items-center justify-between gap-4">
                    <span className="text-xs text-muted">{commentText.length}/500</span>
                    <button
                      type="submit"
                      disabled={!commentText.trim() || submittingComment}
                      className="btn-primary"
                    >
                      {submittingComment ? 'Posting...' : 'Post Comment'}
                    </button>
                  </div>
                </form>
              )}

              {/* Comments List */}
              <div className="space-y-4">
                {issue.comments && issue.comments.length > 0 ? (
                  issue.comments.map((comment, index) => (
                    <div key={index} className="flex gap-4 p-5 bg-foreground/5 border border-foreground/5 rounded-2xl transition-all duration-300 hover:bg-foreground/10">
                      <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-glow to-civic-500 flex items-center justify-center text-white font-bold shrink-0 shadow-lg">
                        {comment.user?.name?.charAt(0).toUpperCase()}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <span className="font-semibold text-foreground">{comment.user?.name}</span>
                          <span className="text-xs text-muted">• {getTimeAgo(comment.createdAt)}</span>
                        </div>
                        <p className="text-body text-sm leading-relaxed">{comment.text}</p>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-10 bg-foreground/5 border border-foreground/10 rounded-2xl">
                    <p className="text-secondary">No comments yet. Be the first to start the discussion!</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IssueDetails;