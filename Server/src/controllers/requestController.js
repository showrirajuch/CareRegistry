import mongoose from 'mongoose';
import Request from '../models/Request.js';
import { localDb } from '../services/localDbService.js';

const getDbStatus = () => mongoose.connection.readyState === 1;

export const raiseRequest = async (req, res, next) => {
  const { requestType, description } = req.body;
  try {
    const isConnected = getDbStatus();
    const requestData = {
      customerId: req.user.id,
      requestType,
      description,
      status: 'Pending'
    };

    const request = isConnected
      ? await Request.create(requestData)
      : await localDb.requests.create(requestData);

    res.status(201).json({
      success: true,
      message: 'Request raised successfully',
      request
    });
  } catch (error) {
    next(error);
  }
};

export const getMyRequests = async (req, res, next) => {
  try {
    const isConnected = getDbStatus();
    const filter = { customerId: req.user.id };

    const requests = isConnected
      ? await Request.find(filter).sort({ createdAt: -1 })
      : (await localDb.requests.find(filter)).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({
      success: true,
      count: requests.length,
      requests
    });
  } catch (error) {
    next(error);
  }
};
export default { raiseRequest, getMyRequests };
