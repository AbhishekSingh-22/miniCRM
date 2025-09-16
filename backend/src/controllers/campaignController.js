const Campaign = require('../models/campaign');
const Customer = require('../models/customer');
const campaignService = require('../services/campaignService');

const buildMongoQuery = (rules) => {
  if (!rules || !rules.rules || rules.rules.length === 0) {
    return {};
  }

  const conditions = rules.rules.map(rule => {
    if (rule.rules) {
      return buildMongoQuery(rule);
    }

    switch (rule.operator) {
      case '>':
        return { [rule.field]: { $gt: Number(rule.value) } };
      case '<':
        return { [rule.field]: { $lt: Number(rule.value) } };
      case '>=':
        return { [rule.field]: { $gte: Number(rule.value) } };
      case '<=':
        return { [rule.field]: { $lte: Number(rule.value) } };
      case '=':
        return { [rule.field]: Number(rule.value) };
      case '!=':
        return { [rule.field]: { $ne: Number(rule.value) } };
      case 'equals':
        return { [rule.field]: rule.value };
      case 'contains':
        return { [rule.field]: { $regex: rule.value, $options: 'i' } };
      case 'starts_with':
        return { [rule.field]: { $regex: `^${rule.value}`, $options: 'i' } };
      case 'ends_with':
        return { [rule.field]: { $regex: `${rule.value}$`, $options: 'i' } };
      case 'before':
        return { [rule.field]: { $lt: new Date(rule.value) } };
      case 'after':
        return { [rule.field]: { $gt: new Date(rule.value) } };
      case 'within_last':
        const days = Number(rule.value);
        const dateLimit = new Date();
        dateLimit.setDate(dateLimit.getDate() - days);
        return { [rule.field]: { $gte: dateLimit } };
      default:
        return {};
    }
  });

  return {
    [`$${rules.condition.toLowerCase()}`]: conditions
  };
};

const campaignController = {
  // Create new campaign
  async create(req, res) {
    try {
      const campaign = new Campaign(req.body);
      
      // Calculate audience size
      const query = buildMongoQuery(campaign.rules);
      campaign.audienceSize = await Customer.countDocuments(query);

      // Save campaign initially as draft
      campaign.status = 'draft';
      await campaign.save();

      // Process campaign asynchronously
      campaignService.processCampaign(campaign._id, query, campaign.message)
        .catch(err => console.error('Error processing campaign:', err));

      res.status(201).json(campaign);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  // Get all campaigns with pagination
  async getAll(req, res) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const campaigns = await Campaign.find()
        .sort({ createdAt: -1 })
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .exec();

      const count = await Campaign.countDocuments();

      res.json({
        campaigns,
        totalPages: Math.ceil(count / limit),
        currentPage: page
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get campaign by ID
  async getById(req, res) {
    try {
      const campaign = await Campaign.findById(req.params.id);
      if (!campaign) {
        return res.status(404).json({ error: 'Campaign not found' });
      }
      res.json(campaign);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Preview audience size
  async previewAudience(req, res) {
    try {
      const { rules } = req.body;
      const query = buildMongoQuery(rules);

      const [totalAudience, activeCustomers, aggregateResult] = await Promise.all([
        Customer.countDocuments(query),
        Customer.countDocuments({ ...query, status: 'active' }),
        Customer.aggregate([
          { $match: query },
          {
            $group: {
              _id: null,
              avgSpent: { $avg: '$totalSpent' }
            }
          }
        ])
      ]);

      res.json({
        totalAudience,
        activeCustomers,
        avgSpent: aggregateResult[0]?.avgSpent || 0
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Update campaign stats
  async updateStats(req, res) {
    try {
      const { delivered, failed } = req.body;
      const campaign = await Campaign.findByIdAndUpdate(
        req.params.id,
        {
          $inc: {
            'stats.delivered': delivered || 0,
            'stats.failed': failed || 0
          }
        },
        { new: true }
      );

      if (!campaign) {
        return res.status(404).json({ error: 'Campaign not found' });
      }

      res.json(campaign);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = campaignController;