import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

const STORAGE_KEY = 'mic_fund_records_v1';
const STUDENT_DB_KEY = 'mic_student_database_v1';
const API_URL = 'http://localhost:8001/api/transactions';

export function useData() {
    return useContext(DataContext);
}

export function DataProvider({ children }) {
    const [records, setRecords] = useState([]);
    const [studentDatabase, setStudentDatabase] = useState([]);
    const [loading, setLoading] = useState(true);

    // Initial Load
    useEffect(() => {
        fetchTransactions();

        // Load local student database (kept local for now, can move to DB later if needed)
        const savedStudents = localStorage.getItem(STUDENT_DB_KEY);
        if (savedStudents) setStudentDatabase(JSON.parse(savedStudents));
    }, []);

    const fetchTransactions = async () => {
        try {
            const response = await fetch(API_URL);
            if (response.ok) {
                const data = await response.json();
                // Map _id to id for frontend compatibility
                const formatted = data.map(item => ({ ...item, id: item._id }));
                setRecords(formatted);
            } else {
                console.error("Failed to fetch from backend, falling back to local");
                loadLocalRecords(); // Fallback
            }
        } catch (error) {
            console.error("Backend offline, using local storage", error);
            loadLocalRecords();
        } finally {
            setLoading(false);
        }
    };

    const loadLocalRecords = () => {
        const savedRecords = localStorage.getItem(STORAGE_KEY);
        if (savedRecords) setRecords(JSON.parse(savedRecords));
    };

    const saveLocalRecords = (newRecords) => {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(newRecords));
    };

    const saveStudentDatabase = (newStudents) => {
        setStudentDatabase(newStudents);
        localStorage.setItem(STUDENT_DB_KEY, JSON.stringify(newStudents));
    };

    const addRecord = async (record) => {
        // 1. Optimistic Update (Immediate UI reflection)
        const optimisticId = Date.now().toString();
        const newRecordOptimistic = {
            ...record,
            id: optimisticId, // Temporary ID
            date: new Date().toISOString()
        };

        const updatedRecords = [...records, newRecordOptimistic];
        setRecords(updatedRecords);
        saveLocalRecords(updatedRecords); // Sync local backup

        // 2. Send to Backend
        try {
            const response = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(record)
            });

            if (response.ok) {
                const savedData = await response.json();
                // Replace optimistic record with real one from DB (with real _id)
                setRecords(prev => prev.map(r => r.id === optimisticId ? { ...savedData, id: savedData._id } : r));
            } else {
                console.error("Failed to save to backend");
                alert("Warning: Saved locally only. Backend seems offline.");
            }
        } catch (error) {
            console.error("Error saving to backend", error);
            // It remains in local storage/state via optimistic update
        }

        return newRecordOptimistic;
    };

    const deleteRecord = async (id) => {
        // Optimistic Delete
        const newRecords = records.filter(r => r.id !== id);
        setRecords(newRecords);
        saveLocalRecords(newRecords);

        try {
            await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
        } catch (error) {
            console.error("Error deleting from backend", error);
        }
    };

    const clearRecords = () => {
        setRecords([]);
        saveLocalRecords([]);
        // Note: No 'clear all' API endpoint implemented for safety
    };

    const addStudents = (students) => {
        const existingRolls = new Set(studentDatabase.map(s => s.roll));
        const newUnique = students.filter(s => !existingRolls.has(s.roll));
        const updated = [...studentDatabase, ...newUnique];
        saveStudentDatabase(updated);
        return newUnique.length;
    };

    const clearStudents = () => {
        saveStudentDatabase([]);
    };

    const getStudentByRoll = (roll) => {
        return studentDatabase.find(s => s.roll === roll);
    };

    const value = {
        records,
        loading,
        studentDatabase,
        addRecord,
        deleteRecord,
        clearRecords,
        addStudents,
        clearStudents,
        getStudentByRoll
    };

    return (
        <DataContext.Provider value={value}>
            {children}
        </DataContext.Provider>
    );
}
