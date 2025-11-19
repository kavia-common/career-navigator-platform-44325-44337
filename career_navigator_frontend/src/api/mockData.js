export const roles = [
  { id: 'senior-engineer', name: 'Senior Engineer' },
  { id: 'staff-engineer', name: 'Staff Engineer' },
  { id: 'principal-architect', name: 'Chief Architect' },
  { id: 'cto', name: 'CTO' },
];

export const branches = ['Technical', 'Leadership', 'Business', 'Strategy'];

const makeCompetency = (id, name, branch, requiredLevel) => ({ id, name, branch, requiredLevel });

// Simple models: required levels by target role
export const competencyModelByRole = {
  'senior-engineer': {
    tech_design: makeCompetency('tech_design', 'System Design', 'Technical', 3),
    coding: makeCompetency('coding', 'Software Development', 'Technical', 3),
    comms: makeCompetency('comms', 'Communication', 'Leadership', 2),
    delivery: makeCompetency('delivery', 'Execution & Delivery', 'Business', 2),
    strategy: makeCompetency('strategy', 'Strategic Thinking', 'Strategy', 1),
  },
  'staff-engineer': {
    tech_design: makeCompetency('tech_design', 'System Design', 'Technical', 4),
    coding: makeCompetency('coding', 'Software Development', 'Technical', 4),
    comms: makeCompetency('comms', 'Communication', 'Leadership', 3),
    delivery: makeCompetency('delivery', 'Execution & Delivery', 'Business', 3),
    strategy: makeCompetency('strategy', 'Strategic Thinking', 'Strategy', 2),
  },
  'principal-architect': {
    tech_design: makeCompetency('tech_design', 'System Design', 'Technical', 5),
    coding: makeCompetency('coding', 'Software Development', 'Technical', 4),
    comms: makeCompetency('comms', 'Communication', 'Leadership', 4),
    delivery: makeCompetency('delivery', 'Execution & Delivery', 'Business', 4),
    strategy: makeCompetency('strategy', 'Strategic Thinking', 'Strategy', 3),
  },
  'cto': {
    tech_design: makeCompetency('tech_design', 'System Design', 'Technical', 5),
    coding: makeCompetency('coding', 'Software Development', 'Technical', 4),
    comms: makeCompetency('comms', 'Communication', 'Leadership', 5),
    delivery: makeCompetency('delivery', 'Execution & Delivery', 'Business', 5),
    strategy: makeCompetency('strategy', 'Strategic Thinking', 'Strategy', 5),
  }
};

// PUBLIC_INTERFACE
export function mockRecommendations(gaps, model) {
  const items = [];
  Object.entries(gaps).forEach(([cid, gap]) => {
    if (gap <= 0) return;
    const c = model[cid];
    items.push({
      id: `${cid}-rec`,
      competencyId: cid,
      title: `Improve ${c.name}`,
      description: `Focus on raising ${c.name} by ${gap} level(s). Suggested: complete a project demonstrating outcomes.`,
      actions: [
        `Take an advanced course on ${c.name}`,
        `Mentor/Pair with a leader to practice ${c.name}`,
        `Deliver a measurable initiative highlighting ${c.name}`,
      ],
      kpi: `Demonstrate ${c.name} impact at level +${gap}`,
      priority: gap >= 2 ? 'High' : 'Medium'
    });
  });
  return items;
}
```

Explanation: Services layer wrapping client and mocks
````write file="career-navigator-platform-44325-44337/career_navigator_frontend/src/api/services.js"
import { apiGet, apiPost, isMock } from './client';
import { roles, competencyModelByRole, mockRecommendations } from './mockData';

// PUBLIC_INTERFACE
export async function getRoles() {
  if (isMock) return roles;
  try {
    return await apiGet('/roles');
  } catch (e) {
    return roles;
  }
}

// PUBLIC_INTERFACE
export async function getCompetencyModel(roleId) {
  if (isMock) return competencyModelByRole[roleId] || {};
  try {
    return await apiGet(`/competency-model/${roleId}`);
  } catch (e) {
    return competencyModelByRole[roleId] || {};
  }
}

// PUBLIC_INTERFACE
export async function postAssessment(payload) {
  if (isMock) {
    // Echo back and compute gaps client-side, backend would do same
    return { ok: true, payload };
  }
  try {
    return await apiPost('/assessment', payload);
  } catch (e) {
    return { ok: true, payload };
  }
}

// PUBLIC_INTERFACE
export async function getRecommendations(gaps, model) {
  if (isMock) return mockRecommendations(gaps, model);
  try {
    return await apiPost('/recommendations', { gaps });
  } catch (e) {
    return mockRecommendations(gaps, model);
  }
}
```

Explanation: Add common utilities
````write file="career-navigator-platform-44325-44337/career_navigator_frontend/src/utils/constants.js"
export const STATUS = {
  NOT_STARTED: 'not_started',
  WORKING: 'working',
  COMPLETED: 'completed',
};

export const BRANCH_COLORS = {
  Technical: '#2563EB',
  Leadership: '#10B981',
  Business: '#F59E0B',
  Strategy: '#8B5CF6',
};
