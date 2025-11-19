import React from 'react';
import { useAppStore } from '../store/appStore';
import EmptyState from '../components/ui/EmptyState';
import { STATUS } from '../utils/constants';

/** PUBLIC_INTERFACE
 * Progress page: simple metrics and per-skill status list.
 */
export default function Progress() {
  const { targetRole, competencyModel, progressBySkill } = useAppStore();

  if (!targetRole) {
    return <EmptyState title="No progress to show" description="Generate a roadmap first." action={<a className="btn" href="/assessment">Start</a>} />;
  }

  const model = competencyModel[targetRole] || {};
  const skills = Object.values(model);
  const statusCounts = {
    [STATUS.NOT_STARTED]: 0,
    [STATUS.WORKING]: 0,
    [STATUS.COMPLETED]: 0,
  };
  skills.forEach(s => {
    const st = progressBySkill[s.id] || STATUS.NOT_STARTED;
    statusCounts[st] += 1;
  });
  const total = skills.length || 1;
  const completedPct = Math.round((statusCounts[STATUS.COMPLETED] / total) * 100);

  return (
    <div className="grid">
      <div className="card">
        <div className="section-title">Progress Overview</div>
        <div className="grid three">
          <div className="kpi"><div className="label">Total Skills</div><div className="value">{skills.length}</div></div>
          <div className="kpi"><div className="label">Completed</div><div className="value">{statusCounts[STATUS.COMPLETED]}</div></div>
          <div className="kpi"><div className="label">Completion</div><div className="value">{completedPct}%</div></div>
        </div>
      </div>
      <div className="card">
        <div className="section-title">By Skill</div>
        <div className="grid two">
          {skills.map(s => (
            <div key={s.id} className="card" style={{background:'#fff'}}>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <div>
                  <div style={{fontWeight:600}}>{s.name}</div>
                  <div className="text-muted" style={{fontSize:12}}>Branch: {s.branch}</div>
                </div>
                <div className="badge">{(progressBySkill[s.id] || STATUS.NOT_STARTED).replace('_',' ')}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
