import mongoose from 'mongoose';

const requestSchema = new mongoose.Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    requestType: {
      type: String,
      required: [true, 'Request type is required'],
      enum: ['Refund', 'Service Upgrade', 'Account Deactivation', 'General Request'],
      default: 'General Request'
    },
    description: {
      type: String,
      required: [true, 'Description is required']
    },
    status: {
      type: String,
      enum: ['Pending', 'Approved', 'Rejected'],
      default: 'Pending'
    }
  },
  {
    timestamps: true
  }
);

const Request = mongoose.model('Request', requestSchema);
export default Request;
