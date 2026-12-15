import React, { useMemo, useState } from 'react';
import { Wallet, Eye, EyeOff, ArrowRight, CircleHelp } from 'lucide-react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import TransactionModal from './components/TransactionModal';
import Home from './pages/Home';
import Overview from './pages/Overview';
import Transactions from './pages/Transactions';
import Budgets from './pages/Budgets';
import Reports from './pages/Reports';
import Profile from './pages/Profile';
import Settings from './pages/Settings';
import { demoTransactions, defaultBudgets, readJSON } from './data';

const USERS_KEY = 'spendwise-demo-users';
const SESSION_KEY = 'spendwise-demo-session';
const safeEmail = e => e.trim().toLowerCase();
function App() {
  const [users,setUsers] = useState(()=>readJSON(USERS_KEY,[]));
  const [session,setSession] = useState(()=>readJSON(SESSION_KEY,null));
  const [authMode,setAuthMode] = useState('login');
  const [authForm,setAuthForm] = useState({name:'',email:'',password:''});
  const [showPassword,setShowPassword] = useState(false);
  const [authError,setAuthError] = useState('');
  const [active,setActive] = useState('Home');
  const [mobileNav,setMobileNav] = useState(false);
  const [transactions,setTransactions] = useState([]);
  const [budgets,setBudgets] = useState(defaultBudgets);
  const [query,setQuery] = useState('');
  const [filter,setFilter] = useState('All');
  const [modal,setModal] = useState(null);
  const [toast,setToast] = useState('');
  const [loadedFor,setLoadedFor] = useState('');

  const user = users.find(u=>u.id===session?.userId) || null;
  const userKey = user?.id || '';
  const dataKey = id => `spendwise-data-${id}`;
  React.useEffect(()=>{
    if(!userKey){setLoadedFor('');return;}
    const saved=readJSON(dataKey(userKey),null);
    setTransactions(saved?.transactions || demoTransactions.map(t=>({...t,id:`${userKey}-${t.id}`})));
    setBudgets(saved?.budgets || defaultBudgets);
    setLoadedFor(userKey);
  },[userKey]);
  React.useEffect(()=>{
    if(userKey && loadedFor===userKey) localStorage.setItem(dataKey(userKey),JSON.stringify({transactions,budgets}));
  },[transactions,budgets,userKey,loadedFor]);
  const persistUsers = next => {setUsers(next);localStorage.setItem(USERS_KEY,JSON.stringify(next));};
  const notify = message => {setToast(message);window.setTimeout(()=>setToast(''),2600);};
  const navigate = page => setActive(page);
  const register = e => {
    e.preventDefault();setAuthError('');
    const email=safeEmail(authForm.email);
    if(authForm.password.length<6){setAuthError('Use a password with at least 6 characters.');return;}
    if(users.some(u=>safeEmail(u.email)===email)){setAuthError('An account with this email already exists. Please log in.');return;}
    const next=[...users,{id:`user-${Date.now()}`,name:authForm.name.trim(),email,password:authForm.password}];
    persistUsers(next);const created=next[next.length-1];const nextSession={userId:created.id};setSession(nextSession);localStorage.setItem(SESSION_KEY,JSON.stringify(nextSession));setActive('Home');setAuthForm({name:'',email:'',password:''});
  };
  const login = e => {
    e.preventDefault();setAuthError('');
    const found=users.find(u=>safeEmail(u.email)===safeEmail(authForm.email)&&u.password===authForm.password);
    if(!found){setAuthError('Email or password is incorrect. Create an account if you are new.');return;}
    const next={userId:found.id};setSession(next);localStorage.setItem(SESSION_KEY,JSON.stringify(next));setActive('Home');setAuthForm({name:'',email:'',password:''});
  };
  const logout = () => {setSession(null);localStorage.removeItem(SESSION_KEY);setActive('Home');setMobileNav(false);};
  const updateProfile = updated => {const next=users.map(u=>u.id===user.id?{...u,name:updated.name,email:updated.email}:u);persistUsers(next);notify('Profile updated');};
  const saveTransaction = item => {
    const exists=transactions.some(t=>t.id===item.id);
    setTransactions(exists?transactions.map(t=>t.id===item.id?item:t):[{...item,id:`tx-${Date.now()}`},...transactions]);
    setModal(null);notify(exists?'Transaction updated':'Transaction added');
  };
  const deleteTransaction = id => {if(window.confirm('Delete this transaction?')){setTransactions(prev=>prev.filter(t=>t.id!==id));notify('Transaction deleted');}};
  const exportCSV = () => {
    const rows=[['Title','Type','Category','Amount','Date','Note'],...transactions.map(t=>[t.title,t.type,t.category,t.amount,t.date,t.note||''])];
    const csv=rows.map(row=>row.map(v=>`"${String(v).replaceAll('"','""')}"`).join(',')).join('\n');
    const url=URL.createObjectURL(new Blob([csv],{type:'text/csv;charset=utf-8;'}));const a=document.createElement('a');a.href=url;a.download='spendwise-transactions.csv';a.click();URL.revokeObjectURL(url);notify('CSV export downloaded');
  };
  const filtered=useMemo(()=>transactions.filter(t=>(filter==='All'||t.type===filter.toLowerCase())&&`${t.title} ${t.category} ${t.note||''}`.toLowerCase().includes(query.toLowerCase())).sort((a,b)=>b.date.localeCompare(a.date)),[transactions,filter,query]);
  const resetData=()=>{if(window.confirm('This will permanently clear this account’s transactions and budgets in this browser. Continue?')){setTransactions([]);setBudgets(defaultBudgets);notify('Account data reset');}};
  const pageTitle = {Home:'Welcome to Spendwise',Overview:'Financial overview',Transactions:'Transactions',Budgets:'Monthly budgets',Reports:'Financial reports',Profile:'Your profile',Settings:'Settings'}[active] || active;
  if(!user) return <div className="auth-shell"><div className="auth-brand"><span className="brand-mark"><Wallet size={22}/></span><b>Spendwise</b></div><div className="auth-layout"><div className="auth-promo"><span className="hero-tag">A LITTLE MORE CLARITY</span><h1>Your money deserves a <em>plan.</em></h1><p>Track what comes in, understand what goes out, and build a healthier relationship with money.</p><div className="promo-points"><span>✓ Personal transaction tracking</span><span>✓ Monthly budgets and reports</span><span>✓ Separate demo profile for each user</span></div><div className="auth-illustration"><div className="auth-coin">₹</div><div className="auth-mini-card"><small>MONTHLY SAVINGS</small><b>Make it a habit.</b><div className="mini-progress"><i/></div></div></div></div><div className="auth-card"><div className="auth-tabs"><button className={authMode==='login'?'selected':''} onClick={()=>{setAuthMode('login');setAuthError('');}}>Log in</button><button className={authMode==='register'?'selected':''} onClick={()=>{setAuthMode('register');setAuthError('');}}>Create account</button></div><p className="eyebrow">{authMode==='login'?'WELCOME BACK':'GET STARTED'}</p><h2>{authMode==='login'?'Log in to Spendwise':'Create your account'}</h2><p className="auth-subtitle">{authMode==='login'?'Enter your details to continue to your finances.':'A few details to set up your personal tracker.'}</p><form onSubmit={authMode==='login'?login:register}>{authMode==='register'&&<label>Full name<input value={authForm.name} onChange={e=>setAuthForm({...authForm,name:e.target.value})} placeholder="Your name" required/></label>}<label>Email address<input type="email" value={authForm.email} onChange={e=>setAuthForm({...authForm,email:e.target.value})} placeholder="you@example.com" required/></label><label>Password<div className="password-wrap"><input type={showPassword?'text':'password'} value={authForm.password} onChange={e=>setAuthForm({...authForm,password:e.target.value})} placeholder="At least 6 characters" minLength="6" required/><button type="button" onClick={()=>setShowPassword(!showPassword)}>{showPassword?<EyeOff size={17}/>:<Eye size={17}/>}</button></div></label>{authError&&<div className="auth-error">{authError}</div>}<button className="btn primary auth-submit">{authMode==='login'?'Log in':'Create account'} <ArrowRight size={17}/></button></form><div className="auth-foot"><CircleHelp size={15}/> Demo authentication only. Do not use a real or reused password.</div><p className="auth-switch">{authMode==='login'?"Don't have an account?":"Already have an account?"} <button onClick={()=>{setAuthMode(authMode==='login'?'register':'login');setAuthError('');}}>{authMode==='login'?'Create one':'Log in'}</button></p></div></div><div className="auth-copyright">© 2026 Spendwise · Personal finance, made simpler.</div></div>;
  return <div className="app-shell"><Sidebar active={active} onNavigate={navigate} onLogout={logout} open={mobileNav} onClose={()=>setMobileNav(false)} user={user}/><main className="main-area"><Header user={user} onMenu={()=>setMobileNav(true)} onNavigate={navigate}/><div className="page-content"><div className="page-heading"><div><div className="eyebrow">SPENDWISE / {active.toUpperCase()}</div><h1>{pageTitle}</h1><p>{active==='Home'?'A simple space to understand, organise and improve your finances.':active==='Overview'?'Here is a snapshot of your money activity this month.':active==='Transactions'?'Add, edit, search and organise your income and expenses.':active==='Budgets'?'Set monthly spending limits and monitor your progress.':active==='Reports'?'Review your financial activity over time.':active==='Profile'?'Manage the personal details on your local demo account.':'Manage your local data and preferences.'}</p></div>{['Overview','Transactions'].includes(active)&&<button className="btn primary" onClick={()=>setModal({})}>＋ Add transaction</button>}</div>
    {active==='Home'&&<Home user={user} onNavigate={navigate}/>}
    {active==='Overview'&&<Overview transactions={transactions} onEdit={t=>setModal(t)} onDelete={deleteTransaction} onNavigate={navigate}/>}
    {active==='Transactions'&&<Transactions items={filtered} query={query} setQuery={setQuery} filter={filter} setFilter={setFilter} onEdit={t=>setModal(t)} onDelete={deleteTransaction} onAdd={()=>setModal({})} onExport={exportCSV}/>}
    {active==='Budgets'&&<Budgets budgets={budgets} transactions={transactions} onSave={setBudgets}/>}
    {active==='Reports'&&<Reports transactions={transactions} onExport={exportCSV}/>}
    {active==='Profile'&&<Profile user={user} onUpdate={updateProfile}/>}
    {active==='Settings'&&<Settings onExport={exportCSV} onReset={resetData}/>}
    <footer className="app-footer">© 2026 Spendwise <span>Small steps today, stronger finances tomorrow.</span></footer></div></main>
    {modal&&<TransactionModal initial={modal.id?modal:undefined} onClose={()=>setModal(null)} onSave={saveTransaction}/>}
    {toast&&<div className="toast">✓ {toast}</div>}
  </div>;
}
export default App;
