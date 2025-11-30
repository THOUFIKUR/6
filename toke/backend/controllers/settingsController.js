const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

exports.getSettings = async (req, res) => {
  try {
    let settings = await prisma.settings.findUnique({
      where: { id: 'singleton' },
    });

    // Create default settings if they don't exist
    if (!settings) {
      settings = await prisma.settings.create({
        data: {
          id: 'singleton',
          fontFamily: 'Arial',
          fontSize: 16,
          themeColor: '#007bff',
          backgroundColor: '#ffffff',
          buttonColor: '#007bff',
          logoShape: 'square',
          logoPosition: 'left',
        },
      });
    }

    res.json(settings);
  } catch (error) {
    console.error('Get settings error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

exports.updateSettings = async (req, res) => {
  try {
    const {
      fontFamily,
      fontSize,
      themeColor,
      backgroundColor,
      buttonColor,
      logo,
      logoShape,
      logoPosition,
      upiId,
      paymentQR,
    } = req.body;

    const settings = await prisma.settings.upsert({
      where: { id: 'singleton' },
      update: {
        ...(fontFamily && { fontFamily }),
        ...(fontSize !== undefined && { fontSize: parseInt(fontSize) }),
        ...(themeColor && { themeColor }),
        ...(backgroundColor && { backgroundColor }),
        ...(buttonColor && { buttonColor }),
        ...(logo !== undefined && { logo }),
        ...(logoShape && { logoShape }),
        ...(logoPosition && { logoPosition }),
        ...(upiId !== undefined && { upiId }),
        ...(paymentQR !== undefined && { paymentQR }),
      },
      create: {
        id: 'singleton',
        fontFamily: fontFamily || 'Arial',
        fontSize: fontSize ? parseInt(fontSize) : 16,
        themeColor: themeColor || '#007bff',
        backgroundColor: backgroundColor || '#ffffff',
        buttonColor: buttonColor || '#007bff',
        logo: logo || null,
        logoShape: logoShape || 'square',
        logoPosition: logoPosition || 'left',
        upiId: upiId || null,
        paymentQR: paymentQR || null,
      },
    });

    res.json(settings);
  } catch (error) {
    console.error('Update settings error:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

