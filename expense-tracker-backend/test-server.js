const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Test data with varied dates
let expenses = [
  { id: 1, date: '2025-10-13', category: 'Food', amount: 25.50 },
  { id: 2, date: '2025-10-12', category: 'Transport', amount: 15.00 },
  { id: 3, date: '2025-10-10', category: 'Shopping', amount: 75.00 },
  { id: 4, date: '2025-10-15', category: 'Entertainment', amount: 30.00 },
  { id: 5, date: '2025-09-30', category: 'Utilities', amount: 120.00 }
];

let nextId = 6;

// GET all expenses with filtering
app.get('/api/expenses', (req, res) => {
  console.log('GET /api/expenses called with params:', req.query);
  const { startDate, endDate } = req.query;
  
  let filteredExpenses = [...expenses]; // Create a copy
  
  // Apply date filtering
  if (startDate && endDate) {
    filteredExpenses = filteredExpenses.filter(e => e.date >= startDate && e.date <= endDate);
    console.log(`Applied date range filter: ${startDate} to ${endDate}`);
  } else if (startDate) {
    filteredExpenses = filteredExpenses.filter(e => e.date >= startDate);
    console.log(`Applied start date filter: ${startDate}`);
  } else if (endDate) {
    filteredExpenses = filteredExpenses.filter(e => e.date <= endDate);
    console.log(`Applied end date filter: ${endDate}`);
  }
  
  // Sort by date descending
  filteredExpenses.sort((a, b) => new Date(b.date) - new Date(a.date));
  
  console.log(`Returning ${filteredExpenses.length} out of ${expenses.length} expenses`);
  console.log('Filtered expenses:', filteredExpenses.map(e => `${e.date} - ${e.category} - $${e.amount}`));
  res.json(filteredExpenses);
});

// POST new expense
app.post('/api/expenses', (req, res) => {
  console.log('POST /api/expenses called with:', req.body);
  const { date, category, amount } = req.body;
  const newExpense = {
    id: nextId++,
    date,
    category,
    amount: parseFloat(amount)
  };
  expenses.push(newExpense);
  console.log('New expense added:', newExpense);
  res.json(newExpense);
});

// DELETE expense
app.delete('/api/expenses/:id', (req, res) => {
  const { id } = req.params;
  console.log('DELETE /api/expenses/' + id);
  expenses = expenses.filter(e => e.id !== parseInt(id));
  res.json({ message: 'Expense deleted' });
});

const PORT = 5001;
app.listen(PORT, () => {
  console.log(`Test server running on port ${PORT}`);
  console.log('Available endpoints:');
  console.log('GET /api/expenses');
  console.log('POST /api/expenses');
  console.log('DELETE /api/expenses/:id');
});
