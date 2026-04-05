const User = require('../models/User');
const jwt = require('jsonwebtoken');
require('dotenv').config();

const register = async (userData) => {
  const user = await User.create(userData);
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
  return { user, token };
};

const login = async (email, password) => {
  const user = await User.findOne({ where: { email, status: 'active' } });
  if (!user || !(await user.comparePassword(password))) {
    throw new Error('Invalid email or password');
  }
  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN,
  });
  return { user, token };
};

module.exports = {
  register,
  login,
};
