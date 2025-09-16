const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

// Order routes
router.post('/', orderController.create);
router.get('/', orderController.getAll);
router.get('/:id', orderController.getById);
router.put('/:id/status', orderController.updateStatus);
router.get('/customer/:customerId', orderController.getCustomerOrders);

module.exports = router;