import jwt from 'jsonwebtoken';
import mongoose from 'mongoose';
import User from '../models/User.js';
import { localDb } from '../services/localDbService.js';

export const protect = async (req, res, next) => {
  let token;

  // Retrieve token from Authorization header or cookies
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  } else if (req.cookies && req.cookies.jwt) {
    token = req.cookies.jwt;
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      error: 'Not authorized to access this resource, token missing'
    });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback_secret');
    
    // Attach the user (excluding password)
    const isDbConnected = mongoose.connection.readyState === 1;
    req.user = isDbConnected
      ? await User.findById(decoded.id)
      : await localDb.users.findById(decoded.id);

    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'User associated with this token no longer exists'
      });
    }

    if (req.user.status !== 'Active') {
      return res.status(403).json({
        success: false,
        error: `User account is currently ${req.user.status.toLowerCase()}`
      });
    }

    next();
  } catch (err) {
    return res.status(401).json({
      success: false,
      error: 'Not authorized, invalid token'
    });
  }
};
