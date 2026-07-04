import mongoose from 'mongoose';

const complaintSchema = new mongoose.Schema(
  {
    complaintId: {
      type: String,
      required: true,
      unique: true,
      default: () => 'COM-' + Math.floor(100000 + Math.random() * 900000)
    },
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true
    },
    assignedAgent: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      default: null
    },
    title: {
      type: String,
      required: [true, 'Please add a title'],
      trim: true
    },
    description: {
      type: String,
      required: [true, 'Please add a description']
    },
    category: {
      type: String,
      required: [true, 'Please select a category'],
      enum: ['Billing', 'Technical Support', 'Account Management', 'General Support']
    },
    priority: {
      type: String,
      required: [true, 'Please select priority'],
      enum: ['Low', 'Medium', 'High', 'Critical'],
      default: 'Medium'
    },
    attachments: [
      {
        type: String // File paths
      }
    ],
    status: {
      type: String,
      enum: ['Pending', 'Assigned', 'In Progress', 'Resolved', 'Closed'],
      default: 'Pending'
    },
    resolvedAt: {
      type: Date
    },
    timeline: [
      {
        status: {
          type: String,
          required: true
        },
        message: {
          type: String,
          required: true
        },
        updatedBy: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User'
        },
        timestamp: {
          type: Date,
          default: Date.now
        }
      }
    ],
    comments: [
      {
        sender: {
          type: mongoose.Schema.Types.ObjectId,
          ref: 'User',
          required: true
        },
        message: {
          type: String,
          required: true
        },
        isInternal: {
          type: Boolean,
          default: false // Internal notes are hidden from customers
        },
        timestamp: {
          type: Date,
          default: Date.now
        }
      }
    ]
  },
  {
    timestamps: true
  }
);

// Pre-save hook to generate unique complaintId if not present
complaintSchema.pre('save', function (next) {
  if (!this.complaintId) {
    this.complaintId = 'COM-' + Math.floor(100000 + Math.random() * 900000);
  }
  next();
});

const Complaint = mongoose.model('Complaint', complaintSchema);
export default Complaint;
