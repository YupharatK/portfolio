export interface SiteConfig {
  email: string;
  phone: string;
  github: string;
  linkedin: string;
  instagram: string;
  /** Optional portrait image URL. When non-empty, overrides any locally uploaded photo. */
  photo: string;
}

export interface InfoConfig {
  name: string;
  nickname: string;
  dob: string;
  address: string;
  phone: string;
  email: string;
  education: string;
  job: string;
}

export interface ProjectRepoLink {
  label: string;
  url: string;
}

export interface ProjectItem {
  index: string;
  name: string;
  description: string;
  tag: string;
  year?: string;
  role?: string;
  category?: string;
  stack?: string[];
  /** Primary Live Demo URL (e.g. 'https://demo.example.com'). Omit if no live demo is hosted. */
  demoUrl?: string;
  /** Optional single source repository URL (e.g. 'https://github.com/user/repo'). */
  repoUrl?: string;
  /** Optional multiple repositories (e.g. separate Frontend & Backend repos). */
  repos?: ProjectRepoLink[];
  /** Optional 16:10 preview screenshot path (e.g. '/projects/ledgerflow.webp'). */
  image?: string;
  /** Accessible alt text for the preview screenshot. */
  imageAlt?: string;
  /** 2–3 concise engineering highlights shown in the expanded dossier slip. */
  highlights?: string[];
  /** @deprecated Fallback link if demoUrl is not set. */
  url?: string;
}

export interface StackColumn {
  category: string;
  items: string[];
}

export const SITE: SiteConfig = {
  email: 'yupharatkhuakkiao04@gmail.com',
  phone: '062-164-3146',
  github: 'https://github.com/YupharatK',
  linkedin: '',
  instagram: '',
  /**
   * Set to a public image path (e.g. '/portrait.webp' in public/) or remote URL
   * to lock in your portrait for production. Leave empty to allow local upload preview.
   */
  photo: '/portrait.jpg',
};

export const INFO: InfoConfig = {
  name: 'Yupharat Khuakkhiao',
  nickname: 'Plam',
  dob: '05/02/2004',
  address: 'Chaiyaphum, Thailand',
  phone: SITE.phone,
  email: SITE.email,
  education: 'B.Sc. in Computer Science\nFaculty of Informatics, Mahasarakham University',
  job: '',
};

/**
 * Selected projects (4 items: 2 mobile apps grouped together, 2 web apps with live demos).
 */
export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    name: 'Just Booking',
    description:
      'Dormitory search and booking mobile application supporting three user roles (tenant, owner, admin) with map discovery and room management.',
    tag: 'Flutter · Node.js · MySQL',
    year: '2025',
    role: 'Full-Stack Developer',
    category: 'Final Year Project · Mobile',
    stack: ['Flutter', 'Dart', 'Node.js', 'MySQL', 'Firebase'],
    repos: [
      { label: 'Frontend Code', url: 'https://github.com/YupharatK/justbooking' },
      { label: 'Backend Code', url: 'https://github.com/YupharatK/just-booking-backend' },
    ],
    image: '/projects/just-booking.jpg',
    imageAlt:
      'Just Booking mobile application screens showing dormitory search, recommendations, and room booking',
    highlights: [
      'Search and browse dormitory listings with interactive map location previews.',
      'Manage dormitory profiles, room details, and end-to-end room booking workflows.',
      'Role-based access control tailored for tenants, dormitory owners, and administrators.',
    ],
  },
  {
    index: '02',
    name: 'Move Delivery',
    description:
      'Parcel delivery mobile application with real-time map location tracking powered by Firebase and a dedicated backend API.',
    tag: 'Flutter · Express.js · Firebase',
    year: '2024',
    role: 'Full-Stack Mobile Developer',
    category: 'Mobile App',
    stack: ['Flutter', 'Dart', 'Node.js', 'TypeScript', 'Express.js', 'Firebase'],
    repos: [
      { label: 'Frontend Code', url: 'https://github.com/YupharatK/Move_delivery' },
      { label: 'Backend Code', url: 'https://github.com/YupharatK/Move_delivery_back-end' },
    ],
    image: '/projects/move-delivery.jpg',
    imageAlt:
      'Move Delivery mobile app screens showing splash screen, role selection, and send/receive parcel options',
    highlights: [
      'Real-time map display and live rider location tracking during parcel delivery via Firebase.',
      'Dedicated flows for general users and riders supporting both sending and receiving parcels.',
      'Full client-server integration between Flutter and a Node.js, TypeScript, and Express.js backend.',
    ],
  },
  {
    index: '03',
    name: 'GameShop',
    description:
      'Online game store web application with separated frontend and backend architecture supporting login, catalog management, and ordering.',
    tag: 'Angular · Express.js · MySQL',
    year: '2024',
    role: 'Frontend Lead & Backend Contributor',
    category: 'Academic Team Project · Web',
    stack: ['Angular', 'TypeScript', 'Node.js', 'Express.js', 'MySQL'],
    demoUrl: 'https://gameshopv2.netlify.app/',
    repos: [
      { label: 'Frontend Code', url: 'https://github.com/YupharatK/Game-Shop' },
      { label: 'Backend Code', url: 'https://github.com/YupharatK/GameShop-Backend' },
    ],
    image: '/projects/gameshop.jpg',
    imageAlt:
      'GameShop online game store web application displayed on laptop and tablet screens',
    highlights: [
      'Led Angular and TypeScript frontend development while contributing to backend API features in a team workflow.',
      'Implemented user authentication (login), game catalog browsing, product creation, and order checkout.',
      'Separated frontend and REST backend architecture backed by Node.js, Express.js, and MySQL.',
    ],
  },
  {
    index: '04',
    name: 'Movie Explorer',
    description:
      'Movie discovery web application integrating the OMDb API for title/IMDb ID search, paginated results, and detailed film views.',
    tag: 'Angular · TypeScript · OMDb API',
    year: '2024',
    role: 'Frontend Developer',
    category: 'Academic Project · Web',
    stack: ['Angular', 'TypeScript', 'OMDb API'],
    demoUrl: 'https://movieimdbs.netlify.app/',
    repoUrl: 'https://github.com/YupharatK/Movie',
    image: '/projects/movie-explorer.jpg',
    imageAlt:
      'Movie Explorer web application displayed on laptop and tablet screens showing movie recommendations and search results',
    highlights: [
      'Search movies by title or IMDb ID with live data fetched from the external OMDb API.',
      'Supports paginated search results and full movie detail pages with ratings and metadata.',
      'Designed a curated movie recommendation homepage tailored for desktop and tablet viewports.',
    ],
  },
];

export const ABOUT = {
  lead: 'Computer Science graduate with software development internship experience, gaining exposure to Go, React, Docker, and Rust.',
  body: 'Experienced in system analysis, functional testing, data structure verification for data migration preparation, and bug reporting. Interested in software development and committed to continuously improving programming skills and learning new technologies to apply in real-world projects.',
};

export const STACK: StackColumn[] = [
  {
    category: 'Programming Languages',
    items: ['Go', 'JavaScript', 'TypeScript', 'Dart'],
  },
  {
    category: 'Frontend Development',
    items: ['HTML', 'CSS', 'React', 'Angular'],
  },
  {
    category: 'Backend Development',
    items: ['Node.js', 'REST API'],
  },
  {
    category: 'Mobile Development',
    items: ['Flutter'],
  },
  {
    category: 'Database',
    items: ['MySQL', 'PostgreSQL'],
  },
  {
    category: 'Tools & Technologies',
    items: ['Git', 'GitHub', 'Docker'],
  },
];
