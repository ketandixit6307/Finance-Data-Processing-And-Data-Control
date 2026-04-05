const express = require('express');
const Joi = require('joi');
const userController = require('../controllers/userController');
const validate = require('../middleware/validate');
const auth = require('../middleware/auth');

const router = express.Router();

const registerSchema = Joi.object({
  name: Joi.string().required(),
  email: Joi.string().email().required(),
  password: Joi.string().min(6).required(),
  role: Joi.string().valid('viewer', 'analyst', 'admin').default('viewer'),
  status: Joi.string().valid('active', 'inactive').default('active'),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

router.post('/register', validate(registerSchema), userController.register);
router.post('/login', validate(loginSchema), userController.login);
router.get('/profile', auth, userController.getProfile);

module.exports = router;
