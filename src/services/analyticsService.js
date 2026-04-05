const { Sequelize, Op } = require('sequelize');
const Record = require('../models/Record');
const sequelize = require('../config/database');

const getSummary = async (userId) => {
  const [income, expense] = await Promise.all([
    Record.sum('amount', { where: { userId, type: 'income' } }),
    Record.sum('amount', { where: { userId, type: 'expense' } }),
  ]);

  const totalIncome = parseFloat(income || 0);
  const totalExpense = parseFloat(expense || 0);
  const netBalance = totalIncome - totalExpense;

  return { totalIncome, totalExpense, netBalance };
};

const getCategoryWiseGrouping = async (userId) => {
  return await Record.findAll({
    attributes: [
      'category',
      [Sequelize.fn('SUM', Sequelize.col('amount')), 'totalAmount'],
      'type'
    ],
    where: { userId },
    group: ['category', 'type'],
    raw: true,
  });
};

const getMonthlyTrends = async (userId) => {
  // SQLite-specific monthly trend aggregation
  return await Record.findAll({
    attributes: [
      [Sequelize.fn('strftime', '%Y-%m', Sequelize.col('date')), 'month'],
      'type',
      [Sequelize.fn('SUM', Sequelize.col('amount')), 'totalAmount']
    ],
    where: { userId },
    group: ['month', 'type'],
    order: [[Sequelize.col('month'), 'ASC']],
    raw: true,
  });
};

module.exports = {
  getSummary,
  getCategoryWiseGrouping,
  getMonthlyTrends,
};
