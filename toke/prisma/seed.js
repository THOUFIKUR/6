const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');

  // Create default admin user (password: admin123)
  const hashedPassword = await bcrypt.hash('admin123', 10);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@restaurant.com' },
    update: {},
    create: {
      email: 'admin@restaurant.com',
      username: 'admin',
      password: hashedPassword,
      role: 'admin',
    },
  });

  console.log('Created admin user:', admin.email);

  // Create default settings
  const settings = await prisma.settings.upsert({
    where: { id: 'singleton' },
    update: {},
    create: {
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

  console.log('Created default settings');

  // Create sample menu items
  const sampleItems = [
    {
      name: 'Idli',
      price: 30,
      category: 'Breakfast',
      stockAvailable: 50,
    },
    {
      name: 'Dosa',
      price: 40,
      category: 'Breakfast',
      stockAvailable: 40,
    },
    {
      name: 'Biryani',
      price: 120,
      category: 'Lunch',
      stockAvailable: 30,
    },
    {
      name: 'Fried Rice',
      price: 80,
      category: 'Lunch',
      stockAvailable: 25,
    },
    {
      name: 'Samosa',
      price: 15,
      category: 'Snacks',
      stockAvailable: 60,
    },
    {
      name: 'Pakora',
      price: 20,
      category: 'Snacks',
      stockAvailable: 50,
    },
  ];

  // Create sample menu items
  for (const item of sampleItems) {
    try {
      await prisma.menuItem.create({
        data: item,
      });
    } catch (error) {
      // Item might already exist, skip
      console.log(`Skipping duplicate item: ${item.name}`);
    }
  }

  console.log('Created sample menu items');

  console.log('Seeding completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

