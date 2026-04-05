const express = require('express');
const Joi = require('joi');
const recordController = require('../controllers/recordController');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');
const checkRole = require('../middleware/checkRole');

const router = express.Router();

const recordSchema = Joi.object({
  amount: Joi.number().required(),
  type: Joi.string().valid('income', 'expense').required(),
  category: Joi.string().required(),
  date: Joi.date().optional(),
  notes: Joi.string().allow('').optional(),
});

// Admin can do everything
// Analyst can read and see summary
// Viewer can only read records

router.post('/', auth, checkRole('admin'), validate(recordSchema), recordController.createRecord);
router.get('/', auth, checkRole('admin', 'analyst', 'viewer'), recordController.getRecords);
router.put('/:id', auth, checkRole('admin'), validate(recordSchema), recordController.updateRecord);
router.delete('/:id', auth, checkRole('admin'), recordController.deleteRecord);

// Analytics endpoint - Analyst and Admin only
router.get('/summary', auth, checkRole('admin', 'analyst'), recordController.getSummary);

module.exports = router;
