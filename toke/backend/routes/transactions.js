const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');
const authMiddleware = require('../middleware/auth');
const adminOnly = require('../middleware/adminOnly');

// Public route (for customers to create transactions)
router.post('/', transactionController.createTransaction);

// Public route (for customers to update payment status)
router.put('/:id/pay', transactionController.updatePaymentStatus);

// Get single transaction (public for receipt viewing)
router.get('/:id', transactionController.getTransactionById);

// Admin only routes
router.get('/', authMiddleware, adminOnly, transactionController.getAllTransactions);
router.get('/monthly/sales', authMiddleware, adminOnly, transactionController.getMonthlySales);

module.exports = router;

