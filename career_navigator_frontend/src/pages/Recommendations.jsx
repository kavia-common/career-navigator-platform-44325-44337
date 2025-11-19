import React from 'react';
import { useAppStore } from '../store/appStore';
import { getRecommendations } from '../api/services';
import EmptyState from '../components/ui/EmptyState';
import ProgressControls from '../components/ProgressControls';
import { STATUS } from '../utils/constants';

/** PUBLIC_INTERFACE
 * Recommendations page: show actions per gap and allow saving progress states.
 */
export default function Recommendations() {
  const { targetRole, competencyModel, gapAnalysis, setProgress, progressBySkill } = useAppStore();
  const [recs, setRecs] = React.useState([]);

  React.useEffect(() => {
    if (!targetRole) return;
    const model = competencyModel[targetRole] || {};
    getRecommendations(gapAnalysis, model).then(setRecs);
  }, [targetRole, competencyModel, gapAnalysis]);

  if (!targetRole) {
    return <EmptyState title="No recommendations" description="Complete Assessment to generate recommendations." action={<a className="btn" href="/assessment">Go to Assessment</a>} />;
  }

  return (
    <div className="grid">
      <div className="card">
        <div className="section-title">Recommendations</div>
        <div className="grid two">
          {recs.map(r => (
            <div key={r.id} className="card" style={{background:'#fff'}}>
              <div className="section-title">{r.title}</div>
              <div className="text-muted" style={{marginBottom:8}}>{r.description}</div>
              <ul>
                {r.actions.map((a,i)=><li key={i} style={{marginBottom:4}}>{a}</li>)}
              </ul>
              <div className="text-muted" style={{fontSize:12, marginBottom:8}}>KPI: {r.kpi}</div>
              <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                <span className="badge">Priority: {r.priority}</span>
                <ProgressControls value={progressBySkill[r.competencyId] || STATUS.NOT_STARTED} onChange={(s)=>setProgress(r.competencyId, s)} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
