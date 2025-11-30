const express = require('express');
const router = express.Router();
const stockController = require('../controllers/stockController');
const authMiddleware = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');

// Admin only routes
router.get('/', authMiddleware, adminOnly, stockController.getAllStockItems);
router.post('/', authMiddleware, adminOnly, stockController.createOrUpdateStockItem);
router.delete('/:id', authMiddleware, adminOnly, stockController.deleteStockItem);

module.exports = router;

