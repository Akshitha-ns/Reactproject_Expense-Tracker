import React from 'react';
import { Wallet, LayoutDashboard, ArrowLeftRight, Target, ChartNoAxesCombined, UserRound, Settings, LogOut, X, Home } from 'lucide-react';

const items = [
  ['Home', Home], ['Overview', LayoutDashboard], ['Transactions', ArrowLeftRight],
  ['Budgets', Target], ['Reports', ChartNoAxesCombined], ['Profile', UserRound], ['Settings', Settings]
];
export default function Sidebar({ active, onNavigate, onLogout, open, onClose, user }) {
  return <>
    {open && <div className="mobile-shade" onClick={onClose} />}
    <aside className={`sidebar ${open ? 'sidebar-open' : ''}`}>
      <div className="brand"><span className="brand-mark"><Wallet size={21}/></span><span>spendwise<small>PERSONAL FINANCE</small></span><button className="icon-btn mobile-close" onClick={onClose}><X/></button></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{items.map(([name, Icon]) => <button key={name} className={`nav-item ${active === name ? 'active' : ''}`} onClick={() => {onNavigate(name);onClose();}}><Icon size={18}/><span>{name}</span></button>)}</nav>
      <div className="sidebar-bottom">
        <div className="mini-profile"><div className="avatar">{(user?.name || 'U').slice(0,1).toUpperCase()}</div><div className="mini-user"><b>{user?.name || 'User'}</b><small>{user?.email || ''}</small></div></div>
        <button className="nav-item logout" onClick={onLogout}><LogOut size={18}/><span>Log out</span></button>
      </div>
    </aside>
  </>;
}
