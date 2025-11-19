import React from 'react';
import { useAppStore } from '../store/appStore';
import EmptyState from '../components/ui/EmptyState';
import MindMap from '../components/MindMap';
import { toCytoscapeElements } from '../utils/mapping';

/** PUBLIC_INTERFACE
 * Roadmap page: visualize competencies and gaps as a mind map.
 */
export default function Roadmap() {
  const { targetRole, competencyModel, gapAnalysis } = useAppStore();

  if (!targetRole) {
    return <EmptyState title="No roadmap yet" description="Complete the assessment to generate your roadmap." action={<a className="btn" href="/assessment">Go to Assessment</a>} />;
  }

  const model = competencyModel[targetRole] || {};
  const elements = toCytoscapeElements({
    currentRoleName: '',
    targetRoleName: targetRole,
    model,
    gaps: gapAnalysis
  });

  return (
    <div className="grid">
      <MindMap elements={elements} />
    </div>
  );
}
