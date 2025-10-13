import { useEffect, useState } from 'react';
import { getExpenses, deleteExpense } from '../api';

export default function ExpenseList({ filter }) {
    const [expenses, setExpenses] = useState([]);

    const fetchExpenses = async () => {
        try {
            console.log('Fetching expenses with filter:', filter);
            console.log('API call params - startDate:', filter.startDate, 'endDate:', filter.endDate);
            
            const res = await getExpenses(filter.startDate, filter.endDate);
            console.log('Expenses fetched successfully:', res.data);
            setExpenses(res.data || []);
        } catch (error) {
            console.error('Error fetching expenses:', error);
            console.error('Error response:', error.response?.data);
            console.error('Error status:', error.response?.status);
            setExpenses([]);
        }
    };

    useEffect(() => { fetchExpenses(); }, [filter]);

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this expense?')) {
            await deleteExpense(id);
            fetchExpenses();
        }
    };

    const total = expenses.reduce((sum, e) => sum + e.amount, 0);

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', { 
            year: 'numeric', 
            month: 'short', 
            day: 'numeric' 
        });
    };

    const formatAmount = (amount) => {
        return new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency: 'USD'
        }).format(amount);
    };

    if (expenses.length === 0) {
        return (
            <div className="expense-list">
                <div className="total-amount">
                    Total: {formatAmount(0)}
                </div>
                <div className="empty-state">
                    <div className="empty-state-icon">📊</div>
                    <div className="empty-state-text">No expenses found</div>
                    <div className="empty-state-subtext">
                        {filter.startDate || filter.endDate 
                            ? 'Try adjusting your date filters or add some expenses.' 
                            : 'Start by adding your first expense above.'}
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="expense-list">
            <div className="total-amount">
                Total: {formatAmount(total)}
                <div style={{ fontSize: '0.9rem', opacity: 0.8, marginTop: '5px' }}>
                    {expenses.length} expense{expenses.length !== 1 ? 's' : ''}
                </div>
            </div>
            
            <div className="expense-grid">
                {expenses.map(expense => (
                    <div key={expense.id} className="expense-item">
                        <div className="expense-date">
                            {formatDate(expense.date)}
                        </div>
                        <div className="expense-category">
                            {expense.category}
                        </div>
                        <div className="expense-amount">
                            {expense.amount}
                        </div>
                        <button 
                            onClick={() => handleDelete(expense.id)}
                            className="btn btn-danger"
                            title="Delete expense"
                        >
                            🗑️
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
