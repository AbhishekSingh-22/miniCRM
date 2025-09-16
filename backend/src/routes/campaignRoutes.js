const express = require('express');
const router = express.Router();
const campaignController = require('../controllers/campaignController');

// Campaign routes
router.post('/', campaignController.create);
router.get('/', campaignController.getAll);
router.get('/:id', campaignController.getById);
router.post('/preview', campaignController.previewAudience);
router.put('/:id/stats', campaignController.updateStats);

module.exports = router;