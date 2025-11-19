import React from 'react';
import EmptyState from '../components/ui/EmptyState';
import { useAppStore } from '../store/appStore';
import { getGapSummary } from '../utils/selectors';

/** PUBLIC_INTERFACE
 * Dashboard shows quick KPIs and shortcuts.
 */
export default function Dashboard() {
  const { currentRole, targetRole, gapAnalysis } = useAppStore();
  const summary = getGapSummary(gapAnalysis);
  const hasPlan = !!targetRole;
  return (
    <div className="grid two">
      <div className="card">
        <div className="section-title">Overview</div>
        <div className="grid three">
          <div className="kpi">
            <div className="label">Current Role</div>
            <div className="value">{currentRole || '—'}</div>
          </div>
          <div className="kpi">
            <div className="label">Target Role</div>
            <div className="value">{targetRole || '—'}</div>
          </div>
          <div className="kpi">
            <div className="label">Avg Gap</div>
            <div className="value">{hasPlan ? summary.avg.toFixed(2) : '—'}</div>
          </div>
        </div>
      </div>
      <div className="card">
        <div className="section-title">Next Step</div>
        {!hasPlan ? (
          <EmptyState
            title="Start your journey"
            description="Select your current and target role, then assess your skills to generate a roadmap."
            action={<a className="btn" href="/assessment">Go to Assessment</a>}
          />
        ) : (
          <div>
            Continue exploring your <a className="btn secondary" href="/roadmap">Roadmap</a> or review <a className="btn secondary" href="/recommendations">Recommendations</a>.
          </div>
        )}
      </div>
    </div>
  );
}
