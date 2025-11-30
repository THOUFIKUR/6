# Quick Setup Guide

## Prerequisites
- Node.js 18+ 
- PostgreSQL installed and running

## Step-by-Step Setup

### 1. Database Setup

Create PostgreSQL database:
```bash
psql -U postgres
CREATE DATABASE restaurant_db;
\q
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create `backend/.env`:
```env
DATABASE_URL="postgresql://username:password@localhost:5432/restaurant_db?schema=public"
JWT_SECRET="change-this-to-a-random-secret"
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### 3. Database Migration & Seeding

```bash
cd ../prisma
npm install
npx prisma generate
npx prisma db push
node seed.js
```

### 4. Frontend Setup

```bash
cd ../frontend
npm install
```

Create `frontend/.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

### 5. Run Application

**Terminal 1:**
```bash
cd backend
npm run dev
```

**Terminal 2:**
```bash
cd frontend
npm run dev
```

### 6. Access

- Customer: http://localhost:3000
- Admin: http://localhost:3000/login
  - Email: `admin@restaurant.com` OR Username: `admin`
  - Password: `admin123`

## Troubleshooting

- **Database connection error**: Check PostgreSQL is running and DATABASE_URL is correct
- **Port already in use**: Change PORT in backend/.env or kill process on port 5000/3000
- **Prisma errors**: Run `npx prisma generate` again
- **CORS errors**: Check FRONTEND_URL matches your frontend URL

