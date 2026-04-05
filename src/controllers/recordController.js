const recordService = require('../services/recordService');
const analyticsService = require('../services/analyticsService');

const createRecord = async (req, res) => {
  try {
    const record = await recordService.createRecord({ ...req.body, userId: req.user.id });
    res.status(201).json(record);
  } catch (error) {
    res.status(400).json({ error: 'Failed to create record', message: error.message });
  }
};

const getRecords = async (req, res) => {
  try {
    const records = await recordService.getRecords(req.user.id);
    res.status(200).json(records);
  } catch (error) {
    res.status(400).json({ error: 'Failed to fetch records', message: error.message });
  }
};

const updateRecord = async (req, res) => {
  try {
    const record = await recordService.updateRecord(req.params.id, req.user.id, req.body);
    res.status(200).json(record);
  } catch (error) {
    res.status(400).json({ error: 'Failed to update record', message: error.message });
  }
};

const deleteRecord = async (req, res) => {
  try {
    const result = await recordService.deleteRecord(req.params.id, req.user.id);
    res.status(200).json(result);
  } catch (error) {
    res.status(400).json({ error: 'Failed to delete record', message: error.message });
  }
};

const getSummary = async (req, res) => {
  try {
    const summary = await analyticsService.getSummary(req.user.id);
    const categoryGrouping = await analyticsService.getCategoryWiseGrouping(req.user.id);
    const monthlyTrends = await analyticsService.getMonthlyTrends(req.user.id);

    res.status(200).json({
      summary,
      categoryGrouping,
      monthlyTrends
    });
  } catch (error) {
    res.status(400).json({ error: 'Failed to fetch summary', message: error.message });
  }
};

module.exports = {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
  getSummary,
};
