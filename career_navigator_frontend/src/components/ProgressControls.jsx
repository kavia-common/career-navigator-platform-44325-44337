import React from 'react';
import { STATUS } from '../utils/constants';

/** PUBLIC_INTERFACE
 * Controls for setting progress state of a competency.
 */
export default function ProgressControls({ value, onChange }) {
  return (
    <div style={{display:'flex', gap:8}}>
      <button type="button" className={`btn ${value===STATUS.NOT_STARTED?'secondary':''}`} onClick={()=>onChange(STATUS.NOT_STARTED)}>Not Started</button>
      <button type="button" className={`btn ${value===STATUS.WORKING?'secondary':''}`} onClick={()=>onChange(STATUS.WORKING)}>Working on</button>
      <button type="button" className={`btn ${value===STATUS.COMPLETED?'secondary':''}`} onClick={()=>onChange(STATUS.COMPLETED)}>Completed</button>
    </div>
  );
}
