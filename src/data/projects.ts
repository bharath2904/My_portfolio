import type { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'trip-scraper',
    title: 'Hotels and sights scraper',
    description:
      'High-performance Python scraper that collects hotels, places, and sightseeing data from travel websites. Integrated scraped data into an itinerary generation backend for real-time travel planning.',
    techStack: ['Python', 'BeautifulSoup', 'Requests'],
    githubUrl: 'https://github.com/bharathwaj2904/',
    year: '2025',
    featured: true,
  },
  {
    id: 'visitor-management',
    title: 'Visitor Management System',
    description:
      'Complete backend for visitor entry/exit tracking, QR pass generation, and admin dashboards. Features secure role-based access control and real-time analytics for enterprise environments.',
    techStack: ['Node.js', 'Express', 'MongoDB', 'Mongoose', 'JWT'],
    githubUrl: 'https://github.com/bharathwaj2904/',
    year: '2024',
    featured: true,
  },
  {
    id: 'customer-review',
    title: 'Customer Review Automation',
    description:
      'QR-based review collection system with automated email notifications and a gamified reward system (discount spin wheel). Redirects users to Google Reviews and logs all responses in a database.',
    techStack: ['Node.js', 'Express', 'MongoDB', 'Nodemailer', 'QRCode'],
    githubUrl: 'https://github.com/bharathwaj2904/',
    year: '2024',
    featured: true,
  },
  {
    id: 'hospital-food',
    title: 'Hospital Food Ordering System',
    description:
      'REST API backend for patient and VIP food ordering with menu management and live order updates. Built for hospital environments with role-based ordering flows.',
    techStack: ['Node.js', 'Express', 'MongoDB', 'REST API'],
    githubUrl: 'https://github.com/bharathwaj2904/',
    year: '2024',
  },
  {
    id: 'shopify-itinerary',
    title: 'User preference itinerary creation',
    description:
      'Subscription-based travel itinerary service with Stripe payment integration and Shopify checkout. Includes Python scrapers to automatically fetch hotel and sightseeing data.',
    techStack: ['Next.js', 'Node.js', 'Stripe', 'Shopify Admin API', 'Python'],
    githubUrl: 'https://github.com/bharathwaj2904/',
    year: '2024',
  },
  {
    id: 'portfolio',
    title: 'Portfolio Website',
    description:
      'Personal developer portfolio built with React.js and Bootstrap, showcasing projects, skills, and professional experience with a clean, responsive design.',
    techStack: ['React.js', 'HTML', 'CSS', 'Bootstrap'],
    githubUrl: 'https://github.com/bharathwaj2904/',
    liveUrl: '#',
    year: '2024',
  },
  {
    id: 'food-restaurant',
    title: 'Food Restaurant Ordering (Python)',
    description:
      'Interactive CLI-based ordering system for burgers and drinks built with Python. Features menu navigation, order management, and total calculation.',
    techStack: ['Python'],
    githubUrl: 'https://github.com/bharathwaj2904/',
    year: '2024',
  },
];
