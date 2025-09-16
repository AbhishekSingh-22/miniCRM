const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
    trim: true
  },
  lastName: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/, 'Please enter a valid email']
  },
  phone: {
    type: String,
    trim: true
  },
  totalSpent: {
    type: Number,
    default: 0
  },
  totalVisits: {
    type: Number,
    default: 0
  },
  lastVisit: {
    type: Date
  },
  tags: [{
    type: String,
    trim: true
  }],
  status: {
    type: String,
    enum: ['active', 'inactive'],
    default: 'active'
  },
  segmentIds: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Segment'
  }]
}, {
  timestamps: true
});

// Index for faster queries
customerSchema.index({ email: 1 });
customerSchema.index({ status: 1 });
customerSchema.index({ totalSpent: 1 });
customerSchema.index({ lastVisit: 1 });

module.exports = mongoose.model('Customer', customerSchema);