import { BRANCH_COLORS } from './constants';

// PUBLIC_INTERFACE
export function toCytoscapeElements({ currentRoleName, targetRoleName, model, gaps }) {
  const elements = [];
  const rootYou = { data: { id: 'you', label: 'You Today' } };
  const rootTarget = { data: { id: 'target', label: targetRoleName || 'Target Role' } };
  elements.push(rootYou, rootTarget);

  // Group by branch
  const byBranch = {};
  Object.values(model || {}).forEach((c) => {
    if (!byBranch[c.branch]) byBranch[c.branch] = [];
    byBranch[c.branch].push(c);
  });

  Object.entries(byBranch).forEach(([branch, items], idx) => {
    const branchId = `branch_${branch}`;
    elements.push({
      data: { id: branchId, label: branch },
      classes: 'branch'
    });
    elements.push({ data: { id: `edge_target_${branchId}`, source: 'target', target: branchId }});
    items.forEach((c) => {
      const id = c.id;
      const gap = gaps?.[id] || 0;
      const label = `${c.name} (${gap > 0 ? `gap ${gap}` : 'ok'})`;
      elements.push({
        data: { id, label },
        style: {
          'background-color': gap > 0 ? '#EF4444' : '#10B981',
          'border-width': 2,
          'border-color': BRANCH_COLORS[branch] || '#374151'
        }
      });
      elements.push({ data: { id: `edge_${branchId}_${id}`, source: branchId, target: id }});
    });
  });

  return elements;
}
```

Explanation: Utility selector helpers
````write file="career-navigator-platform-44325-44337/career_navigator_frontend/src/utils/selectors.js"
export const getGapSummary = (gaps = {}) => {
  const values = Object.values(gaps);
  const total = values.reduce((a, b) => a + (b || 0), 0);
  const count = values.length || 1;
  const avg = total / count;
  const highPriority = Object.entries(gaps)
    .filter(([, g]) => g >= 2)
    .map(([k]) => k);
  return { total, avg, highPriority };
};
```

Explanation: Add layout components (Sidebar, Header)
````write file="career-navigator-platform-44325-44337/career_navigator_frontend/src/components/layout/Sidebar.jsx"
import React from 'react';
import { NavLink } from 'react-router-dom';

/** PUBLIC_INTERFACE
 * Vertical navigation sidebar matching Ocean Professional theme.
 */
export default function Sidebar() {
  return (
    <aside className="sidebar" aria-label="Primary">
      <div className="brand" aria-label="Career Navigator">
        <div className="logo" aria-hidden="true" />
        <div>
          <div style={{fontWeight:600}}>Career Navigator</div>
          <div className="text-muted" style={{fontSize:12}}>Ocean Professional</div>
        </div>
      </div>
      <nav>
        <NavLink to="/dashboard" className={({isActive}) => isActive ? 'active' : ''}>Dashboard</NavLink>
        <NavLink to="/assessment" className={({isActive}) => isActive ? 'active' : ''}>Assessment</NavLink>
        <NavLink to="/roadmap" className={({isActive}) => isActive ? 'active' : ''}>Roadmap</NavLink>
        <NavLink to="/recommendations" className={({isActive}) => isActive ? 'active' : ''}>Recommendations</NavLink>
        <NavLink to="/progress" className={({isActive}) => isActive ? 'active' : ''}>Progress</NavLink>
      </nav>
      <div style={{marginTop:'auto', fontSize:12}} className="text-muted" aria-live="polite">
        v0.1 MVP
      </div>
    </aside>
  );
}
