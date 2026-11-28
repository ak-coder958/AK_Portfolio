export type ThemeMode = 'dark' | 'light';

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  affiliation: string;
  years: string;
  scoreLabel?: string;
  scoreValue?: string;
  showScore: boolean;
}

export interface SkillGroup {
  id: string;
  category: string;
  items: string[];
}

export type ProjectCategory = 'Full-Stack' | 'Frontend / 3D';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  description: string;
  image: string;
  stack: string[];
  repoUrl: string;
  demoUrl?: string;
  highlights: string[];
  architectureSummary: string;
}

export interface BlogArticleSection {
  heading: string;
  paragraphs: string[];
  codeSnippet?: {
    language: string;
    code: string;
  };
}

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  category: 'Architecture' | 'Backend' | 'WebGL & UI';
  publishedAt: string;
  readingTime: string;
  excerpt: string;
  tags: string[];
  sections: BlogArticleSection[];
}

export const portfolioData = {
  brand: {
    mark: 'AKS.',
    fullName: 'Akash K. Sonawane',
    roleTitle: 'Aspiring Software Engineer & Web Developer',
    location: 'Nashik, Maharashtra, India',
    availability: 'Open to Software Dev Roles',
    objective:
      'Aspiring Software Engineer and Developer with a B.Sc. in Computer Science, seeking an entry-level role to build reliable, user-focused web applications.',
    aboutParagraphs: [
      'I enjoy bridging structured backend engineering with responsive, tactile frontend interfaces. Through my academic foundation in Computer Science and hands-on full-stack projects, I focus on writing clean, maintainable code backed by well-modeled relational schemas.',
      'From transactional tour booking workflows in PHP and MySQL to interactive JavaScript and WebGL experiences, I care deeply about predictable architecture, clear typography, and dependable software delivery.',
    ],
  },
  links: {
    github: 'https://github.com/ak-coder958',
    githubHandle: 'ak-coder958',
    linkedinUrl: 'https://www.linkedin.com/in/akash-sonawane-dev', // Post-build: replace with exact LinkedIn URL
    email: 'sonawaneakash958@gmail.com',
    phone: '', // Post-build: add phone number if you want it shown publicly
    resumeUrl: '/resume.pdf', // Post-build: drop your PDF resume into public/resume.pdf
    web3formsKey: '', // Post-build: paste your Web3Forms access key bound to sonawaneakash958@gmail.com
  },
  config: {
    showSchoolPercentages: false, // Set true to display 10th/12th scores publicly
  },
  education: [
    {
      id: 'bsc-cs',
      degree: 'B.Sc. in Computer Science',
      institution:
        "Central Hindu Military Education Society's Bhonsala Military College",
      location: 'Rambhoomi, Nashik, Maharashtra',
      affiliation: 'Affiliated to Savitribai Phule Pune University (SPPU), Pune',
      years: '2022 – 2025', // Post-build: verify exact B.Sc. years
      scoreLabel: 'CGPA',
      scoreValue: '8.08',
      showScore: true,
    },
    {
      id: 'hsc',
      degree: 'Higher Secondary Certificate (HSC), Science',
      institution:
        "Gokhale Education Society's H.P.T. Arts and R.Y.K. Science College",
      location: 'Nashik, Maharashtra',
      affiliation: 'Maharashtra State Board',
      years: '2022',
      scoreLabel: 'Score',
      scoreValue: '82.40%', // Post-build: update if showSchoolPercentages is enabled
      showScore: false,
    },
    {
      id: 'ssc',
      degree: 'Secondary School Certificate (SSC / 10th)',
      institution:
        'Devram Narayan Patil Madhyamik Vidyalay & Junior College',
      location: 'Nashik, Maharashtra', // Post-build: update sscCity if different
      affiliation: 'Maharashtra State Board', // Post-build: verify sscBoard
      years: '2020',
      scoreLabel: 'Score',
      scoreValue: '86.20%', // Post-build: update if showSchoolPercentages is enabled
      showScore: false,
    },
  ] as EducationItem[],
  skills: [
    {
      id: 'languages',
      category: 'Programming Languages',
      items: ['C', 'C++', 'Java', 'Python', 'PHP', 'JavaScript'],
    },
    {
      id: 'web',
      category: 'Web Technologies',
      items: ['HTML5', 'CSS3', 'Tailwind CSS'],
    },
    {
      id: 'tools',
      category: 'Database & Tools',
      items: ['MySQL', 'Git & GitHub', 'XAMPP', 'VS Code'],
    },
  ] as SkillGroup[],
  projects: [
    {
      id: 'travelease',
      title: 'TravelEase',
      subtitle: 'PHP / MySQL Tour Booking Platform',
      category: 'Full-Stack',
      description:
        'Full-stack tour and travel booking web application enabling users to explore packages and manage bookings backed by a normalized relational database.',
      image: './src/assets/images/project_travelease_1795872055905.jpg',
      stack: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
      repoUrl: 'https://github.com/ak-coder958/TravelEase',
      highlights: [
        'Normalized relational MySQL tables for destinations, itineraries, users, and bookings with foreign-key constraints.',
        'Server-rendered PHP booking validation preventing double-slot conflicts and preserving user session state.',
        'Responsive package browsing with dynamic pricing calculation and itinerary breakdown.',
      ],
      architectureSummary:
        'Built on a clean LAMP/XAMPP stack using prepared PDO/MySQLi queries, modular PHP partials, and vanilla JavaScript form validation for dependable end-to-end reservation tracking.',
    },
    {
      id: 'e-housing',
      title: 'E-Housing',
      subtitle: 'Multi-Role Property Rental Platform',
      category: 'Full-Stack',
      description:
        'Multi-role rental housing platform supporting distinct dashboards and workflows for property owners, tenants, and administrators.',
      image: './src/assets/images/project_ehousing_1795872055377.jpg',
      stack: ['PHP', 'MySQL', 'CSS3', 'JavaScript', 'XAMPP'],
      repoUrl: 'https://github.com/ak-coder958/E-Housing',
      highlights: [
        'Role-based access control separating Owner listing management, Tenant inquiry tracking, and Admin verification.',
        'Searchable property catalog filtered by rent range, locality, and availability status.',
        'Structured booking request lifecycle from tenant application to owner approval.',
      ],
      architectureSummary:
        'Designed around three isolated dashboard views sharing a unified MySQL schema, enforcing session-verified role guards on every administrative and landlord route.',
    },
    {
      id: 'glass-portfolio',
      title: '3D Glassy Interactive Portfolio',
      subtitle: 'WebGL Refractive Glass Experience',
      category: 'Frontend / 3D',
      description:
        'Real-time WebGL refractive glass portfolio built with React Three Fiber, chromatic dispersion lighting, and dark/light glassmorphism.',
      image: './src/assets/images/project_glass_sculpture_1795872055715.jpg',
      stack: ['React', 'Three.js', 'Tailwind CSS', 'Vite'],
      repoUrl: 'https://github.com/ak-coder958',
      highlights: [
        'Interlocking torus geometry with cobalt and amber chromatic dispersion lighting that adapts to dark and light themes.',
        'Scroll choreography and pointer parallax using frame-rate-independent damping without hijacking native scrolling.',
        'Software-WebGL and reduced-motion fallbacks ensuring smooth 60 FPS across desktop and mobile devices.',
      ],
      architectureSummary:
        'Combines a fixed pointer-events-none Three.js canvas with CSS backdrop-blurred glass surfaces, semantic HTML landmarks, and centralized data configuration.',
    },
  ] as ProjectItem[],
  blogPosts: [
    {
      id: 'relational-booking-travelease',
      slug: 'designing-relational-booking-flows-php-mysql',
      title: 'Designing Relational Booking Flows with PHP and MySQL',
      category: 'Backend',
      publishedAt: 'Oct 18, 2026',
      readingTime: '5 min read',
      excerpt:
        'How normalizing itineraries, travelers, and reservation statuses eliminates duplicate state and makes booking queries predictable.',
      tags: ['PHP', 'MySQL', 'Database Design'],
      sections: [
        {
          heading: 'Why Schema Clarity Comes Before UI',
          paragraphs: [
            'When building TravelEase, the biggest temptation early on was storing package snapshots as comma-separated strings inside a single bookings table. That works for a prototype, until a user changes a travel date or an administrator updates package pricing.',
            'Separating packages, schedule slots, users, and booking transactions into normalized tables with explicit foreign keys kept every query deterministic and eliminated orphaned records.',
          ],
        },
        {
          heading: 'Preventing Invalid State Transitions',
          paragraphs: [
            'Every booking moves through a clear lifecycle: pending confirmation, confirmed, or cancelled. Modeling that status in SQL alongside server-side prepared statements ensures no client form can inject arbitrary amounts or skip seat availability checks.',
          ],
          codeSnippet: {
            language: 'sql',
            code: `SELECT p.package_id, p.title, p.price_per_person,
       (p.capacity - COALESCE(SUM(b.seats_booked), 0)) AS seats_remaining
FROM tour_packages p
LEFT JOIN bookings b
  ON b.package_id = p.package_id AND b.status = 'confirmed'
WHERE p.package_id = ?
GROUP BY p.package_id;`,
          },
        },
        {
          heading: 'Takeaways for Entry-Level Full-Stack Work',
          paragraphs: [
            'Even in compact academic or portfolio builds, investing an extra hour in constraints, indexes, and parameterized queries pays off immediately when debugging edge cases.',
          ],
        },
      ],
    },
    {
      id: 'multi-role-ehousing',
      slug: 'structuring-multi-role-dashboards-in-ehousing',
      title: 'Structuring Multi-Role Dashboards in E-Housing',
      category: 'Architecture',
      publishedAt: 'Sep 29, 2026',
      readingTime: '4 min read',
      excerpt:
        'Lessons from isolating Owner, Tenant, and Administrator workflows inside a single PHP application without duplicating authentication logic.',
      tags: ['PHP', 'RBAC', 'XAMPP'],
      sections: [
        {
          heading: 'One Auth Core, Three Distinct Views',
          paragraphs: [
            'Property rental platforms serve people with completely different goals. Tenants want fast filtering and clear rental terms; owners want occupancy visibility and quick inquiry responses; administrators need moderation controls to keep listings trustworthy.',
            'Instead of building three disconnected login forms, E-Housing routes every authenticated session through a single role-verification guard before loading the user dashboard.',
          ],
        },
        {
          heading: 'Guard Rails at Every Endpoint',
          paragraphs: [
            'Hiding a button in HTML never constitutes access control. Every POST endpoint in E-Housing re-checks both the authenticated user ID and property ownership before mutating listing status or approving a rental request.',
          ],
          codeSnippet: {
            language: 'php',
            code: `function requireRole(string $expectedRole): array {
  if (empty($_SESSION['user']) || $_SESSION['user']['role'] !== $expectedRole) {
    http_response_code(403);
    exit('Access denied for this account role.');
  }
  return $_SESSION['user'];
}`,
          },
        },
        {
          heading: 'Keeping Maintenance Simple',
          paragraphs: [
            'Shared layout partials and consistent naming conventions made it straightforward to test each role end-to-end inside a local XAMPP environment before deployment.',
          ],
        },
      ],
    },
    {
      id: 'chromatic-glass-r3f',
      slug: 'chromatic-glass-dispersion-in-react-three-fiber',
      title: 'Chromatic Glass Dispersion Without Breaking Scroll',
      category: 'WebGL & UI',
      publishedAt: 'Nov 12, 2026',
      readingTime: '6 min read',
      excerpt:
        'Balancing refractive 3D torus rings, cobalt-amber studio lighting, software-WebGL fallbacks, and accessible glassmorphism on the web.',
      tags: ['Three.js', 'React', 'Glassmorphism'],
      sections: [
        {
          heading: 'Lighting Makes Glass Come Alive',
          paragraphs: [
            'Pure transmissive glass in Three.js is essentially invisible unless it has high-contrast reflections and refractions to bend. Instead of flooding the scene with flat ambient light, placing deliberate cobalt and warm amber Lightformer strips inside a studio Environment map creates crisp prism highlights along the torus curvature.',
          ],
        },
        {
          heading: 'Respecting Native Scroll & Accessibility',
          paragraphs: [
            'A background 3D centerpiece should elevate the typography, never trap the user mouse wheel. Marking the canvas layer pointer-events-none while listening passively to window scroll and pointer coordinates keeps scrolling completely native.',
            'For users with prefers-reduced-motion enabled or devices running software WebGL, freezing continuous motion and stepping down multi-pass shader costs keeps battery usage and frame times low.',
          ],
        },
      ],
    },
  ] as BlogPost[],
};
