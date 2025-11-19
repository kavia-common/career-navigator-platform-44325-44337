import React from 'react';

/** PUBLIC_INTERFACE
 * Empty/data-missing state block.
 */
export default function EmptyState({ title = 'No data yet', description, action }) {
  return (
    <div className="card" role="status" aria-live="polite">
      <div className="section-title">{title}</div>
      {description && <div className="text-muted" style={{marginBottom:12}}>{description}</div>}
      {action}
    </div>
  );
}
