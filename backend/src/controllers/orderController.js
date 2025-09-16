const Order = require('../models/order');
const Customer = require('../models/customer');

const orderController = {
  // Create new order
  async create(req, res) {
    try {
      const { customerId, items } = req.body;

      // Validate customer exists
      const customer = await Customer.findById(customerId);
      if (!customer) {
        return res.status(404).json({ error: 'Customer not found' });
      }

      // Calculate total amount
      const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

      const order = new Order({
        ...req.body,
        totalAmount
      });

      await order.save();

      // Update customer's totalSpent and lastVisit
      await Customer.findByIdAndUpdate(customerId, {
        $inc: { totalSpent: totalAmount, totalVisits: 1 },
        lastVisit: new Date()
      });

      // Order successfully created

      res.status(201).json(order);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  // Get all orders with pagination
  async getAll(req, res) {
    try {
      const { page = 1, limit = 10, customerId } = req.query;
      const query = customerId ? { customerId } : {};

      const orders = await Order.find(query)
        .populate('customerId', 'firstName lastName email')
        .limit(limit * 1)
        .skip((page - 1) * limit)
        .sort({ createdAt: -1 })
        .exec();

      const count = await Order.countDocuments(query);

      res.json({
        orders,
        totalPages: Math.ceil(count / limit),
        currentPage: page
      });
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Get order by ID
  async getById(req, res) {
    try {
      const order = await Order.findById(req.params.id)
        .populate('customerId', 'firstName lastName email');
      
      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }
      res.json(order);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  },

  // Update order status
  async updateStatus(req, res) {
    try {
      const { status } = req.body;
      const order = await Order.findByIdAndUpdate(
        req.params.id,
        { status },
        { new: true, runValidators: true }
      ).populate('customerId', 'firstName lastName email');

      if (!order) {
        return res.status(404).json({ error: 'Order not found' });
      }

      // Publish to Redis for async processing (will implement later)
      // await publishToRedis('order.updated', order);

      res.json(order);
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  // Get customer order history
  async getCustomerOrders(req, res) {
    try {
      const { customerId } = req.params;
      const orders = await Order.find({ customerId })
        .sort({ createdAt: -1 })
        .exec();

      res.json(orders);
    } catch (error) {
      res.status(500).json({ error: error.message });
    }
  }
};

module.exports = orderController;