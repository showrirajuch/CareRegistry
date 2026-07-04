import mongoose from 'mongoose';
import Customer from '../models/Customer.js';
import User from '../models/User.js';
import { localDb } from '../services/localDbService.js';

const getDbStatus = () => mongoose.connection.readyState === 1;

// @desc    Get customer profile
// @route   GET /api/customers/profile
// @access  Private/Customer
export const getCustomerProfile = async (req, res, next) => {
  try {
    const isConnected = getDbStatus();
    const userId = req.user.id;

    const user = isConnected
      ? await User.findById(userId)
      : await localDb.users.findById(userId);

    if (!user) {
      return res.status(404).json({ success: false, error: 'Customer not found' });
    }

    const profile = isConnected
      ? await Customer.findOne({ userId })
      : await localDb.customers.findOne({ userId });

    res.json({
      success: true,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        role: user.role,
        profile
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update customer profile
// @route   PUT /api/customers/profile
// @access  Private/Customer
export const updateCustomerProfile = async (req, res, next) => {
  const { fullName, phone, address, city, state, country, pincode, communicationPreference } = req.body;

  try {
    const isConnected = getDbStatus();
    const userId = req.user.id;

    // 1. Update Core User Information
    if (isConnected) {
      await User.findByIdAndUpdate(userId, { fullName, phone });
    } else {
      const db = localDb.getDb();
      const userIdx = db.users.findIndex(u => u._id === userId);
      if (userIdx !== -1) {
        db.users[userIdx] = {
          ...db.users[userIdx],
          fullName: fullName || db.users[userIdx].fullName,
          phone: phone || db.users[userIdx].phone,
          updatedAt: new Date().toISOString()
        };
        localDb.saveDb(db);
      }
    }

    // 2. Update Customer specific settings
    const updateFields = {
      address: address !== undefined ? address : '',
      city: city !== undefined ? city : '',
      state: state !== undefined ? state : '',
      country: country !== undefined ? country : '',
      pincode: pincode !== undefined ? pincode : '',
      communicationPreference: communicationPreference || 'Email'
    };

    const profile = isConnected
      ? await Customer.findOneAndUpdate({ userId }, updateFields, { new: true })
      : await localDb.customers.findOneAndUpdate({ userId }, updateFields);

    res.json({
      success: true,
      message: 'Profile updated successfully',
      user: {
        fullName,
        phone,
        profile
      }
    });
  } catch (error) {
    next(error);
  }
};
export default { getCustomerProfile, updateCustomerProfile };
