import { useEffect, useRef, useState, type CSSProperties, type MouseEvent, type ReactNode } from 'react'
import './App.css'

const resumePath = '/resume/Corey_Crooks_Resume.pdf'
const resumeRoute = '#resume'
const homeRoute = '/'
const showcasesRoute = '/showcases'
const spireVaultRoute = '/showcases/spire-vault'
const stringHandsRoute = '/showcases/stringhands'

const contactEmail = 'corey.c.crooks@gmail.com'

const linkedinUrl = 'https://www.linkedin.com/in/crookscorey/'
const upworkUrl = 'https://www.upwork.com/freelancers/~01f1b62218ec5072ea'
const githubUrl = 'https://github.com/c3rooks'
const hygroMountUrl = 'https://www.amazon.com/HygroMount-Guitar-Mount-Built-Hygrometer/dp/B0DS2X5ZJH'

const inquiryMailto = `mailto:${contactEmail}?subject=${encodeURIComponent(
  'Project inquiry - Corey Crooks',
)}&body=${encodeURIComponent(
  [
    'Hi Corey,',
    '',
    'Quick context about us / the role:',
    '- Company or team:',
    '- Engagement type (full-time, contract, project):',
    '- Timeline / start date:',
    '- Budget or rate range (optional):',
    '',
    'What we need built or fixed:',
    '-',
    '',
    'Best way to reach me:',
    '-',
    '',
    'Thanks!',
  ].join('\n'),
)}`

const clientLogos = [
  'Enterprise Healthcare',
  'Robert Bosch',
  'H&R Block',
  'Pratt & Whitney',
  'NetHealth',
  'ExpertChoice',
  'Indeed',
]

const responsePromise = [
  { label: 'Reply', value: 'Under 24 hours on weekdays' },
  { label: 'Alignment', value: 'Clear next step within 72 hours' },
  { label: 'Scoped plan', value: 'Written proposal inside a week' },
  { label: 'First working slice', value: 'Usually shipping within two weeks' },
]

const hiringFaq = [
  {
    q: 'What kind of engagements are you open to?',
    a: 'Full-time roles, contract work, and fixed-scope project builds. I also take on short audits, API design reviews, and cloud delivery tune-ups.',
  },
  {
    q: 'Remote, hybrid, or on-site?',
    a: 'Remote-first, based in Baden, PA (Eastern Time). Open to occasional travel for kickoffs and workshops; long-term hybrid is negotiable.',
  },
  {
    q: 'What is your typical stack?',
    a: '.NET / C# backends, TypeScript + React on the web, SwiftUI for iOS, SQL Server / Postgres / Mongo for data, Azure and AWS for delivery, and CI/CD that actually ships.',
  },
  {
    q: 'How fast can you start?',
    a: 'I can usually reply to a project brief the same week, have a scoped plan in hand inside a week, and start building within two weeks of signing.',
  },
  {
    q: 'Do you work with agencies and staffing firms?',
    a: 'Yes, if the role is clear and the client is real. Please include the end-client name, rate, and JD in your first message so we can skip the back-and-forth.',
  },
  {
    q: 'What is the fastest way to reach you?',
    a: 'Email with a short project brief. I read and reply personally - there is no gatekeeper.',
  },
]

const metrics = [
  { value: '5.0', label: 'average client rating' },
  { value: '$200K+', label: 'earned delivering client work' },
  { value: '4,758', label: 'verified freelance hours' },
  { value: '42', label: 'public GitHub repositories' },
]

const snapshot = [
  {
    title: 'Commercial Products',
    body: 'Full-stack software for companies that need usable products, internal tools, portals, reporting workflows, and customer-facing features.',
  },
  {
    title: 'Websites And Mobile Apps',
    body: 'Modern React websites, native iOS work, app workflows, clean interfaces, launch paths, and product polish beyond raw code delivery.',
  },
  {
    title: 'Cloud, DevOps, And APIs',
    body: 'Azure, AWS, REST, GraphQL, FHIR, CI/CD, SQL, monitoring, technical writing, testing, and handoff work that keeps releases moving.',
  },
]

const upworkStats = [
  { value: '5.0', label: 'average client rating on completed Upwork jobs' },
  { value: '9', label: 'total Upwork jobs across dev, cloud, and workflow work' },
  { value: '0-4h', label: 'average response window shown on profile' },
]

const testimonials = [
  {
    quote: 'Corey is amazing. He did a great job for us. Hire him if you ever get the chance! A++',
    context: 'AWS cloud engineering engagement',
    stars: 5,
  },
  {
    quote: 'Corey did a great job for us and we look forward to working with him again!',
    context: 'Enterprise consulting work',
    stars: 5,
  },
  {
    quote: 'Great to work with and completed project as requested in a very timely manner!',
    context: 'Website migration and hosting',
    stars: 5,
  },
]

type Showcase = {
  title: string
  subtitle: string
  description: string
  badges: string[]
  proof: string[]
  caseStudyHref: string
  caseStudyLabel?: string
  appHref?: string
  appLabel?: string
  sourceHref?: string
  visual?: { src: string; alt: string }
  visualMode?: 'wide' | 'portrait' | 'product'
  featured?: boolean
}

const spireVaultSiteUrl = 'https://spirevault.app'
const spireVaultAppUrl = 'https://app.spirevault.app'
const spireVaultGithubUrl = 'https://github.com/c3rooks/SpireVault'
const spireVaultSecurityUrl = `${spireVaultGithubUrl}/blob/main/SECURITY.md`

const spireVaultBadges = [
  'Open Source',
  'Steam OpenID',
  'Cloudflare Worker',
  'macOS + Web',
  'AI Run Coach',
  'Local-first',
  'Privacy-first',
]

const showcases: Showcase[] = [
  {
    title: 'Spire Vault',
    subtitle: 'Open-source Slay the Spire 2 companion, co-op finder, and AI run coach',
    description:
      'A privacy-first companion app that helps STS2 players find co-op partners, track run history locally, and get live in-game coaching. Now serving a growing public community, with an AI Run Coach (Beta) and a custom decision model in development.',
    badges: spireVaultBadges,
    proof: [
      '50+ players signed up',
      'Live co-op feed',
      'Run Coach AI (Beta)',
      'Custom model in R&D',
      'Native macOS + web',
      'MIT licensed open source',
    ],
    caseStudyHref: spireVaultRoute,
    caseStudyLabel: 'Read case study',
    appHref: spireVaultSiteUrl,
    appLabel: 'Open app',
    sourceHref: spireVaultGithubUrl,
    visual: {
      src: '/showcases/spire-vault/web-overview.jpg',
      alt: 'Spire Vault dashboard showing win rate, run history, streaks, and per-character stats',
    },
    visualMode: 'wide',
    featured: true,
  },
  {
    title: 'StringHands / HygroMount',
    subtitle: 'Physical product launch with software-builder discipline',
    description:
      'Took a physical product from research and brand through manufacturing, Amazon launch, customer feedback, and a working iteration loop.',
    badges: ['Founder work', 'Amazon launch', 'Brand + web', 'Manufacturing', 'Customer feedback'],
    proof: ['Live on Amazon', '4.7-star product rating', 'Professional artist endorsement', 'V2 feedback loop'],
    caseStudyHref: stringHandsRoute,
    caseStudyLabel: 'Read case study',
    appHref: hygroMountUrl,
    appLabel: 'View product',
    visual: {
      src: '/project-images/hygromount.jpg',
      alt: 'HygroMount guitar wall mount product photography from StringHands',
    },
    visualMode: 'product',
  },
  {
    title: 'Ascension Companion',
    subtitle: 'Native iOS product with StoreKit, Vision, and local-first utility',
    description:
      'Built a polished mobile companion app with deck workflows, OCR-assisted map scanning, StoreKit purchase states, widgets, and shareable screens.',
    badges: ['SwiftUI', 'StoreKit 2', 'Vision', 'WidgetKit', 'Local-first'],
    proof: ['Native iOS app', 'Video demo', 'Modern Apple APIs', 'Product UI states'],
    caseStudyHref: '#product',
    caseStudyLabel: 'View build',
    sourceHref: 'https://github.com/c3rooks/Ascension-Companion',
    visual: {
      src: '/ascension/deck-builder.jpg',
      alt: 'Ascension Companion iOS deck builder screenshot',
    },
    visualMode: 'portrait',
  },
]

const productHighlights = [
  'SwiftUI companion app for run tracking, card lookup, relic lookup, and deck context',
  'StoreKit 2 purchase path with loading, success, restore, and error states',
  'Vision framework scanner using OCR and contour detection for map recognition',
  'WidgetKit, local persistence, shareable deck rendering, and polished mobile UI',
]

const projects = [
  {
    title: 'Kalshi OpenClaw Bot',
    stack: 'TypeScript / Node.js / Express / SQLite / Vitest',
    summary:
      'Trading automation product with market intelligence scoring, hard risk gates, Telegram controls, a local dashboard, and dry-run/live execution controls.',
    href: 'https://github.com/c3rooks/Kalshi-OpenClaw-Bot',
    image: '/project-images/kalshi-case.png',
    accent: 'blue',
  },
  {
    title: 'Songbook API',
    stack: '.NET Core / MongoDB / REST APIs',
    summary:
      'API for collecting and managing guitar tabs, including song endpoints, tab lookup, and a product direction that connects music libraries to learning workflows.',
    href: 'https://github.com/c3rooks/SongbookAPI',
    image: '/project-images/songbook-case.png',
    accent: 'green',
  },
  {
    title: 'Amazon Review Generator',
    stack: 'ASP.NET Core / C# / Tests / Web App',
    summary:
      'Application for generating formatted Amazon product review text from training data, organized as API, test, and web application projects.',
    href: 'https://github.com/c3rooks/Amazon-Review-Generator',
    image: '/project-images/amazon-case.png',
    accent: 'red',
  },
  {
    title: 'Traffic Statistics',
    stack: '.NET / TCP / UDP / Charting',
    summary:
      'Network monitoring and relay utility for TCP/UDP traffic, including traffic visualization and protocol switching work.',
    href: 'https://github.com/c3rooks/TrafficStatistics',
    image: '/project-images/traffic-case.png',
    accent: 'cyan',
  },
]

const experience = [
  {
    org: 'UPMC',
    role: 'Senior Software Engineer',
    dates: 'Jan 2014 - Present',
    details:
      'Built C# applications, service-based components, encryption utilities, print/reporting automation, subrogation reporting, and monitoring integrations for healthcare workflows.',
  },
  {
    org: 'Independent Consulting',
    role: 'Senior Software Engineer / Systems Architect',
    dates: '2019 - 2025',
    details:
      'Delivered commercial software, API-driven products, websites, CI/CD improvements, healthcare interoperability workflows, partner onboarding support, and Python automation for Robert Bosch, H&R Block, NetHealth, and Pratt & Whitney.',
  },
  {
    org: 'ExpertChoice',
    role: 'Senior Software Engineer & Technical Lead',
    dates: 'Apr 2019 - Dec 2022',
    details:
      'Led SaaS platform work for Comparion and Riskion using .NET Core and SQL Server, managed a small team, built REST APIs, and improved Azure DevOps deployments.',
  },
  {
    org: 'StringHands LLC',
    role: 'Founder, Commercial Product Operator',
    dates: 'May 2025 - Present',
    details:
      'Built the brand, ran surveys, managed a small team, coordinated China manufacturing, and launched the HygroMount product on Amazon.',
  },
]

const skills = [
  'C#',
  'Java',
  '.NET Core',
  'SQL Server',
  'REST',
  'GraphQL',
  'FHIR',
  'Azure',
  'AWS',
  'CI/CD',
  'TypeScript',
  'React',
  'SwiftUI',
  'StoreKit 2',
  'Vision',
  'Python',
  'MongoDB',
  'PostgreSQL',
  'AI Integration',
  'LLM / Applied ML',
  'Cloudflare Workers',
  'New Relic',
  'SonarQube',
]

const resumeSkillGroups = [
  {
    label: 'Languages',
    value: 'C#, Java, Python, JavaScript, TypeScript, Swift, SQL',
  },
  {
    label: 'Backend & APIs',
    value: '.NET, .NET Core, ASP.NET, REST, GraphQL, FHIR, worker services, partner integrations',
  },
  {
    label: 'Frontend & Product',
    value: 'React, Vue.js, SwiftUI, browser extensions, desktop apps, UI/UX workflows',
  },
  {
    label: 'Architecture',
    value: 'Distributed systems, microservices, event-driven design, legacy modernization, system design',
  },
  {
    label: 'Cloud / DevOps',
    value: 'Azure, AWS, GCP, Cloudflare Workers, Docker, Kubernetes, Azure DevOps, CI/CD',
  },
  {
    label: 'Data, Security & Observability',
    value: 'SQL Server, PostgreSQL, MongoDB, Oracle, SHA-256, secrets management, New Relic, SonarQube',
  },
]

const resumeExperience = [
  {
    org: 'UPMC',
    location: 'Pittsburgh, PA',
    role: 'Senior Software Engineer',
    dates: 'Jan 2014 - Present',
    bullets: [
      'Built C# applications replacing high-volume manual workflows in claims processing and reporting.',
      'Delivered service-based components to modernize legacy systems and support safer releases.',
      'Engineered solutions supporting 200K+ weekly EOB mail pieces, including validation, transformation, and downstream routing.',
      'Integrated Quadient print/report automation with extractor logic for formatting, validation, and routing.',
      'Created an SHA-256 encryption utility packaged as an internal NuGet package and deployed to Azure.',
      'Implemented New Relic monitoring and Delinea Secret Server integration for improved operational controls.',
    ],
  },
  {
    org: 'Independent Consulting',
    location: 'Remote',
    role: 'Senior Software Engineer / Systems Architect',
    dates: '2019 - 2025',
    bullets: [
      'Designed and delivered API-driven distributed systems, backend services, automation tools, and cloud-connected applications for enterprise clients.',
      'Supported client work involving Robert Bosch LLC, H&R Block, Net Health, and Pratt & Whitney across integration, reporting, and production environments.',
      'Built REST and GraphQL APIs supporting scalable front-end and backend integration across enterprise workflows.',
      'Improved delivery speed and release confidence through CI/CD optimization, source control discipline, and code quality automation.',
      'Built integration tooling for healthcare interoperability workflows including FHIR-oriented service design and partner onboarding.',
    ],
  },
  {
    org: 'ExpertChoice',
    location: 'Arlington, VA',
    role: 'Senior Software Engineer & Technical Lead',
    dates: 'Apr 2019 - Dec 2022',
    bullets: [
      'Led SaaS platform development using .NET Core, C#, SQL Server, REST APIs, Azure, and AWS with a focus on performance and reliability.',
      'Managed and mentored a team of 4 developers and coordinated with front-end contributors to deliver predictable API and UI integration.',
      'Integrated SonarQube and static analysis into CI/CD pipelines to improve code quality, security visibility, and release discipline.',
    ],
  },
  {
    org: 'GeistHoldings',
    location: 'Indianapolis, IN',
    role: 'Software Engineer',
    dates: 'Jul 2019 - Nov 2019',
    bullets: [
      'Developed C# analytics processing tools and REST APIs supporting financial data workflows and reporting automation.',
      'Built dashboard integration and migrated Excel-based datasets into SQL Server to improve integrity and reporting consistency.',
    ],
  },
  {
    org: 'KIT Solutions',
    location: 'Pittsburgh, PA',
    role: 'Database Engineer',
    dates: 'Nov 2013 - Feb 2014',
    bullets: [
      'Built C# workflow automation tools and optimized SQL stored procedures supporting compliance reporting and internal business processes.',
    ],
  },
]

const resumeProjects = [
  'SpireVault: Live, open-source Slay the Spire companion with web, desktop, cloud, and overlay workflows — SwiftUI/macOS app, TypeScript Cloudflare Worker, KV-backed presence/invites, and Steam OpenID. Reached 12 live users and 1,000+ GitHub clones within 14 days.',
  'Ascension Companion: Swift/SwiftUI iOS companion app published on the App Store, using StoreKit 2, Vision, and WidgetKit.',
  'SongbookAPI: .NET Core REST API for guitar tab and song-management workflows with planned Spotify integration.',
  'Kalshi OpenClaw Bot: TypeScript automated trading bot with market intelligence scoring, risk-gated execution, Telegram controls, and a real-time dashboard.',
  'chromeGPT: Chrome extension integrating GPT functionality into browser workflows using HTML, CSS, JavaScript, and Vue.js.',
  'TrafficStatistics: .NET network traffic monitoring and relay tool handling TCP/UDP traffic with visualization.',
]

type AppRoute = {
  path: string
  hash: string
}

function getCurrentRoute(): AppRoute {
  if (typeof window === 'undefined') {
    return { path: homeRoute, hash: '#top' }
  }

  return {
    path: normalizePath(window.location.pathname || homeRoute),
    hash: window.location.hash || '#top',
  }
}

function normalizePath(path: string) {
  if (path.length > 1 && path.endsWith('/')) {
    return path.slice(0, -1)
  }

  return path || homeRoute
}

function normalizeRouteTarget(target: string) {
  if (target.startsWith('#')) {
    return `${homeRoute}${target}`
  }

  return target
}

function getRoutePath(target: string) {
  return normalizePath(normalizeRouteTarget(target).split('#')[0] || homeRoute)
}

function getRouteHash(target: string) {
  const normalized = normalizeRouteTarget(target)
  const hashIndex = normalized.indexOf('#')

  return hashIndex >= 0 ? normalized.slice(hashIndex) : '#top'
}

function setMetaTag(selector: string, attribute: 'name' | 'property', key: string, content: string) {
  if (typeof document === 'undefined') {
    return
  }

  let element = document.head.querySelector<HTMLMetaElement>(selector)

  if (!element) {
    element = document.createElement('meta')
    element.setAttribute(attribute, key)
    document.head.appendChild(element)
  }

  element.setAttribute('content', content)
}

function setCanonical(href: string) {
  if (typeof document === 'undefined') {
    return
  }

  let link = document.head.querySelector<HTMLLinkElement>("link[rel='canonical']")

  if (!link) {
    link = document.createElement('link')
    link.setAttribute('rel', 'canonical')
    document.head.appendChild(link)
  }

  link.setAttribute('href', href)
}

const gameAssetSources = {
  ship: '/game-assets/ship.svg',
  signal: '/game-assets/signal.svg',
  chest: '/game-assets/chest.svg',
  debugger: '/game-assets/debugger.svg',
  sevWell: '/game-assets/sev-well.svg',
  brief: '/game-assets/brief.svg',
  api: '/game-assets/api.svg',
  ux: '/game-assets/ux.svg',
  cloud: '/game-assets/cloud.svg',
  qa: '/game-assets/qa.svg',
  auth: '/game-assets/auth.svg',
  data: '/game-assets/data.svg',
  mobile: '/game-assets/mobile.svg',
  docs: '/game-assets/docs.svg',
  launch: '/game-assets/launch.svg',
  drift: '/game-assets/drift.svg',
  handoff: '/game-assets/handoff.svg',
  legacy: '/game-assets/legacy.svg',
  goal: '/game-assets/goal.svg',
} as const

type GameAssetName = keyof typeof gameAssetSources
type GameTheme = 'dark' | 'light'

type GameNode = {
  label: string
  x: number
  y: number
  collected: boolean
  asset: Exclude<GameAssetName, 'ship' | 'signal' | 'chest' | 'debugger' | 'sevWell' | 'drift' | 'handoff' | 'legacy' | 'goal'>
}

type GameBlocker = {
  label: string
  x: number
  y: number
  radius: number
  amplitude: number
  phase: number
  speed: number
  asset: Extract<GameAssetName, 'drift' | 'handoff' | 'legacy'>
}

type GamePoint = {
  x: number
  y: number
}

type IncidentWell = {
  x: number
  y: number
  nextSurge: number
  surging: boolean
  surgeEnd: number
}

type GameMap = {
  nodes: GameNode[]
  blockers: GameBlocker[]
  chests: Chest[]
  bugs: Bug[]
  incidentWells: IncidentWell[]
  start: GamePoint
  goal: GamePoint
  curveA: GamePoint
  curveB: GamePoint
}

type GamePhase = 'normal' | 'boss' | 'armed'

type Chest = {
  x: number
  y: number
  collected: boolean
}

type Projectile = {
  x: number
  y: number
  dx: number
  dy: number
  born: number
}

type Bug = {
  x: number
  y: number
  angle: number
  speed: number
  alive: boolean
  nextTurn: number
  deathTime: number
}

type BossState = {
  x: number
  y: number
  hp: number
  maxHp: number
  defeated: boolean
  weaponChestCollected: boolean
  weaponChest: { x: number; y: number } | null
  wigglePhase: number
  advanceQueued?: boolean
}

type ActivePowerUp = {
  type: 'speed' | 'shield' | 'pair'
  expiresAt: number
}

type BossRewardType = 'health' | 'speed' | 'damage'
type BossReward = {
  type: BossRewardType
  label: string
  desc: string
  icon: string
}

type SavedGameRun = {
  id: string
  savedAt: string
  score: number
  level: number
  lives: number
  collected: number
  total: number
  blockers: number
  difficulty: string
  status: string
}

const gameHistoryKey = 'corey-crooks-release-run-history'
const maxSavedGameRuns = 12

const gameSignals: Array<{ label: string; asset: GameNode['asset'] }> = [
  { label: 'Brief', asset: 'brief' },
  { label: 'API', asset: 'api' },
  { label: 'UX', asset: 'ux' },
  { label: 'Cloud', asset: 'cloud' },
  { label: 'QA', asset: 'qa' },
  { label: 'Auth', asset: 'auth' },
  { label: 'Data', asset: 'data' },
  { label: 'Mobile', asset: 'mobile' },
  { label: 'Docs', asset: 'docs' },
  { label: 'Launch', asset: 'launch' },
  { label: 'React', asset: 'ux' },
  { label: 'SwiftUI', asset: 'mobile' },
  { label: 'GraphQL', asset: 'api' },
  { label: 'FHIR', asset: 'api' },
  { label: 'SQL', asset: 'data' },
  { label: 'CI/CD', asset: 'launch' },
  { label: 'Azure', asset: 'cloud' },
  { label: 'DevOps', asset: 'launch' },
  { label: 'Tests', asset: 'qa' },
  { label: 'Monitoring', asset: 'cloud' },
]
const blockerAssets: GameBlocker['asset'][] = ['drift', 'handoff', 'legacy']
const blockerLabels = [
  'Scope Drift',
  'Legacy Drag',
  'Bad Merge',
  'Blocked Deploy',
  'Review Loop',
  'Missing Context',
  'Late Change',
  'Risk Spike',
  'QA Rework',
]

function createSeededRandom(seed: number) {
  let value = seed

  return () => {
    value += 0x6d2b79f5
    let next = value
    next = Math.imul(next ^ (next >>> 15), next | 1)
    next ^= next + Math.imul(next ^ (next >>> 7), next | 61)
    return ((next ^ (next >>> 14)) >>> 0) / 4294967296
  }
}

function readSavedGameRuns(): SavedGameRun[] {
  if (typeof window === 'undefined') {
    return []
  }

  try {
    const storedRuns = window.localStorage.getItem(gameHistoryKey)

    if (!storedRuns) {
      return []
    }

    const parsedRuns = JSON.parse(storedRuns)

    if (!Array.isArray(parsedRuns)) {
      return []
    }

    return parsedRuns
      .filter((run): run is SavedGameRun => {
        if (!run || typeof run !== 'object') {
          return false
        }

        const candidate = run as Partial<SavedGameRun>
        return (
          typeof candidate.id === 'string' &&
          typeof candidate.savedAt === 'string' &&
          typeof candidate.score === 'number' &&
          typeof candidate.level === 'number' &&
          typeof candidate.lives === 'number' &&
          typeof candidate.collected === 'number' &&
          typeof candidate.total === 'number' &&
          typeof candidate.blockers === 'number' &&
          typeof candidate.difficulty === 'string' &&
          typeof candidate.status === 'string'
        )
      })
      .slice(0, maxSavedGameRuns)
  } catch {
    return []
  }
}

function writeSavedGameRuns(runs: SavedGameRun[]) {
  if (typeof window === 'undefined') {
    return
  }

  try {
    window.localStorage.setItem(gameHistoryKey, JSON.stringify(runs.slice(0, maxSavedGameRuns)))
  } catch {
    // Storage can be unavailable in private or locked-down browser contexts.
  }
}

function formatSavedRunTime(savedAt: string) {
  const date = new Date(savedAt)

  if (Number.isNaN(date.getTime())) {
    return 'Saved run'
  }

  return new Intl.DateTimeFormat(undefined, {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date)
}

function createGameMap(level: number, runSeed: number) {
  const random = createSeededRandom(runSeed + 1937 + level * 7919)
  const difficulty = 1 + (level - 1) * 0.05
  const nodeCount = Math.min(4 + Math.floor(random() * 3) + Math.floor((level - 1) / 4), 7)
  const blockerCount = Math.min(2 + Math.floor(random() * 3) + Math.floor(level / 4), 4)
  const signalPool = [...gameSignals]
  const nodes: GameNode[] = []
  const blockers: GameBlocker[] = []
  const clampPosition = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value))
  const clampPoint = ({ x, y }: GamePoint) => ({
    x: clampPosition(x, 0.08, 0.92),
    y: clampPosition(y, 0.14, 0.86),
  })
  const lanes = [
    { x: 0.5, y: 0.16 },
    { x: 0.5, y: 0.84 },
    { x: 0.15, y: 0.78 },
    { x: 0.16, y: 0.24 },
    { x: 0.85, y: 0.24 },
    { x: 0.86, y: 0.76 },
    { x: 0.12, y: 0.5 },
    { x: 0.88, y: 0.5 },
  ]
  const selectedGoalLane = lanes[Math.floor(random() * lanes.length)]
  const oppositeLanes = lanes.filter((lane) => Math.hypot(lane.x - selectedGoalLane.x, lane.y - selectedGoalLane.y) > 0.54)
  const selectedStartLane = oppositeLanes[Math.floor(random() * oppositeLanes.length)] ?? lanes[(lanes.indexOf(selectedGoalLane) + 4) % lanes.length]
  const start = clampPoint({
    x: selectedStartLane.x + (random() - 0.5) * 0.08,
    y: selectedStartLane.y + (random() - 0.5) * 0.08,
  })
  const goal = clampPoint({
    x: selectedGoalLane.x + (random() - 0.5) * 0.08,
    y: selectedGoalLane.y + (random() - 0.5) * 0.08,
  })
  const dx = goal.x - start.x
  const dy = goal.y - start.y
  const perpendicular = { x: -dy, y: dx }
  const pathOffset = (random() > 0.5 ? 1 : -1) * (0.16 + random() * 0.12)
  const curveA = clampPoint({
    x: start.x + dx * 0.34 + perpendicular.x * pathOffset,
    y: start.y + dy * 0.34 + perpendicular.y * pathOffset,
  })
  const curveB = clampPoint({
    x: start.x + dx * 0.68 - perpendicular.x * pathOffset * (0.7 + random() * 0.45),
    y: start.y + dy * 0.68 - perpendicular.y * pathOffset * (0.7 + random() * 0.45),
  })
  const occupied: Array<{ x: number; y: number; radiusX: number; radiusY: number }> = [
    { ...start, radiusX: 0.08, radiusY: 0.1 },
    { ...goal, radiusX: 0.16, radiusY: 0.2 },
  ]

  const createSlots = (minX: number, maxX: number, minY: number, maxY: number) => {
    const columns = 3
    const rows = 4
    const slots: GamePoint[] = []

    for (let column = 0; column < columns; column += 1) {
      for (let row = 0; row < rows; row += 1) {
        slots.push({
          x: minX + ((column + 0.5) / columns) * (maxX - minX),
          y: minY + ((row + 0.5) / rows) * (maxY - minY),
        })
      }
    }

    for (let index = slots.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(random() * (index + 1))
      const slot = slots[index]
      slots[index] = slots[swapIndex]
      slots[swapIndex] = slot
    }

    return slots
  }

  const hasRoom = (position: GamePoint, radiusX: number, radiusY: number) =>
    occupied.every(
      (item) =>
        Math.abs(position.x - item.x) > radiusX + item.radiusX ||
        Math.abs(position.y - item.y) > radiusY + item.radiusY,
    )

  const scorePosition = (position: GamePoint, radiusX: number, radiusY: number) =>
    occupied.reduce((nearest, item) => {
      const distance = Math.hypot(
        (position.x - item.x) / (radiusX + item.radiusX),
        (position.y - item.y) / (radiusY + item.radiusY),
      )
      return Math.min(nearest, distance)
    }, Number.POSITIVE_INFINITY)

  const placeItem = (minX: number, maxX: number, minY: number, maxY: number, radiusX: number, radiusY: number) => {
    const candidates = [
      ...createSlots(minX, maxX, minY, maxY).map((slot) => ({
        x: clampPosition(slot.x + (random() - 0.5) * 0.035, minX, maxX),
        y: clampPosition(slot.y + (random() - 0.5) * 0.045, minY, maxY),
      })),
    ]

    for (let attempt = 0; attempt < 80; attempt += 1) {
      candidates.push({
        x: minX + random() * (maxX - minX),
        y: minY + random() * (maxY - minY),
      })
    }

    let bestPosition = candidates[0]
    let bestScore = Number.NEGATIVE_INFINITY

    for (const position of candidates) {
      if (hasRoom(position, radiusX, radiusY)) {
        occupied.push({ ...position, radiusX, radiusY })
        return position
      }

      const positionScore = scorePosition(position, radiusX, radiusY)

      if (positionScore > bestScore) {
        bestScore = positionScore
        bestPosition = position
      }
    }

    occupied.push({ ...bestPosition, radiusX, radiusY })
    return bestPosition
  }

  for (let index = signalPool.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(random() * (index + 1))
    const currentSignal = signalPool[index]
    signalPool[index] = signalPool[swapIndex]
    signalPool[swapIndex] = currentSignal
  }

  for (let index = 0; index < nodeCount; index += 1) {
    const signal = signalPool[index % signalPool.length]
    const position = placeItem(0.16, 0.84, 0.18, 0.82, 0.1, 0.105)

    nodes.push({
      label: signal.label,
      x: position.x,
      y: position.y,
      collected: false,
      asset: signal.asset,
    })
  }

  for (let index = 0; index < blockerCount; index += 1) {
    const asset = blockerAssets[Math.floor(random() * blockerAssets.length)]
    const amplitude = 0.022 + random() * 0.032
    const position = placeItem(0.16, 0.84, 0.18, 0.82, 0.12, 0.12 + amplitude)

    blockers.push({
      label: blockerLabels[Math.floor(random() * blockerLabels.length)],
      x: position.x,
      y: position.y,
      radius: (18 + random() * 6) * Math.min(difficulty, 1.45),
      amplitude,
      phase: random() * Math.PI * 2,
      speed: (0.95 + random() * 1.35) * difficulty,
      asset,
    })
  }

  const chests: Chest[] = []
  if (random() < 0.55) {
    const chestPos = placeItem(0.16, 0.84, 0.18, 0.82, 0.1, 0.1)
    chests.push({
      x: chestPos.x,
      y: chestPos.y,
      collected: false,
    })
  }

  const mapBugs: Bug[] = []
  if (level > 5) {
    const bugCount = Math.min(3 + Math.floor((level - 5) / 2), 6)
    for (let i = 0; i < bugCount; i += 1) {
      const bugPos = placeItem(0.12, 0.88, 0.14, 0.86, 0.08, 0.08)
      mapBugs.push({
        x: bugPos.x,
        y: bugPos.y,
        angle: random() * Math.PI * 2,
        speed: 40 + random() * 35,
        alive: true,
        nextTurn: 1 + random() * 2,
        deathTime: 0,
      })
    }
  }

  const incidentWells: IncidentWell[] = []
  if (level > 5) {
    const postBossTier = level - 6
    const baseCount = 1 + Math.floor(postBossTier / 2)
    const extra = random() < 0.28 + postBossTier * 0.04 ? 1 : 0
    const wellCount = Math.min(baseCount + extra, 7)
    for (let i = 0; i < wellCount; i += 1) {
      const wPos = placeItem(0.14, 0.86, 0.16, 0.84, 0.11, 0.11)
      incidentWells.push({ x: wPos.x, y: wPos.y, nextSurge: 1 + random() * 4, surging: false, surgeEnd: 0 })
    }
  }

  return { nodes, blockers, chests, bugs: mapBugs, incidentWells, start, goal, curveA, curveB }
}

function BuildRunGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [runId, setRunId] = useState(0)
  const [gameTheme, setGameTheme] = useState<GameTheme>('dark')
  const gameThemeRef = useRef<GameTheme>('dark')
  const [savedRuns, setSavedRuns] = useState<SavedGameRun[]>(readSavedGameRuns)
  const [historyOpen, setHistoryOpen] = useState(false)
  const [saveNotice, setSaveNotice] = useState('')
  const [hud, setHud] = useState({
    level: 1,
    lives: 3,
    score: 0,
    collected: 0,
    total: 0,
    blockers: 0,
    difficulty: '1.00',
    status: 'Ready',
    message: 'Collect skills, avoid blockers, ship the map.',
    phase: 'normal' as GamePhase,
    canShoot: false,
    powerUp: null as string | null,
    powerUpSeconds: 0,
    bossHp: 0,
    bossMaxHp: 0,
    bugsAlive: 0,
    sevWells: 0,
  })

  useEffect(() => {
    gameThemeRef.current = gameTheme
  }, [gameTheme])

  useEffect(() => {
    if (!historyOpen) {
      return undefined
    }

    const closeHistory = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setHistoryOpen(false)
      }
    }

    window.addEventListener('keydown', closeHistory)
    return () => window.removeEventListener('keydown', closeHistory)
  }, [historyOpen])

  useEffect(() => {
    const canvas = canvasRef.current

    if (!canvas) {
      return undefined
    }

    const context = canvas.getContext('2d')

    if (!context) {
      return undefined
    }

    const assets = Object.entries(gameAssetSources).reduce(
      (loadedAssets, [name, src]) => {
        const assetName = name as GameAssetName
        const image = new Image()
        image.decoding = 'async'
        image.src = src
        loadedAssets[assetName] = image
        return loadedAssets
      },
      {} as Record<GameAssetName, HTMLImageElement>,
    )
    const keys = new Set<string>()
    const pointer = { active: false, x: 0, y: 0 }
    const player = { x: 56, y: 180, angle: 0 }
    const runSeed = Math.floor(Math.random() * 1_000_000_000) + runId * 10_007
    let level = 1
    let currentMap: GameMap = createGameMap(level, runSeed)
    let { nodes, blockers } = currentMap
    let chests: Chest[] = currentMap.chests
    let bugs: Bug[] = currentMap.bugs
    let incidentWells: IncidentWell[] = currentMap.incidentWells
    let width = 0
    let height = 0
    let score = 0
    let lives = 3
    let hits = 0
    let initialized = false
    let hasStarted = false
    let gameOver = false
    let animationFrame = 0
    let lastTime = performance.now()
    let lastHudSync = 0
    let lastHit = 0
    let lastGoalNudge = 0

    let phase: GamePhase = 'normal'
    let canShoot = false
    let projectiles: Projectile[] = []
    let activePowerUp: ActivePowerUp | null = null
    let shieldHits = 0
    let lastFireTime = 0
    let buddyAngle = 0
    let buddyLastFire = 0
    let boss: BossState | null = null
    let stickyMessage: string | null = null
    let stickyMessageExpiry = 0
    let debuggerShootHintExpiry = 0
    let bossRewardPending = false
    let bossRewardHoveredIndex = -1
    let bonusMaxLives = 0
    let bonusSpeedMultiplier = 1
    let bonusDamage = 0

    const bossRewards: BossReward[] = [
      { type: 'health', label: 'High Availability', desc: '+2 max stability (lives)', icon: '♥' },
      { type: 'speed', label: 'CI/CD Pipeline', desc: 'Permanent 30% speed boost', icon: '⚡' },
      { type: 'damage', label: 'Code Review', desc: 'Debugger deals 2× damage', icon: '🎯' },
    ]

    const normalizeKey = (event: KeyboardEvent) => {
      if (event.code === 'Space') {
        return 'space'
      }

      return event.key.toLowerCase()
    }

    const syncHud = (message?: string) => {
      const collected = nodes.filter((node) => node.collected).length
      const isBoss = phase === 'boss'
      const status = gameOver
        ? 'Game over'
        : isBoss
          ? 'Boss fight'
          : hits > 0
            ? 'Recovering'
            : collected > 0
              ? 'Building'
              : 'Ready'

      const now = performance.now()
      const powerUpSeconds = activePowerUp && activePowerUp.expiresAt > now
        ? Math.ceil((activePowerUp.expiresAt - now) / 1000)
        : 0

      if (message) {
        stickyMessage = message
        stickyMessageExpiry = now + 2200
      }

      const activeMessage = stickyMessage && now < stickyMessageExpiry
        ? stickyMessage
        : (gameOver
            ? 'No stability left. Restart the run to generate a fresh map.'
            : isBoss
              ? (canShoot ? 'Shoot the boss! Right-click or F to fire.' : 'Grab the Debugger to fight back!')
              : canShoot
                ? 'Collect skills, shoot bugs, avoid blockers, ship the map.'
                : 'Collect skills, avoid blockers, ship the map.')

      setHud({
        level,
        lives,
        score,
        collected,
        total: nodes.length,
        blockers: blockers.length,
        difficulty: (1 + (level - 1) * 0.05).toFixed(2),
        status,
        message: activeMessage,
        phase,
        canShoot,
        powerUp: activePowerUp && powerUpSeconds > 0 ? activePowerUp.type : null,
        powerUpSeconds,
        bossHp: boss ? boss.hp : 0,
        bossMaxHp: boss ? boss.maxHp : 0,
        bugsAlive: bugs.filter((b) => b.alive).length,
        sevWells: incidentWells.length,
      })
    }

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect()
      const nextWidth = Math.max(320, rect.width)
      const nextHeight = Math.max(280, rect.height)
      const scale = Math.min(window.devicePixelRatio || 1, 2)

      if (nextWidth === width && nextHeight === height && canvas.width === Math.round(nextWidth * scale)) {
        return
      }

      width = nextWidth
      height = nextHeight
      canvas.width = Math.round(width * scale)
      canvas.height = Math.round(height * scale)
      context.setTransform(scale, 0, 0, scale, 0, 0)

      if (!initialized) {
        player.x = currentMap.start.x * width
        player.y = currentMap.start.y * height
        initialized = true
      } else {
        player.x = Math.min(Math.max(player.x, 44), width - 44)
        player.y = Math.min(Math.max(player.y, 44), height - 44)
      }
    }

    const resetPlayer = () => {
      player.x = currentMap.start.x * width
      player.y = currentMap.start.y * height
      player.angle = 0
      pointer.active = false
      hasStarted = false
      hits = 0
      projectiles = []
      debuggerShootHintExpiry = 0
    }

    const getPhase = (lvl: number): GamePhase => {
      if (lvl === 5) return 'boss'
      if (lvl > 5) return 'armed'
      return 'normal'
    }

    const createBoss = (): BossState => ({
      x: 0.5 * (width || 600),
      y: 0.3 * (height || 400),
      hp: 8,
      maxHp: 8,
      defeated: false,
      weaponChestCollected: false,
      weaponChest: null,
      wigglePhase: 0,
    })

    const startNextMap = () => {
      const shippedMap = level
      level += 1
      phase = getPhase(level)

      if (phase === 'boss') {
        currentMap = createGameMap(level, runSeed)
        nodes = []
        blockers = []
        chests = []
        bugs = []
        incidentWells = []
        boss = createBoss()
        boss.weaponChest = {
          x: width ? width * 0.15 : 90,
          y: height ? height * 0.8 : 320,
        }
        resetPlayer()
        syncHud(`Map ${shippedMap} shipped. BOSS FIGHT! Grab the Debugger to fight back!`)
        return
      }

      currentMap = createGameMap(level, runSeed)
      nodes = currentMap.nodes
      blockers = currentMap.blockers
      chests = currentMap.chests
      bugs = currentMap.bugs
      incidentWells = currentMap.incidentWells
      boss = null
      score += 500 + Math.max(0, 160 - hits * 30)
      resetPlayer()

      const bugMsg = phase === 'armed' && bugs.length > 0 ? ` ${bugs.length} bugs to squash.` : ''
      syncHud(
        `Map ${shippedMap} shipped. Map ${level} is ${(1 + (level - 1) * 0.05).toFixed(2)}x difficulty with ${nodes.length} skills and ${blockers.length} blockers.${bugMsg}`,
      )
    }

    const drawAsset = (assetName: GameAssetName, x: number, y: number, size: number, rotation = 0) => {
      const image = assets[assetName]

      if (!image.complete) {
        return false
      }

      context.save()

      try {
        context.translate(x, y)
        context.rotate(rotation)
        context.drawImage(image, -size / 2, -size / 2, size, size)
        return true
      } catch {
        return false
      } finally {
        context.restore()
      }
    }

    const drawLabel = (label: string, x: number, y: number, color: string, background: string) => {
      const displayLabel = label.length > 11 ? `${label.slice(0, 10)}...` : label

      context.font = '900 12px Inter, system-ui, sans-serif'
      const labelWidth = Math.ceil(context.measureText(displayLabel).width)
      const boxWidth = Math.min(labelWidth + 12, 92)
      const boxX = Math.min(Math.max(x - boxWidth / 2, 6), width - boxWidth - 6)
      const boxY = Math.min(Math.max(y - 15, 8), height - 25)

      context.fillStyle = background
      context.fillRect(boxX, boxY, boxWidth, 19)
      context.fillStyle = color
      context.fillText(displayLabel, boxX + 6, boxY + 13)
    }

    const getGamePalette = () => {
      const isDarkGame = gameThemeRef.current === 'dark'

      return {
        canvas: isDarkGame ? '#070b12' : '#f8fbff',
        grid: isDarkGame ? 'rgba(255, 255, 255, 0.055)' : 'rgba(17, 19, 24, 0.06)',
        path: isDarkGame ? 'rgba(185, 220, 255, 0.34)' : 'rgba(0, 122, 255, 0.24)',
        text: isDarkGame ? '#c7d5e6' : '#4f5b67',
        goalFill: isDarkGame ? 'rgba(0, 122, 255, 0.12)' : 'rgba(0, 122, 255, 0.08)',
        goalStroke: isDarkGame ? 'rgba(104, 183, 255, 0.42)' : 'rgba(0, 122, 255, 0.28)',
        nodeHalo: isDarkGame ? 'rgba(0, 122, 255, 0.22)' : 'rgba(0, 122, 255, 0.14)',
        nodeCollectedHalo: isDarkGame ? 'rgba(185, 220, 255, 0.2)' : 'rgba(185, 220, 255, 0.18)',
        nodeLabel: isDarkGame ? '#ffffff' : '#1a2233',
        nodeCollectedLabel: isDarkGame ? '#8cc8ff' : '#0067d6',
        nodeLabelBg: isDarkGame ? 'rgba(7, 11, 18, 0.92)' : 'rgba(255, 255, 255, 0.88)',
        nodeCollectedLabelBg: isDarkGame ? 'rgba(0, 122, 255, 0.22)' : 'rgba(185, 220, 255, 0.32)',
        blockerHalo: isDarkGame ? 'rgba(217, 45, 32, 0.18)' : 'rgba(217, 45, 32, 0.12)',
        blockerLabel: isDarkGame ? '#ffffff' : '#5a1a1a',
        blockerLabelBg: isDarkGame ? 'rgba(55, 14, 12, 0.92)' : 'rgba(255, 241, 240, 0.9)',
        fallbackFill: isDarkGame ? 'rgba(255, 255, 255, 0.06)' : 'rgba(255, 255, 255, 0.08)',
        gameOverFill: isDarkGame ? 'rgba(7, 11, 18, 0.88)' : 'rgba(248, 251, 255, 0.88)',
        gameOverTitle: isDarkGame ? '#f8fbff' : '#111318',
      }
    }

    let framePalette = getGamePalette()

    const drawGrid = () => {
      framePalette = getGamePalette()
      const p = framePalette

      context.fillStyle = p.canvas
      context.fillRect(0, 0, width, height)

      context.beginPath()
      for (let x = 0; x < width; x += 32) {
        context.moveTo(x, 0)
        context.lineTo(x, height)
      }
      for (let y = 0; y < height; y += 32) {
        context.moveTo(0, y)
        context.lineTo(width, y)
      }
      context.strokeStyle = p.grid
      context.lineWidth = 1
      context.stroke()

      context.strokeStyle = p.path
      context.setLineDash([10, 14])
      context.beginPath()
      context.moveTo(currentMap.start.x * width, currentMap.start.y * height)
      context.bezierCurveTo(
        currentMap.curveA.x * width,
        currentMap.curveA.y * height,
        currentMap.curveB.x * width,
        currentMap.curveB.y * height,
        currentMap.goal.x * width,
        currentMap.goal.y * height,
      )
      context.stroke()
      context.setLineDash([])
    }

    const drawGoal = () => {
      const palette = framePalette
      const goalSize = Math.min(Math.max(Math.min(width, height) * 0.18, 58), 84)
      const goalX = currentMap.goal.x * width
      const goalY = currentMap.goal.y * height

      context.fillStyle = palette.goalFill
      context.strokeStyle = palette.goalStroke
      context.lineWidth = 2
      context.fillRect(goalX - goalSize / 2, goalY - goalSize / 2, goalSize, goalSize)
      context.strokeRect(goalX - goalSize / 2, goalY - goalSize / 2, goalSize, goalSize)
      drawAsset('goal', goalX, goalY, goalSize + 18)
    }

    const drawNodes = () => {
      const palette = framePalette

      nodes.forEach((node) => {
        const x = node.x * width
        const y = node.y * height
        const iconSize = node.collected ? 28 : 42

        context.fillStyle = node.collected ? palette.nodeCollectedHalo : palette.nodeHalo
        context.beginPath()
        context.arc(x, y, node.collected ? 16 : 25, 0, Math.PI * 2)
        context.fill()

        if (!drawAsset(node.asset, x, y, iconSize)) {
          context.save()
          context.translate(x, y)
          context.rotate(Math.PI / 4)
          context.fillStyle = node.collected ? '#b9dcff' : palette.fallbackFill
          context.strokeStyle = node.collected ? '#b9dcff' : '#007aff'
          context.lineWidth = 2
          context.fillRect(-12, -12, 24, 24)
          context.strokeRect(-12, -12, 24, 24)
          context.restore()
        }

        drawLabel(
          node.label,
          x,
          y > height - 58 ? y - 30 : y + 38,
          node.collected ? palette.nodeCollectedLabel : palette.nodeLabel,
          node.collected ? palette.nodeCollectedLabelBg : palette.nodeLabelBg,
        )
      })
    }

    const drawBlockers = (time: number) => {
      const palette = framePalette

      blockers.forEach((blocker) => {
        const { x, y } = getBlockerPosition(blocker, time)
        const rotation = Math.sin(time * 0.85 + blocker.phase) * 0.28

        const blockerHalo = Math.min(blocker.radius + 10, 34)
        const blockerSize = Math.min(blocker.radius * 2.15, 56)

        context.fillStyle = palette.blockerHalo
        context.beginPath()
        context.arc(x, y, blockerHalo, 0, Math.PI * 2)
        context.fill()

        if (!drawAsset(blocker.asset, x, y, blockerSize, rotation)) {
          context.save()
          context.translate(x, y)
          context.rotate(rotation)
          context.fillStyle = 'rgba(217, 45, 32, 0.14)'
          context.strokeStyle = '#d92d20'
          context.lineWidth = 2
          context.fillRect(-blocker.radius, -blocker.radius, blocker.radius * 2, blocker.radius * 2)
          context.strokeRect(-blocker.radius, -blocker.radius, blocker.radius * 2, blocker.radius * 2)
          context.restore()
        }

        drawLabel(
          blocker.label,
          x,
          y > height - 58 ? y - blockerHalo - 16 : y + blockerHalo + 18,
          palette.blockerLabel,
          palette.blockerLabelBg,
        )
      })
    }

    let isMoving = false

    const drawThrustFlames = (time: number, boosting: boolean) => {
      if (!isMoving && !boosting) return

      context.save()
      context.translate(player.x, player.y)
      context.rotate(player.angle)

      const t = time * 1000
      const flameCount = boosting ? 6 : 3
      const baseLen = boosting ? 26 : 14
      const spread = boosting ? 9 : 6

      for (let i = 0; i < flameCount; i++) {
        const seed = i * 137.5
        const flicker = Math.sin(t * 0.012 + seed) * 0.5 + 0.5
        const sway = Math.sin(t * 0.018 + seed * 1.7) * spread * 0.4
        const len = baseLen * (0.5 + flicker * 0.7)
        const yOff = (i - (flameCount - 1) / 2) * (spread * 2 / flameCount) + sway
        const alpha = 0.4 + flicker * 0.4

        context.globalAlpha = alpha
        context.fillStyle = boosting ? '#ff8820' : '#60b8ff'
        context.beginPath()
        context.moveTo(-16, yOff - 2.5)
        context.quadraticCurveTo(-18 - len * 0.5, yOff + sway * 0.3, -18 - len, yOff)
        context.quadraticCurveTo(-18 - len * 0.5, yOff - sway * 0.3, -16, yOff + 2.5)
        context.closePath()
        context.fill()
      }

      context.globalAlpha = 0.7
      context.fillStyle = boosting ? '#ffdd66' : '#a0d4ff'
      context.beginPath()
      context.ellipse(-18, 0, 3, boosting ? 5 : 3, 0, 0, Math.PI * 2)
      context.fill()

      context.restore()
    }

    const drawPlayer = (boosting: boolean, time = 0) => {
      drawThrustFlames(time, boosting)

      if (drawAsset('ship', player.x, player.y, boosting ? 58 : 48, player.angle)) {
        return
      }

      context.save()
      context.translate(player.x, player.y)
      context.rotate(player.angle)
      context.fillStyle = '#ffffff'
      context.strokeStyle = '#b9dcff'
      context.lineWidth = 2
      context.beginPath()
      context.moveTo(19, 0)
      context.lineTo(-15, -12)
      context.lineTo(-9, 0)
      context.lineTo(-15, 12)
      context.closePath()
      context.fill()
      context.stroke()
      context.fillStyle = boosting ? '#d92d20' : '#007aff'
      context.beginPath()
      context.moveTo(-15, -6)
      context.lineTo(boosting ? -35 : -25, 0)
      context.lineTo(-15, 6)
      context.closePath()
      context.fill()
      context.restore()
    }

    const drawBuddyShip = (time: number) => {
      if (!activePowerUp || activePowerUp.type !== 'pair') return
      const remaining = Math.ceil((activePowerUp.expiresAt - performance.now()) / 1000)
      if (remaining <= 0) return

      const bx = player.x + Math.cos(buddyAngle) * 38
      const by = player.y + Math.sin(buddyAngle) * 38
      const bAngle = buddyAngle + Math.PI * 0.5

      const t = time * 1000
      const flicker = Math.sin(t * 0.015 + 42) * 0.5 + 0.5
      context.save()
      context.globalAlpha = 0.5 + flicker * 0.3
      context.translate(bx, by)
      context.rotate(bAngle)
      context.fillStyle = '#00ffaa'
      context.strokeStyle = '#88ffcc'
      context.lineWidth = 1.5
      context.beginPath()
      context.moveTo(14, 0)
      context.lineTo(-10, -8)
      context.lineTo(-6, 0)
      context.lineTo(-10, 8)
      context.closePath()
      context.fill()
      context.stroke()
      context.fillStyle = '#00cc88'
      context.beginPath()
      context.moveTo(-10, -4)
      context.lineTo(-18, 0)
      context.lineTo(-10, 4)
      context.closePath()
      context.fill()
      context.restore()
    }

    const drawIncidentWells = (time: number) => {
      if (phase === 'boss' || incidentWells.length === 0) {
        return
      }

      for (const well of incidentWells) {
        const wx = well.x * width
        const wy = well.y * height
        const isSurging = well.surging
        const surgeFlash = isSurging ? 0.6 + Math.sin(time * 12) * 0.4 : 0
        const pulse = isSurging
          ? 1.0 + Math.sin(time * 6) * 0.08
          : 0.94 + Math.sin(time * 2.2) * 0.05
        const size = 84 * pulse
        const spin = time * (isSurging ? 1.8 : 0.55)

        const particleCount = isSurging ? 10 : 6
        const maxR = isSurging ? 75 : 50
        context.fillStyle = isSurging ? 'rgba(200, 80, 255, 0.4)' : 'rgba(160, 100, 220, 0.25)'
        context.beginPath()
        for (let i = 0; i < particleCount; i++) {
          const angle = (i / particleCount) * Math.PI * 2 + time * 1.5
          const cycle = ((time * 0.8 + i * 0.37) % 1)
          const r = maxR * (1 - cycle)
          const px = wx + Math.cos(angle) * r
          const py = wy + Math.sin(angle) * r
          const pSize = 2.2 * (1 - cycle * 0.5)
          context.moveTo(px + pSize, py)
          context.arc(px, py, pSize, 0, Math.PI * 2)
        }
        context.fill()

        const glowAlpha = isSurging ? 0.25 + surgeFlash * 0.15 : 0.12
        context.fillStyle = isSurging ? `rgba(180, 60, 255, ${glowAlpha})` : `rgba(123, 44, 191, ${glowAlpha})`
        context.beginPath()
        context.arc(wx, wy, size * 0.65, 0, Math.PI * 2)
        context.fill()

        if (!drawAsset('sevWell', wx, wy, size, spin)) {
          context.fillStyle = '#000000'
          context.beginPath()
          context.arc(wx, wy, size * 0.45, 0, Math.PI * 2)
          context.fill()
        }

        if (isSurging) {
          context.globalAlpha = 0.12 + surgeFlash * 0.1
          context.fillStyle = 'rgba(180, 60, 255, 0.4)'
          context.beginPath()
          context.arc(wx, wy, 85, 0, Math.PI * 2)
          context.fill()
          context.globalAlpha = 1
        }

        drawLabel(isSurging ? 'VOID SURGE' : 'Void', wx, wy + size * 0.52 + 6, isSurging ? '#ff44cc' : '#ff8a80', framePalette.blockerLabelBg)
      }
    }

    const drawChests = (time: number) => {
      chests.forEach((chest) => {
        if (chest.collected) return
        const cx = chest.x * width
        const cy = chest.y * height
        const pulse = 1 + Math.sin(time * 3) * 0.06
        const size = 52 * pulse

        context.fillStyle = 'rgba(0, 122, 255, 0.12)'
        context.beginPath()
        context.arc(cx, cy, size * 0.6, 0, Math.PI * 2)
        context.fill()

        if (!drawAsset('chest', cx, cy, size)) {
          context.fillStyle = 'rgba(0, 122, 255, 0.35)'
          context.beginPath()
          context.arc(cx, cy, size * 0.45, 0, Math.PI * 2)
          context.fill()
        }

        drawLabel(
          'Merge crate',
          cx,
          cy > height - 58 ? cy - 36 : cy + 40,
          '#b9dcff',
          framePalette.nodeLabelBg,
        )
      })
    }

    const drawBugBody = (x: number, y: number, size: number, angle: number, time: number, isVulnerable = false) => {
      context.save()
      context.translate(x, y)
      context.rotate(angle)

      const legWiggle = Math.sin(time * 8) * 0.3

      for (let side = -1; side <= 1; side += 2) {
        for (let i = 0; i < 3; i += 1) {
          const lx = -size * 0.3 + i * size * 0.3
          const ly = side * size * 0.4
          const legAngle = legWiggle * (i % 2 === 0 ? 1 : -1)
          context.strokeStyle = isVulnerable ? '#44ff88' : '#8b2020'
          context.lineWidth = Math.max(2, size * 0.06)
          context.beginPath()
          context.moveTo(lx, ly * 0.5)
          context.quadraticCurveTo(lx + side * size * 0.15, ly + Math.sin(legAngle) * size * 0.15, lx, ly + side * size * 0.2)
          context.stroke()
        }
      }

      context.fillStyle = isVulnerable ? 'rgba(68, 255, 136, 0.3)' : 'rgba(139, 32, 32, 0.3)'
      context.beginPath()
      context.ellipse(0, 0, size * 0.7, size * 0.55, 0, 0, Math.PI * 2)
      context.fill()

      context.fillStyle = isVulnerable ? '#22cc66' : '#6b1515'
      context.strokeStyle = isVulnerable ? '#44ff88' : '#a33'
      context.lineWidth = 2
      context.beginPath()
      context.ellipse(size * 0.15, 0, size * 0.35, size * 0.32, 0, 0, Math.PI * 2)
      context.fill()
      context.stroke()

      context.fillStyle = isVulnerable ? '#33dd77' : '#4a0e0e'
      context.beginPath()
      context.ellipse(-size * 0.28, 0, size * 0.22, size * 0.26, 0, 0, Math.PI * 2)
      context.fill()
      context.stroke()

      context.strokeStyle = isVulnerable ? '#66ffaa' : '#a33'
      context.lineWidth = 1.5
      context.beginPath()
      context.moveTo(-size * 0.45, -size * 0.12)
      context.quadraticCurveTo(-size * 0.7, -size * 0.5 + Math.sin(time * 3) * 4, -size * 0.6, -size * 0.6)
      context.stroke()
      context.beginPath()
      context.moveTo(-size * 0.45, size * 0.12)
      context.quadraticCurveTo(-size * 0.7, size * 0.5 + Math.cos(time * 3) * 4, -size * 0.6, size * 0.6)
      context.stroke()

      context.fillStyle = isVulnerable ? '#aaffcc' : '#ff3333'
      context.beginPath()
      context.arc(-size * 0.38, -size * 0.1, size * 0.06, 0, Math.PI * 2)
      context.fill()
      context.beginPath()
      context.arc(-size * 0.38, size * 0.1, size * 0.06, 0, Math.PI * 2)
      context.fill()

      context.restore()
    }

    const drawBoss = (time: number) => {
      if (!boss) return
      if (boss.defeated && !bossRewardPending) return

      const bx = boss.x
      const by = boss.y
      const bossSize = 60
      const bossAngle = Math.atan2(player.y - by, player.x - bx)

      if (boss.defeated) {
        context.save()
        context.globalAlpha = 0.4
        drawBugBody(bx, by, bossSize, bossAngle, time, false)
        context.restore()

        context.fillStyle = '#00ffaa'
        context.font = '900 14px Inter, system-ui, sans-serif'
        context.textAlign = 'center'
        context.fillText('DEFEATED', bx, by - bossSize - 10)
        context.textAlign = 'start'
      } else {
        drawBugBody(bx, by, bossSize, bossAngle, time, false)

        const barWidth = 80
        const barHeight = 8
        const barX = bx - barWidth / 2
        const barY = by - bossSize - 18
        const hpRatio = boss.hp / boss.maxHp

        context.fillStyle = 'rgba(0,0,0,0.6)'
        context.fillRect(barX - 1, barY - 1, barWidth + 2, barHeight + 2)
        context.fillStyle = '#333'
        context.fillRect(barX, barY, barWidth, barHeight)
        context.fillStyle = hpRatio > 0.5 ? '#d92d20' : '#ff6633'
        context.fillRect(barX, barY, barWidth * hpRatio, barHeight)

        context.fillStyle = '#fff'
        context.font = '900 11px Inter, system-ui, sans-serif'
        context.textAlign = 'center'
        context.fillText('BUG BOSS', bx, barY - 6)
        context.textAlign = 'start'
      }

      if (boss.weaponChest && !boss.weaponChestCollected) {
        const wcx = boss.weaponChest.x
        const wcy = boss.weaponChest.y
        const pulse = 1 + Math.sin(time * 4) * 0.08
        const dbgSize = 54 * pulse

        context.fillStyle = 'rgba(0, 255, 170, 0.15)'
        context.beginPath()
        context.arc(wcx, wcy, dbgSize * 0.6, 0, Math.PI * 2)
        context.fill()

        if (!drawAsset('debugger', wcx, wcy, dbgSize)) {
          context.fillStyle = 'rgba(0, 255, 170, 0.4)'
          context.beginPath()
          context.arc(wcx, wcy, dbgSize * 0.45, 0, Math.PI * 2)
          context.fill()
        }

        drawLabel('Debugger', wcx, wcy + 38, '#00ffaa', framePalette.nodeLabelBg)
      }
    }

    const drawProjectiles = () => {
      if (projectiles.length === 0) return
      context.strokeStyle = '#00ffaa'
      context.lineWidth = 2
      context.fillStyle = '#ffffff'
      projectiles.forEach((p) => {
        context.save()
        context.translate(p.x, p.y)
        context.rotate(Math.atan2(p.dy, p.dx))
        context.beginPath()
        context.arc(0, 0, 5, 0, Math.PI * 2)
        context.moveTo(-8, 0)
        context.lineTo(8, 0)
        context.moveTo(0, -4)
        context.lineTo(0, 4)
        context.stroke()
        context.beginPath()
        context.arc(0, 0, 2, 0, Math.PI * 2)
        context.fill()
        context.restore()
      })
    }

    const drawBugs = (time: number) => {
      bugs.forEach((bug) => {
        const bx = bug.x * width
        const by = bug.y * height

        if (!bug.alive) {
          if (bug.deathTime > 0) {
            const elapsed = time - bug.deathTime
            if (elapsed < 0.5) {
              const alpha = 1 - elapsed * 2
              context.save()
              context.globalAlpha = alpha
              for (let i = 0; i < 6; i += 1) {
                const pAngle = (i / 6) * Math.PI * 2 + elapsed * 4
                const dist = elapsed * 60
                context.fillStyle = '#ff4444'
                context.beginPath()
                context.arc(bx + Math.cos(pAngle) * dist, by + Math.sin(pAngle) * dist, 3 - elapsed * 4, 0, Math.PI * 2)
                context.fill()
              }
              context.restore()
            }
          }
          return
        }

        drawBugBody(bx, by, 16, bug.angle, time)

        drawLabel(
          'Bug',
          bx,
          by > height - 58 ? by - 22 : by + 28,
          framePalette.blockerLabel,
          framePalette.blockerLabelBg,
        )
      })
    }

    const drawPowerUpHud = (time: number) => {
      if (!activePowerUp || activePowerUp.expiresAt <= performance.now()) return
      const remaining = Math.ceil((activePowerUp.expiresAt - performance.now()) / 1000)
      const labels: Record<string, string> = {
        speed: `⚡ SPEED ${remaining}s`,
        shield: `🛡 SHIELD ${remaining}s`,
        pair: `👥 PAIR ${remaining}s`,
      }
      const label = labels[activePowerUp.type] || ''
      const pulse = 0.85 + Math.sin(time * 4) * 0.15
      const colors: Record<string, string> = {
        speed: 'rgba(0, 180, 255, 0.25)',
        shield: 'rgba(68, 200, 100, 0.25)',
        pair: 'rgba(0, 255, 170, 0.25)',
      }

      context.save()
      context.globalAlpha = pulse
      context.fillStyle = colors[activePowerUp.type] || 'rgba(0, 180, 255, 0.25)'
      context.fillRect(width - 160, 10, 150, 28)
      context.fillStyle = '#ffffff'
      context.font = '900 12px Inter, system-ui, sans-serif'
      context.textAlign = 'right'
      context.fillText(label, width - 18, 29)
      context.textAlign = 'start'
      context.restore()
    }

    const getBossRewardCardRects = () => {
      const panelW = Math.min(480, width - 32)
      const panelH = 260
      const px = (width - panelW) / 2
      const py = (height - panelH) / 2
      const cardW = (panelW - 56) / 3
      const cardH = 140
      const cardY = py + 90

      return bossRewards.map((_, i) => ({
        x: px + 20 + i * (cardW + 8),
        y: cardY,
        w: cardW,
        h: cardH,
      }))
    }

    const drawBossRewardOverlay = (time: number) => {
      context.fillStyle = 'rgba(4, 6, 12, 0.82)'
      context.fillRect(0, 0, width, height)

      const panelW = Math.min(480, width - 32)
      const panelH = 260
      const px = (width - panelW) / 2
      const py = (height - panelH) / 2
      const r = 14

      context.fillStyle = 'rgba(12, 16, 28, 0.95)'
      context.strokeStyle = 'rgba(0, 255, 170, 0.5)'
      context.lineWidth = 2
      context.beginPath()
      context.moveTo(px + r, py)
      context.lineTo(px + panelW - r, py)
      context.quadraticCurveTo(px + panelW, py, px + panelW, py + r)
      context.lineTo(px + panelW, py + panelH - r)
      context.quadraticCurveTo(px + panelW, py + panelH, px + panelW - r, py + panelH)
      context.lineTo(px + r, py + panelH)
      context.quadraticCurveTo(px, py + panelH, px, py + panelH - r)
      context.lineTo(px, py + r)
      context.quadraticCurveTo(px, py, px + r, py)
      context.closePath()
      context.fill()
      context.stroke()

      context.fillStyle = '#ffffff'
      context.font = '900 18px Inter, system-ui, sans-serif'
      context.textAlign = 'center'
      context.fillText('Bug defeated — choose your upgrade', width / 2, py + 34)
      context.fillStyle = 'rgba(185, 220, 255, 0.7)'
      context.font = '700 12px Inter, system-ui, sans-serif'
      context.fillText('Click a card to lock in your reward. This is permanent.', width / 2, py + 58)

      const rects = getBossRewardCardRects()
      const pulse = 0.9 + Math.sin(time * 3) * 0.1

      bossRewards.forEach((reward, i) => {
        const rect = rects[i]
        const hovered = bossRewardHoveredIndex === i
        const cr = 10

        context.fillStyle = hovered ? 'rgba(0, 255, 170, 0.14)' : 'rgba(20, 28, 44, 0.9)'
        context.strokeStyle = hovered ? 'rgba(0, 255, 170, 0.8)' : 'rgba(80, 100, 130, 0.4)'
        context.lineWidth = hovered ? 2 : 1
        context.beginPath()
        context.moveTo(rect.x + cr, rect.y)
        context.lineTo(rect.x + rect.w - cr, rect.y)
        context.quadraticCurveTo(rect.x + rect.w, rect.y, rect.x + rect.w, rect.y + cr)
        context.lineTo(rect.x + rect.w, rect.y + rect.h - cr)
        context.quadraticCurveTo(rect.x + rect.w, rect.y + rect.h, rect.x + rect.w - cr, rect.y + rect.h)
        context.lineTo(rect.x + cr, rect.y + rect.h)
        context.quadraticCurveTo(rect.x, rect.y + rect.h, rect.x, rect.y + rect.h - cr)
        context.lineTo(rect.x, rect.y + cr)
        context.quadraticCurveTo(rect.x, rect.y, rect.x + cr, rect.y)
        context.closePath()
        context.fill()
        context.stroke()

        const cx = rect.x + rect.w / 2

        context.font = `${Math.round(28 * pulse)}px Inter, system-ui, sans-serif`
        context.textAlign = 'center'
        context.fillStyle = '#ffffff'
        context.fillText(reward.icon, cx, rect.y + 38)

        context.font = '900 13px Inter, system-ui, sans-serif'
        context.fillStyle = hovered ? '#00ffaa' : '#ffffff'
        context.fillText(reward.label, cx, rect.y + 64)

        context.font = '700 11px Inter, system-ui, sans-serif'
        context.fillStyle = 'rgba(185, 220, 255, 0.8)'
        const words = reward.desc.split(' ')
        let line = ''
        let lineY = rect.y + 84
        words.forEach((word) => {
          const test = line ? `${line} ${word}` : word
          if (context.measureText(test).width > rect.w - 16) {
            context.fillText(line, cx, lineY)
            line = word
            lineY += 15
          } else {
            line = test
          }
        })
        if (line) context.fillText(line, cx, lineY)
      })

      context.textAlign = 'start'
    }

    const drawOverlay = (time: number) => {
      const palette = framePalette

      context.fillStyle = palette.text
      context.font = '800 12px Inter, system-ui, sans-serif'
      if (phase === 'boss') {
        context.fillText(`Map ${level}: BOSS FIGHT — grab the Debugger, then shoot the boss!`, 18, 26)
      } else if (canShoot) {
        context.fillText(`Map ${level}: Debugger active — squash bugs (F key), collect skills, hit SHIP.`, 18, 26)
        if (incidentWells.length > 0) {
          context.font = '760 11px Inter, system-ui, sans-serif'
          context.fillStyle = palette.text
          context.fillText(
            `${incidentWells.length} Void${incidentWells.length > 1 ? 's' : ''} on the map — avoid the pull. Touching one ends the run.`,
            18,
            42,
          )
        }
      } else {
        context.fillText(`Map ${level}: collect skill icons, avoid blockers, hit SHIP.`, 18, 26)
      }

      const hintNow = performance.now()
      if (!gameOver && phase === 'boss' && canShoot && hintNow < debuggerShootHintExpiry) {
        const panelW = Math.min(340, width - 28)
        const panelH = 108
        const px = (width - panelW) / 2
        const py = height * 0.34
        const r = 12
        context.fillStyle = 'rgba(7, 11, 18, 0.88)'
        context.strokeStyle = 'rgba(0, 255, 170, 0.55)'
        context.lineWidth = 2
        context.beginPath()
        context.moveTo(px + r, py)
        context.lineTo(px + panelW - r, py)
        context.quadraticCurveTo(px + panelW, py, px + panelW, py + r)
        context.lineTo(px + panelW, py + panelH - r)
        context.quadraticCurveTo(px + panelW, py + panelH, px + panelW - r, py + panelH)
        context.lineTo(px + r, py + panelH)
        context.quadraticCurveTo(px, py + panelH, px, py + panelH - r)
        context.lineTo(px, py + r)
        context.quadraticCurveTo(px, py, px + r, py)
        context.closePath()
        context.fill()
        context.stroke()

        context.fillStyle = '#ffffff'
        context.font = '900 15px Inter, system-ui, sans-serif'
        context.textAlign = 'center'
        context.fillText('Debugger ready', width / 2, py + 28)
        context.font = '800 13px Inter, system-ui, sans-serif'
        context.fillStyle = 'rgba(255, 255, 255, 0.9)'
        context.fillText('Right-click to shoot', width / 2, py + 52)
        context.fillText('Or press F key', width / 2, py + 74)
        context.fillStyle = 'rgba(185, 220, 255, 0.85)'
        context.font = '760 11px Inter, system-ui, sans-serif'
        context.fillText('Left-click still steers the ship', width / 2, py + 94)
        context.textAlign = 'start'
      }

      drawPowerUpHud(time)

      if (bossRewardPending) {
        drawBossRewardOverlay(time)
      }

      if (!gameOver) {
        return
      }

      context.fillStyle = palette.gameOverFill
      context.fillRect(0, 0, width, height)
      context.fillStyle = palette.gameOverTitle
      context.font = '900 32px Inter, system-ui, sans-serif'
      context.fillText('Game over.', Math.max(24, width * 0.36), height * 0.48)
      context.fillStyle = '#4f5b67'
      context.font = '800 14px Inter, system-ui, sans-serif'
      context.fillText('Restart the run to try a clean release.', Math.max(24, width * 0.36), height * 0.58)
    }

    const getBlockerPosition = (blocker: GameBlocker, time: number) => ({
      x: blocker.x * width,
      y: (blocker.y + Math.sin(time * blocker.speed + blocker.phase) * blocker.amplitude) * height,
    })

    const triggerVoidGameOver = (now: number) => {
      if (gameOver) {
        return
      }

      gameOver = true
      lives = 0
      pointer.active = false
      projectiles = []
      stickyMessage =
        'Consumed by the Void — total collapse. Steer clear of black holes next run.'
      stickyMessageExpiry = now + 14000
      syncHud()
    }

    const takeHit = (label: string, now: number, directTap = false) => {
      if (gameOver || now - lastHit < 500) {
        return
      }

      if (activePowerUp?.type === 'shield' && shieldHits < 1) {
        shieldHits += 1
        activePowerUp = null
        lastHit = now
        syncHud(`Shield absorbed ${label}! Shield depleted.`)
        return
      }

      hits += 1
      lives = Math.max(0, lives - 1)
      score = Math.max(0, score - 120)
      player.x = Math.max(40, player.x - 56)
      pointer.active = false
      lastHit = now

      if (lives === 0) {
        gameOver = true
        syncHud(`${label} ended the run. Restart for a fresh map.`)
        return
      }

      syncHud(`${directTap ? 'Tapped' : 'Hit'} ${label}. Stability -1. ${lives}/${3 + bonusMaxLives} left.`)
    }

    const hitBlockerAt = (x: number, y: number, time: number, now: number, directTap = false) => {
      for (const blocker of blockers) {
        const blockerPosition = getBlockerPosition(blocker, time)
        const hitRadius = blocker.radius + (directTap ? 24 : 18)

        if (Math.hypot(x - blockerPosition.x, y - blockerPosition.y) < hitRadius) {
          takeHit(blocker.label, now, directTap)
          return true
        }
      }

      return false
    }

    const fireProjectile = (now: number) => {
      if (!canShoot || gameOver || projectiles.length >= 5 || now - lastFireTime < 180) return
      lastFireTime = now
      const speed = 520

      let aimAngle = player.angle
      if (boss && !boss.defeated) {
        aimAngle = Math.atan2(boss.y - player.y, boss.x - player.x)
      }

      projectiles.push({
        x: player.x,
        y: player.y,
        dx: Math.cos(aimAngle) * speed,
        dy: Math.sin(aimAngle) * speed,
        born: now,
      })
    }

    const updateProjectiles = (delta: number, now: number, time: number) => {
      projectiles = projectiles.filter((p) => {
        p.x += p.dx * delta
        p.y += p.dy * delta

        if (p.x < 0 || p.x > width || p.y < 0 || p.y > height) return false
        if (now - p.born > 1500) return false

        for (const bug of bugs) {
          if (!bug.alive) continue
          const bx = bug.x * width
          const by = bug.y * height
          if (Math.hypot(p.x - bx, p.y - by) < 22) {
            bug.alive = false
            bug.deathTime = time
            score += 150
            syncHud('Bug eliminated! +150')
            return false
          }
        }

        if (boss && !boss.defeated) {
          if (Math.hypot(p.x - boss.x, p.y - boss.y) < 72) {
            boss.hp -= 1 + bonusDamage
            if (boss.hp <= 0) {
              boss.defeated = true
              score += 1000
              syncHud('BOSS DEFEATED!')
            } else {
              syncHud(`Boss hit! ${boss.hp}/${boss.maxHp} HP remaining.`)
            }
            return false
          }
        }

        return true
      })
    }

    const updateBugs = (delta: number, _time: number, now: number) => {
      bugs.forEach((bug) => {
        if (!bug.alive) return
        const bx = bug.x * width
        const by = bug.y * height

        if (bug.nextTurn <= 0) {
          bug.angle += (Math.random() - 0.5) * Math.PI
          bug.nextTurn = 1 + Math.random() * 2
        }
        bug.nextTurn -= delta

        bug.x += (Math.cos(bug.angle) * bug.speed * delta) / width
        bug.y += (Math.sin(bug.angle) * bug.speed * delta) / height
        bug.x = Math.max(0.05, Math.min(0.95, bug.x))
        bug.y = Math.max(0.1, Math.min(0.9, bug.y))

        if (bug.x <= 0.06 || bug.x >= 0.94 || bug.y <= 0.11 || bug.y >= 0.89) {
          bug.angle += Math.PI * 0.5 + Math.random() * Math.PI
        }

        if (Math.hypot(player.x - bx, player.y - by) < 24 && now - lastHit > 500) {
          takeHit('Bug', now)
        }
      })
    }

    const updateBoss = (delta: number, _time: number, now: number) => {
      if (!boss) return

      if (boss.defeated) {
        if (!bossRewardPending && !boss.advanceQueued) {
          bossRewardPending = true
          syncHud('BOSS DEFEATED! Choose your reward.')
        }
        return
      }

      boss.wigglePhase += delta * 6

      const speedMultiplier = 1 + (1 - boss.hp / boss.maxHp) * 1.2
      const dx = player.x - boss.x
      const dy = player.y - boss.y
      const dist = Math.hypot(dx, dy)
      const preferredDist = 140
      if (dist > preferredDist) {
        const bossSpeed = 50 * speedMultiplier
        boss.x += (dx / dist) * bossSpeed * delta
        boss.y += (dy / dist) * bossSpeed * delta
      } else if (dist < preferredDist * 0.6) {
        const retreatSpeed = 35 * speedMultiplier
        boss.x -= (dx / dist) * retreatSpeed * delta
        boss.y -= (dy / dist) * retreatSpeed * delta
      } else {
        const orbitSpeed = 40 * speedMultiplier * delta
        const perpX = -dy / dist
        const perpY = dx / dist
        boss.x += perpX * orbitSpeed
        boss.y += perpY * orbitSpeed
      }
      boss.x = Math.max(40, Math.min(boss.x, (width || 600) - 40))
      boss.y = Math.max(40, Math.min(boss.y, (height || 400) - 40))

      if (dist < 55 && now - lastHit > 500) {
        takeHit('Bug Boss', now)
        player.x -= (dx / dist) * 90
        player.y -= (dy / dist) * 90
      }

      if (boss.weaponChest && !boss.weaponChestCollected) {
        const wcDist = Math.hypot(player.x - boss.weaponChest.x, player.y - boss.weaponChest.y)
        if (wcDist < 35) {
          boss.weaponChestCollected = true
          canShoot = true
          score += 500
          debuggerShootHintExpiry = now + 5500
          syncHud('Debugger equipped! Right-click or F to fire.')
        }
      }
    }

    const applyIncidentWells = (delta: number, now: number) => {
      if (gameOver || phase === 'boss' || incidentWells.length === 0) {
        return
      }

      const postBossTier = Math.max(0, level - 6)
      const eventHorizon = 20
      const pullRadius = 130 + postBossTier * 14 + Math.min(postBossTier, 9) * 6
      const basePull = 80 + postBossTier * 18 + Math.min(postBossTier, 10) * 8
      const surgeMultiplier = 2.8
      const surgeDuration = 1.2

      for (const well of incidentWells) {
        well.nextSurge -= delta
        if (well.nextSurge <= 0 && !well.surging) {
          well.surging = true
          well.surgeEnd = now + surgeDuration * 1000
          well.nextSurge = 1 + Math.random() * 4
        }
        if (well.surging && now > well.surgeEnd) {
          well.surging = false
        }

        const wx = well.x * width
        const wy = well.y * height
        let d = Math.hypot(player.x - wx, player.y - wy)
        if (d < eventHorizon) {
          triggerVoidGameOver(now)
          return
        }

        const activeRadius = well.surging ? pullRadius * 1.3 : pullRadius
        if (d < activeRadius && d > 0.001) {
          const nx = (wx - player.x) / d
          const ny = (wy - player.y) / d
          const falloff = 1 - d / activeRadius
          const pullStrength = well.surging ? basePull * surgeMultiplier : basePull
          const pull = pullStrength * delta * falloff * falloff
          player.x += nx * pull
          player.y += ny * pull
          player.x = Math.min(Math.max(player.x, 28), width - 28)
          player.y = Math.min(Math.max(player.y, 28), height - 28)
          d = Math.hypot(player.x - wx, player.y - wy)
          if (d < eventHorizon) {
            triggerVoidGameOver(now)
            return
          }
        }
      }
    }

    const updateChests = (now: number) => {
      chests.forEach((chest) => {
        if (chest.collected) return
        const cx = chest.x * width
        const cy = chest.y * height
        if (Math.hypot(player.x - cx, player.y - cy) < 28) {
          chest.collected = true
          shieldHits = 0
          const roll = Math.random()
          const rolled: ActivePowerUp['type'] = roll < 0.33 ? 'speed' : roll < 0.66 ? 'shield' : 'pair'
          activePowerUp = { type: rolled, expiresAt: now + 30000 }
          score += 100
          const msgs = {
            speed: 'Merge crate: rolled Turboboost (30s).',
            shield: 'Merge crate: rolled Hardened build — extra hit buffer (30s).',
            pair: 'Merge crate: rolled Pair Programming — buddy ship firing all around you (30s)!',
          }
          syncHud(msgs[rolled])
        }
      })
    }

    const updatePowerUps = (delta: number, now: number) => {
      if (activePowerUp && activePowerUp.expiresAt <= now) {
        activePowerUp = null
      }

      if (activePowerUp?.type === 'pair' && !gameOver) {
        buddyAngle += delta * 2.2
        if (now - buddyLastFire > 280) {
          buddyLastFire = now
          const bx = player.x + Math.cos(buddyAngle) * 38
          const by = player.y + Math.sin(buddyAngle) * 38
          const fireAngle = buddyAngle + Math.PI * 0.5 + (Math.random() - 0.5) * 0.6
          const speed = 420
          projectiles.push({
            x: bx,
            y: by,
            dx: Math.cos(fireAngle) * speed,
            dy: Math.sin(fireAngle) * speed,
            born: now,
          })
        }
      }
    }

    const step = (now: number) => {
      resizeCanvas()
      const delta = Math.min((now - lastTime) / 1000, 0.035)
      const time = now / 1000
      lastTime = now

      if (bossRewardPending) {
        drawGrid()
        drawBoss(time)
        drawPlayer(false, time)
        drawOverlay(time)
        animationFrame = window.requestAnimationFrame(step)
        return
      }

      const boosting = keys.has('space')
      const speedPowerUp = activePowerUp?.type === 'speed' && activePowerUp.expiresAt > now
      let dx = 0
      let dy = 0

      if (keys.has('arrowleft') || keys.has('a')) {
        dx -= 1
      }

      if (keys.has('arrowright') || keys.has('d')) {
        dx += 1
      }

      if (keys.has('arrowup') || keys.has('w')) {
        dy -= 1
      }

      if (keys.has('arrowdown') || keys.has('s')) {
        dy += 1
      }

      if (pointer.active) {
        const targetX = pointer.x - player.x
        const targetY = pointer.y - player.y
        const targetDist = Math.hypot(targetX, targetY)
        if (targetDist > 5) {
          dx += targetX / targetDist
          dy += targetY / targetDist
        }
      }

      const magnitude = Math.hypot(dx, dy)
      isMoving = magnitude > 0 && !gameOver

      if (isMoving) {
        hasStarted = true
      }

      if (!gameOver && magnitude > 0) {
        let speed = boosting ? 305 : 190
        speed *= bonusSpeedMultiplier
        if (speedPowerUp) speed *= 1.6
        player.x += (dx / magnitude) * speed * delta
        player.y += (dy / magnitude) * speed * delta
        player.angle = Math.atan2(dy, dx)
      }

      player.x = Math.min(Math.max(player.x, 28), width - 28)
      player.y = Math.min(Math.max(player.y, 28), height - 28)

      applyIncidentWells(delta, now)

      if (keys.has('f') || (canShoot && keys.has('space'))) {
        fireProjectile(now)
      }

      updatePowerUps(delta, now)
      updateProjectiles(delta, now, time)

      if (phase === 'boss') {
        updateBoss(delta, time, now)
      } else {
        nodes.forEach((node) => {
          if (node.collected || gameOver) {
            return
          }

          const nodeX = node.x * width
          const nodeY = node.y * height

          if (Math.hypot(player.x - nodeX, player.y - nodeY) < 28) {
            node.collected = true
            score += 200
            syncHud(`${node.label} captured. Keep moving toward SHIP.`)
          }
        })

        if (hasStarted && !gameOver) {
          hitBlockerAt(player.x, player.y, time, now)
        }

        updateChests(now)
        if (phase === 'armed') {
          updateBugs(delta, time, now)
        }

        const allCollected = nodes.every((node) => node.collected)
        const goalX = currentMap.goal.x * width
        const goalY = currentMap.goal.y * height
        const goalSize = Math.min(Math.max(Math.min(width, height) * 0.18, 58), 84)
        const inGoal = Math.hypot(player.x - goalX, player.y - goalY) < goalSize / 2 + 22

        if (!gameOver && allCollected && inGoal) {
          startNextMap()
        } else if (!gameOver && inGoal && now - lastGoalNudge > 900) {
          lastGoalNudge = now
          syncHud('SHIP is locked until every icon is collected.')
        }
      }

      if (now - lastHudSync > 330) {
        lastHudSync = now
        syncHud()
      }

      drawGrid()
      if (phase !== 'boss') {
        drawGoal()
        drawIncidentWells(time)
        drawNodes()
        drawBlockers(time)
        drawChests(time)
      }
      if (phase === 'armed') {
        drawBugs(time)
      }
      if (phase === 'boss') {
        drawBoss(time)
      }
      drawProjectiles()
      drawPlayer(boosting || !!speedPowerUp, time)
      drawBuddyShip(time)
      drawOverlay(time)

      animationFrame = window.requestAnimationFrame(step)
    }

    const canvasPointFromEvent = (event: { clientX: number; clientY: number }) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = event.clientX - rect.left
      pointer.y = event.clientY - rect.top
      return { x: pointer.x, y: pointer.y }
    }

    const handlePointerDown = (event: PointerEvent) => {
      canvas.focus()
      canvas.setPointerCapture(event.pointerId)
      const target = canvasPointFromEvent(event)

      if (bossRewardPending) {
        const rects = getBossRewardCardRects()
        for (let i = 0; i < rects.length; i++) {
          const rc = rects[i]
          if (target.x >= rc.x && target.x <= rc.x + rc.w && target.y >= rc.y && target.y <= rc.y + rc.h) {
            applyBossReward(bossRewards[i])
            return
          }
        }
        return
      }

      pointer.active = true
      hitBlockerAt(target.x, target.y, performance.now() / 1000, performance.now(), true)
    }

    const handlePointerMove = (event: PointerEvent) => {
      const pt = canvasPointFromEvent(event)

      if (bossRewardPending) {
        bossRewardHoveredIndex = -1
        const rects = getBossRewardCardRects()
        for (let i = 0; i < rects.length; i++) {
          const rc = rects[i]
          if (pt.x >= rc.x && pt.x <= rc.x + rc.w && pt.y >= rc.y && pt.y <= rc.y + rc.h) {
            bossRewardHoveredIndex = i
            break
          }
        }
      }
    }

    const handlePointerUp = () => {
      pointer.active = false
    }

    const applyBossReward = (reward: BossReward) => {
      bossRewardPending = false
      bossRewardHoveredIndex = -1

      switch (reward.type) {
        case 'health':
          bonusMaxLives += 2
          lives = Math.min(lives + 2, 3 + bonusMaxLives)
          break
        case 'speed':
          bonusSpeedMultiplier *= 1.3
          break
        case 'damage':
          bonusDamage += 1
          break
      }

      boss!.advanceQueued = true
      syncHud(`${reward.label} acquired! Loading next map…`)
      window.setTimeout(() => {
        if (!gameOver) startNextMap()
      }, 900)
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (document.activeElement !== canvas) {
        return
      }

      const key = normalizeKey(event)
      const controlKeys = ['arrowleft', 'arrowright', 'arrowup', 'arrowdown', 'w', 'a', 's', 'd', 'space', 'f']

      if (!controlKeys.includes(key)) {
        return
      }

      event.preventDefault()
      keys.add(key)
    }

    const handleKeyUp = (event: KeyboardEvent) => {
      keys.delete(normalizeKey(event))
    }

    const handleContextMenu = (event: Event) => {
      event.preventDefault()
      if (canShoot) {
        fireProjectile(performance.now())
      }
    }

    resizeCanvas()
    syncHud()
    animationFrame = window.requestAnimationFrame(step)

    canvas.addEventListener('pointerdown', handlePointerDown)
    canvas.addEventListener('pointermove', handlePointerMove)
    canvas.addEventListener('pointerup', handlePointerUp)
    canvas.addEventListener('contextmenu', handleContextMenu)
    window.addEventListener('keydown', handleKeyDown)
    window.addEventListener('keyup', handleKeyUp)
    window.addEventListener('resize', resizeCanvas)

    return () => {
      window.cancelAnimationFrame(animationFrame)
      canvas.removeEventListener('pointerdown', handlePointerDown)
      canvas.removeEventListener('pointermove', handlePointerMove)
      canvas.removeEventListener('pointerup', handlePointerUp)
      canvas.removeEventListener('contextmenu', handleContextMenu)
      window.removeEventListener('keydown', handleKeyDown)
      window.removeEventListener('keyup', handleKeyUp)
      window.removeEventListener('resize', resizeCanvas)
    }
  }, [runId])

  const restartRun = () => {
    setRunId((currentRunId) => currentRunId + 1)
    window.requestAnimationFrame(() => canvasRef.current?.focus())
  }

  const toggleGameTheme = () => {
    setGameTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  const saveCurrentRun = () => {
    const savedRun: SavedGameRun = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      savedAt: new Date().toISOString(),
      score: hud.score,
      level: hud.level,
      lives: hud.lives,
      collected: hud.collected,
      total: hud.total,
      blockers: hud.blockers,
      difficulty: hud.difficulty,
      status: hud.status,
    }
    setSavedRuns((currentSavedRuns) => {
      const nextSavedRuns = [savedRun, ...currentSavedRuns].slice(0, maxSavedGameRuns)
      writeSavedGameRuns(nextSavedRuns)
      return nextSavedRuns
    })
    setSaveNotice('Saved')
    window.setTimeout(() => setSaveNotice(''), 1600)
  }

  const clearSavedRuns = () => {
    setSavedRuns([])
    writeSavedGameRuns([])
    setSaveNotice('')
  }

  return (
    <section className="play-section" id="release-run" aria-labelledby="play-title">
      <div className="play-inner">
        <div className="play-copy" data-animate>
          <p className="eyebrow">Interactive Proof</p>
          <h2 id="play-title">Ship the build.</h2>
          <p>
            A fast little release run built into the page. Collect skills, open merge crates for a
            random boost, survive the boss on map 5 with the Debugger, then dodge Voids
            while you squash bugs as the pressure climbs 5% each map.
          </p>
          <div className="control-list" aria-label="Game controls">
            <span>Click / drag or Arrows / WASD to steer</span>
            <span>Space boost · Right-click / F to shoot</span>
          </div>
          <div className="game-actions">
            <button className="button primary game-button" type="button" onClick={restartRun}>
              Restart run
            </button>
          </div>
        </div>

        <div className={`game-shell is-${gameTheme}`} data-animate>
          <button
            className="game-theme-toggle"
            type="button"
            onClick={toggleGameTheme}
            aria-label={gameTheme === 'dark' ? 'Switch game to light mode' : 'Switch game to dark mode'}
          >
            {gameTheme === 'dark' ? (
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v3M12 19v3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M2 12h3M19 12h3M4.9 19.1 7 17M17 7l2.1-2.1" />
              </svg>
            ) : (
              <svg aria-hidden="true" viewBox="0 0 24 24">
                <path d="M20 14.8A8 8 0 0 1 9.2 4 8.7 8.7 0 1 0 20 14.8Z" />
              </svg>
            )}
          </button>
          <div className="game-hud" aria-live="polite">
            <div>
              <span>
                {hud.status} / Map {hud.level}
              </span>
              <div className="life-row">
                <small>Stability</small>
                <div className="life-meter" aria-label={`${hud.lives} stability tokens left`}>
                  {Array.from({ length: Math.max(3, hud.lives) }, (_, life) => (
                    <i className={life < hud.lives ? 'active' : undefined} key={life} />
                  ))}
                </div>
              </div>
            </div>
            <strong>{hud.score}</strong>
          </div>
          <div className="game-save-row">
            <button className="game-mini-button" type="button" onClick={saveCurrentRun}>
              Save run
            </button>
            <button
              className="game-mini-button"
              type="button"
              onClick={() => setHistoryOpen((isOpen) => !isOpen)}
              aria-expanded={historyOpen}
              aria-controls="game-history"
            >
              History {savedRuns.length > 0 ? savedRuns.length : ''}
            </button>
            <span aria-live="polite">{saveNotice}</span>
          </div>
          {historyOpen && (
            <div className="game-history-popover" id="game-history" role="dialog" aria-modal="false" aria-labelledby="game-history-title">
              <div className="game-history-heading">
                <div>
                  <p className="eyebrow">Browser History</p>
                  <h3 id="game-history-title">Saved runs</h3>
                </div>
                <button type="button" onClick={() => setHistoryOpen(false)} aria-label="Close saved run history">
                  Close
                </button>
              </div>
              {savedRuns.length > 0 ? (
                <>
                  <ol className="game-history-list">
                    {savedRuns.map((run) => (
                      <li key={run.id}>
                        <strong>{run.score.toLocaleString()}</strong>
                        <div>
                          <span>
                            Map {run.level} / {run.collected}/{run.total} skills / {run.lives} stability
                          </span>
                          <time dateTime={run.savedAt}>{formatSavedRunTime(run.savedAt)}</time>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <button className="game-clear-history" type="button" onClick={clearSavedRuns}>
                    Clear history
                  </button>
                </>
              ) : (
                <p className="game-empty-history">No saved runs yet. Tap Save run to keep the current score in this browser.</p>
              )}
            </div>
          )}
          <canvas
            ref={canvasRef}
            className="release-canvas"
            tabIndex={0}
            aria-label="Interactive Release Run game. Click or drag to steer, use arrow keys or W A S D, hold Space to boost. Right-click to fire the Debugger when equipped. After map 5, avoid Voids — they pull you in and end the run on contact."
          />
          <div
            className="game-status-bar"
            aria-label={`Map ${hud.level}: ${hud.collected} of ${hud.total} skills collected`}
            aria-live="polite"
          >
            <div>
              {hud.phase === 'boss' ? (
                <strong style={{ background: '#d92d20' }}>BOSS</strong>
              ) : (
                <strong>Map {hud.level}</strong>
              )}
              {hud.phase !== 'boss' && (
                <span>
                  {hud.collected}/{hud.total} skills
                </span>
              )}
              {hud.phase === 'boss' && hud.bossMaxHp > 0 && (
                <span>
                  HP {hud.bossHp}/{hud.bossMaxHp}
                </span>
              )}
            </div>
            {hud.phase !== 'boss' ? (
              <div
                className="game-progress-track"
                aria-hidden="true"
                style={
                  {
                    '--progress': `${hud.total > 0 ? Math.round((hud.collected / hud.total) * 100) : 0}%`,
                  } as CSSProperties
                }
              >
                <i />
              </div>
            ) : (
              <div
                className="game-progress-track"
                aria-hidden="true"
                style={
                  {
                    '--progress': `${hud.bossMaxHp > 0 ? Math.round(((hud.bossMaxHp - hud.bossHp) / hud.bossMaxHp) * 100) : 0}%`,
                  } as CSSProperties
                }
              >
                <i />
              </div>
            )}
            <div className="game-run-meta">
              {hud.phase !== 'boss' && <span>{hud.blockers} blockers</span>}
              {hud.bugsAlive > 0 && <span>{hud.bugsAlive} bugs</span>}
              <span>{hud.difficulty}x pressure</span>
              {hud.canShoot && <span>🔍 Debugger</span>}
              {hud.powerUp && <span>{hud.powerUp === 'speed' ? '⚡' : '🛡'} {hud.powerUpSeconds}s</span>}
              {hud.sevWells > 0 && <span>{hud.sevWells} Void{hud.sevWells > 1 ? 's' : ''}</span>}
            </div>
          </div>
          <p className="game-message">{hud.message}</p>
        </div>
      </div>
    </section>
  )
}

type NavigateHandler = (event: MouseEvent<HTMLAnchorElement>, target: string) => void

function BadgeList({ badges }: { badges: string[] }) {
  return (
    <ul className="badge-list" aria-label="Technologies and product qualities">
      {badges.map((badge) => (
        <li key={badge}>{badge}</li>
      ))}
    </ul>
  )
}

function ShowcaseVisual({ showcase }: { showcase: Showcase }) {
  if (showcase.visual) {
    return (
      <div className={`showcase-visual has-image ${showcase.visualMode ?? 'wide'}`}>
        <img src={showcase.visual.src} alt={showcase.visual.alt} loading="lazy" decoding="async" />
        <span className="showcase-visual-label">{showcase.title}</span>
      </div>
    )
  }

  return (
    <div className="showcase-visual placeholder" aria-hidden="true">
      <span>{showcase.title}</span>
      <i />
      <i />
      <i />
    </div>
  )
}

function ShowcaseCard({ showcase, onNavigate }: { showcase: Showcase; onNavigate: NavigateHandler }) {
  const isInternalCaseStudy = showcase.caseStudyHref.startsWith('/') || showcase.caseStudyHref.startsWith('#')

  return (
    <article className={`showcase-card${showcase.featured ? ' featured' : ''}`} data-animate>
      <ShowcaseVisual showcase={showcase} />
      <div className="showcase-card-body">
        <p className="showcase-subtitle">{showcase.subtitle}</p>
        <h3>{showcase.title}</h3>
        <p>{showcase.description}</p>
        <BadgeList badges={showcase.badges} />
        <ul className="showcase-proof" aria-label={`${showcase.title} proof points`}>
          {showcase.proof.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <div className="showcase-actions">
          <a
            className="button primary"
            href={showcase.caseStudyHref}
            onClick={isInternalCaseStudy ? (event) => onNavigate(event, showcase.caseStudyHref) : undefined}
          >
            {showcase.caseStudyLabel ?? 'Read case study'}
          </a>
          {showcase.appHref && (
            <a className="button light" href={showcase.appHref} target="_blank" rel="noreferrer">
              {showcase.appLabel ?? 'Open app'}
            </a>
          )}
          {showcase.sourceHref && (
            <a className="button surface" href={showcase.sourceHref} target="_blank" rel="noreferrer">
              View source
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

function ProjectShowcasesSection({ onNavigate }: { onNavigate: NavigateHandler }) {
  return (
    <section className="showcase-section" id="showcases-preview" aria-labelledby="showcases-preview-title">
      <div className="showcase-section-inner">
        <div className="section-heading" data-animate>
          <p className="eyebrow">Project Showcases</p>
          <h2 id="showcases-preview-title">Public products and proof assets.</h2>
          <p>
            Case-study level work with visible product decisions, launch paths, privacy
            tradeoffs, customer feedback, and enough context for a hiring team to judge the work.
          </p>
        </div>
        <div className="showcase-grid">
          {showcases.map((showcase) => (
            <ShowcaseCard showcase={showcase} onNavigate={onNavigate} key={showcase.title} />
          ))}
        </div>
      </div>
    </section>
  )
}

function ShowcasesIndex({ onNavigate }: { onNavigate: NavigateHandler }) {
  return (
    <section className="showcases-page" aria-labelledby="showcases-title">
      <div className="showcases-hero" data-animate>
        <p className="eyebrow">Showcases</p>
        <h1 id="showcases-title">Project Showcases</h1>
        <p>
          Public products, mobile apps, and shipped tools that show how I turn messy
          problems into working software people can actually use.
        </p>
      </div>
      <div className="showcase-grid showcase-index-grid">
        {showcases.map((showcase) => (
          <ShowcaseCard showcase={showcase} onNavigate={onNavigate} key={showcase.title} />
        ))}
      </div>
    </section>
  )
}

function CaseSection({
  title,
  children,
}: {
  title: string
  children: ReactNode
}) {
  return (
    <section className="case-study-block" data-animate>
      <h2>{title}</h2>
      {children}
    </section>
  )
}

function CaseBullets({ items }: { items: string[] }) {
  return (
    <ul className="case-bullets">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  )
}

function ArchitectureDiagram() {
  return (
    <div className="architecture-diagram" aria-label="Spire Vault architecture diagram">
      <div>
        <strong>macOS app</strong>
        <span>local run parser + co-op presence</span>
      </div>
      <div>
        <strong>Web companion</strong>
        <span>browser co-op finder</span>
      </div>
      <i aria-hidden="true" />
      <div>
        <strong>Cloudflare Worker</strong>
        <span>Steam verification + presence API</span>
      </div>
      <div>
        <strong>Presence store</strong>
        <span>minimal matchmaking data</span>
      </div>
      <div>
        <strong>Steam OpenID</strong>
        <span>identity without passwords</span>
      </div>
      <i aria-hidden="true" />
      <div>
        <strong>Run Coach overlay</strong>
        <span>live save read + screen capture</span>
      </div>
      <div>
        <strong>AI provider</strong>
        <span>BYO OpenAI / Anthropic key</span>
      </div>
    </div>
  )
}

function SpireVaultCaseStudy({ onNavigate }: { onNavigate: NavigateHandler }) {
  return (
    <article className="case-study-page" aria-labelledby="spire-vault-title">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <a href={showcasesRoute} onClick={(event) => onNavigate(event, showcasesRoute)}>
          Showcases
        </a>
        <span aria-hidden="true">/</span>
        <span>Spire Vault</span>
      </nav>

      <header className="case-study-hero">
        <div className="case-study-hero-copy" data-animate>
          <p className="eyebrow">Public Product Case Study</p>
          <h1 id="spire-vault-title">Spire Vault</h1>
          <p className="case-study-subtitle">
            A privacy-first Slay the Spire 2 companion: co-op discovery, local run
            analytics, and a live AI run coach.
          </p>
          <p>
            Spire Vault started with a small but real multiplayer gap: STS2 co-op runs
            through Steam friends, but players had no lightweight way to find someone
            online before friending them. I built a free, open-source companion app that
            creates that discovery layer without modifying the game or collecting private
            run data. It has since grown into a public community of 50+ players, added a
            live AI Run Coach overlay, and is now the testbed for a custom decision model
            trained on Monte Carlo run simulation.
          </p>
          <BadgeList badges={['Live product', '50+ players', 'Open source', 'Steam OpenID', 'Cloudflare Worker', 'Native macOS', 'Web companion', 'AI Run Coach (Beta)', 'Local-first analytics']} />
          <div className="showcase-actions">
            <a className="button primary" href={spireVaultSiteUrl} target="_blank" rel="noreferrer">
              Open Spire Vault
            </a>
            <a className="button light" href={spireVaultAppUrl} target="_blank" rel="noreferrer">
              Try Web Companion
            </a>
            <a className="button surface" href={spireVaultGithubUrl} target="_blank" rel="noreferrer">
              View GitHub
            </a>
            <a className="button surface" href={spireVaultSecurityUrl} target="_blank" rel="noreferrer">
              Security Notes
            </a>
          </div>
        </div>
        <div className="case-study-hero-media">
          <img
            src="/showcases/spire-vault/web-overview.jpg"
            alt="Spire Vault dashboard showing win rate, run history, streaks, and per-character stats"
            loading="eager"
            decoding="async"
          />
        </div>
      </header>

      <section className="case-study-proof" aria-label="Spire Vault proof points">
        {['Live public app', '50+ players signed up', 'AI Run Coach (Beta)', 'MIT licensed', 'Native macOS + web companion'].map((item) => (
          <span data-animate key={item}>{item}</span>
        ))}
      </section>
      <p className="case-study-note" data-animate>
        Spire Vault is not affiliated with Mega Crit, is not a mod, and does not
        modify Slay the Spire 2.
      </p>

      <div className="case-study-content">
        <CaseSection title="Steam-friend-gated co-op created a discovery gap.">
          <p>
            Slay the Spire 2 co-op uses Steam friends for multiplayer, which makes sense for
            trust and invite flow. But it leaves players with a practical problem: before you
            can play, you need to already know someone. In practice, that means scrolling
            Discord, guessing who is online, and trying to find someone close to your skill
            level or ascension goal.
          </p>
          <CaseBullets
            items={[
              'No lightweight live co-op queue',
              'Hard to filter by skill, tier, or status',
              'Discord discovery is noisy',
              'Steam handles invites, but not discovery',
              'Players need a bridge between “I want to play” and “I have someone to invite”',
            ]}
          />
        </CaseSection>

        <CaseSection title="A small discovery layer before Steam takes over.">
          <p>
            Spire Vault does not replace Steam multiplayer. It gives players a live presence
            layer: who is online, what tier they are at, what status they set, and how to
            reach out. Once two players connect, the actual friend, invite, and game flow
            continues through Steam and STS2 like normal.
          </p>
          <CaseBullets
            items={[
              'Steam OpenID sign-in',
              'Live player presence',
              'Status and tier display',
              'Optional Discord handle',
              'Steam profile reach-out',
              'No game modification, DLL injection, or ModTheSpire dependency',
            ]}
          />
          <figure className="case-study-image">
            <img
              src="/showcases/spire-vault/coop-lobby.jpg"
              alt="Spire Vault co-op lobby with 50+ players signed up, live lobby cards, and tier badges"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              Live co-op feed from the public app: 50+ players signed up, lobby cards
              with seat counts and tier badges, and Steam-verified presence.
            </figcaption>
          </figure>
        </CaseSection>

        <CaseSection title="Run history stays on the player’s machine.">
          <p>
            The run tracker reads the `.run` JSON files STS2 already writes locally. It
            computes stats in the app and browser instead of uploading player history to a
            server.
          </p>
          <CaseBullets
            items={[
              'Per-character win rate',
              'Ascension breakdown',
              'Top relics',
              'Top picked cards',
              'Local file parsing',
              'No private run upload',
            ]}
          />
          <figure className="case-study-image">
            <img
              src="/showcases/spire-vault/web-characters.jpg"
              alt="Spire Vault Characters tab with per-character win rates parsed entirely on-device"
              loading="lazy"
              decoding="async"
            />
            <figcaption>
              Per-character win rates, computed in the browser from local save files. No
              run history is uploaded.
            </figcaption>
          </figure>
        </CaseSection>

        <CaseSection title="A live AI run coach that reads your actual run.">
          <p>
            Run Coach (Beta) is an opt-in floating overlay that answers “what should I play
            next?” using your live run state. On macOS it rides over fullscreen STS2 as a
            260×40 pill that is invisible to screen recordings, so it is streamer-safe by
            default. On the web it runs as a real always-on-top window via the Document
            Picture-in-Picture API.
          </p>
          <CaseBullets
            items={[
              'Reads your live current_run.save: character, HP, gold, deck, and relics',
              'Captures the active display via ScreenCaptureKit (macOS) or getDisplayMedia (web)',
              'Quick-ask chips: Card pick, Boss relic, Shop, Path, Event, Fight, Plan',
              'Path chip reads the real map and tells you left, right, or straight',
              'Bring-your-own OpenAI or Anthropic key — keys never touch Vault servers',
              'No process injection, no DLL hooks, no Vault-hosted AI, no silent telemetry',
            ]}
          />
        </CaseSection>

        <CaseSection title="Building a custom decision model with Monte Carlo simulation.">
          <p>
            The bring-your-own-key coach proves the workflow, but it depends on a
            third-party model and a user’s API spend. The current R&D direction is a
            dedicated Spire Vault model: simulate large numbers of runs with Monte Carlo
            rollouts, score the decisions that actually correlate with wins, and train a
            smaller model on that signal so the coach can give grounded, game-specific
            advice without renting a general-purpose LLM per query.
          </p>
          <CaseBullets
            items={[
              'Monte Carlo run simulation to generate decision/outcome data at scale',
              'Outcome scoring tied to real win-rate signal, not generic prompt advice',
              'Goal: a self-hosted model that removes the per-query API dependency',
              'Keeps the same privacy posture — training on simulated, not private, runs',
              'In progress: early experimentation, not yet shipped to users',
            ]}
          />
        </CaseSection>

        <CaseSection title="Simple stack, low cost, audit-friendly.">
          <p>
            The architecture is intentionally small: native macOS app, browser companion,
            Cloudflare Worker backend, static marketing site, Steam OpenID verification,
            minimal presence records, public source, and an MIT license. It is designed
            for low-cost community use rather than inflated infrastructure.
          </p>
          <ArchitectureDiagram />
        </CaseSection>

        <CaseSection title="Privacy was a product feature, not an afterthought.">
          <p>
            Because the app touches game history and Steam identity, the trust model needed
            to be obvious. The design keeps run history local, uses Steam OpenID so passwords
            never touch my server, and stores only the minimum required presence data for
            co-op discovery.
          </p>
          <CaseBullets
            items={[
              'Steam password never touches Spire Vault',
              'Local run data never leaves the machine',
              'Presence data is minimal and user-controlled',
              'Source code is public',
              'Security documentation is available',
              'Users can audit or self-host',
            ]}
          />
        </CaseSection>

        <CaseSection title="Pragmatic decisions that kept the product shippable.">
          <div className="decision-grid">
            {[
              ['Steam OpenID', 'Identity without building a username/password system or handling Steam credentials.'],
              ['Cloudflare Worker', 'Small backend, low operating cost, simple deployment, and easy public audit surface.'],
              ['Local-first parsing', 'Player run history remains private while still powering useful stats.'],
              ['Browser companion', 'Windows and Linux players can use the co-op finder without waiting for native ports.'],
              ['No modding path', 'Avoided DLL injection and ModTheSpire so the app stays safe, external, and trustworthy.'],
              ['Open source', 'Reduced trust friction by making the full stack visible.'],
            ].map(([title, body]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </CaseSection>

        <CaseSection title="Built end-to-end.">
          <div className="built-grid">
            <article>
              <h3>Product</h3>
              <CaseBullets
                items={[
                  'Positioning',
                  'Landing page',
                  'Onboarding copy',
                  'User flow',
                  'Trust and security explanation',
                ]}
              />
            </article>
            <article>
              <h3>Engineering</h3>
              <CaseBullets
                items={[
                  'Steam OpenID flow',
                  'Cloudflare Worker backend',
                  'Native macOS app',
                  'Browser companion',
                  'Local run parser',
                  'Live presence feed',
                  'AI Run Coach overlay (NSPanel + Document PiP)',
                  'Custom model R&D (Monte Carlo simulation)',
                  'Deployment and release structure',
                  'GitHub repo and docs',
                ]}
              />
            </article>
          </div>
        </CaseSection>

        <CaseSection title="Live, growing, and being tested publicly.">
          <p>
            Spire Vault is live now with a growing public community. The co-op discovery
            loop is validating: players are signing in with Steam, posting lobbies, and
            finding partners faster than scrolling Discord. The current focus is deepening
            the AI Run Coach and standing up the custom decision model.
          </p>
          <CaseBullets
            items={[
              '50+ players signed up on the live co-op feed',
              'Steam OpenID sign-in and real lobby activity',
              'Reddit launch post generated early attention',
              'AI Run Coach (Beta) shipped behind an opt-in tab',
              'Next priority: custom Monte Carlo-trained model',
            ]}
          />
        </CaseSection>

        <CaseSection title="Why this belongs in my portfolio.">
          <p>
            This project shows the same engineering instincts I use in commercial systems:
            isolate the real workflow gap, design the smallest useful system, make privacy
            and trust explicit, ship the product, document the architecture, and keep the
            operating model simple.
          </p>
          <CaseBullets
            items={[
              'Product judgment',
              'Full-stack implementation',
              'Auth and identity',
              'Privacy-first design',
              'Cloud deployment',
              'AI integration and applied ML R&D',
              'Public launch and community growth',
              'Open-source documentation',
            ]}
          />
        </CaseSection>

        <section className="case-links" data-animate aria-labelledby="spire-links-title">
          <h2 id="spire-links-title">Links</h2>
          <div className="case-link-grid">
            <a href={spireVaultSiteUrl} target="_blank" rel="noreferrer">Spire Vault website</a>
            <a href={spireVaultAppUrl} target="_blank" rel="noreferrer">Web companion</a>
            <a href={spireVaultGithubUrl} target="_blank" rel="noreferrer">GitHub source</a>
            <a href={spireVaultSecurityUrl} target="_blank" rel="noreferrer">Security notes</a>
            <a href={showcasesRoute} onClick={(event) => onNavigate(event, showcasesRoute)}>Back to showcases</a>
          </div>
        </section>
      </div>
    </article>
  )
}

function StringHandsCaseStudy({ onNavigate }: { onNavigate: NavigateHandler }) {
  return (
    <article className="case-study-page product-case-page" aria-labelledby="stringhands-title">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <a href={showcasesRoute} onClick={(event) => onNavigate(event, showcasesRoute)}>
          Showcases
        </a>
        <span aria-hidden="true">/</span>
        <span>StringHands</span>
      </nav>

      <header className="case-study-hero">
        <div className="case-study-hero-copy" data-animate>
          <p className="eyebrow">Founder Product Case Study</p>
          <h1 id="stringhands-title">StringHands / HygroMount</h1>
          <p className="case-study-subtitle">
            A physical product launch handled with the same discipline as commercial software.
          </p>
          <p>
            StringHands gave me a clean proof point outside pure code: identify a niche
            customer problem, validate demand, create the brand, coordinate manufacturing,
            ship the listing, support real buyers, and turn feedback into the next product
            loop.
          </p>
          <BadgeList badges={['Founder-led', 'Amazon launch', 'Brand + website', 'Manufacturing', 'Customer research', 'Product operations']} />
          <div className="showcase-actions">
            <a className="button primary" href={hygroMountUrl} target="_blank" rel="noreferrer">
              View HygroMount
            </a>
            <a className="button light" href="/#contact" onClick={(event) => onNavigate(event, '#contact')}>
              Email Corey
            </a>
            <a className="button surface" href={showcasesRoute} onClick={(event) => onNavigate(event, showcasesRoute)}>
              Back to showcases
            </a>
          </div>
        </div>
        <div className="case-study-hero-media product-hero-media">
          <img
            src="/project-images/hygromount.jpg"
            alt="HygroMount guitar wall mount with built-in hygrometer product photography"
            loading="eager"
            decoding="async"
          />
        </div>
      </header>

      <section className="case-study-proof" aria-label="StringHands proof points">
        {['Live Amazon product', '4.7-star rating', 'Artist endorsement', 'Customer feedback loop'].map((item) => (
          <span data-animate key={item}>{item}</span>
        ))}
      </section>

      <div className="case-study-content">
        <CaseSection title="The work started before the product existed.">
          <p>
            This was not a handoff from a finished spec. I had to turn a product idea into a
            real market test: customer discovery, positioning, supplier coordination,
            packaging decisions, listing copy, photography, and launch readiness.
          </p>
          <CaseBullets
            items={[
              'Customer surveys and feedback collection',
              'Brand, website, and product positioning',
              'Supplier coordination and manufacturing checks',
              'Amazon listing, copy, images, and launch path',
              'Post-launch review and iteration loop',
            ]}
          />
        </CaseSection>

        <CaseSection title="The product needed trust immediately.">
          <p>
            A guitar wall mount with a built-in hygrometer has to feel credible fast:
            musicians care about instrument safety, humidity, fit, finish, and whether the
            product looks like it belongs near expensive gear.
          </p>
          <div className="case-study-gallery product-gallery">
            <img
              src="/project-images/hygromount.jpg"
              alt="HygroMount mounted product close-up"
              loading="lazy"
              decoding="async"
            />
            <img
              src="/project-images/jason-richardson-hygromount.jpg"
              alt="Jason Richardson holding HygroMount packaging"
              loading="lazy"
              decoding="async"
            />
          </div>
          <blockquote className="case-pullquote">
            <span aria-hidden="true">&ldquo;</span>
            I trust the HygroMount to keep my guitars safe.
            <cite>Jason Richardson - All That Remains / Ernie Ball Music Man signature artist</cite>
          </blockquote>
        </CaseSection>

        <CaseSection title="What this proves for commercial software work.">
          <p>
            The useful part for hiring teams is not just that I launched an Amazon product.
            It is that the same operating habits apply to software: find the real constraint,
            make the value obvious, reduce trust friction, ship something concrete, and keep
            learning from users after launch.
          </p>
          <div className="decision-grid">
            {[
              ['Product judgment', 'Moved from idea to validated product direction instead of building from assumptions.'],
              ['End-to-end ownership', 'Owned brand, vendors, product copy, launch flow, customer feedback, and iteration.'],
              ['Customer empathy', 'Designed around musicians protecting real instruments, not an abstract feature list.'],
              ['Operational detail', 'Handled manufacturing, QC, logistics, Amazon constraints, and support realities.'],
              ['Market signal', 'Reached live sales, reviews, and public endorsement without enterprise scaffolding.'],
              ['Builder range', 'Shows I can work outside one narrow stack when the business problem requires it.'],
            ].map(([title, body]) => (
              <article key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </article>
            ))}
          </div>
        </CaseSection>

        <CaseSection title="Built end-to-end.">
          <div className="built-grid">
            <article>
              <h3>Product</h3>
              <CaseBullets
                items={[
                  'Customer research',
                  'Product positioning',
                  'Brand and web presence',
                  'Amazon listing and launch',
                  'Review and feedback loop',
                ]}
              />
            </article>
            <article>
              <h3>Operations</h3>
              <CaseBullets
                items={[
                  'Supplier coordination',
                  'Manufacturing communication',
                  'Quality checks',
                  'Packaging and photography',
                  'Iteration backlog from buyers',
                ]}
              />
            </article>
          </div>
        </CaseSection>

        <section className="case-links" data-animate aria-labelledby="stringhands-links-title">
          <h2 id="stringhands-links-title">Links</h2>
          <div className="case-link-grid">
            <a href={hygroMountUrl} target="_blank" rel="noreferrer">HygroMount on Amazon</a>
            <a href="/#contact" onClick={(event) => onNavigate(event, '#contact')}>Discuss product work</a>
            <a href={showcasesRoute} onClick={(event) => onNavigate(event, showcasesRoute)}>Back to showcases</a>
          </div>
        </section>
      </div>
    </article>
  )
}

function ResumeView({ onNavigate }: { onNavigate: NavigateHandler }) {
  return (
    <section className="resume-page" id="resume" aria-labelledby="resume-title">
      <div className="resume-hero">
        <div>
          <p className="eyebrow">Resume</p>
          <h1 id="resume-title">Corey Crooks</h1>
          <p>
            Senior software engineer and systems architect building enterprise systems,
            distributed APIs, cloud platforms, and shipped products across healthcare,
            fintech, and aerospace.
          </p>
        </div>
        <div className="resume-actions">
          <a className="button primary" href={resumePath} download>
            Download PDF
          </a>
          <button className="button light resume-print" type="button" onClick={() => window.print()}>
            Print / Save PDF
          </button>
          <a className="button outline resume-back" href="#top" onClick={(event) => onNavigate(event, '#top')}>
            Back to site
          </a>
        </div>
      </div>

      <article className="resume-document">
        <header className="resume-document-header">
          <div>
            <h2>Corey Crooks</h2>
            <p>Baden, PA | corey.c.crooks@gmail.com | coreycrooks.com | github.com/c3rooks</p>
          </div>
          <a
            href="https://www.upwork.com/freelancers/~01f1b62218ec5072ea"
            target="_blank"
            rel="noreferrer"
          >
            Upwork profile
          </a>
        </header>

        <section className="resume-section">
          <h3>Summary</h3>
          <p>
            Software developer with 12+ years of experience building commercial and
            enterprise software across healthcare, consulting, cloud delivery, workflow
            automation, APIs, and product work. Expert-Vetted on Upwork with $200K+
            earned, 4,758 verified freelance hours, and 5-star client feedback.
          </p>
        </section>

        <section className="resume-section">
          <h3>Core Skills</h3>
          <div className="resume-skill-grid">
            {resumeSkillGroups.map((item) => (
              <p key={item.label}>
                <strong>{item.label}</strong>
                {item.value}
              </p>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <h3>Professional Experience</h3>
          <div className="resume-list">
            {resumeExperience.map((item) => (
              <section className="resume-item" key={`${item.org}-${item.role}`}>
                <div className="resume-item-heading">
                  <div>
                    <h4>{item.org}</h4>
                    <p>{item.location}</p>
                  </div>
                  <span>{item.dates}</span>
                </div>
                <p className="resume-role">{item.role}</p>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>

        <section className="resume-section">
          <h3>Selected Projects</h3>
          <ul className="resume-compact-list">
            {resumeProjects.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>

        <section className="resume-section">
          <h3>Founder Work</h3>
          <div className="resume-item">
            <div className="resume-item-heading">
              <div>
                <h4>StringHands LLC</h4>
                <p>Remote</p>
              </div>
              <span>May 2025 - Present</span>
            </div>
            <p className="resume-role">Founder, Commercial Product Operator</p>
            <ul>
              <li>Built the brand, website, market research process, and customer survey loop from scratch.</li>
              <li>Coordinated product design, manufacturing, quality checks, and launch readiness.</li>
              <li>Launched HygroMount on Amazon and managed iteration from customer feedback.</li>
            </ul>
          </div>
        </section>

        <section className="resume-section">
          <h3>Education & Certifications</h3>
          <ul className="resume-compact-list">
            <li>B.S. Computer Science, University of Pittsburgh | 2009 - 2014</li>
            <li>A.S. Applied Science, Community College of Allegheny County | 2006 - 2009</li>
            <li>SAFe Agile Certification | 2022</li>
          </ul>
        </section>
      </article>
    </section>
  )
}

function App() {
  const [route, setRoute] = useState(getCurrentRoute)

  useEffect(() => {
    const handleRouteChange = () => setRoute(getCurrentRoute())

    window.addEventListener('hashchange', handleRouteChange)
    window.addEventListener('popstate', handleRouteChange)
    return () => {
      window.removeEventListener('hashchange', handleRouteChange)
      window.removeEventListener('popstate', handleRouteChange)
    }
  }, [])

  useEffect(() => {
    window.requestAnimationFrame(() => {
      if (route.path !== homeRoute || route.hash === resumeRoute || route.hash === '#top') {
        window.scrollTo({ top: 0 })
        return
      }

      document.getElementById(route.hash.slice(1))?.scrollIntoView()
    })
  }, [route.path, route.hash])

  useEffect(() => {
    const baseUrl = 'https://coreycrooks.com'
    const defaultTitle = 'Corey Crooks | Senior Software Engineer & Systems Architect'
    const defaultDescription =
      'Corey Crooks builds commercial software for companies: full-stack web apps, modern websites, native mobile apps, APIs, cloud delivery, DevOps, and workflow automation.'
    const metadata =
      route.path === spireVaultRoute
        ? {
            title: 'Spire Vault Case Study | Corey Crooks',
            description:
              'Case study for Spire Vault, an open-source Slay the Spire 2 companion app by Corey Crooks: Steam OpenID, Cloudflare Workers, local-first run tracking, a 50+ player co-op feed, a live AI Run Coach, and a custom Monte Carlo-trained decision model in development.',
            url: `${baseUrl}${spireVaultRoute}`,
            image: `${baseUrl}/showcases/spire-vault/og.png`,
            type: 'article',
          }
        : route.path === stringHandsRoute
          ? {
              title: 'StringHands HygroMount Case Study | Corey Crooks',
              description:
                'Case study for StringHands and HygroMount, a founder-led product launch by Corey Crooks covering customer research, brand, manufacturing, Amazon launch, and product iteration.',
              url: `${baseUrl}${stringHandsRoute}`,
              image: `${baseUrl}/project-images/hygromount.jpg`,
              type: 'article',
            }
        : route.path === showcasesRoute
          ? {
              title: 'Project Showcases | Corey Crooks',
              description:
                'Project showcases from Corey Crooks covering public products, mobile apps, shipped tools, privacy-first architecture, and commercial software delivery.',
              url: `${baseUrl}${showcasesRoute}`,
              image: `${baseUrl}/showcases/spire-vault/og.png`,
              type: 'website',
            }
          : {
              title: defaultTitle,
              description: defaultDescription,
              url: `${baseUrl}/`,
              image: `${baseUrl}/profile/og-image.jpg`,
              type: 'profile',
            }

    document.title = metadata.title
    setMetaTag("meta[name='description']", 'name', 'description', metadata.description)
    setMetaTag("meta[property='og:type']", 'property', 'og:type', metadata.type)
    setMetaTag("meta[property='og:url']", 'property', 'og:url', metadata.url)
    setMetaTag("meta[property='og:title']", 'property', 'og:title', metadata.title)
    setMetaTag("meta[property='og:description']", 'property', 'og:description', metadata.description)
    setMetaTag("meta[property='og:image']", 'property', 'og:image', metadata.image)
    setMetaTag("meta[property='og:image:secure_url']", 'property', 'og:image:secure_url', metadata.image)
    setMetaTag("meta[name='twitter:title']", 'name', 'twitter:title', metadata.title)
    setMetaTag("meta[name='twitter:description']", 'name', 'twitter:description', metadata.description)
    setMetaTag("meta[name='twitter:image']", 'name', 'twitter:image', metadata.image)
    setCanonical(metadata.url)
  }, [route.path])

  useEffect(() => {
    const root = document.documentElement
    const elements = Array.from(document.querySelectorAll<HTMLElement>('[data-animate]'))

    root.classList.add('reveal-ready')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            return
          }

          const target = entry.target as HTMLElement
          target.dataset.visible = 'true'
          observer.unobserve(target)
        })
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.15 },
    )

    elements.forEach((element) => observer.observe(element))

    return () => {
      observer.disconnect()
      root.classList.remove('reveal-ready')
    }
  }, [route.path, route.hash])

  const isHomeRoute = route.path === homeRoute
  const isResumeView = isHomeRoute && route.hash === resumeRoute
  const isShowcasesView = route.path === showcasesRoute
  const isSpireVaultView = route.path === spireVaultRoute
  const isStringHandsView = route.path === stringHandsRoute

  const navigateToRoute: NavigateHandler = (event, target) => {
    event.preventDefault()
    const normalizedTarget = normalizeRouteTarget(target)
    window.history.pushState(null, '', normalizedTarget)
    setRoute({
      path: getRoutePath(normalizedTarget),
      hash: getRouteHash(normalizedTarget),
    })
  }

  return (
    <>
      <a className="skip-link" href="#top">
        Skip to main content
      </a>
      <header className="site-header" aria-label="Primary navigation">
        <div className="nav-inner">
          <a className="brand" href="/#top" aria-label="Corey Crooks home" onClick={(event) => navigateToRoute(event, '#top')}>
            <span className="brand-mark" aria-hidden="true">
              C3
            </span>
            <span>Corey Crooks</span>
          </a>
          <nav className="nav-links" aria-label="Portfolio sections">
            <a
              href={`/${resumeRoute}`}
              aria-current={isResumeView ? 'page' : undefined}
              onClick={(event) => navigateToRoute(event, resumeRoute)}
            >
              Resume
            </a>
            <a
              href={showcasesRoute}
              aria-current={isShowcasesView || isSpireVaultView || isStringHandsView ? 'page' : undefined}
              onClick={(event) => navigateToRoute(event, showcasesRoute)}
            >
              Showcases
            </a>
            <a href="/#work" onClick={(event) => navigateToRoute(event, '#work')}>
              Work
            </a>
            <a href="/#experience" onClick={(event) => navigateToRoute(event, '#experience')}>
              Experience
            </a>
            <a href="/#contact" onClick={(event) => navigateToRoute(event, '#contact')}>
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {isResumeView ? (
          <ResumeView onNavigate={navigateToRoute} />
        ) : isSpireVaultView ? (
          <SpireVaultCaseStudy onNavigate={navigateToRoute} />
        ) : isStringHandsView ? (
          <StringHandsCaseStudy onNavigate={navigateToRoute} />
        ) : isShowcasesView ? (
          <ShowcasesIndex onNavigate={navigateToRoute} />
        ) : (
          <>
            <section className="hero" aria-labelledby="intro-title">
          <div className="hero-image" aria-hidden="true" />
          <div className="hero-inner">
            <div className="hero-top">
              <div className="hero-copy" data-animate>
                <p className="eyebrow">Senior Software Engineer &amp; Systems Architect | Baden, PA | Remote</p>
                <h1 id="intro-title">Products, websites, mobile apps, and cloud software for companies.</h1>
                <p>
                  12+ years building and shipping software end-to-end — enterprise systems at
                  UPMC, consulting for Bosch, Pratt &amp; Whitney, and H&amp;R Block, plus my own
                  launched products: a native iOS app on the App Store, an open-source companion
                  with 1,000+ clones in two weeks, and a physical product on Amazon at 4.7 stars.
                  Expert-Vetted on Upwork with $200K+ earned and a 5.0 average rating. Open to
                  full-time, contract, and fixed-scope work.
                </p>
                <div className="hero-actions" aria-label="Primary actions">
                  <a className="button primary" href={inquiryMailto}>
                    Start a project
                  </a>
                  <a
                    className="button light"
                    href={`/${resumeRoute}`}
                    onClick={(event) => navigateToRoute(event, resumeRoute)}
                  >
                    View resume
                  </a>
                  <a className="button dark" href={upworkUrl} target="_blank" rel="noreferrer">
                    Upwork
                  </a>
                  <a className="button outline" href={githubUrl} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                </div>
                <p className="hero-microcopy">
                  Reply within 24 hours on weekdays &middot; no gatekeepers &middot;
                  direct to me.
                </p>
              </div>

              <aside className="hero-profile" data-animate aria-label="Corey Crooks profile summary">
                <div className="hero-profile-head">
                  <img
                    src="/profile/corey-crooks-v2.jpg"
                    alt="Corey Crooks, senior software engineer and systems architect, portrait"
                    width="280"
                    height="280"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                  <span>Corey Crooks</span>
                </div>
                <strong>Senior Software Engineer &amp; Systems Architect</strong>
                <ul>
                  <li>Senior engineer at UPMC &middot; 12+ years</li>
                  <li>Shipped to the App Store, Amazon &amp; open source</li>
                  <li>Expert-Vetted on Upwork &middot; $200K+ earned</li>
                </ul>
              </aside>
            </div>

            <div className="hero-proof" aria-label="Career proof points">
              {metrics.map((item) => (
                <article data-animate key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ProjectShowcasesSection onNavigate={navigateToRoute} />

        <BuildRunGame />

        <section className="logos-band" aria-label="Selected clients and employers">
          <div className="logos-inner">
            <p className="logos-label" data-animate>
              Shipped work for teams at
            </p>
            <ul className="logos-list" data-animate>
              {clientLogos.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section snapshot-section" aria-labelledby="snapshot-title">
          <div className="section-heading" data-animate>
            <p className="eyebrow">What I Build</p>
            <h2 id="snapshot-title">A practical builder for commercial software work.</h2>
            <p>
              The value is range: take a prototype, workflow, business requirement, or
              messy existing app and turn it into shippable software a team can operate.
            </p>
          </div>

          <div className="snapshot-grid">
            {snapshot.map((item, index) => (
              <article className="snapshot-card" data-animate key={item.title}>
                <span>0{index + 1}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>

          <div className="snapshot-stack" data-animate>
            <p className="snapshot-stack-label">Core stack</p>
            <div className="skill-list" aria-label="Core skills">
              {skills.map((skill) => (
                <span data-animate key={skill}>
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="upwork-section" id="upwork" aria-labelledby="upwork-title">
          <div className="upwork-inner">
            <div className="upwork-copy" data-animate>
              <p className="eyebrow">Marketplace Proof</p>
              <h2 id="upwork-title">Expert-Vetted on Upwork with paid client outcomes.</h2>
              <p>
                The profile backs up the claim: more than $200K earned, thousands of
                verified hours, 5-star client feedback, cloud delivery, DevOps, web
                development, SQL, documentation, and production support.
              </p>
              <a
                className="text-link"
                href="https://www.upwork.com/freelancers/~01f1b62218ec5072ea"
                target="_blank"
                rel="noreferrer"
              >
                View Upwork profile
              </a>
            </div>

            <div className="upwork-stats">
              {upworkStats.map((item) => (
                <article data-animate key={item.label}>
                  <strong>{item.value}</strong>
                  <span>{item.label}</span>
                </article>
              ))}
            </div>

            <div className="testimonial-grid">
              {testimonials.map((item) => (
                <blockquote data-animate key={item.context}>
                  <span className="testimonial-mark" aria-hidden="true">&ldquo;</span>
                  <p>{item.quote}</p>
                  <footer>
                    <span
                      className="testimonial-stars"
                      aria-label={`${item.stars} out of 5 stars`}
                    >
                      {'\u2605'.repeat(item.stars)}
                    </span>
                    <cite>{item.context}</cite>
                    <span className="testimonial-verified">Verified on Upwork</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section className="product-section" id="product" aria-labelledby="product-title">
          <div className="product-inner">
            <div className="product-copy" data-animate>
              <p className="eyebrow">Featured Product Build</p>
              <h2 id="product-title">Ascension Companion adds mobile product range.</h2>
              <p>
                A focused iOS build that shows modern Apple-platform work next to the
                commercial software background: SwiftUI, StoreKit 2, Vision, WidgetKit,
                persistence, and real UX states.
              </p>
              <ul>
                {productHighlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <a
                className="text-link"
                href="https://github.com/c3rooks/Ascension-Companion"
                target="_blank"
                rel="noreferrer"
              >
                View Ascension repository
              </a>
            </div>

            <div className="product-media" data-animate>
              <video
                src="/videos/ascension-companion-demo-h264.mp4"
                poster="/videos/ascension-poster.jpg"
                controls
                muted
                playsInline
                preload="metadata"
                aria-label="Ascension Companion iOS app demo video"
              >
                Your browser does not support embedded video. View the project on
                <a href="https://github.com/c3rooks/Ascension-Companion"> GitHub</a>.
              </video>
            </div>
          </div>

          <div className="mobile-gallery" aria-label="Ascension Companion screenshots">
            <img
              src="/ascension/deck-builder.jpg"
              alt="Ascension Companion iOS app deck builder screen"
              loading="lazy"
              decoding="async"
            />
            <img
              src="/ascension/cards.jpg"
              alt="Ascension Companion iOS app card browser screen"
              loading="lazy"
              decoding="async"
            />
            <img
              src="/ascension/map-scanner.png"
              alt="Ascension Companion iOS app map scanner using Vision framework OCR"
              loading="lazy"
              decoding="async"
            />
          </div>
        </section>

        <section className="section work-section" id="work" aria-labelledby="work-title">
          <div className="section-heading" data-animate>
            <p className="eyebrow">Selected Work</p>
            <h2 id="work-title">Products, APIs, automation, and tools.</h2>
            <p>
              A representative slice of public work across product ideas, backend automation,
              API design, network tooling, and web application development.
            </p>
          </div>

          <div className="project-grid">
            {projects.map((project) => (
              <article className={`project-card ${project.accent}`} data-animate key={project.title}>
                <a
                  className="project-image"
                  href={project.href}
                  target="_blank"
                  rel="noreferrer"
                >
                  <img
                    src={project.image}
                    alt={`${project.title} preview - ${project.stack}`}
                    loading="lazy"
                    decoding="async"
                  />
                </a>
                <div className="project-body">
                  <p>{project.stack}</p>
                  <h3>{project.title}</h3>
                  <span>{project.summary}</span>
                  <a href={project.href} target="_blank" rel="noreferrer">
                    View repository
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section
          className="section experience-section"
          id="experience"
          aria-labelledby="experience-title"
        >
          <div className="section-heading" data-animate>
            <p className="eyebrow">Experience</p>
            <h2 id="experience-title">Built for companies, clients, and customers.</h2>
            <p>
              Full-time engineering, freelance delivery, technical lead work, websites,
              apps, cloud, DevOps, and founder execution outside the usual corporate lane.
            </p>
          </div>

          <div className="experience-list">
            {experience.map((item) => (
              <article className="experience-item" data-animate key={`${item.org}-${item.role}`}>
                <div>
                  <span>{item.dates}</span>
                  <h3>{item.org}</h3>
                  <p>{item.role}</p>
                </div>
                <p>{item.details}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="faq-section" id="faq" aria-labelledby="faq-title">
          <div className="faq-inner">
            <div className="section-heading" data-animate>
              <p className="eyebrow">Hiring FAQ</p>
              <h2 id="faq-title">Answers to the first five questions recruiters ask.</h2>
              <p>
                If your question is not here, email it - I reply personally within 24
                hours on weekdays.
              </p>
            </div>

            <div className="faq-list">
              {hiringFaq.map((item) => (
                <details className="faq-item" data-animate key={item.q}>
                  <summary>
                    <span>{item.q}</span>
                    <span className="faq-icon" aria-hidden="true">+</span>
                  </summary>
                  <p>{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact" aria-labelledby="contact-title">
          <div className="contact-inner" data-animate>
            <p className="eyebrow">Available For New Work</p>
            <h2 id="contact-title">Tell me what you are trying to ship.</h2>
            <p>
              One short email with context gets a real reply - usually the same day.
              Full-time, contract, or project; web, mobile, API, or cloud.
            </p>

            <ul className="contact-promise" aria-label="What happens after you reach out">
              {responsePromise.map((item) => (
                <li key={item.label}>
                  <strong>{item.label}</strong>
                  <span>{item.value}</span>
                </li>
              ))}
            </ul>

            <div className="contact-actions">
              <a className="button primary" href={inquiryMailto}>
                Email a project brief
              </a>
              <a
                className="button light"
                href={upworkUrl}
                target="_blank"
                rel="noreferrer"
              >
                Upwork
              </a>
              <a
                className="button outline"
                href={`/${resumeRoute}`}
                onClick={(event) => navigateToRoute(event, resumeRoute)}
              >
                View resume
              </a>
            </div>

            <p className="contact-direct">
              Direct email:{' '}
              <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            </p>
          </div>
        </section>
          </>
        )}
      </main>

      <footer className="site-footer" role="contentinfo">
        <div className="site-footer-inner">
          <div className="site-footer-brand">
            <span className="site-footer-name">Corey Crooks</span>
            <span className="site-footer-meta">
              Senior Software Engineer &amp; Systems Architect &middot; Baden, PA
            </span>
          </div>
          <nav className="site-footer-links" aria-label="Footer links">
            <a href={`mailto:${contactEmail}`}>{contactEmail}</a>
            {linkedinUrl && (
              <a
                href={linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Corey Crooks on LinkedIn"
              >
                LinkedIn
              </a>
            )}
            <a
              href={githubUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Corey Crooks on GitHub"
            >
              GitHub
            </a>
            <a href={showcasesRoute} onClick={(event) => navigateToRoute(event, showcasesRoute)}>
              Showcases
            </a>
            <a
              href={upworkUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Corey Crooks on Upwork"
            >
              Upwork
            </a>
            <a href={`/${resumeRoute}`} onClick={(event) => navigateToRoute(event, resumeRoute)}>
              Resume
            </a>
          </nav>
          <span className="site-footer-copy">
            &copy; {new Date().getFullYear()} Corey Crooks. All rights reserved.
          </span>
        </div>
      </footer>
    </>
  )
}

export default App
