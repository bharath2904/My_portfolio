import type { ExperienceItem } from '../types';

export const experiences: ExperienceItem[] = [
  {
    id: 'higonswift',
    company: 'HighOnSwift',
    role: 'Backend Developer Junior',
    period: 'Nov 2024 – Present',
    location: 'Chennai, India',
    type: 'work',
    responsibilities: [
      'Developed scalable backend APIs for visitor management, customer review automation, and hospital food ordering systems.',
      'Implemented Python-based web scraping tools for hotel, sightseeing, and itinerary content automation.',
      'Integrated Stripe checkout, Shopify APIs, authentication modules, and dashboard backend workflows.',
      'Optimized MongoDB/MySQL queries and improved API response time across multiple projects.',
      'Built QR-based review system with automated ticket creation and Google Review redirect.',
      'Implemented discount spin wheel, email automation, and business analytics features.',
    ],
    techStack: ['Node.js', 'Express', 'MongoDB', 'Python', 'Stripe', 'Shopify API', 'Next.js'],
  },
  {
    id: 'besant',
    company: 'Besant Technologies',
    role: 'Python Full Stack Developer Intern',
    period: 'May 2024 – Sep 2024',
    location: 'Chennai, India',
    type: 'internship',
    responsibilities: [
      'Completed full-stack Python training with hands-on projects in backend and frontend development.',
      'Worked on Python, SQL, Django, HTML/CSS/JS, and project-based web development.',
      'Built multiple web applications applying industry-standard development practices.',
    ],
    techStack: ['Python', 'Django', 'SQL', 'HTML', 'CSS', 'JavaScript'],
  },
  {
    id: 'sjc',
    company: "St. Joseph's College (Autonomous)",
    role: "Bachelor's in Computer Applications",
    period: 'Jun 2021 – May 2024',
    location: 'Tiruchirappalli, India',
    type: 'education',
    responsibilities: [
      'CGPA: 6.98',
      'Studied core computer science subjects including data structures, algorithms, databases, and software engineering.',
      'Developed foundational programming skills in Python and Java.',
    ],
  },
];
