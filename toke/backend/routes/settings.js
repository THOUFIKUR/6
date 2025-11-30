const express = require('express');
const router = express.Router();
const settingsController = require('../controllers/settingsController');
const authMiddleware = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');

// Public route to get settings (for customer pages)
router.get('/', settingsController.getSettings);

// Admin only route to update settings
router.put('/', authMiddleware, adminOnly, settingsController.updateSettings);

module.exports = router;

