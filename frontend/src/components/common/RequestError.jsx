const RequestError = ({ message, onRetry }) => (
  <div
    className="glass-strong rounded-2xl border border-red-500/20 px-6 py-10 text-center"
    role="alert"
  >
    <h3 className="text-xl font-display font-bold text-foreground mb-2">
      Couldn't load this information
    </h3>
    <p className="text-secondary mb-6">{message}</p>
    <button type="button" onClick={onRetry} className="btn-secondary px-5 py-2.5">
      Try again
    </button>
  </div>
);

export default RequestError;
