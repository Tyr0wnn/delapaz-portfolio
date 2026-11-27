import ProjectCard from '../components/ProjectCard.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { profile, projects } from '../data/portfolio.js';
import usePageTitle from '../hooks/usePageTitle.js';

export default function Projects() {
  usePageTitle(`Projects | ${profile.shortName}`);

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeading
        eyebrow="Projects"
        title="Selected work"
        description="A web application I built for OJT students and companies in Olongapo."
      />

      <div className="grid gap-8 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
}
