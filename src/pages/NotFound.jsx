import { Link, useLocation } from 'react-router-dom';
import usePageTitle from '../hooks/usePageTitle.js';

export default function NotFound() {
  const { pathname } = useLocation();
  usePageTitle('Page Not Found | Tyrone Dela Paz');

  return (
    <div className="mx-auto flex max-w-2xl flex-col items-center px-4 py-24 text-center sm:px-6 sm:py-32">
      <p className="text-sm font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">Error 404</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">Page not found</h1>
      <p className="mt-4 text-lg text-slate-600 dark:text-slate-400">
        The page <code className="rounded bg-slate-200 px-2 py-0.5 font-mono text-sm dark:bg-slate-800">{pathname}</code> does not exist or may have moved.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link to="/" className="btn-primary">Back to Home</Link>
        <Link to="/projects" className="btn-secondary">View Projects</Link>
      </div>
    </div>
  );
}
