import React, { useState, useEffect } from 'react';
import { useData } from '../context/DataContext';
import { Search } from 'lucide-react';

const AddFund = () => {
    const { addRecord, getStudentByRoll, studentDatabase } = useData();

    const [formData, setFormData] = useState({
        dept: '',
        customDept: '',
        branch: '',
        customBranch: '',
        studentName: '',
        rollNumber: '',
        year: '',
        event: '',
        customEvent: '',
        amount: '',
        paymentMethod: 'UPI',
        notes: ''
    });

    const [suggestions, setSuggestions] = useState([]);
    const [errors, setErrors] = useState({});

    // Auto-fill student info if roll number matches database
    useEffect(() => {
        if (formData.rollNumber) {
            const student = getStudentByRoll(formData.rollNumber);
            if (student) {
                setFormData(prev => ({
                    ...prev,
                    studentName: student.name || prev.studentName,
                    dept: student.dept || prev.dept,
                    year: student.year || prev.year
                }));
            }
        }
    }, [formData.rollNumber, getStudentByRoll]);

    const handleSearch = (e) => {
        const q = e.target.value.toLowerCase();
        if (q.length > 2) {
            const matches = studentDatabase.filter(s =>
                (s.name && s.name.toLowerCase().includes(q)) ||
                (s.roll && s.roll.toLowerCase().includes(q))
            ).slice(0, 5);
            setSuggestions(matches);
        } else {
            setSuggestions([]);
        }
    };

    const selectSuggestion = (s) => {
        setFormData(prev => ({
            ...prev,
            rollNumber: s.roll,
            studentName: s.name,
            dept: s.dept,
            year: s.year
        }));
        setSuggestions([]);
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));

        // Validation
        if (name === 'studentName') {
            if (!/^[A-Za-z\s]*$/.test(value)) {
                setErrors(prev => ({ ...prev, name: 'Only alphabetic characters allowed' }));
            } else {
                setErrors(prev => ({ ...prev, name: null }));
            }
        }
        if (name === 'rollNumber') {
            if (!/^[A-Za-z0-9]*$/.test(value)) {
                setErrors(prev => ({ ...prev, roll: 'Only alphanumeric characters allowed' }));
            } else {
                setErrors(prev => ({ ...prev, roll: null }));
            }
        }
    };

    const setPayment = (method) => {
        setFormData(prev => ({ ...prev, paymentMethod: method }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (errors.name || errors.roll) return;

        const record = {
            dept: formData.dept === 'OTHER' ? formData.customDept : formData.dept,
            roll: formData.rollNumber,
            name: formData.studentName,
            year: formData.year,
            // branch logic if needed
            event: formData.event === 'custom' ? formData.customEvent : formData.event,
            amount: Number(formData.amount),
            payment: formData.paymentMethod,
            notes: formData.notes
        };

        addRecord(record);
        alert('Record saved successfully!');

        // Reset meaningful fields
        setFormData(prev => ({
            ...prev,
            studentName: '',
            rollNumber: '',
            amount: '',
            notes: ''
        }));
    };

    const pickRandomEvent = () => {
        const events = ['Annual Fest', 'Farewell', 'MIC Aggam', 'Ethnic Day', 'Freshers', 'Sports Day'];
        const random = events[Math.floor(Math.random() * events.length)];
        setFormData(prev => ({ ...prev, event: random }));
    };

    const departments = ['MCA', 'IT', 'CSE', 'AI&ML', 'AIDS', 'CSM', 'MECHANICAL', 'EEE', 'ECE', 'MBA', 'MTech', 'OTHER'];
    const years = ['1', '2', '3', '4'];
    const events = ['Annual Fest', 'Farewell', 'MIC Aggam', 'Ethnic Day', 'Freshers', 'Sports Day'];

    return (
        <section className="card content-section">
            <h2>Add Fund / Expense</h2>
            <form onSubmit={handleSubmit}>
                <div className="row" style={{ marginTop: '8px' }}>
                    <div className="col-6">
                        <div className="form-control">
                            <label className="small">Department</label>
                            <select name="dept" required value={formData.dept} onChange={handleChange}>
                                <option value="">-- Select --</option>
                                {departments.map(d => <option key={d} value={d}>{d}</option>)}
                            </select>
                        </div>

                        {formData.dept === 'OTHER' && (
                            <div className="form-control">
                                <label className="small">Custom Department Name</label>
                                <input type="text" name="customDept" placeholder="Enter department name" value={formData.customDept} onChange={handleChange} />
                            </div>
                        )}

                        <div className="form-control">
                            <label className="small">Search Roll or Name</label>
                            <div className="input-with-icon">
                                <div className="input-icon"><Search size={16} /></div>
                                <input type="text" placeholder="Type roll number or name" onChange={handleSearch} />
                            </div>
                            {suggestions.length > 0 && (
                                <div style={{ background: 'white', border: '1px solid #e2e8f0', width: '100%', position: 'absolute', zIndex: 10, borderRadius: '8px', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
                                    {suggestions.map(s => (
                                        <div
                                            key={s.roll}
                                            style={{ padding: '8px', borderBottom: '1px solid #f1f5f9', cursor: 'pointer' }}
                                            onClick={() => selectSuggestion(s)}
                                            onMouseEnter={(e) => e.currentTarget.style.background = '#f8fafc'}
                                            onMouseLeave={(e) => e.currentTarget.style.background = 'white'}
                                        >
                                            <div style={{ fontWeight: 600 }}>{s.name}</div>
                                            <div style={{ fontSize: '12px', color: '#64748b' }}>{s.roll} • {s.dept}</div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className="form-control">
                            <label className="small">Student Name</label>
                            <input
                                type="text"
                                name="studentName"
                                placeholder="Student name"
                                required
                                value={formData.studentName}
                                onChange={handleChange}
                                className={errors.name ? 'input-error' : ''}
                            />
                            {errors.name && <div className="error-message show">{errors.name}</div>}
                        </div>

                        <div className="form-control">
                            <label className="small">Roll Number</label>
                            <input
                                type="text"
                                name="rollNumber"
                                placeholder="Roll number"
                                required
                                value={formData.rollNumber}
                                onChange={handleChange}
                                className={errors.roll ? 'input-error' : ''}
                            />
                            {errors.roll && <div className="error-message show">{errors.roll}</div>}
                        </div>

                        <div className="form-control">
                            <label className="small">Year</label>
                            <select name="year" required value={formData.year} onChange={handleChange}>
                                <option value="">-- Select Year --</option>
                                {years.map(y => <option key={y} value={y}>{y}</option>)}
                            </select>
                        </div>
                    </div>

                    <div className="col-6">
                        <div className="form-control">
                            <label className="small">Event</label>
                            <select name="event" required value={formData.event} onChange={handleChange}>
                                <option value="">-- Select Event --</option>
                                {events.map(e => <option key={e} value={e}>{e}</option>)}
                                <option value="custom">Custom Event...</option>
                            </select>
                        </div>

                        {formData.event === 'custom' && (
                            <div className="form-control">
                                <label className="small">Custom Event</label>
                                <input type="text" name="customEvent" placeholder="Enter custom event name" value={formData.customEvent} onChange={handleChange} />
                            </div>
                        )}

                        <div className="form-control">
                            <label className="small">Amount (₹)</label>
                            <input type="number" name="amount" placeholder="e.g. 200" min="1" required value={formData.amount} onChange={handleChange} />
                        </div>

                        <div className="form-control">
                            <label className="small">Payment Method</label>
                            <div className="payment-options">
                                <div
                                    className={`payment-option upi ${formData.paymentMethod === 'UPI' ? 'selected' : ''}`}
                                    onClick={() => setPayment('UPI')}
                                >UPI</div>
                                <div
                                    className={`payment-option cash ${formData.paymentMethod === 'Cash' ? 'selected' : ''}`}
                                    onClick={() => setPayment('Cash')}
                                >Cash</div>
                            </div>
                        </div>

                        <div className="form-control">
                            <label className="small">Notes (optional)</label>
                            <textarea name="notes" rows="4" value={formData.notes} onChange={handleChange}></textarea>
                        </div>

                        <div style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '12px' }}>
                            <button type="submit" className="btn" id="saveBtn">Save Record</button>
                            <button type="button" className="btn btn-ghost" onClick={pickRandomEvent}>Pick Random Event</button>
                            <button
                                type="button"
                                className="btn btn-ghost"
                                onClick={() => setFormData({ dept: '', customDept: '', branch: '', customBranch: '', studentName: '', rollNumber: '', year: '', event: '', customEvent: '', amount: '', paymentMethod: 'UPI', notes: '' })}
                            >Clear Form</button>
                        </div>
                    </div>
                </div>
            </form>
        </section>
    );
};

export default AddFund;
