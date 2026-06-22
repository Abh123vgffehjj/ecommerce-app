import { Link } from 'react-router-dom';
import { CompassIcon } from 'lucide-react';

const NotFound = () => (
  <div className="grid min-h-[70vh] place-items-center px-4 text-center">
    <div>
      <CompassIcon size={48} className="mx-auto text-brand-600" />
      <h1 className="mt-4 font-display text-4xl font-bold text-slate-800 dark:text-white">404</h1>
      <p className="mt-2 text-slate-500 dark:text-slate-400">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link to="/" className="btn-primary mt-6 inline-flex">Back to Home</Link>
    </div>
  </div>
);

export default NotFound;
