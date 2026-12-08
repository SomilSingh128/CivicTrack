import { Link } from 'react-router-dom';
import { Building2, Home } from 'lucide-react';

const NotFoundPage = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-civic-50 px-4 text-center">
    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-civic-700 text-white">
      <Building2 size={26} />
    </span>
    <h1 className="mt-6 font-display text-6xl font-bold text-civic-900">404</h1>
    <p className="mt-2 text-lg font-medium text-civic-700">Page not found</p>
    <p className="mt-2 max-w-sm text-sm text-civic-400">
      The page you're looking for doesn't exist or may have been moved.
    </p>
    <Link to="/" className="btn-primary mt-8">
      <Home size={16} /> Back to Home
    </Link>
  </div>
);

export default NotFoundPage;
