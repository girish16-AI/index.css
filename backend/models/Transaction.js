const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    roll: {
        type: String,
        required: true,
        trim: true
    },
    name: {
        type: String,
        required: true,
        trim: true
    },
    dept: {
        type: String,
        required: true
    },
    year: {
        type: String,
        required: false
    },
    event: {
        type: String,
        required: true
    },
    amount: {
        type: Number,
        required: true
    },
    payment: {
        type: String, // 'UPI' or 'Cash'
        required: true
    },
    notes: {
        type: String,
        required: false
    },
    date: {
        type: Date,
        default: Date.now
    }
}, { timestamps: true });

module.exports = mongoose.model('Transaction', transactionSchema);
