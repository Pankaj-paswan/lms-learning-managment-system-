import jwt from 'jsonwebtoken';

const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET || 'lms_super_secret_jwt_key_2026_production_ready', {
    expiresIn: process.env.JWT_EXPIRE || '30d'
  });
};

export default generateToken;
