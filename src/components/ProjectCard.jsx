export default function ProjectCard({ project }) {
  const { title, category, year, description, image, imageAlt, tech, liveUrl, repoUrl } = project;

  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <img
        src={image}
        alt={imageAlt}
        width="1200"
        height="675"
        loading="lazy"
        className="aspect-video w-full object-cover"
      />

      <div className="flex flex-1 flex-col p-6">
        <div className="mb-3 flex items-center justify-between text-xs">
          <span className="font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">{category}</span>
          <span className="text-slate-500 dark:text-slate-400">{year}</span>
        </div>

        <h3 className="mb-2 text-xl font-bold tracking-tight">{title}</h3>
        <p className="mb-5 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-400">{description}</p>

        <ul className="mb-5 flex flex-wrap gap-2" aria-label="Technologies used">
          {tech.map((item) => (
            <li key={item} className="rounded-md bg-indigo-50 px-2.5 py-1 text-xs font-medium text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-300">
              {item}
            </li>
          ))}
        </ul>

        <div className="flex gap-4 text-sm font-semibold">
          {liveUrl && (
            <a href={liveUrl} target="_blank" rel="noopener noreferrer" aria-label={`Live demo of ${title}`} className="rounded text-indigo-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-400">
              Live Demo &rarr;
            </a>
          )}
          {repoUrl && (
            <a href={repoUrl} target="_blank" rel="noopener noreferrer" aria-label={`Source code of ${title}`} className="rounded text-indigo-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-400">
              Source Code &rarr;
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
