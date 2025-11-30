const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.createTransaction = async (req, res) => {
  try {
    const { items, subtotal, total } = req.body;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'Items array is required' });
    }

    if (subtotal === undefined || total === undefined) {
      return res.status(400).json({ error: 'Subtotal and total are required' });
    }

    // Check stock availability for non-custom items
    for (const item of items) {
      if (!item.custom) {
        const menuItem = await prisma.menuItem.findFirst({
          where: { name: item.name, category: item.category },
        });

        if (!menuItem) {
          return res.status(400).json({ error: `Menu item "${item.name}" not found` });
        }

        if (menuItem.stockAvailable < item.quantity) {
          return res.status(400).json({ 
            error: `Insufficient stock for "${item.name}". Available: ${menuItem.stockAvailable}` 
          });
        }

        if (menuItem.stockAvailable === 0) {
          return res.status(400).json({ error: `"${item.name}" is out of stock` });
        }
      }
    }

    const transaction = await prisma.transaction.create({
      data: {
        items,
        subtotal: parseFloat(subtotal),
        total: parseFloat(total),
        paymentStatus: false,
        userId: req.user?.id || null,
      },
    });

    res.status(201).json(transaction);
  } catch (error) {
    console.error('Create transaction error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.updatePaymentStatus = async (req, res) => {
  try {
    const { id } = req.params;
    const { upiTransactionId } = req.body;

    const transaction = await prisma.transaction.findUnique({
      where: { id },
    });

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    // Update payment status
    const updatedTransaction = await prisma.transaction.update({
      where: { id },
      data: {
        paymentStatus: true,
        ...(upiTransactionId && { upiTransactionId }),
      },
    });

    // Reduce stock for paid transaction
    if (transaction.paymentStatus === false && updatedTransaction.paymentStatus === true) {
      await reduceStockForTransaction(transaction.items);
    }

    res.json(updatedTransaction);
  } catch (error) {
    console.error('Update payment status error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getAllTransactions = async (req, res) => {
  try {
    const transactions = await prisma.transaction.findMany({
      orderBy: { timestamp: 'desc' },
    });

    res.json(transactions);
  } catch (error) {
    console.error('Get transactions error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getMonthlySales = async (req, res) => {
  try {
    const transactions = await prisma.transaction.findMany({
      where: { paymentStatus: true },
      orderBy: { timestamp: 'desc' },
    });

    // Group by month
    const monthlySales = {};
    
    transactions.forEach(transaction => {
      const date = new Date(transaction.timestamp);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      
      if (!monthlySales[monthKey]) {
        monthlySales[monthKey] = {
          month: monthKey,
          transactions: [],
          totalSales: 0,
          transactionCount: 0,
        };
      }
      
      monthlySales[monthKey].transactions.push(transaction);
      monthlySales[monthKey].totalSales += transaction.total;
      monthlySales[monthKey].transactionCount += 1;
    });

    // Convert to array and sort
    const result = Object.values(monthlySales).sort((a, b) => 
      b.month.localeCompare(a.month)
    );

    res.json(result);
  } catch (error) {
    console.error('Get monthly sales error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getTransactionById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const transaction = await prisma.transaction.findUnique({
      where: { id },
    });

    if (!transaction) {
      return res.status(404).json({ error: 'Transaction not found' });
    }

    res.json(transaction);
  } catch (error) {
    console.error('Get transaction error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

// Helper function to reduce stock
async function reduceStockForTransaction(items) {
  for (const item of items) {
    if (item.custom) {
      // Skip stock reduction for custom items
      continue;
    }

    const menuItem = await prisma.menuItem.findFirst({
      where: { name: item.name, category: item.category },
    });

    if (menuItem) {
      const newStock = Math.max(0, menuItem.stockAvailable - item.quantity);
      
      // Update MenuItem stock
      await prisma.menuItem.update({
        where: { id: menuItem.id },
        data: { stockAvailable: newStock },
      });

      // Create/update StockItem log
      await prisma.stockItem.upsert({
        where: { itemName: menuItem.name },
        update: {
          quantity: newStock,
          updatedAt: new Date(),
        },
        create: {
          itemName: menuItem.name,
          quantity: newStock,
          unit: 'pieces',
          updatedAt: new Date(),
        },
      });
    }
  }
}

