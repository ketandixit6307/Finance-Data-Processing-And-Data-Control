const Record = require('../models/Record');

const createRecord = async (recordData) => {
  return await Record.create(recordData);
};

const getRecords = async (userId, filters = {}) => {
  const where = { userId, ...filters };
  return await Record.findAll({ where, order: [['date', 'DESC']] });
};

const updateRecord = async (id, userId, updateData) => {
  const record = await Record.findOne({ where: { id, userId } });
  if (!record) {
    throw new Error('Record not found');
  }
  return await record.update(updateData);
};

const deleteRecord = async (id, userId) => {
  const record = await Record.findOne({ where: { id, userId } });
  if (!record) {
    throw new Error('Record not found');
  }
  await record.destroy();
  return { message: 'Record deleted successfully' };
};

module.exports = {
  createRecord,
  getRecords,
  updateRecord,
  deleteRecord,
};
