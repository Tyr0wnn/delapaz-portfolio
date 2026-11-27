export const profile = {
  name: 'Tyrone Valdez Dela Paz',
  shortName: 'Tyrone Dela Paz',
  role: 'Frontend Developer',
  school: 'Gordon College',
  location: 'East Bajac-Bajac, Olongapo City',
  availability: 'Open for internships',
  intro:
    'I build clean, responsive, and accessible web applications with HTML, CSS, and JavaScript.',
  about: [
    'I am an Information Technology student at Gordon College, focusing on web development. I like turning ideas into working applications that are easy to use on both phones and computers.',
    'I pay attention to clean code, clear feedback for users, and accessibility basics such as readable colors, labels, and keyboard navigation.',
  ],
  email: 'tyrone.delapaz@devmail.ph',
  github: 'https://github.com/tyronedelapaz',
  linkedin: 'https://linkedin.com/in/tyronedelapaz',
};

export const timeline = [
  {
    period: '2024 – Present',
    title: 'BS Information Technology',
    organization: 'Gordon College, East Bajac-Bajac, Olongapo City',
    details: 'Focusing on web development.',
  },
  {
    period: '2026',
    title: 'FindOJT',
    organization: 'Web application project',
    details: 'Built a web app to help OJT students find and apply for training opportunities.',
  },
];

export const skillGroups = [
  {
    title: 'Frontend Development',
    skills: ['HTML5 semantic markup', 'JavaScript (ES6+)', 'DOM manipulation', 'Dynamic rendering', 'Form validation'],
  },
  {
    title: 'UI & Styling',
    skills: ['CSS3 custom properties', 'Flexbox and Grid', 'Responsive design', 'Modal and overlay UI', 'CSS animations'],
  },
  {
    title: 'Data & Accessibility',
    skills: ['localStorage', 'Search and filtering', 'Keyboard shortcuts', 'ARIA and focus management', 'WCAG basics'],
  },
];

export const projects = [
  {
    id: 'find-ojt',
    title: 'FindOJT',
    category: 'Web Application',
    year: '2026',
    description:
      'A web app that helps OJT students in Olongapo find verified on-the-job training openings. Students browse and save listings, apply, track application status, and log OJT hours. Companies post openings, review applicants, and manage their profile after admin verification.',
    image: '/images/projects/findojt.png',
    imageAlt: 'FindOJT home page showing OJT opportunities with search and category filters',
    tech: ['HTML', 'CSS', 'JavaScript', 'localStorage'],
    liveUrl: 'https://findojt.vercel.app',
    repoUrl: '',
  },
];
