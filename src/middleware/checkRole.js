const checkRole = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        error: 'Access Denied',
        message: `You do not have permission to perform this action. Required role: ${roles.join(' or ')}`
      });
    }
    next();
  };
};

module.exports = checkRole;
