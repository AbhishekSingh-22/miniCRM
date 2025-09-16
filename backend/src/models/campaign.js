const mongoose = require('mongoose');

const ruleSchema = new mongoose.Schema({
  field: String,
  operator: String,
  value: mongoose.Schema.Types.Mixed
});

const ruleGroupSchema = new mongoose.Schema({
  condition: {
    type: String,
    enum: ['AND', 'OR'],
    default: 'AND'
  },
  rules: [{
    type: mongoose.Schema.Types.Mixed,
    refPath: 'rules'
  }]
});

const campaignSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  message: {
    type: String,
    required: true
  },
  rules: {
    type: ruleGroupSchema,
    required: true
  },
  audienceSize: {
    type: Number,
    default: 0
  },
  stats: {
    delivered: {
      type: Number,
      default: 0
    },
    failed: {
      type: Number,
      default: 0
    }
  },
  status: {
    type: String,
    enum: ['draft', 'processing', 'completed', 'failed'],
    default: 'draft'
  }
}, {
  timestamps: true
});

// Indexes for faster queries
campaignSchema.index({ status: 1 });
campaignSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Campaign', campaignSchema);