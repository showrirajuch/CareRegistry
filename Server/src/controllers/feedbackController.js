import mongoose from 'mongoose';
import Feedback from '../models/Feedback.js';
import { localDb } from '../services/localDbService.js';

const getDbStatus = () => mongoose.connection.readyState === 1;

export const submitFeedback = async (req, res, next) => {
  const { rating, comments } = req.body;
  try {
    const isConnected = getDbStatus();
    const feedbackData = {
      customerId: req.user.id,
      rating,
      comments: comments || ''
    };

    const feedback = isConnected
      ? await Feedback.create(feedbackData)
      : await localDb.feedback.create(feedbackData);

    res.status(201).json({
      success: true,
      message: 'Feedback submitted successfully',
      feedback
    });
  } catch (error) {
    next(error);
  }
};

export const getFeedback = async (req, res, next) => {
  try {
    const isConnected = getDbStatus();

    const feedbacks = isConnected
      ? await Feedback.find().populate('customerId', 'fullName email').sort({ createdAt: -1 })
      : (await localDb.feedback.find()).map(f => {
          const db = localDb.getDb();
          const custUser = db.users.find(u => String(u._id) === String(f.customerId));
          return {
            ...f,
            customerId: custUser ? { _id: custUser._id, fullName: custUser.fullName, email: custUser.email } : null
          };
        }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({
      success: true,
      count: feedbacks.length,
      feedbacks
    });
  } catch (error) {
    next(error);
  }
};
export default { submitFeedback, getFeedback };
