import jwt from 'jsonwebtoken';

export const generateToken = ({ id, email }) =>
  jwt.sign({ id, email }, process.env.JWT_SECRET_KEY, { expiresIn: '1h' });
