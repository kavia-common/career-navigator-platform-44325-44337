import React from 'react';
import { useAppStore } from '../../store/appStore';
import Badge from '../ui/Badge';

/** PUBLIC_INTERFACE
 * Minimal header displaying role context and quick actions.
 */
export default function Header() {
  const { currentRole, targetRole } = useAppStore();
  return (
    <header className="header" role="banner">
      <div>
        <div className="text-muted" style={{fontSize:12}}>Current plan</div>
        <div style={{display:'flex', gap:8, alignItems:'center'}}>
          <Badge label={currentRole || 'No Current Role'} />
          <span className="text-muted">→</span>
          <Badge label={targetRole || 'No Target Role'} tone={targetRole ? 'success' : undefined} />
        </div>
      </div>
      <div className="actions">
        <a href="/assessment" className="btn secondary" aria-label="Go to Assessment">Assessment</a>
        <a href="/roadmap" className="btn" aria-label="Go to Roadmap">View Roadmap</a>
      </div>
    </header>
  );
}
```

Explanation: Add core UI components (Badge, Spinner, ErrorState, EmptyState, RoleSelector, SkillMatrix, MindMap, ProgressControls)
````write file="career-navigator-platform-44325-44337/career_navigator_frontend/src/components/ui/Badge.jsx"
import React from 'react';

/** PUBLIC_INTERFACE
 * Badge/Tag component with optional tone.
 */
export default function Badge({ label, tone }) {
  const cls = ['badge'];
  if (tone === 'success') cls.push('success');
  if (tone === 'error') cls.push('error');
  return <span className={cls.join(' ')} role="status" aria-label={label}>{label}</span>;
}
