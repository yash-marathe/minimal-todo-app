/**
 * Authentication middleware to protect routes
 */
export function requireAuth(req, res, next) {
  if (!req.session.userId) {
    return res.status(401).json({ message: 'Authentication required' });
  }
  next();
}

/**
 * Attach user info to request if authenticated
 */
export function attachUser(req, res, next) {
  if (req.session.userId) {
    req.userId = req.session.userId;
    req.username = req.session.username;
  }
  next();
}