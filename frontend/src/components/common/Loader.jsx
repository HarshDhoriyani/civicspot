const Loader = ({ fullScreen = false }) => {
  if (fullScreen) {
    return (
      <div className="fixed inset-0 bg-civic-950/95 backdrop-blur-sm flex items-center justify-center z-50" role="status" aria-live="polite">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-foreground/10 border-t-teal-glow mx-auto"></div>
          <p className="mt-4 text-body font-medium">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12">
      <div className="animate-spin rounded-full h-12 w-12 border-4 border-foreground/10 border-t-teal-glow" role="status" aria-label="Loading" />
    </div>
  );
};

export default Loader;