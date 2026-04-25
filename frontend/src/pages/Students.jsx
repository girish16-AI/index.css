import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import * as XLSX from 'xlsx';
import { Trash2, Upload } from 'lucide-react';

const Students = () => {
    const { studentDatabase, addStudents, clearStudents } = useData();
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState('');

    const handleFileUpload = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setLoading(true);
        setMessage('');

        const reader = new FileReader();
        reader.onload = (evt) => {
            try {
                const bstr = evt.target.result;
                const wb = XLSX.read(bstr, { type: 'binary' });
                const wsName = wb.SheetNames[0];
                const ws = wb.Sheets[wsName];
                const data = XLSX.utils.sheet_to_json(ws);

                // Map data to our format
                // Expects: Roll Number, Name, Department, Year
                const students = data.map(r => ({
                    roll: r['Roll Number'] || r['RollNumber'] || r['roll'] || '',
                    name: r['Name'] || r['name'] || '',
                    dept: r['Department'] || r['Dept'] || r['department'] || '',
                    year: r['Year'] || r['year'] || ''
                })).filter(s => s.roll && s.name);

                const count = addStudents(students);
                setMessage(`Successfully added ${count} students.`);
            } catch (err) {
                setMessage('Error parsing Excel file. Check format.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        reader.readAsBinaryString(file);
    };

    return (
        <section className="card content-section">
            <h2>Student Management</h2>
            <p className="muted">Upload Excel file with student data or manage existing students.</p>

            <div className="excel-upload-section">
                <div className="upload-icon"><Upload size={48} /></div>
                <h3>Upload Student Excel File</h3>
                <p className="upload-info">Upload an Excel file with columns: Roll Number, Name, Department, Year</p>
                <input
                    type="file"
                    id="excelFile"
                    className="file-input"
                    accept=".xlsx, .xls"
                    onChange={handleFileUpload}
                />
                <button className="upload-btn" onClick={() => document.getElementById('excelFile').click()}>
                    <span>Choose Excel File</span>
                </button>
                {loading && <p>Processing...</p>}
                {message && <div className="alert alert-success" style={{ marginTop: '10px' }}>{message}</div>}
            </div>

            <div className="flex" style={{ justifyContent: 'space-between', alignItems: 'center', marginTop: '20px' }}>
                <h3 style={{ margin: 0 }}>Student Database</h3>
                <div className="flex">
                    <span className="muted-sm">Total Students:</span>
                    <span className="student-count">{studentDatabase.length}</span>
                    <button className="btn btn-ghost" onClick={() => { if (window.confirm('Clear all students?')) clearStudents(); }} style={{ marginLeft: '12px' }}>
                        <Trash2 size={16} /> Clear All
                    </button>
                </div>
            </div>

            <div className="student-table-container">
                <table className="student-table">
                    <thead>
                        <tr>
                            <th>Roll Number</th>
                            <th>Name</th>
                            <th>Department</th>
                            <th>Year</th>
                        </tr>
                    </thead>
                    <tbody>
                        {studentDatabase.slice(0, 100).map((s, i) => (
                            <tr key={i}>
                                <td>{s.roll}</td>
                                <td>{s.name}</td>
                                <td>{s.dept}</td>
                                <td>{s.year}</td>
                            </tr>
                        ))}
                        {studentDatabase.length > 100 && (
                            <tr>
                                <td colSpan="4" style={{ textAlign: 'center', color: '#64748b' }}>
                                    ... and {studentDatabase.length - 100} more
                                </td>
                            </tr>
                        )}
                        {studentDatabase.length === 0 && (
                            <tr><td colSpan="4" style={{ textAlign: 'center', padding: '20px' }}>No students found</td></tr>
                        )}
                    </tbody>
                </table>
            </div>
        </section>
    );
};

export default Students;
