const userService = require('../services/userService');

const register = async (req, res) => {
  try {
    const { user, token } = await userService.register(req.body);
    res.status(201).json({ user, token });
  } catch (error) {
    res.status(400).json({ error: 'Registration failed', message: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const { user, token } = await userService.login(email, password);
    res.status(200).json({ user, token });
  } catch (error) {
    res.status(401).json({ error: 'Login failed', message: error.message });
  }
};

const getProfile = async (req, res) => {
  res.status(200).json(req.user);
};

module.exports = {
  register,
  login,
  getProfile,
};
