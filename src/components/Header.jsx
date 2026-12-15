import React from 'react';
import { Menu, Bell, Search } from 'lucide-react';
export default function Header({ user, onMenu, onNavigate }) {
  return <header className="topbar">
    <button className="icon-btn menu-btn" onClick={onMenu}><Menu/></button>
    <div className="top-search"><Search size={17}/><span>Manage your money with confidence</span></div>
    <div className="top-actions"><button className="icon-btn" title="Notifications"><Bell size={19}/></button><button className="top-user" onClick={() => onNavigate('Profile')}><span className="avatar small-avatar">{(user?.name || 'U').slice(0,1).toUpperCase()}</span><span>{user?.name || 'User'}</span></button></div>
  </header>;
}
