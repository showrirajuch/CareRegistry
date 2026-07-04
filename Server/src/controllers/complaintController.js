import mongoose from 'mongoose';
import Complaint from '../models/Complaint.js';
import User from '../models/User.js';
import Agent from '../models/Agent.js';
import { localDb } from '../services/localDbService.js';

const getDbStatus = () => mongoose.connection.readyState === 1;

// @desc    Raise a new complaint
// @route   POST /api/complaints
// @access  Private/Customer
export const raiseComplaint = async (req, res, next) => {
  const { title, description, category, priority } = req.body;

  try {
    const isConnected = getDbStatus();
    
    // Process uploaded files if any
    const attachments = req.files ? req.files.map(file => `/uploads/${file.filename}`) : [];

    const complaintData = {
      customerId: req.user.id,
      title,
      description,
      category,
      priority: priority || 'Medium',
      attachments,
      status: 'Pending',
      timeline: [
        {
          status: 'Pending',
          message: 'Complaint raised successfully',
          timestamp: new Date()
        }
      ]
    };

    let complaint;
    if (isConnected) {
      complaint = await Complaint.create(complaintData);
    } else {
      complaint = await localDb.complaints.create(complaintData);
    }

    res.status(201).json({
      success: true,
      message: 'Complaint raised successfully',
      complaint
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get complaints (Filtered for Customer, Agent, or Admin)
// @route   GET /api/complaints
// @access  Private
export const getComplaints = async (req, res, next) => {
  try {
    const isConnected = getDbStatus();
    const { status, priority, category, search } = req.query;

    // Filter build depending on role
    let filter = {};
    if (req.user.role === 'Customer') {
      filter.customerId = req.user.id;
    } else if (req.user.role === 'Agent') {
      filter.assignedAgent = req.user.id;
    }

    if (status) filter.status = status;
    if (priority) filter.priority = priority;
    if (category) filter.category = category;

    let complaintsList = [];

    if (isConnected) {
      // Build Mongoose query
      let query = Complaint.find(filter);
      
      // Perform text search if keyword supplied
      if (search) {
        query = query.find({
          $or: [
            { title: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } }
          ]
        });
      }

      complaintsList = await query
        .populate('customerId', 'fullName email phone')
        .populate('assignedAgent', 'fullName email department')
        .sort({ createdAt: -1 });
    } else {
      // Local fallback filters
      let rawList = await localDb.complaints.find(filter);
      
      if (search) {
        const regex = new RegExp(search, 'i');
        rawList = rawList.filter(c => regex.test(c.title) || regex.test(c.description));
      }

      // Manual populate and sorting
      const db = localDb.getDb();
      complaintsList = rawList.map(c => {
        const custUser = db.users.find(u => String(u._id) === String(c.customerId));
        const agentUser = c.assignedAgent ? db.users.find(u => String(u._id) === String(c.assignedAgent)) : null;
        
        return {
          ...c,
          customerId: custUser ? { _id: custUser._id, fullName: custUser.fullName, email: custUser.email, phone: custUser.phone } : null,
          assignedAgent: agentUser ? { _id: agentUser._id, fullName: agentUser.fullName, email: agentUser.email } : null
        };
      }).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    }

    res.json({
      success: true,
      count: complaintsList.length,
      complaints: complaintsList
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get complaint by ID
// @route   GET /api/complaints/:id
// @access  Private
export const getComplaintById = async (req, res, next) => {
  try {
    const isConnected = getDbStatus();
    const id = req.params.id;

    let complaint;

    if (isConnected) {
      complaint = await Complaint.findById(id)
        .populate('customerId', 'fullName email phone')
        .populate('assignedAgent', 'fullName email phone')
        .populate('timeline.updatedBy', 'fullName role')
        .populate('comments.sender', 'fullName role');
    } else {
      complaint = await localDb.complaints.findOne({ _id: id });
      if (!complaint) {
        // Fallback search by ticket ID COM-XXXX
        complaint = await localDb.complaints.findOne({ complaintId: id });
      }

      if (complaint) {
        const db = localDb.getDb();
        const custUser = db.users.find(u => String(u._id) === String(complaint.customerId));
        const agentUser = complaint.assignedAgent ? db.users.find(u => String(u._id) === String(complaint.assignedAgent)) : null;

        // Populate comments and timeline
        const populatedComments = (complaint.comments || []).map(comm => {
          const senderUser = db.users.find(u => String(u._id) === String(comm.sender));
          return {
            ...comm,
            sender: senderUser ? { _id: senderUser._id, fullName: senderUser.fullName, role: senderUser.role } : null
          };
        });

        const populatedTimeline = (complaint.timeline || []).map(time => {
          const updaterUser = time.updatedBy ? db.users.find(u => String(u._id) === String(time.updatedBy)) : null;
          return {
            ...time,
            updatedBy: updaterUser ? { _id: updaterUser._id, fullName: updaterUser.fullName, role: updaterUser.role } : null
          };
        });

        complaint = {
          ...complaint,
          customerId: custUser ? { _id: custUser._id, fullName: custUser.fullName, email: custUser.email, phone: custUser.phone } : null,
          assignedAgent: agentUser ? { _id: agentUser._id, fullName: agentUser.fullName, email: agentUser.email } : null,
          comments: populatedComments,
          timeline: populatedTimeline
        };
      }
    }

    if (!complaint) {
      return res.status(404).json({ success: false, error: 'Complaint not found' });
    }

    // Role check - Customer can only see their own tickets
    const customerId = complaint.customerId?._id || complaint.customerId;
    if (req.user.role === 'Customer' && String(customerId) !== String(req.user.id)) {
      return res.status(403).json({ success: false, error: 'Access denied to this ticket' });
    }

    res.json({
      success: true,
      complaint
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Assign an Agent to a Complaint
// @route   PUT /api/complaints/:id/assign
// @access  Private/Admin
export const assignAgent = async (req, res, next) => {
  const { agentId } = req.body;
  const id = req.params.id;

  try {
    const isConnected = getDbStatus();

    // Verify Agent exists and is an Agent
    let agentUser;
    if (isConnected) {
      agentUser = await User.findOne({ _id: agentId, role: 'Agent' });
    } else {
      agentUser = await localDb.users.findOne({ _id: agentId, role: 'Agent' });
    }

    if (!agentUser) {
      return res.status(404).json({ success: false, error: 'Target agent not found or user is not an agent' });
    }

    let complaint;
    const timelineEntry = {
      status: 'Assigned',
      message: `Ticket assigned to agent ${agentUser.fullName}`,
      updatedBy: req.user.id,
      timestamp: new Date()
    };

    if (isConnected) {
      complaint = await Complaint.findByIdAndUpdate(
        id,
        {
          assignedAgent: agentId,
          status: 'Assigned',
          $push: { timeline: timelineEntry }
        },
        { new: true }
      );

      // Increment agent active complaint count
      await Agent.findOneAndUpdate({ userId: agentId }, { $inc: { activeComplaints: 1 } });
    } else {
      complaint = await localDb.complaints.findOneAndUpdate(
        { _id: id },
        {
          assignedAgent: agentId,
          status: 'Assigned',
          $push: { timeline: timelineEntry }
        }
      );

      // Offline increment count
      const db = localDb.getDb();
      const agIdx = db.agents.findIndex(a => String(a.userId) === String(agentId));
      if (agIdx !== -1) {
        db.agents[agIdx].activeComplaints = (db.agents[agIdx].activeComplaints || 0) + 1;
        localDb.saveDb(db);
      }
    }

    if (!complaint) {
      return res.status(404).json({ success: false, error: 'Complaint not found' });
    }

    res.json({
      success: true,
      message: 'Agent assigned and notification triggered',
      complaint
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update complaint status (Agent or Admin)
// @route   PUT /api/complaints/:id
// @access  Private
export const updateComplaintStatus = async (req, res, next) => {
  const { status, message } = req.body;
  const id = req.params.id;

  try {
    const isConnected = getDbStatus();

    // Check if complaint exists
    let currentComplaint = isConnected
      ? await Complaint.findById(id)
      : await localDb.complaints.findOne({ _id: id });

    if (!currentComplaint) {
      return res.status(404).json({ success: false, error: 'Complaint not found' });
    }

    // Agent can only update assigned complaints
    if (req.user.role === 'Agent' && String(currentComplaint.assignedAgent) !== String(req.user.id)) {
      return res.status(403).json({ success: false, error: 'Access Denied: You are not the assigned agent' });
    }

    const timelineEntry = {
      status,
      message: message || `Status updated to ${status}`,
      updatedBy: req.user.id,
      timestamp: new Date()
    };

    const updateFields = {
      status,
      $push: { timeline: timelineEntry }
    };

    if (status === 'Resolved') {
      updateFields.resolvedAt = new Date();
    }

    let updatedComplaint;
    if (isConnected) {
      updatedComplaint = await Complaint.findByIdAndUpdate(id, updateFields, { new: true });
      
      // If status is Closed, decrement agent active count
      if (status === 'Closed' || status === 'Resolved') {
        await Agent.findOneAndUpdate({ userId: currentComplaint.assignedAgent }, { $inc: { activeComplaints: -1 } });
      }
    } else {
      updatedComplaint = await localDb.complaints.findOneAndUpdate({ _id: id }, updateFields);
      
      if (status === 'Closed' || status === 'Resolved') {
        const db = localDb.getDb();
        const agIdx = db.agents.findIndex(a => String(a.userId) === String(currentComplaint.assignedAgent));
        if (agIdx !== -1) {
          db.agents[agIdx].activeComplaints = Math.max(0, (db.agents[agIdx].activeComplaints || 0) - 1);
          localDb.saveDb(db);
        }
      }
    }

    res.json({
      success: true,
      message: 'Status updated successfully',
      complaint: updatedComplaint
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Add a comment/reply to a complaint
// @route   POST /api/complaints/:id/comments
// @access  Private
export const addComment = async (req, res, next) => {
  const { message, isInternal } = req.body;
  const id = req.params.id;

  try {
    const isConnected = getDbStatus();

    const commentData = {
      sender: req.user.id,
      message,
      isInternal: isInternal === true,
      timestamp: new Date()
    };

    let complaint;
    if (isConnected) {
      complaint = await Complaint.findByIdAndUpdate(
        id,
        { $push: { comments: commentData } },
        { new: true }
      ).populate('comments.sender', 'fullName role');
    } else {
      complaint = await localDb.complaints.findOneAndUpdate(
        { _id: id },
        { $push: { comments: commentData } }
      );
    }

    if (!complaint) {
      return res.status(404).json({ success: false, error: 'Complaint not found' });
    }

    res.json({
      success: true,
      message: 'Comment added successfully',
      comment: commentData
    });
  } catch (error) {
    next(error);
  }
};
