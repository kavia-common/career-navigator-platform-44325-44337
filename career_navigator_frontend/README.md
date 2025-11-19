# Career Navigator Frontend (MVP)

A minimalist React SPA implementing the MVP brief with an Ocean Professional theme.

## Features
- Routing: Dashboard, Assessment, Roadmap (Cytoscape), Recommendations, Progress
- Sidebar + Header layout, responsive and accessible basics
- Global store with persistence (Zustand)
- API layer with mock fallback (default)
- Skill assessment and gap analysis
- Mind map visualization
- Basic progress tracking and recommendations

## Setup
1. Install dependencies:
   - npm install
2. Start dev server:
   - npm start
3. Build:
   - npm run build

## Environment Variables
- REACT_APP_API_BASE: Backend base URL. If not set, the app runs in mock mode.
- Optional toggles:
  - REACT_APP_USE_MOCK=true (forces mock mode)

Note: The project container also lists environment variables:
REACT_APP_API_BASE, REACT_APP_BACKEND_URL, REACT_APP_FRONTEND_URL, REACT_APP_WS_URL, REACT_APP_NODE_ENV, REACT_APP_NEXT_TELEMETRY_DISABLED, REACT_APP_ENABLE_SOURCE_MAPS, REACT_APP_PORT, REACT_APP_TRUST_PROXY, REACT_APP_LOG_LEVEL, REACT_APP_HEALTHCHECK_PATH, REACT_APP_FEATURE_FLAGS, REACT_APP_EXPERIMENTS_ENABLED

You can create a .env.local with:
```
REACT_APP_API_BASE=
REACT_APP_USE_MOCK=true
```

## Architecture
- src/pages: route pages
- src/components: reusable UI and layout components
- src/store: Zustand store with localStorage persistence
- src/api: client + services + mock data
- src/utils: constants, mapping, selectors
- src/styles: theme and layout CSS

## Accessibility
- Keyboard focus-visible outlines
- ARIA roles for landmark regions
- Color contrast aligned with theme

## Ocean Professional Theme
- Primary: #374151
- Secondary: #9CA3AF
- Success: #10B981
- Error: #EF4444
- Background: #FFFFFF
- Surface: #F9FAFB
- Text: #111827

## Notes
- Keep dependencies minimal; no UI frameworks.
- Cytoscape is used via react-cytoscapejs for mind map.
