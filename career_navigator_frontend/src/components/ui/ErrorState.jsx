import React from 'react';

/** PUBLIC_INTERFACE
 * Error info block.
 */
export default function ErrorState({ title = 'Something went wrong', description }) {
  return (
    <div className="card" role="alert" aria-live="assertive" style={{borderColor:'rgba(239,68,68,0.25)'}}>
      <div className="section-title" style={{color:'var(--ocean-error)'}}>{title}</div>
      {description && <div className="text-muted">{description}</div>}
    </div>
  );
}
