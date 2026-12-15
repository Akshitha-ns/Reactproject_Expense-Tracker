import React, { useState } from 'react';
import { Plus, Pencil, Target } from 'lucide-react';
import { categories, money } from '../data';
export default function Budgets({ budgets, transactions, onSave }) {
  const [editing,setEditing]=useState(null);
  const [amount,setAmount]=useState('');
  const [newCategory,setNewCategory]=useState('Food');
  const month=new Date().toISOString().slice(0,7);
  const spending=transactions.filter(t=>t.type==='expense'&&t.date.slice(0,7)===month).reduce((a,t)=>(a[t.category]=(a[t.category]||0)+t.amount,a),{});
  const open=(cat,value)=>{setEditing(cat);setAmount(String(value||''));};
  const save=()=>{if(Number(amount)>0){onSave({...budgets,[editing]:Number(amount)});setEditing(null);}};
  const add=()=>{setEditing(newCategory);setAmount(String(budgets[newCategory]||''));};
  const entries=Object.entries(budgets);
  return <><div className="budget-summary"><div><span className="eyebrow">MONTHLY PLAN</span><h2>Make every rupee count.</h2><p>Set realistic spending limits and check your progress throughout the month.</p></div><div className="budget-total"><Target size={22}/><span>{money(entries.reduce((s,[,v])=>s+Number(v),0))}</span><small>Total planned budget</small></div></div>
    <div className="budget-grid">{entries.map(([cat,limit],i)=>{const spent=spending[cat]||0;const pct=limit?Math.min(100,spent/limit*100):0;return <article className="budget-card" key={cat}><div className="budget-card-top"><span className={`budget-icon budget-tone-${i%5}`}><Target size={18}/></span><button className="icon-btn" onClick={()=>open(cat,limit)} title="Edit budget"><Pencil size={16}/></button></div><h3>{cat}</h3><div className="budget-numbers"><b>{money(spent)}</b><span>of {money(limit)}</span></div><div className="progress-track"><i style={{width:`${pct}%`,background:pct>=100?'#e47d91':undefined}}/></div><div className="budget-foot"><span>{Math.round(pct)}% used</span><span>{money(Math.max(0,limit-spent))} left</span></div></article>})}<button className="add-budget-card" onClick={()=>{setNewCategory(categories.find(c=>!budgets[c])||'Other');setEditing('__new');setAmount('');}}><span><Plus/></span><b>Add a budget</b><small>Create a limit for another category</small></button></div>
    {editing!==null&&<div className="modal-backdrop"><div className="modal"><div className="modal-head"><div><p className="eyebrow">BUDGET SETTINGS</p><h2>{editing==='__new'?'Add budget':'Edit budget'}</h2></div><button className="icon-btn" onClick={()=>setEditing(null)}>×</button></div>{editing==='__new'&&<label>Category<select value={newCategory} onChange={e=>setNewCategory(e.target.value)}>{categories.map(c=><option key={c} disabled={!!budgets[c]}>{c}</option>)}</select></label>}<label>Monthly limit (₹)<input type="number" min="1" value={amount} onChange={e=>setAmount(e.target.value)} placeholder="Enter amount"/></label><div className="modal-actions"><button className="btn secondary" onClick={()=>setEditing(null)}>Cancel</button><button className="btn primary" onClick={()=>{if(editing==='__new')setEditing(newCategory);else save();}}>{editing==='__new'?'Continue':'Save budget'}</button></div></div></div>}
  </>;
}
