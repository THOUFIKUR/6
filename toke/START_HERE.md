# 🚀 Quick Start Guide

Follow these steps to run your restaurant management app locally:

## Prerequisites Checklist

Before starting, make sure you have:
- ✅ Node.js 18+ installed (`node --version`)
- ✅ PostgreSQL installed and running
- ✅ A PostgreSQL database created

## Step-by-Step Setup

### Step 1: Install Dependencies

**Backend:**
```bash
cd backend
npm install
```

**Frontend:**
```bash
cd frontend
npm install
```

**Prisma (Database):**
```bash
cd prisma
npm install
```

### Step 2: Create PostgreSQL Database

Open PostgreSQL (pgAdmin or command line) and create a database:

```sql
CREATE DATABASE restaurant_db;
```

### Step 3: Set Up Environment Variables

**Backend** - Create `backend/.env` file:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/restaurant_db?schema=public"
JWT_SECRET="your-super-secret-jwt-key-change-this"
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

**Frontend** - Create `frontend/.env.local` file:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### Step 4: Set Up Database Schema

```bash
cd prisma
npx prisma generate
npx prisma db push
node seed.js
```

This will:
- Generate Prisma client
- Create database tables
- Create admin user (email: `admin@restaurant.com`, password: `admin123`)

### Step 5: Start Development Servers

You need **TWO terminal windows**:

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```
Backend will run on: http://localhost:5000

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```
Frontend will run on: http://localhost:3000

### Step 6: Access the Application

- **Customer View**: http://localhost:3000
- **Admin Login**: http://localhost:3000/login
  - Email: `admin@restaurant.com` OR Username: `admin`
  - Password: `admin123`

## Troubleshooting

### "Module not found" errors
→ Run `npm install` in the directory with the error

### "Cannot connect to database"
→ Check PostgreSQL is running
→ Verify DATABASE_URL in `backend/.env` is correct

### "Port already in use"
→ Kill the process using port 5000 or 3000
→ Or change PORT in backend/.env

### Prisma errors
→ Make sure PostgreSQL is running
→ Check DATABASE_URL format
→ Run `npx prisma generate` again

## Quick Commands Reference

```bash
# Install all dependencies
cd backend && npm install
cd ../frontend && npm install
cd ../prisma && npm install

# Setup database
cd prisma
npx prisma generate
npx prisma db push
node seed.js

# Run backend (Terminal 1)
cd backend
npm run dev

# Run frontend (Terminal 2)
cd frontend
npm run dev
```

## Next Steps

Once everything is running:
1. ✅ Test admin login
2. ✅ Create menu items in admin dashboard
3. ✅ Test customer ordering flow
4. ✅ Test payment processing
5. ✅ Check receipt printing

Then you can deploy! See `QUICK_DEPLOY.md` for deployment instructions.

---

**Need help?** Check the error messages and verify all prerequisites are installed!

