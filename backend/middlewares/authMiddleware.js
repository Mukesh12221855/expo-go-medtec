const jwt = require('jsonwebtoken');

// ✅ Token protection middleware
function protect(req, res, next) {
  const authHeader = req.headers.authorization;
  // 1) Check header
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Access Denied: No token provided' });
  }
  const token = authHeader.split(' ')[1];

  // 2) Verify token
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    // 3) Attach only the needed fields
    req.user = {
      id: decoded.userId,        // from JWT payload
      username: decoded.username, 
      role: decoded.role || 'user' // if you included role when signing
    };
    next();
  } catch (err) {
    // Token invalid or expired
    return res.status(403).json({ message: 'Invalid or expired token' });
  }
}

// ✅ Admin checker middleware
function isAdmin(req, res, next) {
  if (req.user.role !== 'admin') {
    return res.status(403).json({ message: 'Access Denied: Admins only' });
  }
  next();
}

module.exports = { protect, isAdmin };
