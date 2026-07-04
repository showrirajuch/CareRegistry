import mongoose from 'mongoose';

const agentSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    department: {
      type: String,
      trim: true,
      default: 'General Support',
    },
    experience: {
      type: Number,
      default: 0,
    },
    specialization: {
      type: String,
      trim: true,
      default: 'General Inquiry',
    },
    activeComplaints: {
      type: Number,
      default: 0,
    }
  },
  {
    timestamps: true
  }
);

const Agent = mongoose.model('Agent', agentSchema);
export default Agent;
