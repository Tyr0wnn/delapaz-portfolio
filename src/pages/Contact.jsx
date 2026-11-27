import ContactForm from '../components/ContactForm.jsx';
import SectionHeading from '../components/SectionHeading.jsx';
import { profile } from '../data/portfolio.js';
import usePageTitle from '../hooks/usePageTitle.js';

export default function Contact() {
  usePageTitle(`Contact | ${profile.shortName}`);

  const links = [
    { label: 'Email', value: profile.email, href: `mailto:${profile.email}` },
    { label: 'GitHub', value: 'github.com/tyronedelapaz', href: profile.github },
    { label: 'LinkedIn', value: 'linkedin.com/in/tyronedelapaz', href: profile.linkedin },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24">
      <SectionHeading
        eyebrow="Contact"
        title="Let's work together"
        description="I'm open to internships and junior frontend roles. Send a message and I'll get back to you."
      />

      <div className="grid gap-12 lg:grid-cols-[1fr_1.5fr]">
        <ul className="space-y-6">
          {links.map((link) => (
            <li key={link.label}>
              <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">{link.label}</p>
              <a
                href={link.href}
                target={link.href.startsWith('mailto:') ? undefined : '_blank'}
                rel={link.href.startsWith('mailto:') ? undefined : 'noopener noreferrer'}
                className="break-all font-medium text-indigo-600 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 dark:text-indigo-400"
              >
                {link.value}
              </a>
            </li>
          ))}
          <li>
            <p className="text-sm font-semibold text-slate-500 dark:text-slate-400">Location</p>
            <p className="font-medium">{profile.location}</p>
          </li>
        </ul>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 dark:border-slate-800 dark:bg-slate-900">
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
