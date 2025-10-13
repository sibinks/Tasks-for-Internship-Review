import { useState } from 'react';
import { addExpense } from '../api';

export default function ExpenseForm({ onAdd }) {
    const [date, setDate] = useState('');
    const [category, setCategory] = useState('');
    const [amount, setAmount] = useState('');

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            console.log('Adding expense:', { date, category, amount: parseFloat(amount) });
            await addExpense({ date, category, amount: parseFloat(amount) });
            console.log('Expense added successfully');
            onAdd();
            setDate(''); setCategory(''); setAmount('');
        } catch (error) {
            console.error('Error adding expense:', error);
            console.error('Error response:', error.response?.data);
            alert('Failed to add expense. Please try again.');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="expense-form">
            <div className="form-group">
                <label className="form-label" htmlFor="expense-date">Date</label>
                <input 
                    id="expense-date"
                    type="date" 
                    value={date} 
                    onChange={(e) => setDate(e.target.value)} 
                    className="form-input"
                    required 
                />
            </div>
            
            <div className="form-group">
                <label className="form-label" htmlFor="expense-category">Category</label>
                <input 
                    id="expense-category"
                    type="text" 
                    placeholder="e.g., Food, Transport, Entertainment" 
                    value={category} 
                    onChange={(e) => setCategory(e.target.value)} 
                    className="form-input"
                    required 
                />
            </div>
            
            <div className="form-group">
                <label className="form-label" htmlFor="expense-amount">Amount ($)</label>
                <input 
                    id="expense-amount"
                    type="number" 
                    placeholder="0.00" 
                    step="0.01"
                    min="0"
                    value={amount} 
                    onChange={(e) => setAmount(e.target.value)} 
                    className="form-input"
                    required 
                />
            </div>
            
            <div className="form-group">
                <button type="submit" className="btn btn-primary">
                    ➕ Add Expense
                </button>
            </div>
        </form>
    );
}
