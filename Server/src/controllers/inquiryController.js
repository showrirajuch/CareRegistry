import mongoose from 'mongoose';
import Inquiry from '../models/Inquiry.js';
import { localDb } from '../services/localDbService.js';

const getDbStatus = () => mongoose.connection.readyState === 1;

export const raiseInquiry = async (req, res, next) => {
  const { subject, description } = req.body;
  try {
    const isConnected = getDbStatus();
    const inquiryData = {
      customerId: req.user.id,
      subject,
      description,
      status: 'Open'
    };

    const inquiry = isConnected
      ? await Inquiry.create(inquiryData)
      : await localDb.inquiries.create(inquiryData);

    res.status(201).json({
      success: true,
      message: 'Inquiry raised successfully',
      inquiry
    });
  } catch (error) {
    next(error);
  }
};

export const getMyInquiries = async (req, res, next) => {
  try {
    const isConnected = getDbStatus();
    const filter = { customerId: req.user.id };

    const inquiries = isConnected
      ? await Inquiry.find(filter).sort({ createdAt: -1 })
      : (await localDb.inquiries.find(filter)).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({
      success: true,
      count: inquiries.length,
      inquiries
    });
  } catch (error) {
    next(error);
  }
};
export default { raiseInquiry, getMyInquiries };
