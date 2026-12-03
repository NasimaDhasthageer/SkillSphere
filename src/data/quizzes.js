import { COURSES } from './courses.js';

export const QUIZ_DIFFICULTIES = [
  { id: 'Easy', label: 'Easy', minutes: 10, seconds: 600, passingScore: 70 },
  { id: 'Medium', label: 'Medium', minutes: 15, seconds: 900, passingScore: 70 },
  { id: 'Hard', label: 'Hard', minutes: 20, seconds: 1200, passingScore: 70 },
];

export const PASSING_SCORE = 70;
export const QUESTIONS_PER_QUIZ = 10;

const COURSE_TOPICS = {
  'react-modern-ui': 'React Components, Hooks & Routing',
  'html-css-tailwind-mastery': 'Tailwind CSS, Flexbox & Grid',
  'fullstack-nextjs-web': 'Web Performance & Frontend Security',
  'javascript-deep-dive': 'JavaScript Scope, Closures & Async',
  'python-for-engineers': 'Python Data Structures & OOP',
  'go-systems-programming': 'Go Goroutines, Channels & Services',
  'dsa-arrays-hashing': 'Arrays, Hash Maps & Big-O',
  'dsa-trees-graphs': 'Trees, Graphs & Shortest Paths',
  'dsa-dynamic-programming': 'Dynamic Programming & Memoization',
  'ui-ux-systems': 'Design Systems, Tokens & Hierarchy',
  'figma-prototyping-pro': 'Figma Auto Layout & Prototyping',
  'ux-research-accessibility': 'UX Research & WCAG Accessibility',
  'sql-postgresql-mastery': 'SQL Joins, Normalization & Indexes',
  'nodejs-rest-api-design': 'Node.js REST APIs & Auth',
  'redis-caching-queues': 'Redis Caching & Background Queues',
  'tech-portfolio-resume': 'Tech Resumes & Project Case Studies',
  'system-design-interviews': 'System Design & STAR Interviews',
  'tech-leadership-communication': 'RFCs, Code Reviews & Leadership',
};

const CATEGORY_POOLS = {
  'Web Development': [
    {
      type: 'mcq',
      question: 'Which approach best prevents unnecessary prop drilling across deeply nested React components?',
      options: [
        'Duplicating state in every intermediate component',
        'Using component composition or React Context API',
        'Storing UI state in window.location.hash',
        'Using inline CSS styles on every node',
      ],
      correctIndex: 1,
      explanation: 'Component composition and React Context API pass data directly to consumers without threading props through intermediate layers.',
    },
    {
      type: 'true_false',
      question: 'True or False: In React, custom hooks must start with the prefix "use" so React can enforce hook rules.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Naming custom hooks with "use" is a React convention required for linters and React to verify hook call rules.',
    },
    {
      type: 'mcq',
      question: 'Which CSS layout module is best suited for two-dimensional layouts with both rows and columns?',
      options: ['CSS Float', 'CSS Grid', 'Inline-block', 'Position fixed'],
      correctIndex: 1,
      explanation: 'CSS Grid handles both rows and columns simultaneously, making it ideal for two-dimensional page and card layouts.',
    },
    {
      type: 'true_false',
      question: 'True or False: React automatically escapes string values rendered inside JSX to help prevent XSS.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'React escapes text content in JSX before rendering it to the DOM, neutralizing injected script tags.',
    },
    {
      type: 'mcq',
      question: 'In React Router DOM, which component renders matched child routes inside a shared parent layout?',
      options: ['<Portal />', '<Outlet />', '<Redirect />', '<Switch />'],
      correctIndex: 1,
      explanation: '<Outlet /> serves as the placeholder where nested child routes render inside a layout component.',
    },
    {
      type: 'true_false',
      question: 'True or False: Using dangerouslySetInnerHTML with unsanitized user input is safe in production React apps.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'dangerouslySetInnerHTML bypasses React escaping and can expose the app to Cross-Site Scripting (XSS) if input is unsanitized.',
    },
    {
      type: 'mcq',
      question: 'Which Core Web Vital specifically measures visual layout stability as a page loads?',
      options: ['LCP (Largest Contentful Paint)', 'CLS (Cumulative Layout Shift)', 'TTFB (Time to First Byte)', 'DNS Lookup'],
      correctIndex: 1,
      explanation: 'CLS quantifies unexpected layout shifts during page load; reserving image/container dimensions keeps CLS low.',
    },
    {
      type: 'true_false',
      question: 'True or False: Mobile-first Tailwind CSS classes apply at smaller screens first and scale up via sm:, md:, and lg: prefixes.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Tailwind CSS uses min-width media queries, so unprefixed utilities target mobile and prefixes apply at larger breakpoints.',
    },
    {
      type: 'mcq',
      question: 'Why should derived values (like a filtered course list) usually be computed during render rather than stored in separate state?',
      options: [
        'To avoid synchronization bugs and redundant state updates',
        'Because useState cannot store arrays',
        'Because browsers block multiple useState calls',
        'To disable component re-renders permanently',
      ],
      correctIndex: 0,
      explanation: 'Computing derived values directly from source state maintains a single source of truth.',
    },
    {
      type: 'true_false',
      question: 'True or False: Route-level code splitting with dynamic imports reduces the initial JavaScript bundle downloaded on first load.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Splitting routes into separate chunks lets the browser load only the code needed for the active view.',
    },
  ],
  'Programming Languages': [
    {
      type: 'mcq',
      question: 'What is a closure in JavaScript?',
      options: [
        'A syntax error when a bracket is missing',
        'A function bundled together with references to its surrounding lexical scope',
        'A method that closes the browser tab',
        'A loop that runs infinitely',
      ],
      correctIndex: 1,
      explanation: 'A closure allows an inner function to retain access to variables from its outer lexical scope even after the outer function returns.',
    },
    {
      type: 'true_false',
      question: 'True or False: In JavaScript, Promise.all rejects immediately if any single input promise rejects.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Promise.all fails fast when any promise rejects; use Promise.allSettled if you need every outcome.',
    },
    {
      type: 'mcq',
      question: 'Which Python data structure provides O(1) average-time membership testing and stores unique elements?',
      options: ['list', 'tuple', 'set', 'str'],
      correctIndex: 2,
      explanation: 'Python sets are hash-table backed and enforce uniqueness with O(1) average lookup.',
    },
    {
      type: 'true_false',
      question: 'True or False: In Python, list comprehensions are generally more concise and faster than building a list with a manual for-loop and append().',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'List comprehensions execute at C-level loop speed in CPython and express transformations clearly.',
    },
    {
      type: 'mcq',
      question: 'In Go (Golang), which keyword launches a lightweight concurrent function execution?',
      options: ['async', 'spawn', 'go', 'thread'],
      correctIndex: 2,
      explanation: 'Prefixing a function call with the "go" keyword starts a new goroutine managed by the Go runtime.',
    },
    {
      type: 'true_false',
      question: 'True or False: In JavaScript, const prevents reassigning the variable binding, though properties of an object assigned to const can still be mutated.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'const locks the binding reference, not deep immutability of object properties.',
    },
    {
      type: 'mcq',
      question: 'Which Go construct allows a goroutine to wait on multiple channel operations simultaneously?',
      options: ['switch', 'select', 'defer', 'range'],
      correctIndex: 1,
      explanation: 'The select statement blocks until one of its channel communication cases is ready.',
    },
    {
      type: 'true_false',
      question: 'True or False: Python generators yield items lazily on demand rather than materializing the entire sequence in memory at once.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Generators produce values one at a time using yield, saving memory on large streams.',
    },
    {
      type: 'mcq',
      question: 'Which JavaScript array method returns a new array containing only elements that pass a predicate test?',
      options: ['forEach()', 'map()', 'filter()', 'reduce()'],
      correctIndex: 2,
      explanation: 'filter() evaluates a boolean callback for each item and returns a new array of matching items.',
    },
    {
      type: 'true_false',
      question: 'True or False: In Go, errors are returned as explicit values rather than thrown as exceptions.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Idiomatic Go functions return an error value as their last return parameter for explicit handling.',
    },
  ],
  'Data Structures & Algorithms': [
    {
      type: 'mcq',
      question: 'What is the average-case time complexity of inserting and looking up a key in a hash map?',
      options: ['O(n)', 'O(log n)', 'O(1)', 'O(n^2)'],
      correctIndex: 2,
      explanation: 'A well-distributed hash function enables constant-time O(1) average lookup and insertion.',
    },
    {
      type: 'true_false',
      question: 'True or False: Binary search requires the input array to be sorted.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Binary search relies on sorted order to discard half of the remaining search space on each comparison.',
    },
    {
      type: 'mcq',
      question: 'Which traversal algorithm uses a FIFO queue to visit nodes level by level?',
      options: ['Depth-First Search (DFS)', 'Breadth-First Search (BFS)', 'Postorder Traversal', 'Topological Sort'],
      correctIndex: 1,
      explanation: 'BFS uses a queue to explore all neighbors at distance d before moving to distance d + 1.',
    },
    {
      type: 'true_false',
      question: 'True or False: A min-heap always guarantees that every element in the underlying array is sorted in ascending order.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'A min-heap only guarantees the heap property (parent <= children), not full sorted array order.',
    },
    {
      type: 'mcq',
      question: 'Which technique optimizes a two-sum problem on an unsorted array from O(n^2) to O(n)?',
      options: ['Bubble Sort', 'Hash Map lookup for complements', 'Nested loops', 'Recursion without memoization'],
      correctIndex: 1,
      explanation: 'Storing previously seen values in a hash map lets you check (target - current) in O(1) per element.',
    },
    {
      type: 'true_false',
      question: 'True or False: Dynamic Programming is applicable when a problem exhibits overlapping subproblems and optimal substructure.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Overlapping subproblems and optimal substructure are the two defining criteria for Dynamic Programming.',
    },
    {
      type: 'mcq',
      question: 'What is the worst-case time complexity of Dijkstra’s shortest path algorithm using a binary min-heap on V vertices and E edges?',
      options: ['O(V)', 'O((V + E) log V)', 'O(V^3)', 'O(1)'],
      correctIndex: 1,
      explanation: 'Each edge relaxation and vertex extraction from the priority queue takes O(log V), yielding O((V + E) log V).',
    },
    {
      type: 'true_false',
      question: 'True or False: Standard Dijkstra’s algorithm works reliably on graphs containing negative edge weights.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'Negative edge weights break Dijkstra’s greedy assumption; Bellman-Ford handles negative weights.',
    },
    {
      type: 'mcq',
      question: 'In a Binary Search Tree (BST), which traversal visits nodes in non-decreasing sorted order?',
      options: ['Preorder', 'Inorder', 'Postorder', 'Level-order'],
      correctIndex: 1,
      explanation: 'Inorder traversal (Left, Node, Right) visits BST keys in sorted ascending order.',
    },
    {
      type: 'true_false',
      question: 'True or False: Top-down memoization stores computed subproblem results in a cache to avoid redundant recursive calls.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Memoization caches recursive subproblem outputs so each distinct state is computed at most once.',
    },
  ],
  'UI/UX Design': [
    {
      type: 'mcq',
      question: 'What is the primary purpose of an 8px spatial rhythm in UI design systems?',
      options: [
        'To restrict all font sizes to 8px',
        'To create consistent visual alignment and spacing across components',
        'To disable responsive breakpoints',
        'To increase CSS bundle size',
      ],
      correctIndex: 1,
      explanation: 'An 8px grid ensures margins, padding, and gaps harmonize across every screen.',
    },
    {
      type: 'true_false',
      question: 'True or False: WCAG AA requires a minimum contrast ratio of 4.5:1 for normal body text.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: '4.5:1 for normal text (and 3:1 for large text) ensures readability for users with low vision.',
    },
    {
      type: 'mcq',
      question: 'Why do modern dark themes prefer deep navy or slate surfaces over pure #000000?',
      options: [
        'Browsers cannot render #000000 borders',
        'Deep slate/navy reduces eye strain and allows subtle elevation contrast',
        'Pure black disables CSS transitions',
        'Images fail to load on #000000',
      ],
      correctIndex: 1,
      explanation: 'Deep navy/slate surfaces soften contrast halation and keep layered cards distinguishable.',
    },
    {
      type: 'true_false',
      question: 'True or False: Color alone should never be the only visual indicator of an error or status.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Pairing color with icons or text labels ensures color-blind and screen-reader users understand the state.',
    },
    {
      type: 'mcq',
      question: 'In Figma, what does "Auto Layout" allow frames to do?',
      options: [
        'Automatically export PNGs to email',
        'Dynamically resize and reflow child elements as content changes',
        'Generate backend SQL queries',
        'Lock layers permanently',
      ],
      correctIndex: 1,
      explanation: 'Auto Layout works like CSS Flexbox, keeping padding and gaps consistent when text or items change.',
    },
    {
      type: 'true_false',
      question: 'True or False: Conducting usability testing with 5 representative users typically uncovers the majority of major usability issues.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Jakob Nielsen’s research shows 5 users uncover ~85% of core usability problems in iterative testing.',
    },
    {
      type: 'mcq',
      question: 'What should a well-designed empty state always include?',
      options: [
        'A completely blank white screen',
        'A clear explanation and a primary call-to-action to get started',
        'Raw stack traces',
        'Auto-playing background audio',
      ],
      correctIndex: 1,
      explanation: 'Helpful empty states explain why no items are shown yet and guide the user to their next step.',
    },
    {
      type: 'true_false',
      question: 'True or False: Keyboard-only users rely on visible focus indicators to know which interactive element is currently active.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Removing focus outlines without providing a clear alternative breaks keyboard accessibility.',
    },
    {
      type: 'mcq',
      question: 'What is the recommended minimum touch target size for comfortable mobile interaction?',
      options: ['16x16 px', '24x24 px', '44x44 px', '120x120 px'],
      correctIndex: 2,
      explanation: '44x44 px (or ~48dp) prevents accidental taps on touchscreens.',
    },
    {
      type: 'true_false',
      question: 'True or False: Semantic design tokens (like primary-action or surface-card) make theme updates easier than hardcoding hex values everywhere.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Semantic tokens centralize visual intent so theme changes propagate across all components consistently.',
    },
  ],
  'Database & Backend': [
    {
      type: 'mcq',
      question: 'Which SQL clause filters groups after a GROUP BY aggregation has been computed?',
      options: ['WHERE', 'HAVING', 'ORDER BY', 'DISTINCT'],
      correctIndex: 1,
      explanation: 'WHERE filters individual rows before grouping, whereas HAVING filters aggregated groups.',
    },
    {
      type: 'true_false',
      question: 'True or False: Adding a database index speeds up read queries but adds a small overhead to INSERT, UPDATE, and DELETE operations.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Indexes must be updated whenever indexed columns change, trading write overhead for faster reads.',
    },
    {
      type: 'mcq',
      question: 'Which HTTP status code is most appropriate when a client sends invalid request payload fields?',
      options: ['200 OK', '400 Bad Request', '500 Internal Server Error', '301 Moved Permanently'],
      correctIndex: 1,
      explanation: '400 Bad Request (or 422) indicates a client-side validation error rather than a server crash.',
    },
    {
      type: 'true_false',
      question: 'True or False: Storing plaintext passwords in a relational database is acceptable if the database is behind a firewall.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'Passwords must always be salted and hashed with a strong algorithm like bcrypt or Argon2.',
    },
    {
      type: 'mcq',
      question: 'In Redis, which caching pattern checks the cache first and falls back to the database on a cache miss?',
      options: ['Write-behind', 'Cache-aside (Lazy Loading)', 'Table scan', 'Two-phase commit'],
      correctIndex: 1,
      explanation: 'Cache-aside reads from the cache first, queries the DB on a miss, and populates the cache for future reads.',
    },
    {
      type: 'true_false',
      question: 'True or False: An idempotent API or job produces the same final state even if executed multiple times with the same key.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Idempotency prevents duplicate charges or side effects when network retries occur.',
    },
    {
      type: 'mcq',
      question: 'Which PostgreSQL command displays the actual execution plan and timings of a query?',
      options: ['SHOW TABLES', 'EXPLAIN ANALYZE', 'DESCRIBE', 'VACUUM'],
      correctIndex: 1,
      explanation: 'EXPLAIN ANALYZE runs the query and prints actual row counts, scan types, and execution time.',
    },
    {
      type: 'true_false',
      question: 'True or False: Rate limiting helps protect backend APIs from brute-force attacks and traffic spikes.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Rate limiting caps requests per client/IP within a time window to preserve availability.',
    },
    {
      type: 'mcq',
      question: 'Why are foreign key constraints used in relational databases?',
      options: [
        'To enforce referential integrity between related tables',
        'To encrypt HTML templates',
        'To disable primary keys',
        'To convert SQL into JSON automatically',
      ],
      correctIndex: 0,
      explanation: 'Foreign keys ensure child rows reference valid parent records, preventing orphaned data.',
    },
    {
      type: 'true_false',
      question: 'True or False: Dead-letter queues (DLQs) store background jobs that repeatedly failed so they can be inspected without blocking healthy jobs.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'DLQs isolate poison-pill messages for debugging and manual replay.',
    },
  ],
  'Career Development': [
    {
      type: 'mcq',
      question: 'Which formula makes technical resume bullet points most impactful?',
      options: [
        'Listing job duties copied from a job description',
        'Action verb + technical context + measurable outcome/metric',
        'Writing full paragraphs without numbers',
        'Listing every programming language ever heard of',
      ],
      correctIndex: 1,
      explanation: 'Quantifying impact (e.g., "Reduced page load time by 35%") demonstrates concrete engineering value.',
    },
    {
      type: 'true_false',
      question: 'True or False: A strong GitHub project README should explain what the project does, its architecture, and how to run it locally.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Clear documentation helps reviewers and hiring managers evaluate your work in seconds.',
    },
    {
      type: 'mcq',
      question: 'What does the "R" stand for in the STAR behavioral interview framework?',
      options: ['Random', 'Result', 'Requirement', 'Refactoring'],
      correctIndex: 1,
      explanation: 'STAR stands for Situation, Task, Action, and Result—ending with the measurable impact of your actions.',
    },
    {
      type: 'true_false',
      question: 'True or False: In a system design interview, you should jump straight into database schemas before clarifying functional requirements and scale.',
      options: ['True', 'False'],
      correctIndex: 1,
      explanation: 'Always clarify requirements, constraints, and traffic estimates before designing components.',
    },
    {
      type: 'mcq',
      question: 'What is the main purpose of an Architecture Decision Record (ADR) or RFC?',
      options: [
        'To document context, options considered, and trade-offs for team alignment',
        'To replace version control',
        'To hide bugs from stakeholders',
        'To eliminate code reviews',
      ],
      correctIndex: 0,
      explanation: 'RFCs and ADRs create shared clarity on why a technical decision was made.',
    },
    {
      type: 'true_false',
      question: 'True or False: Distinguishing minor style nits from blocking correctness issues makes code reviews faster and more constructive.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Labeling nits clearly avoids unnecessary back-and-forth while keeping focus on correctness and maintainability.',
    },
    {
      type: 'mcq',
      question: 'When discussing a past technical failure in an interview, what do interviewers look for most?',
      options: [
        'Blaming teammates for the mistake',
        'Ownership, root-cause understanding, and what safeguards you put in place afterward',
        'Claiming you have never made a mistake',
        'Changing the subject',
      ],
      correctIndex: 1,
      explanation: 'Ownership and systemic learning show engineering maturity.',
    },
    {
      type: 'true_false',
      question: 'True or False: Tailoring your portfolio projects to highlight skills relevant to the target role improves interview conversion.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Highlighting directly relevant projects makes it easy for hiring teams to see role fit.',
    },
    {
      type: 'mcq',
      question: 'When communicating project risks to non-technical stakeholders, what is most effective?',
      options: [
        'Using deep compiler jargon without context',
        'Explaining impact on timeline/users and proposing clear mitigation options',
        'Waiting until the deadline passes to mention delays',
        'Sending raw server logs',
      ],
      correctIndex: 1,
      explanation: 'Translating technical risks into user/schedule impact with options builds trust.',
    },
    {
      type: 'true_false',
      question: 'True or False: Asking clarifying questions during a technical interview is viewed positively as collaborative problem-solving.',
      options: ['True', 'False'],
      correctIndex: 0,
      explanation: 'Clarifying edge cases and constraints prevents wasted effort and mirrors real engineering collaboration.',
    },
  ],
};

function buildTopicQuiz(course, difficultyObj) {
  const pool = CATEGORY_POOLS[course.category] || CATEGORY_POOLS['Web Development'];
  const topic = COURSE_TOPICS[course.id] || course.title;

  // Rotate pool deterministically by difficulty so Easy, Medium, Hard present distinct order & framing
  const offset =
    difficultyObj.id === 'Easy' ? 0 : difficultyObj.id === 'Medium' ? 3 : 6;

  const questions = Array.from({ length: QUESTIONS_PER_QUIZ }, (_, i) => {
    const base = pool[(i + offset) % pool.length];
    return {
      id: `${course.id}-${difficultyObj.id.toLowerCase()}-q${i + 1}`,
      type: base.type === 'true_false' ? 'true_false' : 'mcq',
      question: base.question,
      options: base.options,
      correctIndex: base.correctIndex,
      explanation: base.explanation,
    };
  });

  return {
    id: `${course.id}__${difficultyObj.id.toLowerCase()}`,
    courseId: course.id,
    courseTitle: course.title,
    category: course.category,
    topic,
    difficulty: difficultyObj.id,
    timeLimitSeconds: difficultyObj.seconds,
    durationMinutes: difficultyObj.minutes,
    passingScore: PASSING_SCORE,
    questions,
  };
}

export const TOPIC_QUIZZES = COURSES.flatMap((course) =>
  QUIZ_DIFFICULTIES.map((diff) => buildTopicQuiz(course, diff))
);

export function getCourseTopicName(courseId) {
  return COURSE_TOPICS[courseId] || 'Core Concepts';
}

export function getQuizForCourseAndDifficulty(courseId, difficulty = 'Easy') {
  return (
    TOPIC_QUIZZES.find(
      (q) => q.courseId === courseId && q.difficulty.toLowerCase() === difficulty.toLowerCase()
    ) || null
  );
}
