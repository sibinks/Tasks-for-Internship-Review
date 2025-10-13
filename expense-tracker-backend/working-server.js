const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const { Op } = require('sequelize');

const sequelize = require('./db');
const Expense = require('./models/Expense');

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Initialize database
let dbReady = false;
sequelize.sync({ force: false }).then(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connected and synced (SQLite)');
    dbReady = true;
    
    // Add some initial data if database is empty
    const count = await Expense.count();
    if (count === 0) {
      console.log('📊 Adding initial test data...');
      await Expense.bulkCreate([
        { date: '2025-10-13', category: 'Food', amount: 25.50 },
        { date: '2025-10-12', category: 'Transport', amount: 15.00 },
        { date: '2025-10-10', category: 'Shopping', amount: 75.00 },
        { date: '2025-10-15', category: 'Entertainment', amount: 30.00 },
        { date: '2025-09-30', category: 'Utilities', amount: 120.00 }
      ]);
      console.log('✅ Initial data added successfully');
    }
  } catch (error) {
    console.error('❌ Database connection failed:', error);
  }
}).catch(error => {
  console.error('❌ Database sync failed:', error);
});

// GET all expenses with filtering
app.get('/api/expenses', async (req, res) => {
  console.log('\n=== GET /api/expenses ===');
  console.log('Query params:', req.query);
  
  if (!dbReady) {
    return res.status(503).json({ error: 'Database not ready' });
  }
  
  try {
    const { startDate, endDate } = req.query;
    let filter = {};
    
    // Apply date filtering using Sequelize operators
    if (startDate && endDate) {
      filter.date = { [Op.between]: [startDate, endDate] };
      console.log(`Filtering by date range: ${startDate} to ${endDate}`);
    } else if (startDate) {
      filter.date = { [Op.gte]: startDate };
      console.log(`Filtering by start date: >= ${startDate}`);
    } else if (endDate) {
      filter.date = { [Op.lte]: endDate };
      console.log(`Filtering by end date: <= ${endDate}`);
    } else {
      console.log('No date filters applied');
    }
    
    const expenses = await Expense.findAll({
      where: filter,
      order: [['date', 'DESC']]
    });
    
    console.log(`Found ${expenses.length} expenses in database`);
    console.log('Results:', expenses.map(e => `${e.id}: ${e.date} - ${e.category} - $${e.amount}`));
    console.log('=========================\n');
    
    res.json(expenses);
  } catch (error) {
    console.error('Error fetching expenses:', error);
    res.status(500).json({ error: error.message });
  }
});

// POST new expense
app.post('/api/expenses', async (req, res) => {
  console.log('\n=== POST /api/expenses ===');
  console.log('Request body:', req.body);
  
  if (!dbReady) {
    return res.status(503).json({ error: 'Database not ready' });
  }
  
  try {
    const { date, category, amount } = req.body;
    const expense = await Expense.create({
      date,
      category,
      amount: parseFloat(amount)
    });
    
    console.log('New expense created in database:', expense.toJSON());
    console.log('==========================\n');
    
    res.json(expense);
  } catch (error) {
    console.error('Error creating expense:', error);
    res.status(500).json({ error: error.message });
  }
});

// DELETE expense
app.delete('/api/expenses/:id', async (req, res) => {
  const { id } = req.params;
  console.log('\n=== DELETE /api/expenses/' + id + ' ===');
  
  if (!dbReady) {
    return res.status(503).json({ error: 'Database not ready' });
  }
  
  try {
    const deletedCount = await Expense.destroy({
      where: { id: parseInt(id) }
    });
    
    console.log(`Deleted ${deletedCount} expense(s) with ID ${id}`);
    console.log('===============================\n');
    
    res.json({ message: 'Expense deleted' });
  } catch (error) {
    console.error('Error deleting expense:', error);
    res.status(500).json({ error: error.message });
  }
});

const PORT = 5002; // Using a different port
app.listen(PORT, () => {
  console.log(`\n🚀 Database-backed server running on port ${PORT}`);
  console.log('📊 Available endpoints:');
  console.log('   GET /api/expenses (with optional ?startDate=YYYY-MM-DD&endDate=YYYY-MM-DD)');
  console.log('   POST /api/expenses');
  console.log('   DELETE /api/expenses/:id');
  console.log('\n💾 Database will be initialized automatically');
  console.log('🎯 Data persists between server restarts');
  console.log('🔍 Filters work with database queries\n');
});
