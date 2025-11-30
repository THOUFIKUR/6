const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getAllMenuItems = async (req, res) => {
  try {
    const { category } = req.query;
    
    const where = category ? { category } : {};
    
    const menuItems = await prisma.menuItem.findMany({
      where,
      orderBy: { createdAt: 'desc' },
    });

    res.json(menuItems);
  } catch (error) {
    console.error('Get menu items error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.getMenuItemById = async (req, res) => {
  try {
    const { id } = req.params;
    
    const menuItem = await prisma.menuItem.findUnique({
      where: { id },
    });

    if (!menuItem) {
      return res.status(404).json({ error: 'Menu item not found' });
    }

    res.json(menuItem);
  } catch (error) {
    console.error('Get menu item error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.createMenuItem = async (req, res) => {
  try {
    const { name, price, category, image, stockAvailable } = req.body;

    if (!name || !price || !category) {
      return res.status(400).json({ error: 'Name, price, and category are required' });
    }

    const menuItem = await prisma.menuItem.create({
      data: {
        name,
        price: parseFloat(price),
        category,
        image: image || null,
        stockAvailable: parseInt(stockAvailable) || 0,
      },
    });

    res.status(201).json(menuItem);
  } catch (error) {
    console.error('Create menu item error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.updateMenuItem = async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, category, image, stockAvailable } = req.body;

    const menuItem = await prisma.menuItem.update({
      where: { id },
      data: {
        ...(name && { name }),
        ...(price !== undefined && { price: parseFloat(price) }),
        ...(category && { category }),
        ...(image !== undefined && { image }),
        ...(stockAvailable !== undefined && { stockAvailable: parseInt(stockAvailable) }),
      },
    });

    res.json(menuItem);
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Menu item not found' });
    }
    console.error('Update menu item error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.deleteMenuItem = async (req, res) => {
  try {
    const { id } = req.params;

    await prisma.menuItem.delete({
      where: { id },
    });

    res.json({ message: 'Menu item deleted successfully' });
  } catch (error) {
    if (error.code === 'P2025') {
      return res.status(404).json({ error: 'Menu item not found' });
    }
    console.error('Delete menu item error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

