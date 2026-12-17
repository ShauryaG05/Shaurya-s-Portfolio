// Owner-authorized content only. Do not correct or add anything without owner approval.
export const content = {
  name: 'Shaurya Gupta',
  roles: ['Full Stack Developer', 'Backend Engineer', 'Ai engineer'],
  projects: [
    {
      name: 'Packport',
      url: 'https://pack-port-nine.vercel.app/',
      repoUrl: 'https://github.com/ShauryaG05/PackPort',
      docsUrl: 'https://packport-docs.vercel.app/',
      category: 'Developer Infrastructure',
      tagline: 'Centralized package telemetry and remote runtime maintenance across linked developer machines.',
      summary:
        'PackPort helps developers inspect outdated global Python (pip) and Node.js (npm) packages and trigger upgrades from one dashboard. Users sign in, link a local CLI agent to their account, and relay scan or upgrade requests over Socket.IO.',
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
          detail: 'Handles account sign-in, displays installed and outdated global package results, and triggers scan or upgrade requests.',
        },
        {
          layer: 'server/',
          title: 'Express 5 Relay & API',
          protocol: 'JWT Auth · Mongoose',
          detail: 'Authenticates sessions, issues account agent codes, persists data in MongoDB, and relays requests to linked agents over Socket.IO.',
        },
        {
          layer: 'agent/',
          title: 'Local CLI Daemon',
          protocol: 'pip · npm · Windows EXE',
          detail: 'Links via account code, collects global npm and pip package telemetry, returns scan results, and runs approved upgrades locally.',
        },
      ],
      highlights: [
        {
          title: 'Real-Time Socket.IO Relay',
          detail: 'Routes scan and upgrade requests from the dashboard through the Express server directly to the linked local agent over Socket.IO.',
        },
        {
          title: 'Dual-Ecosystem Package Telemetry',
          detail: 'Audits global Node.js packages via npm and Python packages via pip from a single unified control plane.',
        },
        {
          title: 'Account-Scoped CLI Agent',
          detail: 'Provides link, status, unlink, start, and --help commands, pairing tests, and a packaged Windows executable build.',
        },
        {
          title: 'Published System Diagram',
          detail: 'Ships a dedicated static docs site (packport-docs.vercel.app) illustrating the full end-to-end request flow.',
        },
      ],
      cardStack: ['React 19', 'Node.js', 'Socket.IO', 'MongoDB'],
      stack: [
        { group: 'Frontend', items: ['React 19', 'Vite', 'Tailwind CSS v4', 'Socket.IO Client', 'Base UI'] },
        { group: 'Backend & Agent', items: ['Node.js', 'Express 5', 'Socket.IO', 'MongoDB', 'Mongoose', 'JWT', 'bcrypt'] },
      ],
    },
    {
      name: 'MVF',
      url: 'https://mvf-one.vercel.app/',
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
      cardStack: ['React 19', 'Node.js', 'Express 5', 'TMDB API v3'],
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
      cardStack: ['React 18', 'FastAPI', 'Scikit-Learn', 'Grok AI (xAI)'],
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
    { role: 'Full Stack Developer intern', org: 'Inovamax technologies pvt Lmt' },
  ],
  email: 'shauryag.builds@gmail.com',
  links: [
    { label: 'GitHub', url: 'https://github.com/ShauryaG05' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/shaurya-gupta-5581393a2/' },
  ],
}
