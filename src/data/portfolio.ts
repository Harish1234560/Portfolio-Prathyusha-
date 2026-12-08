/**
 * Every fact on this site comes from Prathyusha Nadamanooru's resume.
 * Edit here and the whole site follows.
 */

export const profile = {
  fullName: 'Prathyusha Nadamanooru',
  name: 'Prathyusha Nadamanooru',
  first: 'Prathyusha',
  email: 'nedamanooribalakrishnaish@gmail.com',
  phone: '7032713957',
  location: 'Vempalli, Andhra Pradesh',
  timezone: 'Asia/Kolkata',
  links: {
    linkedin: 'https://www.linkedin.com/in/prathyusha-nadamanooru',
  },
  resume: '/assets/Prathyusha Nadamanooru.pdf',
  portrait: {
    src: '/assets/main1.png',
    srcSet: '/assets/main1.png',
    width: 1664,
    height: 2496,
    alt: 'Portrait of Prathyusha Nadamanooru',
  },
  roles: [ 'Problem Solver'],
  availability: 'Open to opportunities',
  interests: ['Data Structures', 'Problem Solving', 'Web Development'],
};

export const stats = [
  { value: 2027, decimals: 0, suffix: '', label: 'B.Tech graduation year' },
  { value: 3, decimals: 0, suffix: '', label: 'Projects completed' },
  { value: 2, decimals: 0, suffix: '', label: 'Certifications listed' },
  { value: 5, decimals: 0, suffix: '+', label: 'Programming technologies' },
];

export const education = [
  {
    school: 'KLM College for Women',
    place: 'Andhra Pradesh',
    degree: 'B.Tech, Computer Science and Engineering',
    period: '2023 — 2027',
    score: 'Pursuing',
  },
  {
    school: 'Devi Junior College',
    place: 'Vempalli',
    degree: 'Intermediate, MPC',
    period: '2021 — 2023',
    score: 'Intermediate',
  },
  {
    school: 'Ushakiran High School',
    place: 'Vempalli',
    degree: 'SSC',
    period: '2020 — 2021',
    score: 'Secondary education',
  },
];

export type SkillCategory = { id: string; index: string; title: string; blurb: string; skills: string[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Programming Languages',
    blurb: 'A practical foundation across C, Python, Java and SQL.',
    skills: ['C', 'Python', 'Java', 'SQL'],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend',
    blurb: 'Building responsive, interactive and user-friendly web interfaces.',
    skills: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'database',
    index: '03',
    title: 'Database',
    blurb: 'Working with MySQL for structured application data.',
    skills: ['MySQL'],
  },
  {
    id: 'tools',
    index: '04',
    title: 'Tools',
    blurb: 'Version control and a focused development workflow.',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
];

export const fundamentals = ['C', 'Python', 'Java', 'SQL', 'HTML', 'CSS', 'JavaScript', 'MySQL', 'Git', 'GitHub', 'VS Code'];

export type Metric = { value: string; label: string };
export type Project = {
  id: string;
  index: string;
  title: string;
  year: string;
  kind: string;
  summary: string;
  stack: string[];
  contribution: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  live?: string;
  motif: 'scan' | 'flow' | 'tenants';
};

export const projects: Project[] = [
  {
    id: 'personal-portfolio',
    index: '01',
    title: 'Personal Portfolio Website',
    year: '2026',
    kind: 'Web · Frontend',
    summary: 'A responsive portfolio website developed to showcase skills, projects and contact information.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    contribution: [
      'Developed a responsive portfolio website using HTML, CSS and JavaScript.',
      'Designed the interface to present skills, projects and contact information clearly.',
    ],
    features: ['Responsive layout', 'Skills showcase', 'Project showcase', 'Contact information'],
    metrics: [
      { value: '3', label: 'Core technologies' },
      { value: 'HTML', label: 'Structure' },
      { value: 'CSS', label: 'Styling' },
      { value: 'JavaScript', label: 'Interaction' },
    ],
    motif: 'scan',
  },
  {
    id: 'student-management-system',
    index: '02',
    title: 'Student Management System',
    year: '2026',
    kind: 'Web · Database',
    summary: 'A web application built with Python and MySQL to manage student records through CRUD operations.',
    stack: ['Python', 'MySQL'],
    contribution: [
      'Built a web application using Python and MySQL.',
      'Implemented CRUD operations to create, read, update and manage student records.',
    ],
    features: ['Student records', 'Create operation', 'Read operation', 'Update and delete operations'],
    metrics: [
      { value: 'Python', label: 'Application logic' },
      { value: 'MySQL', label: 'Database' },
      { value: 'CRUD', label: 'Core operations' },
      { value: 'Web', label: 'Application type' },
    ],
    motif: 'flow',
  },
  {
    id: 'todo-list',
    index: '03',
    title: 'TO-DO List Application',
    year: '2026',
    kind: 'Web · Frontend',
    summary: 'A simple, interactive to-do list created with JavaScript, HTML and CSS with local storage functionality.',
    stack: ['JavaScript', 'HTML', 'CSS', 'Local Storage'],
    contribution: [
      'Created an interactive TO-DO list application using JavaScript, HTML and CSS.',
      'Added local storage functionality so saved tasks remain available in the browser.',
    ],
    features: ['Interactive tasks', 'Local storage', 'Responsive interface', 'Simple task workflow'],
    metrics: [
      { value: 'JavaScript', label: 'Interaction' },
      { value: 'HTML', label: 'Structure' },
      { value: 'CSS', label: 'Styling' },
      { value: 'Local', label: 'Browser storage' },
    ],
    motif: 'tenants',
  },
];

export type TimelineItem = { period: string; title: string; org: string; place?: string; kind: string; points: string[] };

export const timeline: TimelineItem[] = [
  {
    period: '2023 — 2027',
    title: 'B.Tech, Computer Science and Engineering',
    org: 'KLM College for Women',
    kind: 'Education',
    points: ['Studying Computer Science and Engineering.'],
  },
  {
    period: '2021 — 2023',
    title: 'Intermediate, MPC',
    org: 'Devi Junior College',
    place: 'Vempalli',
    kind: 'Education',
    points: ['Completed Intermediate education in Mathematics, Physics and Chemistry.'],
  },
  {
    period: '2020 — 2021',
    title: 'SSC',
    org: 'Ushakiran High School',
    place: 'Vempalli',
    kind: 'Education',
    points: ['Completed secondary school education.'],
  },
];

export type Recognition = { title: string; org: string; detail: string; kind: string; link?: string };

export const recognitions: Recognition[] = [
  {
    title: 'Coding challenges and hackathons',
    org: 'Activities',
    kind: 'Participation',
    detail: 'Actively participated in coding challenges and hackathons.',
  },
  {
    title: 'Multiple projects completed',
    org: 'Personal development',
    kind: 'Projects',
    detail: 'Consistently improved problem-solving skills through practical projects.',
  },
  {
    title: 'Programming certifications',
    org: 'Online programs',
    kind: 'Learning',
    detail: 'Certified in multiple online programs related to programming and technologies.',
  },
];

export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  {
    issuer: 'NPTEL',
    name: 'English Language for Competitive Exams',
  },
  {
    issuer: 'Protronics',
    name: 'Quantum Fundamentals Program',
  },
];

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

export function projectsUsing(skill: string): string[] {
  const s = skill.toLowerCase();
  return projects
    .filter((p) => p.stack.some((t) => t.toLowerCase() === s))
    .map((p) => p.title);
}
