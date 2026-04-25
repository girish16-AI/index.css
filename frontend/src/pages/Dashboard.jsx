import React, { useMemo } from 'react';
import { useData } from '../context/DataContext';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
} from 'chart.js';
import { Bar, Doughnut, Pie } from 'react-chartjs-2';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
    ArcElement
);

const Dashboard = () => {
    const { records } = useData();

    const deptData = useMemo(() => {
        const depts = ['MCA', 'IT', 'CSE', 'AI&ML', 'AIDS', 'CSM', 'MECHANICAL', 'EEE', 'ECE', 'MBA', 'MTech'];
        const data = depts.map(d =>
            records.filter(r => r.dept === d).reduce((sum, r) => sum + (Number(r.amount) || 0), 0)
        );
        return {
            labels: depts,
            datasets: [{
                label: 'Collected (₹)',
                data: data,
                backgroundColor: ['#8b5cf6', '#06b6d4', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#ec4899', '#84cc16', '#6366f1', '#06b6d4', '#3b82f6'],
                borderRadius: 8
            }]
        };
    }, [records]);

    const payData = useMemo(() => {
        const upi = records.filter(r => r.payment === 'UPI').reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
        const cash = records.filter(r => r.payment === 'Cash').reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
        return {
            labels: ['UPI', 'Cash'],
            datasets: [{
                data: [upi, cash],
                backgroundColor: ['#5f259f', '#f59e0b'],
                borderWidth: 1
            }]
        };
    }, [records]);

    const eventData = useMemo(() => {
        const events = {};
        records.forEach(r => {
            events[r.event] = (events[r.event] || 0) + (Number(r.amount) || 0);
        });

        // Top 5 events
        const sorted = Object.entries(events).sort((a, b) => b[1] - a[1]).slice(0, 5);

        return {
            labels: sorted.map(e => e[0]),
            datasets: [{
                data: sorted.map(e => e[1]),
                backgroundColor: ['#8b5cf6', '#06b6d4', '#3b82f6', '#10b981', '#f59e0b'],
                borderWidth: 1
            }]
        };
    }, [records]);

    return (
        <section className="card content-section">
            <h2>Dashboard</h2>
            <p className="muted">Visual overview of funds collected by department and payment method.</p>

            <div className="row" style={{ marginTop: '12px' }}>
                <div className="col-8">
                    <div style={{ height: '320px', width: '100%' }}>
                        <Bar
                            data={deptData}
                            options={{
                                responsive: true,
                                maintainAspectRatio: false,
                                plugins: { legend: { display: false } }
                            }}
                        />
                    </div>
                </div>

                <div className="col-4">
                    <div className="card" style={{ boxShadow: 'none', border: '1px solid #e2e8f0', padding: '16px' }}>
                        <h3 style={{ margin: 0 }}>Payment Method Split</h3>
                        <div style={{ height: '200px', marginTop: '10px' }}>
                            <Doughnut
                                data={payData}
                                options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    plugins: { legend: { position: 'bottom' } }
                                }}
                            />
                        </div>
                    </div>

                    <div className="card" style={{ boxShadow: 'none', border: '1px solid #e2e8f0', padding: '16px', marginTop: '16px' }}>
                        <h3 style={{ margin: 0 }}>Top Events</h3>
                        <div style={{ height: '200px', marginTop: '10px' }}>
                            <Pie
                                data={eventData}
                                options={{
                                    responsive: true,
                                    maintainAspectRatio: false,
                                    plugins: { legend: { position: 'bottom' } }
                                }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Dashboard;
