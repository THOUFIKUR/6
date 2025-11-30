const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getAllStockItems = async (req, res) => {
  try {
    const stockItems = await prisma.stockItem.findMany({
      orderBy: { updatedAt: 'desc' },
    });

    res.json(stockItems);
  } catch (error) {
    console.error('Get stock items error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.createOrUpdateStockItem = async (req, res) => {
  try {
    const { itemName, quantity, unit } = req.body;

    if (!itemName || quantity === undefined || !unit) {
      return res.status(400).json({ error: 'Item name, quantity, and unit are required' });
    }

    const stockItem = await prisma.stockItem.upsert({
      where: { itemName },
      update: {
        quantity: parseFloat(quantity),
        unit,
        updatedAt: new Date(),
      },
      create: {
        itemName,
        quantity: parseFloat(quantity),
        unit,
        updatedAt: new Date(),
      },
    });

    res.json(stockItem);
  } catch (error) {
    console.error('Create/update stock item error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.deleteStockItem = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.stockItem.delete({
      where: { id },
    });

    res.json({ message: 'Stock item deleted successfully' });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Stock item not found' });
    }
    console.error('Delete stock item error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

