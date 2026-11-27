import { Link } from 'react-router-dom';
import { profile } from '../data/portfolio.js';
import usePageTitle from '../hooks/usePageTitle.js';

export default function Home() {
  usePageTitle(`${profile.shortName} | Frontend Developer`);

  return (
    <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
      <div className="grid items-center gap-12 md:grid-cols-[1fr_auto]">
        <div>
          <span className="mb-6 inline-block rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-300">
            {profile.availability}
          </span>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl">{profile.shortName}</h1>
          <p className="mt-2 text-lg text-slate-500 dark:text-slate-400">{profile.role}</p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-600 dark:text-slate-300">{profile.intro}</p>

          <dl className="mt-8 grid gap-3 text-sm sm:grid-cols-[auto_1fr] sm:gap-x-6">
            <dt className="text-slate-500 dark:text-slate-400">School</dt>
            <dd className="font-medium">{profile.school}</dd>
            <dt className="text-slate-500 dark:text-slate-400">Location</dt>
            <dd className="font-medium">{profile.location}</dd>
            <dt className="text-slate-500 dark:text-slate-400">Email</dt>
            <dd>
              <a
                href={`mailto:${profile.email}`}
                className="font-medium text-indigo-600 hover:underline dark:text-indigo-400"
              >
                {profile.email}
              </a>
            </dd>
          </dl>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link to="/projects" className="btn-primary">View Project</Link>
            <Link to="/contact" className="btn-secondary">Contact Me</Link>
          </div>
        </div>

        <img
          src="/images/profile.png"
          alt="Photo of Tyrone Valdez Dela Paz"
          width="224"
          height="224"
          className="h-56 w-56 rounded-2xl border border-slate-200 object-cover dark:border-slate-800"
        />
      </div>
    </section>
  );
}
