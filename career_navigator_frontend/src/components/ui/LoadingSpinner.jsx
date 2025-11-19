import React from 'react';

/** PUBLIC_INTERFACE
 * Lightweight loading spinner.
 */
export default function LoadingSpinner({ label = 'Loading' }) {
  return (
    <div role="status" aria-live="polite" className="text-muted" style={{display:'flex', alignItems:'center', gap:8}}>
      <span style={{
        width:14, height:14, borderRadius:'50%', border:'2px solid #E5E7EB', borderTopColor:'var(--ocean-primary)',
        display:'inline-block', animation:'spin 800ms linear infinite'
      }}/>
      <span>{label}…</span>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}
