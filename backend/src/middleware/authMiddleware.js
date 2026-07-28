import jwt from 'jsonwebtoken';
import User from '../models/User.js';

export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || 'lms_super_secret_jwt_key_2026_production_ready'
      );

      req.user = await User.findById(decoded.id).select('-password');
      if (!req.user) {
        // Fallback for mock/sample mode without MongoDB record
        req.user = { id: decoded.id, role: 'student', name: 'Sample User' };
      }
      return next();
    } catch (error) {
      console.error('JWT Auth Error:', error);
      return res.status(401).json({ message: 'Not authorized, token failed' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token provided' });
  }
};
