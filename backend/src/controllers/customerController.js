const Customer = require('../models/customer');

// Validate email format
const isValidEmail = (email) => {
  const emailRegex = /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/;
  return emailRegex.test(email);
};

const customerController = {
  // Create new customer
  async create(req, res) {
    try {
      const { email } = req.body;

      if (!isValidEmail(email)) {
        return res.status(400).json({ error: 'Invalid email format' });
      }

      // Check if customer already exists
      const existingCustomer = await Customer.findOne({ email });
      if (existingCustomer) {
        return res.status(409).json({ error: 'Customer with this email already exists' });
      }

      const customer = new Customer(req.body);
      await customer.save();
      
      // Customer successfully created

      res.status(201).json(customer);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  // Get all customers with pagination
  async getAll(req, res) {
    try {
      const { page = 1, limit = 10 } = req.query;
      const customers = await Customer.find()
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .exec();

      const count = await Customer.countDocuments();

      res.json({
        customers,
        totalPages: Math.ceil(count / limit),
        currentPage: page
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get customer by ID
  async getById(req, res) {
    try {
      const customer = await Customer.findById(req.params.id);
      if (!customer) {
        return res.status(404).json({ error: 'Customer not found' });
      }
      res.json(customer);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Update customer
  async update(req, res) {
    try {
      const { email } = req.body;
      if (email && !isValidEmail(email)) {
        return res.status(400).json({ error: 'Invalid email format' });
      }

      const customer = await Customer.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );

      if (!customer) {
        return res.status(404).json({ error: 'Customer not found' });
      }

      // Publish to Redis for async processing (will implement later)
      // await publishToRedis('customer.updated', customer);

      res.json(customer);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  // Delete customer
  async delete(req, res) {
    try {
      const customer = await Customer.findByIdAndDelete(req.params.id);
      if (!customer) {
        return res.status(404).json({ error: 'Customer not found' });
      }

      // Publish to Redis for async processing (will implement later)
      // await publishToRedis('customer.deleted', customer);

      res.json({ message: 'Customer deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = customerController;