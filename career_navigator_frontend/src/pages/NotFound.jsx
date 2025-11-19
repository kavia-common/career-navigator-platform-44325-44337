import React from 'react';

/** PUBLIC_INTERFACE
 * 404 Not Found page.
 */
export default function NotFound() {
  return (
    <div className="card">
      <div className="section-title">Page not found</div>
      <div className="text-muted">The page you are looking for does not exist.</div>
      <a className="btn" href="/dashboard" style={{marginTop:12}}>Go to Dashboard</a>
    </div>
  );
}
