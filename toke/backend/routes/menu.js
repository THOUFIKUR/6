const express = require('express');
const router = express.Router();
const menuController = require('../controllers/menuController');
const authMiddleware = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');

// Public routes
router.get('/', menuController.getAllMenuItems);
router.get('/:id', menuController.getMenuItemById);

// Admin only routes
router.post('/', authMiddleware, adminOnly, menuController.createMenuItem);
router.put('/:id', authMiddleware, adminOnly, menuController.updateMenuItem);
router.delete('/:id', authMiddleware, adminOnly, menuController.deleteMenuItem);

module.exports = router;

