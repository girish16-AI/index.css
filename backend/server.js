require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Transaction = require('./models/Transaction');

const app = express();
const PORT = process.env.PORT || 8001;

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/mic_fund_manager';
mongoose.connect(uri)
    .then(() => console.log('✅ Connected to MongoDB (mic_fund_manager)'))
    .catch(err => console.error('❌ MongoDB Connection Error:', err));

// Routes

// Root Route (Health Check)
app.get('/', (req, res) => {
    res.send('<h1>✅ MIC Fund Manager API is Running</h1><p>Frontend is running at <a href="http://localhost:5173">http://localhost:5173</a></p>');
});

// GET: Fetch all transactions
app.get('/api/transactions', async (req, res) => {
    try {
        const transactions = await Transaction.find().sort({ date: -1 });
        res.json(transactions);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// POST: Add a new transaction
app.post('/api/transactions', async (req, res) => {
    try {
        const { roll, name, dept, year, event, amount, payment, notes } = req.body;

        const newTransaction = new Transaction({
            roll,
            name,
            dept,
            year,
            event,
            amount,
            payment,
            notes,
            date: new Date()
        });

        const savedTransaction = await newTransaction.save();
        res.status(201).json(savedTransaction);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
});

// GET: Stats / Dashboard Data
app.get('/api/stats', async (req, res) => {
    try {
        const transactions = await Transaction.find();

        // Simple aggregation on the server side or just send all to client (client handles small scale well)
        // For scalability, we would do aggregation here.

        // Example Aggregation: Total Amount
        const totalAmount = transactions.reduce((sum, t) => sum + t.amount, 0);
        const upiAmount = transactions.filter(t => t.payment === 'UPI').reduce((sum, t) => sum + t.amount, 0);
        const cashAmount = transactions.filter(t => t.payment === 'Cash').reduce((sum, t) => sum + t.amount, 0);

        res.json({
            count: transactions.length,
            totalAmount,
            upiAmount,
            cashAmount
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// DELETE: Remove transaction (for admin)
app.delete('/api/transactions/:id', async (req, res) => {
    try {
        await Transaction.findByIdAndDelete(req.params.id);
        res.json({ message: 'Transaction deleted' });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});
