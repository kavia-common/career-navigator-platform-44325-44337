import { apiGet, apiPost, isMock } from './client';
import { roles, competencyModelByRole, mockRecommendations } from './mockData';

// PUBLIC_INTERFACE
export async function getRoles() {
  if (isMock) return roles;
  try {
    return await apiGet('/roles');
  } catch {
    return roles;
  }
}

// PUBLIC_INTERFACE
export async function getCompetencyModel(roleId) {
  if (isMock) return competencyModelByRole[roleId] || {};
  try {
    return await apiGet(`/competency-model/${roleId}`);
  } catch {
    return competencyModelByRole[roleId] || {};
  }
}

// PUBLIC_INTERFACE
export async function postAssessment(payload) {
  if (isMock) return { ok: true, payload };
  try {
    return await apiPost('/assessment', payload);
  } catch {
    return { ok: true, payload };
  }
}

// PUBLIC_INTERFACE
export async function getRecommendations(gaps, model) {
  if (isMock) return mockRecommendations(gaps, model);
  try {
    return await apiPost('/recommendations', { gaps });
  } catch {
    return mockRecommendations(gaps, model);
  }
}
