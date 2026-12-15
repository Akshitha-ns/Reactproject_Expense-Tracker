import React from 'react';
export default function StatCard({ label, value, hint, icon: Icon, tone = 'purple' }) {
  return <div className="stat-card"><div className="stat-top"><span>{label}</span><span className={`stat-icon ${tone}`}><Icon size={19}/></span></div><strong>{value}</strong><small>{hint}</small></div>;
}
