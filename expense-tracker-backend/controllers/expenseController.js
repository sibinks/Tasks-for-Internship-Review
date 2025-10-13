const Expense = require('../models/expenseModel');
const { Op } = require('sequelize');

// Create expense
exports.createExpense = async (req, res) => {
    try {
        console.log('POST /api/expenses - Body:', req.body);
        const expense = await Expense.create(req.body);
        console.log('Expense created:', expense.toJSON());
        res.json(expense);
    } catch (err) {
        console.error('Error in createExpense:', err);
        res.status(500).json({ error: err.message });
    }
};

// Get all expenses
exports.getExpenses = async (req, res) => {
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

        const expenses = await Expense.findAll({ where: filter, order: [['date', 'DESC']] });
        console.log(`Found ${expenses.length} expenses`);
        res.json(expenses);
    } catch (err) {
        console.error('Error in getExpenses:', err);
        res.status(500).json({ error: err.message });
    }
};

// Update expense
exports.updateExpense = async (req, res) => {
    try {
        const { id } = req.params;
        await Expense.update(req.body, { where: { id } });
        res.json({ message: 'Expense updated' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Delete expense
exports.deleteExpense = async (req, res) => {
    try {
        const { id } = req.params;
        await Expense.destroy({ where: { id } });
        res.json({ message: 'Expense deleted' });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

