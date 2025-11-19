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
