import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { categories, today } from '../data';
export default function TransactionModal({ initial, onClose, onSave }) {
  const [form, setForm] = useState(initial || { title:'', amount:'', type:'expense', category:'Food', date:today, note:'' });
  useEffect(() => { const handler = e => e.key === 'Escape' && onClose(); window.addEventListener('keydown', handler); return () => window.removeEventListener('keydown', handler); }, [onClose]);
  const update = e => setForm({...form, [e.target.name]:e.target.value});
  const submit = e => { e.preventDefault(); if (!form.title.trim() || Number(form.amount) <= 0) return; onSave({...form, amount:Number(form.amount)}); };
  return <div className="modal-backdrop" onMouseDown={e => e.target === e.currentTarget && onClose()}><form className="modal" onSubmit={submit}>
    <div className="modal-head"><div><p className="eyebrow">MONEY MOVEMENT</p><h2>{initial ? 'Edit transaction' : 'Add transaction'}</h2></div><button type="button" className="icon-btn" onClick={onClose}><X/></button></div>
    <label>Transaction name<input name="title" value={form.title} onChange={update} placeholder="e.g. Grocery shopping" required autoFocus/></label>
    <div className="form-grid"><label>Amount (₹)<input name="amount" type="number" min="1" step="0.01" value={form.amount} onChange={update} placeholder="0.00" required/></label><label>Date<input name="date" type="date" value={form.date} onChange={update} required/></label></div>
    <div className="form-grid"><label>Type<select name="type" value={form.type} onChange={update}><option value="expense">Expense</option><option value="income">Income</option></select></label><label>Category<select name="category" value={form.category} onChange={update}>{categories.map(c=><option key={c}>{c}</option>)}</select></label></div>
    <label>Note (optional)<textarea name="note" value={form.note} onChange={update} rows="3" placeholder="Add a short note"/></label>
    <div className="modal-actions"><button type="button" className="btn secondary" onClick={onClose}>Cancel</button><button className="btn primary" type="submit">{initial ? 'Save changes' : 'Add transaction'}</button></div>
  </form></div>;
}
