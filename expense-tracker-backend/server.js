const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Op } = require('sequelize');

const sequelize = require('./db');
const Expense = require('./models/Expense');
const app = express();
app.use(cors());
app.use(bodyParser.json());

// Sync DB and test connection
sequelize.sync({ force: false }).then(async () => {
  try {
    await sequelize.authenticate();
    console.log('Database connected (SQLite)');
    console.log('Database synced successfully');
  } catch (error) {
    console.error('Unable to connect to the database:', error);
  }
});

// CRUD routes with /api/expenses prefix to match frontend
app.get('/api/expenses', async (req, res) => {
  try {
    console.log('GET /api/expenses - Query params:', req.query);
    const { startDate, endDate } = req.query;
    let filter = {};
    
    // Handle date filtering - can filter by start date only, end date only, or both
    if (startDate && endDate) {
      filter.date = { [Op.between]: [startDate, endDate] };
      console.log('Applied date range filter:', filter);
    } else if (startDate) {
      filter.date = { [Op.gte]: startDate };
      console.log('Applied start date filter:', filter);
    } else if (endDate) {
      filter.date = { [Op.lte]: endDate };
      console.log('Applied end date filter:', filter);
    }

    const expenses = await Expense.findAll({ 
      where: filter, 
      order: [['date', 'DESC']] 
    });
    console.log(`Found ${expenses.length} expenses`);
    res.json(expenses);
  } catch (err) {
    console.error('Error in getExpenses:', err);
    res.status(500).json({ error: err.message });
  }
});

// POST new expense
app.post('/api/expenses', async (req, res) => {
  try {
    console.log('POST /api/expenses - Body:', req.body);
    const { date, category, amount } = req.body;
    const expense = await Expense.create({ date, category, amount });
    console.log('Expense created:', expense.toJSON());
    res.json(expense);
  } catch (err) {
    console.error('Error in createExpense:', err);
    res.status(500).json({ error: err.message });
  }
});

// PUT update expense
app.put('/api/expenses/:id', async (req, res) => {
  try {
    const { id } = req.params;
    console.log('PUT /api/expenses/' + id + ' - Body:', req.body);
    await Expense.update(req.body, { where: { id } });
    res.json({ message: 'Expense updated' });
  } catch (err) {
    console.error('Error in updateExpense:', err);
    res.status(500).json({ error: err.message });
  }
});

// DELETE expense
app.delete('/api/expenses/:id', async (req, res) => {
  try {
    const { id } = req.params;
    console.log('DELETE /api/expenses/' + id);
    await Expense.destroy({ where: { id } });
    res.json({ message: 'Expense deleted' });
  } catch (err) {
    console.error('Error in deleteExpense:', err);
    res.status(500).json({ error: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
