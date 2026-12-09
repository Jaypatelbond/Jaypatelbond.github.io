export const profile = {
  name: 'Jay Patel',
  role: 'Senior Android Engineer',
  email: 'Jaypatelbond7@gmail.com',
  location: 'Bangalore, India',
  timezone: 'Asia/Kolkata',
  resume: '/assets/docs/MyResume.pdf',
  resumeFile: 'Jay_Patel_Senior_Android_Engineer.pdf',
  resumePages: ['/assets/docs/resume/page-1.webp', '/assets/docs/resume/page-2.webp'],
  resumeUpdated: 'Dec 2026',
  photo: '/assets/img/profile.jpeg',
}

export const socials = [
  { label: 'GitHub', href: 'https://github.com/Jaypatelbond' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/jaypatelbond' },
  { label: 'Medium', href: 'https://medium.com/@Jaypatelbond' },
  { label: 'X / Twitter', href: 'https://twitter.com/Jaypatelbond' },
  { label: 'Stack Overflow', href: 'https://stackoverflow.com/users/9389209/jay-patel' },
  { label: 'Instagram', href: 'https://www.instagram.com/Jaypatelbond/' },
]

export const stats = [
  { value: 7, suffix: '+', label: 'Years shipping Android' },
  { value: 100, suffix: 'K+', label: 'Active users on one loyalty app' },
  { value: 80, suffix: '%', label: 'Fewer ANRs after a lifecycle refactor' },
  { value: 99.9, suffix: '%', label: 'Crash-free sessions held across releases', decimals: 1 },
]

export const manifesto =
  "I build Android apps that millions of shoppers open without thinking twice. Seven years across retail, e-commerce and loyalty taught me that the best engineering is invisible: screens that load fast, flows that never crash, and architecture the next engineer is glad to inherit."

export type Role = {
  company: string
  via?: string
  title: string
  period: string
  place: string
  points: string[]
}

export const experience: Role[] = [
  {
    company: 'Target',
    via: 'Geektrust',
    title: 'Senior Engineer',
    period: 'Apr 2026 — Now',
    place: 'Bangalore',
    points: [
      "Shipping on Target's flagship Android app, a 1,500+ module codebase on a weekly release train.",
      'Drove the Digital Base Enrollment CDUI migration and the experiments that followed, aimed at guest-to-member conversion.',
      'Delivered landscape support for Lists & Registries on newer Android releases, against a tight deadline.',
      '50+ pull requests to production. Now building Continuous Intelligence on Product Detail and Search pages.',
      'Use AI-assisted scaffolding for feature code and docs, and built reusable AI skills for feature and design workflows.',
    ],
  },
  {
    company: 'QBurst',
    title: 'Senior Engineer',
    period: 'Jun 2023 — Apr 2026',
    place: 'Noida',
    points: [
      'Led Android for Grocery Outlet’s loyalty app: 450+ US stores, 100K+ active users.',
      'Cut ANRs by 80% and held 99.9% crash-free sessions through a legacy lifecycle refactor.',
      'Personalised offers from CDP insights (+15% engagement) and Braze messaging (+25% campaign engagement).',
      'Revamped a six-category commerce app, lifting average order value 15%. Mentored two engineers.',
    ],
  },
  {
    company: 'IndiaNIC',
    title: 'Software Engineer II',
    period: 'Jul 2021 — Jun 2023',
    place: 'Ahmedabad',
    points: [
      'Built search, cart and checkout for Healthy Master, which held up through its Shark Tank India traffic surge.',
      'Razorpay integration that reduced payment failures by 30%.',
      'Apollo GraphQL on a Magento backend; onboarding and cart flows that cut checkout time 20%.',
    ],
  },
  {
    company: 'PHP POETS',
    title: 'Android Developer',
    period: 'Jun 2019 — Jul 2021',
    place: 'Udaipur',
    points: [
      'Shipped 5+ apps end to end to the Play Store.',
      'Alok School App: role-based access, live dashboards for 1,000+ users, FCM that raised DAU 30%.',
    ],
  },
]

export type App = {
  name: string
  client: string
  blurb: string
  metrics: { value: string; label: string }[]
  tags: string[]
  href: string
  hue: string
  glyph: string
}

export const apps: App[] = [
  {
    name: 'Target',
    client: 'Target · via Geektrust',
    blurb:
      "The flagship shopping app for one of America's largest retailers. Enrollment, CDUI-driven screens and continuous-intelligence experiences at national scale.",
    metrics: [
      { value: '1,500+', label: 'modules' },
      { value: '50+', label: 'PRs to prod' },
      { value: 'Weekly', label: 'release train' },
    ],
    tags: ['Kotlin', 'Compose', 'CDUI', 'GraphQL', 'Experiments'],
    href: 'https://play.google.com/store/apps/details?id=com.target.ui',
    hue: '#ff3b4a',
    glyph: '◎',
  },
  {
    name: 'Grocery Outlet',
    client: 'Grocery Outlet · via QBurst',
    blurb:
      'An enterprise loyalty platform for a US grocery chain. Personalised offers, push campaigns and a stability turnaround on a legacy codebase.',
    metrics: [
      { value: '100K+', label: 'active users' },
      { value: '−80%', label: 'ANRs' },
      { value: '99.9%', label: 'crash-free' },
    ],
    tags: ['Android', 'MVVM', 'Clean Arch', 'Braze', 'CDP'],
    href: 'https://play.google.com/store/apps/details?id=com.groceryoutlet.loyaltyapp',
    hue: '#3ddc84',
    glyph: '✦',
  },
  {
    name: 'Healthy Master',
    client: 'Healthy Master · via IndiaNIC',
    blurb:
      'A health-food e-commerce app that went live on national TV with Shark Tank India. Search, cart and checkout built to survive the spike.',
    metrics: [
      { value: '−30%', label: 'payment failures' },
      { value: '+25%', label: 'nav efficiency' },
      { value: 'Shark Tank', label: 'traffic surge' },
    ],
    tags: ['Kotlin', 'E-commerce', 'Razorpay'],
    href: 'https://play.google.com/store/apps/details?id=com.healthymaster',
    hue: '#f5a524',
    glyph: '❋',
  },
  {
    name: 'Alok School',
    client: 'Alok Institutions · via PHP POETS',
    blurb:
      'A school platform with separate worlds for guests, teachers and students, live performance dashboards and push that brought people back daily.',
    metrics: [
      { value: '1,000+', label: 'active users' },
      { value: '10K+', label: 'requests, year one' },
      { value: '+30%', label: 'daily actives' },
    ],
    tags: ['Android', 'Firebase', 'RBAC'],
    href: 'https://play.google.com/store/apps/details?id=com.alok',
    hue: '#6e8bff',
    glyph: '◈',
  },
]

export type Repo = {
  name: string
  repo: string
  blurb: string
  tags: string[]
  size: 'lg' | 'md' | 'sm'
}

export const repos: Repo[] = [
  {
    name: 'StackSense',
    repo: 'StackSense',
    blurb:
      'An offline, on-device analyzer that tells you what any installed app is built with: Kotlin, Flutter or React Native, 50+ libraries, and every permission.',
    tags: ['Kotlin', 'Compose', 'Clean Arch'],
    size: 'lg',
  },
  {
    name: 'ocpp-kotlin',
    repo: 'ocpp-kotlin',
    blurb: 'Type-safe OCPP 1.6 & 2.0.1 client for building EV-charging apps in Kotlin.',
    tags: ['Kotlin', 'OCPP', 'EV'],
    size: 'md',
  },
  {
    name: 'CountryPicker',
    repo: 'CountryPicker',
    blurb: 'A fully customisable country picker for Jetpack Compose: flags, dial codes, search.',
    tags: ['Compose', 'Library'],
    size: 'md',
  },
  {
    name: 'DataStore × Tink',
    repo: 'Android-DataStore-Tink-Migration',
    blurb: 'Migrating off deprecated EncryptedSharedPreferences to Proto DataStore secured by Tink.',
    tags: ['Security', 'DataStore'],
    size: 'sm',
  },
  {
    name: 'Encrypted Prefs',
    repo: 'Encrypted-Shared-Preferences',
    blurb: 'Encrypted preferences with Google Tink, explained end to end.',
    tags: ['Security', 'Tink'],
    size: 'sm',
  },
  {
    name: 'Popcorn',
    repo: 'Popcorn',
    blurb: 'A movie-discovery app built with modern Android practices.',
    tags: ['MVVM', 'Kotlin'],
    size: 'sm',
  },
]

export const toolkit = [
  { group: 'Languages', items: ['Kotlin', 'Java', 'SQL'] },
  {
    group: 'Android',
    items: ['Jetpack Compose', 'Coroutines & Flow', 'Hilt', 'Room', 'DataStore', 'Navigation', 'Multi-module'],
  },
  { group: 'Architecture', items: ['MVVM', 'MVI', 'Clean Architecture', 'CDUI', 'SOLID'] },
  { group: 'Data & APIs', items: ['GraphQL', 'Apollo', 'REST', 'Firebase', 'AWS'] },
  { group: 'Shipping', items: ['GitHub Actions', 'Gradle', 'SonarQube', 'Feature flags', 'A/B experiments'] },
  { group: 'AI-assisted engineering', items: ['AI scaffolding', 'Reusable AI skills', 'Docs generation'] },
]

export const marquee = [
  'Kotlin',
  'Jetpack Compose',
  'Coroutines',
  'GraphQL',
  'Clean Architecture',
  'Hilt',
  'Room',
  'Firebase',
  'Braze',
  'Razorpay',
  'AWS',
  'Gradle',
  'CI/CD',
  'MVI',
]
