import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const SECRET = process.env.JWT_SECRET;
const generateToken = (payload, expiresIN = '7d') => jwt.sign(payload, SECRET, { expiresIn: expiresIN });
const verifyToken = (token) => jwt.verify(token, SECRET);

export { generateToken, verifyToken };