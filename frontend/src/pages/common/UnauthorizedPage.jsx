import { Link } from 'react-router-dom';
import { ShieldAlert, Home } from 'lucide-react';

const UnauthorizedPage = () => (
  <div className="flex min-h-screen flex-col items-center justify-center bg-civic-50 px-4 text-center">
    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-coral-500">
      <ShieldAlert size={26} />
    </span>
    <h1 className="mt-6 text-2xl font-bold text-civic-900">Access Restricted</h1>
    <p className="mt-2 max-w-sm text-sm text-civic-400">
      You don't have permission to view this page. Please log in with an account that has the correct access level.
    </p>
    <Link to="/" className="btn-primary mt-8">
      <Home size={16} /> Back to Home
    </Link>
  </div>
);

export default UnauthorizedPage;
