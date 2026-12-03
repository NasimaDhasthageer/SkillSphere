export const COURSE_CATEGORIES = [
  'All',
  'Web Development',
  'Programming Languages',
  'Data Structures & Algorithms',
  'UI/UX Design',
  'Database & Backend',
  'Career Development',
];

export const COURSE_LEVELS = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export const PRICE_FILTERS = ['All', 'Free', 'Paid'];

export const SORT_OPTIONS = [
  { value: 'default', label: 'Recommended' },
  { value: 'rating-desc', label: 'Highest Rated' },
  { value: 'duration-asc', label: 'Duration: Shortest First' },
  { value: 'duration-desc', label: 'Duration: Longest First' },
];

const SAMPLE_VIDEO_1 = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4';
const SAMPLE_VIDEO_2 = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4';
const SAMPLE_VIDEO_3 = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4';

/**
 * Generates a crisp Teal + Navy + White SVG thumbnail data URI for each course.
 */
function makeThumbnail(code, category) {
  const safeCategory = category.replace(/&/g, '&amp;');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="420" viewBox="0 0 800 420">
    <rect width="800" height="420" fill="#102A43"/>
    <circle cx="710" cy="80" r="140" fill="#0F766E" opacity="0.35"/>
    <circle cx="110" cy="360" r="120" fill="#14B8A6" opacity="0.18"/>
    <rect x="48" y="48" width="104" height="32" rx="16" fill="#0F766E"/>
    <text x="100" y="69" font-family="sans-serif" font-size="14" font-weight="700" fill="#FFFFFF" text-anchor="middle">${code}</text>
    <text x="48" y="210" font-family="sans-serif" font-size="22" font-weight="600" fill="#14B8A6">${safeCategory}</text>
    <rect x="48" y="232" width="120" height="4" rx="2" fill="#14B8A6"/>
    <rect x="48" y="340" width="240" height="10" rx="5" fill="#1E3A5F"/>
    <rect x="48" y="362" width="160" height="10" rx="5" fill="#1E3A5F"/>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

function buildQuiz(courseId, title, topic) {
  return {
    title: `${title} Assessment`,
    timeLimitSeconds: 150,
    passingScore: 70,
    questions: [
      {
        id: `${courseId}-q1`,
        question: `Which practice is most important when applying ${topic} in production?`,
        options: [
          'Skipping validation and documentation',
          'Writing modular, well-tested, and maintainable implementations',
          'Duplicating logic across unrelated files',
          'Ignoring edge cases and error handling',
        ],
        correctIndex: 1,
        explanation: `Modular, well-tested implementations keep ${topic} workflows reliable and easy to evolve.`,
      },
      {
        id: `${courseId}-q2`,
        question: `What is the best way to measure mastery in ${title}?`,
        options: [
          'Applying concepts to real exercises and reviewing edge cases',
          'Memorizing syntax without practicing',
          'Avoiding code reviews and feedback',
          'Disabling automated checks',
        ],
        correctIndex: 0,
        explanation: 'Hands-on practice paired with edge-case review builds lasting fluency.',
      },
      {
        id: `${courseId}-q3`,
        question: 'When debugging an unexpected issue, what should you verify first?',
        options: [
          'Assume the compiler or browser is broken',
          'Reproduce the issue reliably and inspect inputs, state, and outputs',
          'Delete random files until it compiles',
          'Ignore console warnings',
        ],
        correctIndex: 1,
        explanation: 'Reproducing the bug and inspecting inputs and state isolates the root cause quickly.',
      },
    ],
  };
}

const RAW_COURSES = [
  // 1. Web Development (3)
  {
    id: 'react-modern-ui',
    code: 'WEB-101',
    title: 'Modern React & Component Architecture',
    subtitle: 'Build scalable web apps with Hooks, Context API, and reusable UI patterns.',
    description:
      'Master modern React from component composition and state architecture to client-side routing, performance optimization, and accessible SaaS UI patterns.',
    category: 'Web Development',
    level: 'Intermediate',
    duration: '8h 30m',
    durationMinutes: 510,
    rating: 4.9,
    price: 0,
    studentsCount: 1420,
    featured: true,
    instructor: { name: 'Elena Vance', role: 'Principal Frontend Architect', initials: 'EV' },
    outcomes: [
      'Design reusable, modular React component libraries',
      'Manage global state cleanly with Context API and custom hooks',
      'Implement protected routes and responsive dashboard layouts',
      'Optimize rendering performance and accessibility',
    ],
    modules: [
      {
        id: 'react-m1',
        title: 'Foundations & Component Design',
        lessons: [
          {
            id: 'react-1',
            title: 'Thinking in Reusable Components',
            duration: '12:40',
            videoUrl: SAMPLE_VIDEO_1,
            summary: 'Break complex SaaS screens into composable, single-responsibility UI primitives.',
            keyPoints: ['Presentational vs container concerns', 'Clean props API design', 'Composition over prop drilling'],
          },
          {
            id: 'react-2',
            title: 'State & Custom Hooks Patterns',
            duration: '18:15',
            videoUrl: SAMPLE_VIDEO_2,
            summary: 'Extract repeatable stateful logic into clean custom hooks.',
            keyPoints: ['Rules of hooks', 'localStorage persistence hooks', 'Derived state patterns'],
          },
        ],
      },
      {
        id: 'react-m2',
        title: 'Routing, Context & Persistence',
        lessons: [
          {
            id: 'react-3',
            title: 'Context API at Scale',
            duration: '15:50',
            videoUrl: SAMPLE_VIDEO_3,
            summary: 'Structure Auth, Theme, and Domain contexts without unnecessary re-renders.',
            keyPoints: ['Splitting contexts', 'Provider composition', 'Safe context hooks'],
          },
          {
            id: 'react-4',
            title: 'Protected Routes & Dashboard Shells',
            duration: '14:20',
            videoUrl: SAMPLE_VIDEO_1,
            summary: 'Build responsive sidebar layouts and route guards with React Router DOM.',
            keyPoints: ['Nested routes with Outlet', 'Auth redirects', 'Mobile drawer states'],
          },
        ],
      },
    ],
  },
  {
    id: 'html-css-tailwind-mastery',
    code: 'WEB-102',
    title: 'Responsive Web Design with Tailwind CSS',
    subtitle: 'Craft crisp, mobile-first layouts and design tokens with modern CSS.',
    description:
      'Learn Flexbox, CSS Grid, responsive breakpoints, dark mode theming, and utility-first styling to ship polished interfaces rapidly.',
    category: 'Web Development',
    level: 'Beginner',
    duration: '5h 45m',
    durationMinutes: 345,
    rating: 4.8,
    price: 0,
    studentsCount: 1890,
    featured: false,
    instructor: { name: 'Noah Brooks', role: 'Senior UI Engineer', initials: 'NB' },
    outcomes: [
      'Build responsive grids and flex layouts without CSS conflicts',
      'Configure custom Tailwind theme color tokens and typography',
      'Implement accessible focus states and dark mode',
    ],
    modules: [
      {
        id: 'tw-m1',
        title: 'Layout & Design Tokens',
        lessons: [
          {
            id: 'tw-1',
            title: 'Flexbox & Grid Essentials',
            duration: '14:10',
            videoUrl: SAMPLE_VIDEO_2,
            summary: 'Structure responsive page shells and card grids effortlessly.',
            keyPoints: ['Grid template columns', 'Responsive breakpoints', 'Consistent gap scales'],
          },
          {
            id: 'tw-2',
            title: 'Theme Tokens & Dark Mode',
            duration: '16:25',
            videoUrl: SAMPLE_VIDEO_3,
            summary: 'Centralize brand colors using CSS variables and Tailwind @theme.',
            keyPoints: ['Semantic color naming', 'Class-based dark mode', 'Contrast verification'],
          },
        ],
      },
    ],
  },
  {
    id: 'fullstack-nextjs-web',
    code: 'WEB-204',
    title: 'Full-Stack Web Performance & Security',
    subtitle: 'Optimize Core Web Vitals, caching, and defensive frontend patterns.',
    description:
      'Deep dive into bundle splitting, lazy loading, XSS/CSRF prevention, and production observability for high-traffic web applications.',
    category: 'Web Development',
    level: 'Advanced',
    duration: '10h 15m',
    durationMinutes: 615,
    rating: 4.9,
    price: 79,
    studentsCount: 740,
    featured: false,
    instructor: { name: 'David Kim', role: 'Web Platform Architect', initials: 'DK' },
    outcomes: [
      'Audit and improve LCP, CLS, and INP metrics',
      'Implement code splitting and route-level lazy loading',
      'Harden client applications against XSS and injection risks',
    ],
    modules: [
      {
        id: 'wp-m1',
        title: 'Speed & Security',
        lessons: [
          {
            id: 'wp-1',
            title: 'Code Splitting & Asset Optimization',
            duration: '19:00',
            videoUrl: SAMPLE_VIDEO_1,
            summary: 'Reduce initial JavaScript payload size and speed up first paint.',
            keyPoints: ['Dynamic imports', 'Image sizing', 'Cache-Control headers'],
          },
          {
            id: 'wp-2',
            title: 'Preventing XSS in Modern Apps',
            duration: '15:40',
            videoUrl: SAMPLE_VIDEO_2,
            summary: 'Understand safe DOM rendering and Content Security Policy.',
            keyPoints: ['Output escaping', 'CSP directives', 'Safe URL validation'],
          },
        ],
      },
    ],
  },

  // 2. Programming Languages (3)
  {
    id: 'javascript-deep-dive',
    code: 'LNG-101',
    title: 'Modern JavaScript ES2025 Deep Dive',
    subtitle: 'Master closures, async/await, prototypes, and functional array patterns.',
    description:
      'Go beyond syntax basics and understand how JavaScript executes under the hood—event loop, promises, modules, and clean ES6+ idioms.',
    category: 'Programming Languages',
    level: 'Beginner',
    duration: '7h 20m',
    durationMinutes: 440,
    rating: 4.8,
    price: 0,
    studentsCount: 2310,
    featured: true,
    instructor: { name: 'Sofia Alvarez', role: 'Staff JavaScript Engineer', initials: 'SA' },
    outcomes: [
      'Understand lexical scope, closures, and the call stack',
      'Write clean asynchronous code with Promises and async/await',
      'Transform data cleanly using map, filter, and reduce',
    ],
    modules: [
      {
        id: 'js-m1',
        title: 'Core Language Mechanics',
        lessons: [
          {
            id: 'js-1',
            title: 'Scope, Closures & Execution Context',
            duration: '15:30',
            videoUrl: SAMPLE_VIDEO_3,
            summary: 'Visualize how JavaScript resolves variables and preserves closure state.',
            keyPoints: ['Lexical environment', 'Block vs function scope', 'Practical closure patterns'],
          },
          {
            id: 'js-2',
            title: 'Event Loop & Async/Await',
            duration: '17:45',
            videoUrl: SAMPLE_VIDEO_1,
            summary: 'Coordinate concurrent async tasks cleanly with Promise.all and try/catch.',
            keyPoints: ['Microtask queue', 'Error handling', 'Avoiding callback hell'],
          },
        ],
      },
    ],
  },
  {
    id: 'python-for-engineers',
    code: 'LNG-105',
    title: 'Python Programming for Software Engineers',
    subtitle: 'Write clean, Pythonic code with OOP, decorators, and type hints.',
    description:
      'Build real CLI tools, automate workflows, and master Python data structures, virtual environments, and pytest testing.',
    category: 'Programming Languages',
    level: 'Beginner',
    duration: '9h 00m',
    durationMinutes: 540,
    rating: 4.7,
    price: 49,
    studentsCount: 1650,
    featured: false,
    instructor: { name: 'Dr. Priya Nair', role: 'Principal Python Developer', initials: 'PN' },
    outcomes: [
      'Use list comprehensions, generators, and context managers',
      'Structure Python packages with clean OOP and dataclasses',
      'Write unit tests with pytest',
    ],
    modules: [
      {
        id: 'py-m1',
        title: 'Pythonic Foundations',
        lessons: [
          {
            id: 'py-1',
            title: 'Data Structures & Comprehensions',
            duration: '14:20',
            videoUrl: SAMPLE_VIDEO_2,
            summary: 'Work fluently with lists, dicts, sets, and comprehensions.',
            keyPoints: ['Dictionary lookups', 'Set operations', 'Generator expressions'],
          },
          {
            id: 'py-2',
            title: 'Object-Oriented Python & Dataclasses',
            duration: '16:15',
            videoUrl: SAMPLE_VIDEO_3,
            summary: 'Model domain entities cleanly with Python classes and protocols.',
            keyPoints: ['Dataclasses', 'Dunder methods', 'Composition'],
          },
        ],
      },
    ],
  },
  {
    id: 'go-systems-programming',
    code: 'LNG-301',
    title: 'Go (Golang) Concurrency & Services',
    subtitle: 'Build fast, concurrent microservices using goroutines and channels.',
    description:
      'Learn idiomatic Go error handling, interfaces, goroutines, channels, and HTTP service design for high-throughput backends.',
    category: 'Programming Languages',
    level: 'Advanced',
    duration: '11h 10m',
    durationMinutes: 670,
    rating: 4.9,
    price: 89,
    studentsCount: 620,
    featured: false,
    instructor: { name: 'Liam O’Connor', role: 'Distributed Systems Engineer', initials: 'LO' },
    outcomes: [
      'Design concurrent pipelines with goroutines and channels',
      'Apply Go interfaces and explicit error handling',
      'Build graceful-shutdown HTTP servers',
    ],
    modules: [
      {
        id: 'go-m1',
        title: 'Concurrency Primitives',
        lessons: [
          {
            id: 'go-1',
            title: 'Goroutines & WaitGroups',
            duration: '18:00',
            videoUrl: SAMPLE_VIDEO_1,
            summary: 'Launch and synchronize lightweight concurrent tasks safely.',
            keyPoints: ['sync.WaitGroup', 'Race detector', 'Context cancellation'],
          },
          {
            id: 'go-2',
            title: 'Channels & Worker Pools',
            duration: '20:10',
            videoUrl: SAMPLE_VIDEO_2,
            summary: 'Coordinate bounded concurrency with buffered channels and select.',
            keyPoints: ['Worker pool pattern', 'Select timeouts', 'Closing channels'],
          },
        ],
      },
    ],
  },

  // 3. Data Structures & Algorithms (3)
  {
    id: 'dsa-arrays-hashing',
    code: 'DSA-101',
    title: 'Algorithms Foundations: Arrays, Hash Maps & Recursion',
    subtitle: 'Build rock-solid problem-solving intuition and Big-O analysis skills.',
    description:
      'Learn time and space complexity, two-pointer techniques, sliding windows, hash tables, and recursion patterns for technical interviews.',
    category: 'Data Structures & Algorithms',
    level: 'Beginner',
    duration: '6h 40m',
    durationMinutes: 400,
    rating: 4.8,
    price: 0,
    studentsCount: 1940,
    featured: false,
    instructor: { name: 'Aarav Mehta', role: 'Staff Algorithms Instructor', initials: 'AM' },
    outcomes: [
      'Analyze time and space complexity using Big-O notation',
      'Solve array and string problems with sliding window and two pointers',
      'Use hash maps to optimize O(n^2) solutions to O(n)',
    ],
    modules: [
      {
        id: 'dsa1-m1',
        title: 'Complexity & Core Patterns',
        lessons: [
          {
            id: 'dsa1-1',
            title: 'Big-O & Two-Pointer Technique',
            duration: '15:10',
            videoUrl: SAMPLE_VIDEO_3,
            summary: 'Evaluate algorithm efficiency and master two-pointer array scans.',
            keyPoints: ['Asymptotic analysis', 'Sorted array pairs', 'In-place partitioning'],
          },
          {
            id: 'dsa1-2',
            title: 'Sliding Window & Hash Maps',
            duration: '16:50',
            videoUrl: SAMPLE_VIDEO_1,
            summary: 'Solve subarray and frequency-counting problems in linear time.',
            keyPoints: ['Fixed vs dynamic windows', 'Frequency maps', 'Prefix sums'],
          },
        ],
      },
    ],
  },
  {
    id: 'dsa-trees-graphs',
    code: 'DSA-202',
    title: 'Trees, Graphs & Shortest Path Algorithms',
    subtitle: 'Master BFS, DFS, binary search trees, heaps, and topological sort.',
    description:
      'Visualize hierarchical and networked data structures. Implement traversals, cycle detection, and Dijkstra’s algorithm step by step.',
    category: 'Data Structures & Algorithms',
    level: 'Intermediate',
    duration: '9h 30m',
    durationMinutes: 570,
    rating: 4.9,
    price: 59,
    studentsCount: 1120,
    featured: false,
    instructor: { name: 'Aarav Mehta', role: 'Staff Algorithms Instructor', initials: 'AM' },
    outcomes: [
      'Implement BFS and DFS on trees and adjacency-list graphs',
      'Use priority queues (heaps) for top-K and scheduling problems',
      'Detect cycles and compute topological orderings',
    ],
    modules: [
      {
        id: 'dsa2-m1',
        title: 'Trees & Graph Traversals',
        lessons: [
          {
            id: 'dsa2-1',
            title: 'Binary Trees: DFS vs BFS',
            duration: '17:20',
            videoUrl: SAMPLE_VIDEO_2,
            summary: 'Compare preorder, inorder, postorder, and level-order traversals.',
            keyPoints: ['Recursive DFS', 'Queue-based BFS', 'Tree height & balance'],
          },
          {
            id: 'dsa2-2',
            title: 'Graph Representations & Dijkstra',
            duration: '19:40',
            videoUrl: SAMPLE_VIDEO_3,
            summary: 'Traverse weighted graphs and find shortest paths efficiently.',
            keyPoints: ['Adjacency lists', 'Visited sets', 'Min-heap relaxation'],
          },
        ],
      },
    ],
  },
  {
    id: 'dsa-dynamic-programming',
    code: 'DSA-305',
    title: 'Dynamic Programming & Interview Mastery',
    subtitle: 'Break down complex optimization problems into clean state transitions.',
    description:
      'Demystify memoization, bottom-up tabulation, knapsack variants, and string DP problems with a repeatable 4-step framework.',
    category: 'Data Structures & Algorithms',
    level: 'Advanced',
    duration: '11h 45m',
    durationMinutes: 705,
    rating: 4.7,
    price: 89,
    studentsCount: 680,
    featured: false,
    instructor: { name: 'Kenji Takahashi', role: 'Competitive Programming Coach', initials: 'KT' },
    outcomes: [
      'Identify overlapping subproblems and optimal substructure',
      'Convert recursive solutions to memoized and tabulated DP',
      'Optimize 2D DP tables down to 1D space',
    ],
    modules: [
      {
        id: 'dsa3-m1',
        title: 'DP Frameworks',
        lessons: [
          {
            id: 'dsa3-1',
            title: 'Top-Down Memoization vs Bottom-Up Tabulation',
            duration: '18:30',
            videoUrl: SAMPLE_VIDEO_1,
            summary: 'Compare recursion + cache against iterative state tables.',
            keyPoints: ['Base cases', 'State transition equations', 'Space optimization'],
          },
          {
            id: 'dsa3-2',
            title: '0/1 Knapsack & Sequence DP',
            duration: '21:15',
            videoUrl: SAMPLE_VIDEO_2,
            summary: 'Solve classic subset-sum and longest common subsequence problems.',
            keyPoints: ['Include/exclude choices', '2D state grids', 'Path reconstruction'],
          },
        ],
      },
    ],
  },

  // 4. UI/UX Design (3)
  {
    id: 'ui-ux-systems',
    code: 'DES-101',
    title: 'Design Systems & SaaS UI Craft',
    subtitle: 'Create cohesive visual hierarchies, spacing systems, and dark/light themes.',
    description:
      'Bridge the gap between design and engineering. Learn typography scales, color tokens, spacing rhythms, and responsive grid systems for modern EdTech and SaaS products.',
    category: 'UI/UX Design',
    level: 'Beginner',
    duration: '6h 15m',
    durationMinutes: 375,
    rating: 4.8,
    price: 0,
    studentsCount: 980,
    featured: true,
    instructor: { name: 'Marcus Chen', role: 'Staff Product Designer', initials: 'MC' },
    outcomes: [
      'Establish consistent spacing, typography, and color token scales',
      'Design high-contrast light and dark mode themes',
      'Craft clear card layouts, data tables, and empty states',
      'Apply accessibility best practices for keyboard and screen-reader users',
    ],
    modules: [
      {
        id: 'ux-m1',
        title: 'Visual Foundations',
        lessons: [
          {
            id: 'ux-1',
            title: 'Typography & Visual Hierarchy',
            duration: '11:30',
            videoUrl: SAMPLE_VIDEO_2,
            summary: 'Use font weights, line heights, and contrast to guide user attention.',
            keyPoints: ['Display vs body fonts', 'Muted text tokens', 'Predictable type scales'],
          },
          {
            id: 'ux-2',
            title: 'Color Tokens & Dark Mode Strategy',
            duration: '14:45',
            videoUrl: SAMPLE_VIDEO_3,
            summary: 'Build semantic surface, border, and accent tokens.',
            keyPoints: ['WCAG AA contrast', 'Subtle border elevation', 'Cohesive brand palettes'],
          },
        ],
      },
      {
        id: 'ux-m2',
        title: 'Component & Layout Systems',
        lessons: [
          {
            id: 'ux-3',
            title: 'Responsive Dashboards & Cards',
            duration: '16:10',
            videoUrl: SAMPLE_VIDEO_1,
            summary: 'Structure multi-column grids, sidebars, and KPI cards.',
            keyPoints: ['8px spatial rhythm', 'Responsive breakpoints', 'Scannable progress bars'],
          },
        ],
      },
    ],
  },
  {
    id: 'figma-prototyping-pro',
    code: 'DES-202',
    title: 'Figma Prototyping & Component Variants',
    subtitle: 'Build interactive flows, auto-layout frames, and developer-ready handoffs.',
    description:
      'Master Figma auto-layout, variables, interactive components, and design-to-code handoff workflows used by top product teams.',
    category: 'UI/UX Design',
    level: 'Intermediate',
    duration: '7h 10m',
    durationMinutes: 430,
    rating: 4.7,
    price: 49,
    studentsCount: 860,
    featured: false,
    instructor: { name: 'Hannah Lindqvist', role: 'Lead Design Systems Designer', initials: 'HL' },
    outcomes: [
      'Structure responsive components using nested Auto Layout',
      'Create multi-state interactive prototypes with Figma Variables',
      'Prepare clean Dev Mode specs for engineering handoff',
    ],
    modules: [
      {
        id: 'fig-m1',
        title: 'Auto Layout & Variants',
        lessons: [
          {
            id: 'fig-1',
            title: 'Mastering Nested Auto Layout',
            duration: '15:00',
            videoUrl: SAMPLE_VIDEO_3,
            summary: 'Design cards and navbars that resize smoothly across screen widths.',
            keyPoints: ['Hug vs Fill constraints', 'Spacing tokens', 'Min/max widths'],
          },
          {
            id: 'fig-2',
            title: 'Interactive Prototypes & Variables',
            duration: '16:35',
            videoUrl: SAMPLE_VIDEO_1,
            summary: 'Simulate real state transitions without duplicating screens.',
            keyPoints: ['Boolean & string variables', 'Hover states', 'Smart animate'],
          },
        ],
      },
    ],
  },
  {
    id: 'ux-research-accessibility',
    code: 'DES-301',
    title: 'UX Research & Accessible Product Design',
    subtitle: 'Conduct usability tests and design inclusive WCAG-compliant workflows.',
    description:
      'Learn user interview frameworks, usability testing scripts, information architecture, and keyboard/screen-reader accessibility audits.',
    category: 'UI/UX Design',
    level: 'Intermediate',
    duration: '5h 30m',
    durationMinutes: 330,
    rating: 4.6,
    price: 39,
    studentsCount: 540,
    featured: false,
    instructor: { name: 'Claire Beaumont', role: 'Principal UX Researcher', initials: 'CB' },
    outcomes: [
      'Plan and run unbiased 5-user usability testing sessions',
      'Synthesize research findings into actionable product improvements',
      'Audit interfaces against WCAG 2.2 AA accessibility standards',
    ],
    modules: [
      {
        id: 'uxr-m1',
        title: 'Research & Accessibility',
        lessons: [
          {
            id: 'uxr-1',
            title: 'Running Effective Usability Tests',
            duration: '13:45',
            videoUrl: SAMPLE_VIDEO_2,
            summary: 'Write task-based test scripts that uncover real friction points.',
            keyPoints: ['Non-leading prompts', 'Observing behavior', 'Prioritizing fixes'],
          },
          {
            id: 'uxr-2',
            title: 'Keyboard Navigation & ARIA Essentials',
            duration: '14:20',
            videoUrl: SAMPLE_VIDEO_3,
            summary: 'Ensure every interactive control is operable without a mouse.',
            keyPoints: ['Focus management', 'Semantic landmarks', 'Color-independent cues'],
          },
        ],
      },
    ],
  },

  // 5. Database & Backend (3)
  {
    id: 'sql-postgresql-mastery',
    code: 'DBB-101',
    title: 'SQL & PostgreSQL Relational Modeling',
    subtitle: 'Design normalized schemas, write complex joins, and tune query indexes.',
    description:
      'Master relational database design from primary/foreign keys and normalization to window functions, CTEs, and B-tree indexing.',
    category: 'Database & Backend',
    level: 'Beginner',
    duration: '7h 50m',
    durationMinutes: 470,
    rating: 4.9,
    price: 0,
    studentsCount: 1580,
    featured: false,
    instructor: { name: 'Omar Farooq', role: 'Staff Database Engineer', initials: 'OF' },
    outcomes: [
      'Model many-to-many and hierarchical relationships cleanly',
      'Write analytical queries with JOINs, CTEs, and window functions',
      'Use EXPLAIN ANALYZE to diagnose slow queries and add indexes',
    ],
    modules: [
      {
        id: 'sql-m1',
        title: 'Schema Design & Querying',
        lessons: [
          {
            id: 'sql-1',
            title: 'Normalization & Foreign Key Constraints',
            duration: '14:55',
            videoUrl: SAMPLE_VIDEO_1,
            summary: 'Prevent data anomalies with clean relational table design.',
            keyPoints: ['1NF, 2NF, 3NF', 'Cascading rules', 'Composite keys'],
          },
          {
            id: 'sql-2',
            title: 'Indexes & EXPLAIN ANALYZE',
            duration: '17:30',
            videoUrl: SAMPLE_VIDEO_2,
            summary: 'Speed up lookups by orders of magnitude with targeted indexes.',
            keyPoints: ['B-tree internals', 'Sequential vs index scan', 'Covering indexes'],
          },
        ],
      },
    ],
  },
  {
    id: 'nodejs-rest-api-design',
    code: 'DBB-201',
    title: 'Node.js & RESTful API Architecture',
    subtitle: 'Build secure, validated backend APIs with Express, JWT, and clean layering.',
    description:
      'Architect production-ready REST APIs with controller/service separation, schema validation, rate limiting, and structured logging.',
    category: 'Database & Backend',
    level: 'Intermediate',
    duration: '8h 45m',
    durationMinutes: 525,
    rating: 4.8,
    price: 69,
    studentsCount: 1210,
    featured: false,
    instructor: { name: 'Liam O’Connor', role: 'Principal Backend Engineer', initials: 'LO' },
    outcomes: [
      'Structure Express APIs into routes, controllers, and services',
      'Implement input validation, error middleware, and pagination',
      'Secure endpoints with token authentication and rate limiting',
    ],
    modules: [
      {
        id: 'node-m1',
        title: 'API Architecture',
        lessons: [
          {
            id: 'node-1',
            title: 'Clean Layering & Error Middleware',
            duration: '16:00',
            videoUrl: SAMPLE_VIDEO_3,
            summary: 'Keep route handlers thin and centralize error responses.',
            keyPoints: ['HTTP status codes', 'Central error handler', 'Async wrappers'],
          },
          {
            id: 'node-2',
            title: 'Authentication & Rate Limiting',
            duration: '18:20',
            videoUrl: SAMPLE_VIDEO_1,
            summary: 'Protect API routes against abuse and unauthorized access.',
            keyPoints: ['Stateless tokens', 'Password hashing', 'Sliding window limits'],
          },
        ],
      },
    ],
  },
  {
    id: 'redis-caching-queues',
    code: 'DBB-302',
    title: 'Distributed Caching & Message Queues',
    subtitle: 'Scale backend throughput with Redis caching strategies and background jobs.',
    description:
      'Learn cache-aside, write-through, TTL invalidation, pub/sub, and reliable background job queues for resilient backend systems.',
    category: 'Database & Backend',
    level: 'Advanced',
    duration: '6h 30m',
    durationMinutes: 390,
    rating: 4.8,
    price: 79,
    studentsCount: 510,
    featured: false,
    instructor: { name: 'Omar Farooq', role: 'Staff Database Engineer', initials: 'OF' },
    outcomes: [
      'Choose between cache-aside and write-through caching patterns',
      'Prevent cache stampedes and stale data bugs',
      'Offload heavy work to idempotent background job queues',
    ],
    modules: [
      {
        id: 'red-m1',
        title: 'Caching & Queues',
        lessons: [
          {
            id: 'red-1',
            title: 'Cache-Aside & Eviction Policies',
            duration: '15:10',
            videoUrl: SAMPLE_VIDEO_2,
            summary: 'Design fast read paths with predictable cache invalidation.',
            keyPoints: ['TTL jitter', 'LRU eviction', 'Cache penetration guards'],
          },
          {
            id: 'red-2',
            title: 'Idempotent Background Workers',
            duration: '16:40',
            videoUrl: SAMPLE_VIDEO_3,
            summary: 'Handle retries and dead-letter queues without duplicate side effects.',
            keyPoints: ['Idempotency keys', 'Exponential backoff', 'Dead-letter queues'],
          },
        ],
      },
    ],
  },

  // 6. Career Development (3)
  {
    id: 'tech-portfolio-resume',
    code: 'CAR-101',
    title: 'Engineering Portfolio & Resume Workshop',
    subtitle: 'Present your projects, impact metrics, and GitHub work to stand out.',
    description:
      'Craft an ATS-friendly technical resume, write compelling project case studies, and structure your portfolio to attract hiring managers.',
    category: 'Career Development',
    level: 'Beginner',
    duration: '4h 15m',
    durationMinutes: 255,
    rating: 4.8,
    price: 0,
    studentsCount: 2140,
    featured: false,
    instructor: { name: 'Maya Lin', role: 'Engineering Career Advisor', initials: 'ML' },
    outcomes: [
      'Write impact-driven bullet points using measurable outcomes',
      'Structure clean READMEs and live project walkthroughs',
      'Tailor applications for frontend, backend, and full-stack roles',
    ],
    modules: [
      {
        id: 'car1-m1',
        title: 'Positioning Your Work',
        lessons: [
          {
            id: 'car1-1',
            title: 'Writing Impact-Driven Resume Bullets',
            duration: '12:15',
            videoUrl: SAMPLE_VIDEO_1,
            summary: 'Turn task lists into clear stories of ownership and measurable results.',
            keyPoints: ['Action + context + metric', 'Scannable formatting', 'ATS keywords'],
          },
          {
            id: 'car1-2',
            title: 'Project Case Studies That Convert',
            duration: '13:50',
            videoUrl: SAMPLE_VIDEO_2,
            summary: 'Document architecture decisions, trade-offs, and demos effectively.',
            keyPoints: ['Problem framing', 'Architecture diagrams', 'Live demo links'],
          },
        ],
      },
    ],
  },
  {
    id: 'system-design-interviews',
    code: 'CAR-202',
    title: 'System Design & Behavioral Interview Prep',
    subtitle: 'Communicate architecture trade-offs and leadership stories with clarity.',
    description:
      'Practice structured system design walkthroughs (URL shorteners, feeds, notifications) alongside the STAR framework for behavioral rounds.',
    category: 'Career Development',
    level: 'Intermediate',
    duration: '7h 00m',
    durationMinutes: 420,
    rating: 4.9,
    price: 59,
    studentsCount: 1340,
    featured: false,
    instructor: { name: 'Elena Vance', role: 'Principal Frontend Architect', initials: 'EV' },
    outcomes: [
      'Run a structured 45-minute system design interview',
      'Articulate scaling, database, and caching trade-offs clearly',
      'Deliver concise STAR behavioral stories for senior roles',
    ],
    modules: [
      {
        id: 'car2-m1',
        title: 'Interview Frameworks',
        lessons: [
          {
            id: 'car2-1',
            title: 'The 4-Step System Design Blueprint',
            duration: '18:10',
            videoUrl: SAMPLE_VIDEO_3,
            summary: 'Clarify requirements, estimate scale, and iterate on bottlenecks.',
            keyPoints: ['Functional vs non-functional', 'High-level diagramming', 'Deep-dive trade-offs'],
          },
          {
            id: 'car2-2',
            title: 'Mastering Behavioral Stories with STAR',
            duration: '14:05',
            videoUrl: SAMPLE_VIDEO_1,
            summary: 'Structure conflict resolution, ownership, and mentoring examples.',
            keyPoints: ['Situation & Task', 'Decisive Action', 'Quantified Result'],
          },
        ],
      },
    ],
  },
  {
    id: 'tech-leadership-communication',
    code: 'CAR-301',
    title: 'Technical Leadership & Stakeholder Communication',
    subtitle: 'Lead code reviews, write RFCs, and align cross-functional teams.',
    description:
      'Transition from individual contributor to technical lead. Learn RFC writing, constructive code reviews, mentoring, and roadmap estimation.',
    category: 'Career Development',
    level: 'Advanced',
    duration: '5h 20m',
    durationMinutes: 320,
    rating: 4.7,
    price: 69,
    studentsCount: 490,
    featured: false,
    instructor: { name: 'Maya Lin', role: 'Engineering Career Advisor', initials: 'ML' },
    outcomes: [
      'Write clear Architecture Decision Records (ADRs) and RFCs',
      'Give actionable, respectful feedback in code reviews',
      'Communicate technical risks and timelines to non-technical stakeholders',
    ],
    modules: [
      {
        id: 'car3-m1',
        title: 'Leading Without Authority',
        lessons: [
          {
            id: 'car3-1',
            title: 'Writing High-Clarity RFCs & ADRs',
            duration: '15:25',
            videoUrl: SAMPLE_VIDEO_2,
            summary: 'Build alignment before writing a single line of code.',
            keyPoints: ['Context & constraints', 'Options considered', 'Decision log'],
          },
          {
            id: 'car3-2',
            title: 'Constructive Code Reviews & Mentoring',
            duration: '13:30',
            videoUrl: SAMPLE_VIDEO_3,
            summary: 'Raise engineering quality while keeping team velocity high.',
            keyPoints: ['Distinguishing nits vs blockers', 'Asking guiding questions', 'Sharing context'],
          },
        ],
      },
    ],
  },
];

export const COURSES = RAW_COURSES.map((course) => {
  const lessonsCount = course.modules.reduce((sum, m) => sum + m.lessons.length, 0);
  return {
    ...course,
    lessonsCount,
    thumbnail: makeThumbnail(course.code, course.category),
    quiz: buildQuiz(course.id, course.title, course.category),
  };
});

export function getCourseById(courseId) {
  return COURSES.find((c) => c.id === courseId) || null;
}

export function getAllLessons(course) {
  if (!course) return [];
  return course.modules.flatMap((mod) =>
    mod.lessons.map((lesson) => ({
      ...lesson,
      moduleId: mod.id,
      moduleTitle: mod.title,
    }))
  );
}
