import React, { useMemo } from 'react';
import { useData } from '../context/DataContext';
import { useNavigate } from 'react-router-dom';
import { formatMoney } from '../utils';
import { Plus, List, FileBarChart, Download } from 'lucide-react';

const Home = () => {
    const { records } = useData();
    const navigate = useNavigate();

    const stats = useMemo(() => {
        return records.reduce((acc, r) => {
            const amount = Number(r.amount) || 0;
            acc.total += amount;
            acc.count++;
            if (r.payment === 'UPI') acc.upi += amount;
            if (r.payment === 'Cash') acc.cash += amount;
            return acc;
        }, { total: 0, count: 0, upi: 0, cash: 0 });
    }, [records]);

    const recentActivity = useMemo(() => {
        return [...records].reverse().slice(0, 5);
    }, [records]);

    const exportAllData = () => {
        // Basic stub for export, will be implemented in Reports or here.
        // For now, redirect to Reports which has export features
        navigate('/reports');
    };

    return (
        <section className="card content-section">
            <div className="row">
                <div className="col-8">
                    <h1>Welcome — MIC Fund Manager</h1>
                    <p className="muted">A modern web project to manage college fund collections per department and event. Works offline using localStorage. Includes search, reporting, PDF/Excel export, and animated dashboard charts.</p>

                    <div className="stats-grid">
                        <div className="stat-card">
                            <div className="stat-value">{formatMoney(stats.total)}</div>
                            <div className="stat-label">Total Funds Collected</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-value">{stats.count}</div>
                            <div className="stat-label">Total Transactions</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-value">{formatMoney(stats.upi)}</div>
                            <div className="stat-label">UPI Payments</div>
                        </div>
                        <div className="stat-card">
                            <div className="stat-value">{formatMoney(stats.cash)}</div>
                            <div className="stat-label">Cash Payments</div>
                        </div>
                    </div>

                    <div className="quick-actions">
                        <div className="quick-action-btn" onClick={() => navigate('/add')}>
                            <div className="quick-action-icon"><Plus /></div>
                            <div className="quick-action-text">Add Funds</div>
                        </div>
                        <div className="quick-action-btn" onClick={() => navigate('/transactions')}>
                            <div className="quick-action-icon"><List /></div>
                            <div className="quick-action-text">View Transactions</div>
                        </div>
                        <div className="quick-action-btn" onClick={() => navigate('/reports')}>
                            <div className="quick-action-icon"><FileBarChart /></div>
                            <div className="quick-action-text">Generate Reports</div>
                        </div>
                        <div className="quick-action-btn" onClick={exportAllData}>
                            <div className="quick-action-icon"><Download /></div>
                            <div className="quick-action-text">Export Data</div>
                        </div>
                    </div>
                </div>

                <div className="col-4">
                    <div className="card" style={{ padding: '12px', boxShadow: 'none', border: '1px solid #e2e8f0' }}>
                        <h3 style={{ margin: 0 }}>Recent Activity</h3>
                        <div style={{ marginTop: '10px', maxHeight: '300px', overflowY: 'auto' }}>
                            {recentActivity.length === 0 ? (
                                <p className="muted-sm">No recent activity</p>
                            ) : (
                                recentActivity.map((record) => (
                                    <div key={record.id} className="flex" style={{ marginBottom: '8px', padding: '8px', borderRadius: '8px', background: '#f8fafc' }}>
                                        <div style={{ flex: 1 }}>
                                            <div style={{ fontWeight: 600 }}>{record.name}</div>
                                            <div className="tiny">{record.dept} • {record.event}</div>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <div style={{ fontWeight: 700 }}>{formatMoney(record.amount)}</div>
                                            <div className="tiny">{record.payment}</div>
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Home;
