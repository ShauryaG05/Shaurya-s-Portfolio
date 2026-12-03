// Owner-authorized content only. Do not correct or add anything without owner approval.
export const content = {
  name: 'Shaurya Gupta',
  roles: ['Full Stack Developer', 'Backend Engineer', 'Ai engineer'],
  projects: [
    {
      name: 'Packport',
      url: 'https://pack-port-nine.vercel.app/',
      repoUrl: 'https://github.com/ShauryaG05/PackPort',
      category: 'Developer Infrastructure',
      tagline: 'Centralized package telemetry and remote runtime maintenance across linked developer machines.',
      summary:
        'PackPort unifies global Python (pip) and Node.js (npm) package auditing into one real-time dashboard. Developers pair local machines via a lightweight CLI agent and trigger package scans or upgrades remotely over persistent Socket.IO channels.',
      specs: [
        { label: 'Architecture', value: '3-Tier Client / Relay / Agent' },
        { label: 'Transport', value: 'REST + Socket.IO' },
        { label: 'Auth & Persistence', value: 'JWT + bcrypt + MongoDB' },
        { label: 'Runtimes', value: 'Node.js (npm) & Python (pip)' },
      ],
      architecture: [
        {
          layer: 'View/',
          title: 'React 19 Dashboard',
          protocol: 'HTTPS + Socket.IO Client',
          detail: 'Displays live outdated-package telemetry, linked machine status, and triggers remote upgrade actions.',
        },
        {
          layer: 'server/',
          title: 'Express 5 Relay & API',
          protocol: 'JWT Auth · Mongoose',
          detail: 'Authenticates accounts, manages pairing codes, persists state in MongoDB, and routes scan events.',
        },
        {
          layer: 'agent/',
          title: 'Local CLI Daemon',
          protocol: 'pip · npm · Windows EXE',
          detail: 'Pairs via account code, audits global packages locally, streams results back, and executes approved upgrades.',
        },
      ],
      highlights: [
        {
          title: 'Real-Time Bi-Directional Relay',
          detail: 'Routes scan and upgrade commands from browser to linked developer workstations in real time over Socket.IO.',
        },
        {
          title: 'Dual-Ecosystem Package Telemetry',
          detail: 'Inspects both global npm dependencies and Python pip environments from a single unified control plane.',
        },
        {
          title: 'Account-Scoped CLI Pairing',
          detail: 'Links machines cleanly via CLI commands (link, status, unlink, start) backed by JWT-authenticated sessions.',
        },
        {
          title: 'Interactive Architecture Docs',
          detail: 'Includes a published system request-flow diagram alongside a compiled Windows executable build for the agent.',
        },
      ],
      stack: [
        { group: 'Frontend', items: ['React 19', 'Vite', 'Tailwind CSS v4', 'Socket.IO Client', 'Base UI'] },
        { group: 'Backend & Agent', items: ['Node.js', 'Express 5', 'Socket.IO', 'MongoDB', 'Mongoose', 'JWT', 'bcrypt'] },
      ],
    },
    {
      name: 'MVF',
      url: 'https://www.movieforecasts.com/',
      repoUrl: 'https://github.com/ShauryaG05/MVF',
      category: 'Full-Stack Web Platform',
      tagline: 'Cinematic intelligence engine for box office forecasting, trending discovery, and deep-dive film analytics.',
      summary:
        'MovieForecasts (MVF) pairs a React 19 SPA with a decoupled Express 5 API gateway to deliver live TMDB data, proprietary Hype Scores, upcoming drop calendars, and interactive trailer spotlights without exposing upstream credentials.',
      specs: [
        { label: 'Architecture', value: 'Decoupled SPA + API Gateway' },
        { label: 'Frontend', value: 'React 19 + React Router v7' },
        { label: 'Proxy Layer', value: 'Express 5 REST Gateway' },
        { label: 'Upstream', value: 'TMDB REST API v3' },
      ],
      architecture: [
        {
          layer: 'Frontend/',
          title: 'React 19 + Vite SPA',
          protocol: 'React Router v7 · Tailwind v4',
          detail: 'Renders the Hero Spotlight, Trends Now feeds, genre catalogs, live search, and Swiper cast carousels.',
        },
        {
          layer: 'Server/',
          title: 'Express 5 API Proxy',
          protocol: 'CORS · Cookie Parser · REST',
          detail: 'Isolates Bearer credentials server-side and exposes structured /trending, /upcoming, /genre, /search, and /movie routes.',
        },
        {
          layer: 'Upstream',
          title: 'TMDB API v3',
          protocol: 'Authenticated JSON Feeds',
          detail: 'Supplies live movie popularity metrics, release schedules, credits, video trailers, and similarity graphs.',
        },
      ],
      highlights: [
        {
          title: 'Cinematic Hero Spotlight',
          detail: 'Highlights trending films with computed Hype Scores, ratings, synopses, and embedded YouTube trailer modals.',
        },
        {
          title: 'Credential-Isolated Express Proxy',
          detail: 'Keeps TMDB Bearer tokens strictly on the server while normalizing payloads for fast client consumption.',
        },
        {
          title: 'Multi-Mode Discovery Engine',
          detail: 'Supports Popular vs. Recently Added toggles, dynamic genre routing, instant search, and upcoming drop badges.',
        },
        {
          title: 'Deep-Dive Movie Profiles',
          detail: 'Combines HD backdrops, runtime and director metadata, touch-friendly cast carousels, and similar-film recommendations.',
        },
      ],
      stack: [
        { group: 'Frontend', items: ['React 19', 'Vite', 'React Router v7', 'Tailwind CSS v4', 'Swiper'] },
        { group: 'Backend & Data', items: ['Node.js', 'Express 5', 'CORS', 'TMDB API v3'] },
      ],
    },
    {
      name: 'Strome Sense',
      url: 'https://strome-sense.vercel.app/',
      repoUrl: 'https://github.com/ShauryaG05/Strome-Sense',
      category: 'Geospatial AI & Early Warning',
      tagline: 'AI-powered tropical cyclone risk mapping, multi-vector impact prediction, and automated emergency advisories.',
      summary:
        'StormSense fuses real-time meteorological telemetry, terrain elevation data, OpenStreetMap critical infrastructure, a Scikit-Learn vulnerability classifier, and Grok AI tool-calling to turn raw storm signals into actionable response plans.',
      specs: [
        { label: 'Architecture', value: 'React + FastAPI + ML/LLM' },
        { label: 'Geospatial', value: 'Leaflet + OpenStreetMap Overpass' },
        { label: 'ML Model', value: 'Scikit-Learn RandomForest' },
        { label: 'GenAI', value: 'Grok AI (xAI) Tool Calling' },
      ],
      architecture: [
        {
          layer: 'frontend/',
          title: 'React + Leaflet + Three.js',
          protocol: 'Recharts · Dynamic Map Overlays',
          detail: 'Visualizes 50 km impact & 12 km core cyclone rings, radial risk breakdowns, 3D storm scenes, and live AI chat.',
        },
        {
          layer: 'backend/',
          title: 'FastAPI ASGI Service',
          protocol: 'Pydantic · Async HTTPX',
          detail: 'Orchestrates /api/risk/assess, /api/chat, and /api/alerts/dispatch across weather, elevation, and OSM APIs.',
        },
        {
          layer: 'models/',
          title: 'Risk Engine + ML + Grok AI',
          protocol: 'RandomForest · xAI Tool Calls',
          detail: 'Computes wind/surge/flood risk and vulnerability scores, then streams location-tailored emergency advisories.',
        },
      ],
      highlights: [
        {
          title: 'Dual-Ring Geospatial Risk Map',
          detail: 'Interactive Leaflet map with fly-to selection and severity-coded 50 km impact and 12 km core risk overlays.',
        },
        {
          title: 'Multi-Vector Physical Modeling',
          detail: 'Scores sustained wind velocity, central pressure deficit storm surge, and elevation-driven flood probability.',
        },
        {
          title: 'RandomForest Vulnerability Scoring',
          detail: 'Scikit-Learn classifier weighing population density, hospital proximity, shelter ratios, and OSM infrastructure.',
        },
        {
          title: 'Grok AI Tool-Calling Advisor',
          detail: 'Generates evacuation zones and resource plans using live tools (get_location_risk, get_current_cyclone_data).',
        },
      ],
      stack: [
        { group: 'Frontend', items: ['React 18', 'Vite', 'Tailwind CSS v4', 'Leaflet', 'Recharts', 'Three.js'] },
        { group: 'Backend & AI', items: ['Python', 'FastAPI', 'Uvicorn', 'Scikit-Learn', 'NumPy', 'Grok AI (xAI)', 'OpenWeather', 'OSM Overpass'] },
      ],
    },
  ],
  // PENDING OWNER CONFIRMATION: 'stack', 'SkitLearn', 'Rest API'
  // Groups proposed by owner request; PENDING OWNER CONFIRMATION of grouping. Wording unchanged.
  techGroups: [
    { title: 'Languages', items: [ 'HTML', 'CSS','Python', 'C', 'Java', 'C++','Typescript','JavaScript'] },
    { title: 'Frontend', items: ['React', 'Tailwindcss', 'Shadcn ui', 'Three js'] },
    { title: 'Backend', items: ['Node', 'Express', 'JWT', 'bcrypt', 'MD5', 'socket.io', 'Rest API', 'GraphQL API','gRPC API'] },
    { title: 'Databases', items: ['MongoDB', 'Mysql', 'Redis'] },
    { title: 'AI and data', items: ['Langchain', 'SkitLearn', 'Pandas', 'Numpy','RAG'] },
    { title: 'Tools and deployment', items: ['Docker', 'Vercel', 'Render', 'Git', 'Github', 'Cloudinary', 'Postman','Cloud Flare', 'npm'] },
    { title: 'Other', items: ['Codex', 'Claude code'] },
  ],
  experience: [
    // PENDING OWNER CONFIRMATION: organization spelling
    { role: 'Full Stack Developer intern', org: 'inovamax technologies pvt lmt' },
    { role: 'Blogger', description: 'Bloged about movies and webseries' },
  ],
  email: 'shauryag.builds@gmail.com',
  links: [
    { label: 'GitHub', url: 'https://github.com/ShauryaG05' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/shaurya-gupta-5581393a2/' },
  ],
}
