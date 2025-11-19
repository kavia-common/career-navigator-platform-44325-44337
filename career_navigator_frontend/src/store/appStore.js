import { create } from 'zustand';

// Keys for localStorage
const STORAGE_KEY = 'cnp_app_state_v1';

// Compute gap for a single competency
function computeGap(requiredLevel, currentLevel) {
  const cur = Number(currentLevel || 0);
  const req = Number(requiredLevel || 0);
  return Math.max(0, req - cur);
}

// PUBLIC_INTERFACE
export const useAppStore = create((set, get) => ({
  currentRole: null,
  targetRole: null,
  skillsSelfAssessment: {}, // { competencyId: level }
  competencyModel: {},      // { roleId: { competencyId: { name, branch, requiredLevel } } }
  gapAnalysis: {},          // { competencyId: gap }
  roadmapGraph: null,       // cytoscape-friendly data structure
  progressBySkill: {},      // { competencyId: 'not_started'|'working'|'completed' }

  // PUBLIC_INTERFACE
  setRoleSelection: (currentRole, targetRole) => set({ currentRole, targetRole }),

  // PUBLIC_INTERFACE
  setSelfAssessment: (skills) => set({ skillsSelfAssessment: skills }),

  // PUBLIC_INTERFACE
  setCompetencyModel: (model) => set({ competencyModel: { ...get().competencyModel, ...model } }),

  // PUBLIC_INTERFACE
  computeGaps: () => {
    const { skillsSelfAssessment, targetRole, competencyModel } = get();
    if (!targetRole || !competencyModel[targetRole]) return;

    const targetCompetencies = competencyModel[targetRole];
    const gaps = {};
    Object.entries(targetCompetencies).forEach(([cid, meta]) => {
      gaps[cid] = computeGap(meta.requiredLevel, skillsSelfAssessment[cid] || 0);
    });
    set({ gapAnalysis: gaps });
  },

  // PUBLIC_INTERFACE
  setRoadmapGraph: (graph) => set({ roadmapGraph: graph }),

  // PUBLIC_INTERFACE
  setProgress: (competencyId, status) => set((s) => ({
    progressBySkill: { ...s.progressBySkill, [competencyId]: status }
  })),

  // PUBLIC_INTERFACE
  reset: () => set({
    currentRole: null,
    targetRole: null,
    skillsSelfAssessment: {},
    competencyModel: {},
    gapAnalysis: {},
    roadmapGraph: null,
    progressBySkill: {},
  }),

  // PUBLIC_INTERFACE
  hydrateFromStorage: () => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      set(parsed);
    } catch (e) {
      // ignore malformed data
    }
  },

  // PUBLIC_INTERFACE
  persistToStorage: () => {
    const state = get();
    const toPersist = {
      currentRole: state.currentRole,
      targetRole: state.targetRole,
      skillsSelfAssessment: state.skillsSelfAssessment,
      competencyModel: state.competencyModel,
      gapAnalysis: state.gapAnalysis,
      roadmapGraph: state.roadmapGraph,
      progressBySkill: state.progressBySkill,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toPersist));
  }
}));

// Auto-persist on changes for key slices
let initialized = false;
useAppStore.subscribe((state) => {
  if (!initialized) { initialized = true; return; }
  try {
    const toPersist = {
      currentRole: state.currentRole,
      targetRole: state.targetRole,
      skillsSelfAssessment: state.skillsSelfAssessment,
      competencyModel: state.competencyModel,
      gapAnalysis: state.gapAnalysis,
      roadmapGraph: state.roadmapGraph,
      progressBySkill: state.progressBySkill,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toPersist));
  } catch {
    // ignore
  }
});
