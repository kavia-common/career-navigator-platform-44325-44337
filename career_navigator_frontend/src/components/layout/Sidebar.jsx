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
