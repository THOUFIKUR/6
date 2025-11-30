# Restaurant Management System

A full-stack restaurant POS (Point of Sale) system built with Next.js, Express, PostgreSQL, and Prisma.

## Features

### Customer Features
- Browse menu by categories (Breakfast, Lunch, Snacks)
- Add items to cart
- Add custom items (₹0-₹150)
- View cart with bill summary
- Payment via UPI (QR code display)
- Print receipts with dynamic styling
- Stock availability checking

### Admin Features
- Admin login with email/username + password
- Menu CRUD (Create, Read, Update, Delete)
- Stock management panel
- Settings customization (theme colors, fonts, logo, UPI ID, QR code)
- Transaction history
- Monthly sales report with print functionality
- Automatic stock reduction on payment

## Tech Stack

- **Frontend**: Next.js 14 (React) with TypeScript, Tailwind CSS
- **Backend**: Node.js + Express
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: JWT tokens
- **State Management**: React Context API

## Project Structure

```
/
├── frontend/          # Next.js application
│   ├── app/          # App Router pages
│   ├── components/   # React components
│   ├── context/      # Context providers
│   └── lib/          # Utilities
├── backend/          # Express API
│   ├── routes/       # API routes
│   ├── controllers/  # Route handlers
│   ├── middleware/   # Auth middleware
│   └── server.js     # Express server
└── prisma/           # Database schema & migrations
    ├── schema.prisma
    └── seed.js
```

## Setup Instructions

### Prerequisites

- Node.js 18+ installed
- PostgreSQL database installed and running
- npm or yarn package manager

### 1. Install Dependencies

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2. Database Setup

1. Create a PostgreSQL database:
```sql
CREATE DATABASE restaurant_db;
```

2. Set up environment variables. Create `backend/.env`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/restaurant_db?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

3. Generate Prisma Client and run migrations:
```bash
cd prisma
npx prisma generate
npx prisma db push
```

4. Seed the database (creates admin user and sample menu items):
```bash
node seed.js
```

Default admin credentials:
- Email: `admin@restaurant.com`
- Username: `admin`
- Password: `admin123`

### 3. Frontend Environment

Create `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 4. Run the Application

#### Option 1: Run both servers separately

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

#### Option 2: Run both from root (requires concurrently)

```bash
npm run dev
```

### 5. Access the Application

- Customer view: http://localhost:3000
- Admin login: http://localhost:3000/login
- Backend API: http://localhost:5000

## API Endpoints

### Public Endpoints
- `GET /api/menu` - Get all menu items
- `GET /api/menu?category=Breakfast` - Filter by category
- `POST /api/transactions` - Create transaction
- `PUT /api/transactions/:id/pay` - Mark transaction as paid
- `GET /api/settings` - Get app settings

### Admin Endpoints (Protected)
- `POST /api/auth/login` - Admin login
- `POST /api/menu` - Create menu item
- `PUT /api/menu/:id` - Update menu item
- `DELETE /api/menu/:id` - Delete menu item
- `GET /api/stock` - Get stock items
- `POST /api/stock` - Create/update stock item
- `GET /api/transactions` - Get all transactions
- `GET /api/transactions/monthly/sales` - Get monthly sales
- `PUT /api/settings` - Update settings

## Key Features Implementation

### Stock Reduction Automation
When a transaction is marked as paid:
1. Stock is automatically reduced for each menu item
2. StockItem logs are created/updated
3. MenuItem.stockAvailable is updated

### Dynamic Theming
- Theme settings stored in database (Settings model)
- Applied globally via CSS variables
- Live preview in admin settings page
- Logo, colors, fonts all customizable

### Custom Items
- Customers can add custom items to cart
- Price range: ₹0 - ₹150
- No stock reduction for custom items
- Saved in transaction.items with `custom: true` flag

## Database Schema

- **User**: Admin and customer users
- **MenuItem**: Menu items with categories, prices, stock
- **Transaction**: Orders with items, totals, payment status
- **StockItem**: Inventory tracking
- **Settings**: Singleton model for app-wide settings

## Deployment

### Quick Start (Recommended)

For fastest deployment, use **Railway** which can host everything:

1. See **[QUICK_DEPLOY.md](./QUICK_DEPLOY.md)** for step-by-step instructions
2. Or see **[DEPLOYMENT.md](./DEPLOYMENT.md)** for detailed deployment guide

### Deployment Options

**Option 1: Railway (All-in-One)** ⭐ Recommended
- Hosts frontend, backend, and database
- Free tier available
- Easy GitHub integration
- See `QUICK_DEPLOY.md`

**Option 2: Vercel + Render**
- Frontend: Vercel (free)
- Backend: Render (free tier)
- Database: Supabase or Neon (free)
- See `DEPLOYMENT.md` for details

**Option 3: Netlify + Render**
- Frontend: Netlify (Note: Vercel is better for Next.js)
- Backend: Render
- Database: Supabase

### Pre-Deployment Checklist

Before deploying to production:

- [ ] Test everything locally first
- [ ] Push code to GitHub
- [ ] Generate strong `JWT_SECRET` (use `openssl rand -base64 32`)
- [ ] Update environment variables for production
- [ ] Set up PostgreSQL database (hosted)
- [ ] Run database migrations: `npx prisma db push`
- [ ] Seed database: `node prisma/seed.js`

### Environment Variables

**Backend (Production):**
```env
DATABASE_URL="postgresql://..."
JWT_SECRET="your-strong-secret-here"
PORT=5000
NODE_ENV=production
FRONTEND_URL="https://your-frontend-domain.com"
```

**Frontend (Production):**
```env
NEXT_PUBLIC_API_URL="https://your-backend-domain.com"
```

For detailed deployment instructions, see:
- **[QUICK_DEPLOY.md](./QUICK_DEPLOY.md)** - Fast deployment guide
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Complete deployment documentation

## License

This project is provided as-is for educational and commercial use.

