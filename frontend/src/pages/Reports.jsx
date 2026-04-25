import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { formatMoney, formatDate } from '../utils';
import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';

const Reports = () => {
    const { records } = useData();
    const [dept, setDept] = useState('all');
    const [dateFrom, setDateFrom] = useState('');
    const [dateTo, setDateTo] = useState('');

    const generateReportData = () => {
        return records.filter(r => {
            if (dept !== 'all' && r.dept !== dept) return false;
            if (dateFrom && new Date(r.date) < new Date(dateFrom)) return false;
            if (dateTo) {
                const d = new Date(dateTo);
                d.setHours(23, 59, 59);
                if (new Date(r.date) > d) return false;
            }
            return true;
        });
    };

    const [reportData, setReportData] = useState([]);

    const handleGenerate = () => {
        setReportData(generateReportData());
    };

    const exportExcel = () => {
        const data = generateReportData();
        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Report");
        XLSX.writeFile(wb, `Report_${dept}_${new Date().toISOString().split('T')[0]}.xlsx`);
    };

    const exportPDF = () => {
        const data = generateReportData();
        const doc = new jsPDF();

        doc.setFontSize(18);
        doc.text("MIC Fund Manager Report", 14, 22);

        doc.setFontSize(11);
        doc.text(`Department: ${dept}`, 14, 30);
        doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 36);

        let y = 45;
        data.forEach((r, i) => {
            if (y > 280) {
                doc.addPage();
                y = 20;
            }
            const line = `${i + 1}. ${r.name} (${r.roll}) - ${r.amount} - ${r.payment}`;
            doc.text(line, 14, y);
            y += 7;
        });

        doc.save(`Report_${dept}.pdf`);
    };

    return (
        <section className="card content-section">
            <h2>Reports</h2>
            <div className="row">
                <div className="col-6">
                    <label className="small">Report Dept</label>
                    <select value={dept} onChange={(e) => setDept(e.target.value)}>
                        <option value="all">All Departments</option>
                        {['MCA', 'IT', 'CSE', 'AI&ML', 'AIDS', 'CSM', 'MECHANICAL', 'EEE', 'ECE', 'MBA', 'MTech'].map(d => (
                            <option key={d} value={d}>{d}</option>
                        ))}
                    </select>
                </div>
                <div className="col-6">
                    <label className="small">Date Range</label>
                    <div className="date-range-container">
                        <input type="date" value={dateFrom} onChange={(e) => setDateFrom(e.target.value)} style={{ flex: 1 }} />
                        <span className="date-range-separator">to</span>
                        <input type="date" value={dateTo} onChange={(e) => setDateTo(e.target.value)} style={{ flex: 1 }} />
                    </div>
                </div>
            </div>

            <div style={{ marginTop: '12px', display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                <button className="btn" onClick={handleGenerate}>Generate View</button>
                <button className="btn" onClick={exportExcel}>Export Excel</button>
                <button className="btn" onClick={exportPDF}>Export PDF</button>
            </div>

            <div style={{ marginTop: '16px' }}>
                {reportData.length > 0 && (
                    <table className="table">
                        <thead>
                            <tr>
                                <th>Date</th>
                                <th>Name</th>
                                <th>Dept</th>
                                <th>Pay</th>
                                <th>Amount</th>
                            </tr>
                        </thead>
                        <tbody>
                            {reportData.map((r, i) => (
                                <tr key={i}>
                                    <td>{formatDate(r.date)}</td>
                                    <td>{r.name}</td>
                                    <td>{r.dept}</td>
                                    <td>{r.payment}</td>
                                    <td>{formatMoney(r.amount)}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
                {reportData.length === 0 && (
                    <p className="muted" style={{ padding: '20px', textAlign: 'center' }}>
                        Select filters and click "Generate View" to see data here.
                    </p>
                )}
            </div>
        </section>
    );
};

export default Reports;
