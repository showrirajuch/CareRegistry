import fs from 'fs';
import path from 'path';
import bcrypt from 'bcryptjs';

const mockDbPath = path.resolve('uploads/mock_db.json');

const getDb = () => {
  if (!fs.existsSync(mockDbPath)) {
    fs.writeFileSync(
      mockDbPath,
      JSON.stringify({
        users: [],
        customers: [],
        agents: [],
        admins: [],
        complaints: [],
        inquiries: [],
        feedback: [],
        requests: []
      }, null, 2)
    );
  }
  const data = fs.readFileSync(mockDbPath, 'utf8');
  return JSON.parse(data);
};

const saveDb = (db) => {
  fs.writeFileSync(mockDbPath, JSON.stringify(db, null, 2));
};

export const localDb = {
  getDb,
  saveDb,
  users: {
    findOne: async (query) => {
      const db = getDb();
      return db.users.find(u => {
        for (let key in query) {
          if (u[key] !== query[key]) return false;
        }
        return true;
      });
    },
    create: async (userData) => {
      const db = getDb();
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash(userData.password, salt);
      const newUser = {
        _id: 'u_' + Math.random().toString(36).substr(2, 9),
        ...userData,
        password: hashedPassword,
        status: 'Active',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      db.users.push(newUser);
      saveDb(db);
      return newUser;
    },
    findById: async (id) => {
      const db = getDb();
      return db.users.find(u => u._id === id);
    },
    find: async (query = {}) => {
      const db = getDb();
      return db.users.filter(u => {
        for (let key in query) {
          if (u[key] !== query[key]) return false;
        }
        return true;
      });
    }
  },
  
  customers: {
    findOne: async (query) => {
      const db = getDb();
      return db.customers.find(c => String(c.userId) === String(query.userId));
    },
    create: async (customerData) => {
      const db = getDb();
      const newCustomer = {
        _id: 'c_' + Math.random().toString(36).substr(2, 9),
        ...customerData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      db.customers.push(newCustomer);
      saveDb(db);
      return newCustomer;
    },
    findOneAndUpdate: async (query, updateData) => {
      const db = getDb();
      const idx = db.customers.findIndex(c => String(c.userId) === String(query.userId));
      if (idx !== -1) {
        db.customers[idx] = { ...db.customers[idx], ...updateData, updatedAt: new Date().toISOString() };
        saveDb(db);
        return db.customers[idx];
      }
      return null;
    }
  },

  agents: {
    findOne: async (query) => {
      const db = getDb();
      return db.agents.find(a => String(a.userId) === String(query.userId));
    },
    create: async (agentData) => {
      const db = getDb();
      const newAgent = {
        _id: 'a_' + Math.random().toString(36).substr(2, 9),
        ...agentData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      db.agents.push(newAgent);
      saveDb(db);
      return newAgent;
    },
    findOneAndUpdate: async (query, updateData) => {
      const db = getDb();
      const idx = db.agents.findIndex(a => String(a.userId) === String(query.userId));
      if (idx !== -1) {
        db.agents[idx] = { ...db.agents[idx], ...updateData, updatedAt: new Date().toISOString() };
        saveDb(db);
        return db.agents[idx];
      }
      return null;
    },
    find: async (query = {}) => {
      const db = getDb();
      return db.agents.filter(a => {
        for (let key in query) {
          if (a[key] !== query[key]) return false;
        }
        return true;
      });
    }
  },

  admins: {
    findOne: async (query) => {
      const db = getDb();
      return db.admins.find(ad => String(ad.userId) === String(query.userId));
    },
    create: async (adminData) => {
      const db = getDb();
      const newAdmin = {
        _id: 'ad_' + Math.random().toString(36).substr(2, 9),
        ...adminData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      db.admins.push(newAdmin);
      saveDb(db);
      return newAdmin;
    }
  },

  complaints: {
    find: async (query = {}) => {
      const db = getDb();
      return db.complaints.filter(c => {
        for (let key in query) {
          if (String(c[key]) !== String(query[key])) return false;
        }
        return true;
      });
    },
    findOne: async (query) => {
      const db = getDb();
      return db.complaints.find(c => {
        for (let key in query) {
          if (String(c[key]) !== String(query[key])) return false;
        }
        return true;
      });
    },
    create: async (complaintData) => {
      const db = getDb();
      const newComplaint = {
        _id: 'com_' + Math.random().toString(36).substr(2, 9),
        complaintId: 'COM-' + Math.floor(100000 + Math.random() * 900000),
        status: 'Pending',
        attachments: [],
        timeline: [{
          status: 'Pending',
          message: 'Complaint raised successfully',
          timestamp: new Date().toISOString()
        }],
        comments: [],
        ...complaintData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      db.complaints.push(newComplaint);
      saveDb(db);
      return newComplaint;
    },
    findOneAndUpdate: async (query, updateData) => {
      const db = getDb();
      const idx = db.complaints.findIndex(c => {
        for (let key in query) {
          if (String(c[key]) !== String(query[key])) return false;
        }
        return true;
      });
      if (idx !== -1) {
        const current = db.complaints[idx];
        let updated = { ...current, ...updateData, updatedAt: new Date().toISOString() };
        if (updateData.$push) {
          for (let key in updateData.$push) {
            updated[key] = updated[key] || [];
            updated[key].push(updateData.$push[key]);
          }
          delete updated.$push;
        }
        db.complaints[idx] = updated;
        saveDb(db);
        return updated;
      }
      return null;
    }
  },

  inquiries: {
    find: async (query = {}) => {
      const db = getDb();
      return db.inquiries.filter(i => {
        for (let key in query) {
          if (String(i[key]) !== String(query[key])) return false;
        }
        return true;
      });
    },
    create: async (inquiryData) => {
      const db = getDb();
      const newInquiry = {
        _id: 'inq_' + Math.random().toString(36).substr(2, 9),
        status: 'Open',
        ...inquiryData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      db.inquiries.push(newInquiry);
      saveDb(db);
      return newInquiry;
    }
  },

  requests: {
    find: async (query = {}) => {
      const db = getDb();
      return db.requests.filter(r => {
        for (let key in query) {
          if (String(r[key]) !== String(query[key])) return false;
        }
        return true;
      });
    },
    create: async (requestData) => {
      const db = getDb();
      const newRequest = {
        _id: 'req_' + Math.random().toString(36).substr(2, 9),
        status: 'Pending',
        ...requestData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      db.requests.push(newRequest);
      saveDb(db);
      return newRequest;
    }
  },

  feedback: {
    find: async (query = {}) => {
      const db = getDb();
      return db.feedback.filter(f => {
        for (let key in query) {
          if (String(f[key]) !== String(query[key])) return false;
        }
        return true;
      });
    },
    create: async (feedbackData) => {
      const db = getDb();
      const newFeedback = {
        _id: 'fb_' + Math.random().toString(36).substr(2, 9),
        ...feedbackData,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString()
      };
      db.feedback.push(newFeedback);
      saveDb(db);
      return newFeedback;
    }
  }
};
