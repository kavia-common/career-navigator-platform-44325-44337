import React from 'react';
import { useNavigate } from 'react-router-dom';
import RoleSelector from '../components/RoleSelector';
import SkillMatrix from '../components/SkillMatrix';
import LoadingSpinner from '../components/ui/LoadingSpinner';
import ErrorState from '../components/ui/ErrorState';
import { useAppStore } from '../store/appStore';
import { getCompetencyModel, postAssessment } from '../api/services';

/** PUBLIC_INTERFACE
 * Assessment page: select roles and self-assess competencies, then compute gaps and continue to roadmap.
 */
export default function Assessment() {
  const navigate = useNavigate();
  const {
    currentRole, targetRole, setRoleSelection,
    skillsSelfAssessment, setSelfAssessment,
    setCompetencyModel, computeGaps, persistToStorage
  } = useAppStore();

  const [model, setModel] = React.useState({});
  const [loading, setLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  React.useEffect(() => {
    if (!targetRole) return;
    setLoading(true);
    getCompetencyModel(targetRole)
      .then((m) => { setModel(m); setCompetencyModel({ [targetRole]: m }); })
      .catch(() => setError('Unable to load competency model'))
      .finally(() => setLoading(false));
  }, [targetRole, setCompetencyModel]);

  const onRoleChange = ({ current, target }) => {
    setRoleSelection(current || null, target || null);
  };

  const onEditLevel = (id, level) => {
    setSelfAssessment({ ...skillsSelfAssessment, [id]: level });
  };

  const onSubmit = async () => {
    try {
      await postAssessment({
        currentRole, targetRole, skills: skillsSelfAssessment
      });
      computeGaps();
      persistToStorage();
      navigate('/roadmap');
    } catch {
      // still proceed in mock mode
      computeGaps();
      persistToStorage();
      navigate('/roadmap');
    }
  };

  return (
    <div className="grid" style={{gap:16}}>
      <div className="card">
        <div className="section-title">Role Selection</div>
        <RoleSelector currentRole={currentRole} targetRole={targetRole} onChange={onRoleChange} />
      </div>

      {loading && <LoadingSpinner label="Loading competency model" />}
      {error && <ErrorState description={error} />}

      {targetRole && !loading && (
        <SkillMatrix model={model} selfAssessment={skillsSelfAssessment} onEdit={onEditLevel} />
      )}

      <div style={{display:'flex', gap:8, justifyContent:'flex-end'}}>
        <button className="btn secondary" onClick={()=>navigate('/dashboard')}>Cancel</button>
        <button className="btn" onClick={onSubmit} disabled={!targetRole}>Generate Roadmap</button>
      </div>
    </div>
  );
}
