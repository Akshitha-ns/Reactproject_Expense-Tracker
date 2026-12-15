import React from 'react';
import { Search, Download, Plus } from 'lucide-react';
import TransactionTable from '../components/TransactionTable';
export default function Transactions({ items, query, setQuery, filter, setFilter, onEdit, onDelete, onAdd, onExport }) {
  return <section className="panel transactions-panel"><div className="transaction-tools"><div className="search-field"><Search size={17}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search transactions..."/></div><select value={filter} onChange={e=>setFilter(e.target.value)}><option>All</option><option>Income</option><option>Expense</option></select><button className="btn secondary" onClick={onExport}><Download size={16}/> Export CSV</button><button className="btn primary" onClick={onAdd}><Plus size={17}/> Add new</button></div><TransactionTable items={items} onEdit={onEdit} onDelete={onDelete}/></section>;
}
