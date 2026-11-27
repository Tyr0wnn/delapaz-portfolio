import SectionHeading from '../components/SectionHeading.jsx';
import { profile, timeline, skillGroups } from '../data/portfolio.js';
import usePageTitle from '../hooks/usePageTitle.js';

export default function About() {
  usePageTitle(`About | ${profile.shortName}`);

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeading eyebrow="About Me" title="Background & skills" />

      <div className="grid gap-12 lg:grid-cols-2">
        <div className="space-y-4 text-lg leading-relaxed text-slate-600 dark:text-slate-400">
          {profile.about.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          <p className="text-base">Based in {profile.location}.</p>
        </div>

        <div>
          <h3 className="mb-4 text-lg font-bold">Journey</h3>
          <ol className="space-y-4">
            {timeline.map((item) => (
              <li key={item.title} className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-sm font-semibold text-indigo-600 dark:text-indigo-400">{item.period}</p>
                <h4 className="mt-1 font-semibold">{item.title}</h4>
                <p className="text-sm text-slate-500 dark:text-slate-400">{item.organization}</p>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">{item.details}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="mt-16">
        <h3 className="mb-6 text-lg font-bold">Skills</h3>
        <div className="grid gap-5 md:grid-cols-3">
          {skillGroups.map((group) => (
            <div key={group.title} className="rounded-xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <h4 className="mb-4 font-semibold">{group.title}</h4>
              <ul className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <li key={skill} className="rounded-md border border-slate-200 px-2.5 py-1 text-sm dark:border-slate-700">
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
