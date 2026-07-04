import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../models/User.js';
import Customer from '../models/Customer.js';
import Agent from '../models/Agent.js';
import Admin from '../models/Admin.js';
import generateToken from '../utils/generateToken.js';
import { validationResult } from 'express-validator';
import { localDb } from '../services/localDbService.js';

// Helper to determine if real DB is connected
const getDbStatus = () => mongoose.connection.readyState === 1;

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
export const register = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { fullName, email, phone, password, role, address, city, state, country, pincode, designation, department, specialization, experience } = req.body;

  try {
    const isConnected = getDbStatus();
    
    // Check if user exists
    const userExists = isConnected
      ? await User.findOne({ email })
      : await localDb.users.findOne({ email });

    if (userExists) {
      return res.status(400).json({ success: false, error: 'User already exists with this email' });
    }

    const assignedRole = role || 'Customer';

    // Create User
    const user = isConnected
      ? await User.create({ fullName, email, phone, password, role: assignedRole })
      : await localDb.users.create({ fullName, email, phone, password, role: assignedRole });

    let profile = null;

    // Create profile based on role
    if (assignedRole === 'Customer') {
      profile = isConnected
        ? await Customer.create({
            userId: user._id,
            address: address || '',
            city: city || '',
            state: state || '',
            country: country || '',
            pincode: pincode || ''
          })
        : await localDb.customers.create({
            userId: user._id,
            address: address || '',
            city: city || '',
            state: state || '',
            country: country || '',
            pincode: pincode || ''
          });
    } else if (assignedRole === 'Agent') {
      profile = isConnected
        ? await Agent.create({
            userId: user._id,
            department: department || 'General Support',
            specialization: specialization || 'General Inquiry',
            experience: experience || 0
          })
        : await localDb.agents.create({
            userId: user._id,
            department: department || 'General Support',
            specialization: specialization || 'General Inquiry',
            experience: experience || 0
          });
    } else if (assignedRole === 'Admin') {
      profile = isConnected
        ? await Admin.create({
            userId: user._id,
            designation: designation || 'System Administrator'
          })
        : await localDb.admins.create({
            userId: user._id,
            designation: designation || 'System Administrator'
          });
    }

    const token = generateToken(res, user._id);

    res.status(201).json({
      success: true,
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        status: user.status,
        profile
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
export const login = async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ success: false, errors: errors.array() });
  }

  const { email, password } = req.body;

  try {
    const isConnected = getDbStatus();

    // Find user
    const user = isConnected
      ? await User.findOne({ email }).select('+password')
      : await localDb.users.findOne({ email });

    if (!user) {
      return res.status(401).json({ success: false, error: 'Invalid email or password' });
    }

    // Match password
    const isMatch = isConnected
      ? await user.matchPassword(password)
      : await bcrypt.compare(password, user.password);

    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Invalid email or password' });
    }

    if (user.status !== 'Active') {
      return res.status(403).json({ success: false, error: `Account is currently ${user.status.toLowerCase()}` });
    }

    // Get specific profile based on role
    let profile = null;
    if (user.role === 'Customer') {
      profile = isConnected
        ? await Customer.findOne({ userId: user._id })
        : await localDb.customers.findOne({ userId: user._id });
    } else if (user.role === 'Agent') {
      profile = isConnected
        ? await Agent.findOne({ userId: user._id })
        : await localDb.agents.findOne({ userId: user._id });
    } else if (user.role === 'Admin') {
      profile = isConnected
        ? await Admin.findOne({ userId: user._id })
        : await localDb.admins.findOne({ userId: user._id });
    }

    const token = generateToken(res, user._id);

    res.json({
      success: true,
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        status: user.status,
        profile
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
export const logout = async (req, res) => {
  res.cookie('jwt', '', {
    httpOnly: true,
    expires: new Date(0)
  });

  res.json({ success: true, message: 'Logged out successfully' });
};

// @desc    Get current user profile
// @route   GET /api/auth/me
// @access  Private
export const getMe = async (req, res, next) => {
  try {
    const isConnected = getDbStatus();

    const user = isConnected
      ? await User.findById(req.user.id)
      : await localDb.users.findById(req.user.id);

    if (!user) {
      return res.status(404).json({ success: false, error: 'User not found' });
    }

    let profile = null;
    if (user.role === 'Customer') {
      profile = isConnected
        ? await Customer.findOne({ userId: user._id })
        : await localDb.customers.findOne({ userId: user._id });
    } else if (user.role === 'Agent') {
      profile = isConnected
        ? await Agent.findOne({ userId: user._id })
        : await localDb.agents.findOne({ userId: user._id });
    } else if (user.role === 'Admin') {
      profile = isConnected
        ? await Admin.findOne({ userId: user._id })
        : await localDb.admins.findOne({ userId: user._id });
    }

    res.json({
      success: true,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        status: user.status,
        profile
      }
    });
  } catch (error) {
    next(error);
  }
};
