import React from 'react';
import Badge from './ui/Badge';

/** PUBLIC_INTERFACE
 * SkillMatrix displays required vs current levels with gap highlighting.
 */
export default function SkillMatrix({ model = {}, selfAssessment = {}, onEdit }) {
  const [query, setQuery] = React.useState('');
  const [sort, setSort] = React.useState('gap_desc');

  const rows = React.useMemo(() => {
    const items = Object.values(model).map(c => {
      const current = Number(selfAssessment[c.id] || 0);
      const gap = Math.max(0, Number(c.requiredLevel) - current);
      return { ...c, current, gap };
    }).filter(r => r.name.toLowerCase().includes(query.toLowerCase()));
    const sorter = {
      gap_desc: (a,b)=>b.gap-a.gap,
      gap_asc: (a,b)=>a.gap-b.gap,
      name_asc: (a,b)=>a.name.localeCompare(b.name),
      branch_asc: (a,b)=>a.branch.localeCompare(b.branch),
    }[sort];
    return items.sort(sorter);
  }, [model, selfAssessment, query, sort]);

  return (
    <div className="card">
      <div style={{display:'flex', gap:12, alignItems:'center', marginBottom:12}}>
        <input className="input" placeholder="Filter skills…" value={query} onChange={e=>setQuery(e.target.value)} aria-label="Filter skills" />
        <select className="input" value={sort} onChange={e=>setSort(e.target.value)} aria-label="Sort skills">
          <option value="gap_desc">Gap (high to low)</option>
          <option value="gap_asc">Gap (low to high)</option>
          <option value="name_asc">Name (A→Z)</option>
          <option value="branch_asc">Branch (A→Z)</option>
        </select>
      </div>
      <div className="grid two">
        {rows.map(r => (
          <div key={r.id} className="card" style={{background:'#fff'}}>
            <div className="section-title" style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
              <span>{r.name}</span>
              <Badge label={r.branch} />
            </div>
            <div className="text-muted" style={{marginBottom:8}}>Required: <b>{r.requiredLevel}</b> • Current: <b>{r.current}</b></div>
            <div style={{display:'flex', gap:8, alignItems:'center'}}>
              <Badge label={r.gap > 0 ? `Gap ${r.gap}` : 'Strength'} tone={r.gap > 0 ? 'error' : 'success'} />
              {onEdit && (
                <label style={{marginLeft:'auto'}}>
                  <span className="text-muted" style={{fontSize:12, marginRight:6}}>Set current</span>
                  <select className="input" style={{width:100}} value={r.current} onChange={e=>onEdit(r.id, Number(e.target.value))} aria-label={`Set level for ${r.name}`}>
                    {[0,1,2,3,4,5].map(n => <option key={n} value={n}>{n}</option>)}
                  </select>
                </label>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
