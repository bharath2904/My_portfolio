import type { SkillCategory } from '../types';

export const skillCategories: SkillCategory[] = [
  {
    category: 'Frontend',
    icon: '🖥️',
    color: 'orange',
    skills: [
      { name: 'React.js', level: 70 },
      { name: 'JavaScript', level: 75 },
      { name: 'HTML/CSS', level: 78 },
      { name: 'Next.js', level: 65 },
    ],
  },{
    category: 'Web Scraping',
    icon: '🕷️',
    color: 'purple',
    skills: [
      { name: 'BeautifulSoup', level: 88 },
      { name: 'Requests', level: 90 },
      { name: 'Playwright', level: 75 },
    ],
  },
  {
    category: 'Integrations & Tools',
    icon: '🔧',
    color: 'pink',
    skills: [
      { name: 'Stripe API', level: 80 },
      { name: 'Shopify API', level: 78 },
      { name: 'Git', level: 82 },
      { name: 'Postman', level: 85 },
      { name: 'Nodemailer', level: 80 },
      { name: 'Klaviyo', level: 85 },
    ],
  },
  {
    category: 'Databases',
    icon: '🗄️',
    color: 'emerald',
    skills: [
      { name: 'MongoDB', level: 90 },
      { name: 'MySQL', level: 75 }
    ],
  },
  {
    category: 'Backend',
    icon: '⚙️',
    color: 'cyan',
    skills: [
      { name: 'Node.js', level: 90 },
      { name: 'Express.js', level: 87 },
      { name: 'Python', level: 85 },
      { name: 'Django', level: 70 },
      { name: 'FastAPI', level: 70 },
      { name: 'REST APIs', level: 90 },
    ],
  },
];

export const allTechTags = [
  'Node.js', 'Express', 'Python', 'Django', 'FastAPI',
  'MongoDB', 'MySQL',
  'BeautifulSoup', 'playwright', 'Requests',
  'React.js', 'Next.js', 'JavaScript', 'TypeScript',
  'Stripe', 'Shopify API', 'REST API',
  'Git', 'Postman','Nodemailer', 'klaviyo'
];
