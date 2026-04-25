import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { formatMoney, formatDate } from '../utils';
import * as XLSX from 'xlsx';

const Transactions = () => {
    const { records } = useData();

    const [filters, setFilters] = useState({
        dept: 'all',
        pay: 'all',
        search: ''
    });

    const filteredRecords = useMemo(() => {
        return records.filter(r => {
            if (filters.dept !== 'all' && r.dept !== filters.dept) return false;
            if (filters.pay !== 'all' && r.payment !== filters.pay) return false;
            if (filters.search) {
                const q = filters.search.toLowerCase();
                return (
                    (r.name && r.name.toLowerCase().includes(q)) ||
                    (r.roll && r.roll.toLowerCase().includes(q)) ||
                    (r.event && r.event.toLowerCase().includes(q))
                );
            }
            return true;
        }).reverse(); // Latest first
    }, [records, filters]);

    const totals = useMemo(() => {
        return filteredRecords.reduce((acc, r) => {
            acc.total += Number(r.amount) || 0;
            if (r.payment === 'UPI') acc.upi += Number(r.amount) || 0;
            if (r.payment === 'Cash') acc.cash += Number(r.amount) || 0;
            return acc;
        }, { total: 0, upi: 0, cash: 0 });
    }, [filteredRecords]);

    const exportCSV = () => {
        const ws = XLSX.utils.json_to_sheet(filteredRecords);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Transactions");
        XLSX.writeFile(wb, "transactions_export.xlsx");
    };

    const clearFilters = () => {
        setFilters({ dept: 'all', pay: 'all', search: '' });
    };

    return (
        <section className="card content-section">
            <div style={{ display: 'flex', gap: '12px', alignItems: 'center', marginBottom: '12px', flexWrap: 'wrap' }}>
                <h2 style={{ margin: 0 }}>Transactions</h2>
                <div className="right" style={{ marginLeft: 'auto', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
                    <div>
                        <label className="small">Dept</label>
                        <select
                            value={filters.dept}
                            onChange={(e) => setFilters({ ...filters, dept: e.target.value })}
                        >
                            <option value="all">All</option>
                            {['MCA', 'IT', 'CSE', 'AI&ML', 'AIDS', 'CSM', 'MECHANICAL', 'EEE', 'ECE', 'MBA', 'MTech'].map(d => (
                                <option key={d} value={d}>{d}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="small">Payment</label>
                        <select
                            value={filters.pay}
                            onChange={(e) => setFilters({ ...filters, pay: e.target.value })}
                        >
                            <option value="all">All</option>
                            <option value="UPI">UPI</option>
                            <option value="Cash">Cash</option>
                        </select>
                    </div>
                    <div>
                        <label className="small">Search</label>
                        <input
                            type="text"
                            placeholder="Name or Roll..."
                            style={{ width: '220px' }}
                            value={filters.search}
                            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                        />
                    </div>
                    <div style={{ display: 'flex', gap: '8px', alignItems: 'flex-end' }}>
                        <button className="btn" onClick={exportCSV} style={{ padding: '10px 16px' }}>Export Excel</button>
                        <button className="btn btn-ghost" onClick={clearFilters} style={{ padding: '10px 16px' }}>Clear</button>
                    </div>
                </div>
            </div>

            <div className="card" style={{ padding: '6px', border: '1px solid #e2e8f0', boxShadow: 'none', background: '#f8fafc' }}>
                <div className="flex" style={{ justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '12px' }}>
                    <div>
                        <div className="muted-sm">Total Collected</div>
                        <div style={{ fontWeight: 800, fontSize: '20px' }} id="txTotal">{formatMoney(totals.total)}</div>
                    </div>
                    <div>
                        <div className="muted-sm">UPI</div>
                        <div style={{ fontWeight: 700, color: 'var(--deep)' }}>{formatMoney(totals.upi)}</div>
                    </div>
                    <div>
                        <div className="muted-sm">Cash</div>
                        <div style={{ fontWeight: 700, color: 'var(--deep)' }}>{formatMoney(totals.cash)}</div>
                    </div>
                    <div>
                        <div className="muted-sm">Transactions</div>
                        <div style={{ fontWeight: 700, color: 'var(--deep)' }}>{filteredRecords.length}</div>
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '12px', overflow: 'auto' }}>
                <table>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Roll</th>
                            <th>Name</th>
                            <th>Dept</th>
                            <th>Year</th>
                            <th>Event</th>
                            <th>Amt</th>
                            <th>Pay</th>
                        </tr>
                    </thead>
                    <tbody>
                        {filteredRecords.map(r => (
                            <tr key={r.id}>
                                <td>{formatDate(r.date)}</td>
                                <td>{r.roll || '—'}</td>
                                <td>{r.name || '—'}</td>
                                <td><span className={`badge ${r.dept?.toLowerCase()}`}>{r.dept}</span></td>
                                <td>{r.year || '-'}</td>
                                <td>{r.event}</td>
                                <td>{formatMoney(r.amount)}</td>
                                <td>{r.payment}</td>
                            </tr>
                        ))}
                        {filteredRecords.length === 0 && (
                            <tr>
                                <td colSpan="8" style={{ textAlign: 'center', padding: '20px', color: '#64748b' }}>
                                    No transactions found
                                </td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default Transactions;
