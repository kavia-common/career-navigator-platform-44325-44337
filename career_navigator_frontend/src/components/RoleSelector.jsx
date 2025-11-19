import React from 'react';
import { getRoles } from '../api/services';

/** PUBLIC_INTERFACE
 * RoleSelector provides dropdowns for current and target role.
 */
export default function RoleSelector({ currentRole, targetRole, onChange }) {
  const [roles, setRoles] = React.useState([]);
  React.useEffect(() => { getRoles().then(setRoles); }, []);
  return (
    <div className="grid two">
      <div className="card">
        <label className="text-muted" htmlFor="currentRole">Current Role</label>
        <select id="currentRole" className="input" value={currentRole || ''} onChange={e => onChange({ current: e.target.value, target: targetRole })}>
          <option value="">Select current role</option>
          {roles.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
      </div>
      <div className="card">
        <label className="text-muted" htmlFor="targetRole">Target Role</label>
        <select id="targetRole" className="input" value={targetRole || ''} onChange={e => onChange({ current: currentRole, target: e.target.value })}>
          <option value="">Select target role</option>
          {roles.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
        </select>
      </div>
    </div>
  );
}
