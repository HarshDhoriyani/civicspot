import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-civic-950">
      <div className="text-center">
        <h1 className="text-6xl font-bold text-foreground">404</h1>
        <p className="text-2xl text-secondary mt-4">Page not found</p>
        <Link
          to="/"
          className="mt-8 btn-primary"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;