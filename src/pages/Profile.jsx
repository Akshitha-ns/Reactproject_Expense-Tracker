import React, { useState } from 'react';
import { UserRound, Mail, CalendarDays, Save } from 'lucide-react';
export default function Profile({ user, onUpdate }) {
  const [name,setName]=useState(user.name||'');
  const [email,setEmail]=useState(user.email||'');
  const [message,setMessage]=useState('');
  const submit=e=>{e.preventDefault();onUpdate({...user,name:name.trim(),email:email.trim().toLowerCase()});setMessage('Profile updated successfully.');};
  return <div className="settings-layout"><section className="panel profile-panel"><div className="profile-banner"><div className="profile-avatar">{(user.name||'U').slice(0,1).toUpperCase()}</div><div><h2>{user.name}</h2><p>{user.email}</p></div></div><form className="profile-form" onSubmit={submit}><label>Full name<input value={name} onChange={e=>setName(e.target.value)} required/></label><label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} required/></label><button className="btn primary"><Save size={16}/> Save profile</button>{message&&<span className="success-message">{message}</span>}</form></section><section className="panel account-info"><h3>Account information</h3><div><UserRound/><span><small>Account type</small><b>Local demo account</b></span></div><div><Mail/><span><small>Email</small><b>{user.email}</b></span></div><div><CalendarDays/><span><small>Storage</small><b>This browser only</b></span></div></section></div>;
}
