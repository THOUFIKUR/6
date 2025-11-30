# Deployment Guide

This guide walks you through deploying the full-stack restaurant management application.

## Architecture Overview

Your application has 3 components that need hosting:
1. **Frontend** (Next.js) - Customer and admin UI
2. **Backend** (Express API) - REST API server
3. **Database** (PostgreSQL) - Data storage

## Pre-Deployment Checklist

### 1. Test Locally First ✅

Before deploying, make sure everything works locally:

```bash
# Terminal 1: Start database (if using local PostgreSQL)
# Terminal 2: Start backend
cd backend
npm install
# Create backend/.env with your database URL
npm run dev

# Terminal 3: Start frontend
cd frontend
npm install
# Create frontend/.env.local with NEXT_PUBLIC_API_URL=http://localhost:5000
npm run dev
```

Test all features:
- ✅ Admin login
- ✅ Add/edit menu items
- ✅ Customer ordering
- ✅ Payment flow
- ✅ Receipt printing

### 2. Update Production Settings

Before deploying, update these for production:

**backend/.env (Production):**
```env
DATABASE_URL="your-production-database-url"
JWT_SECRET="use-a-strong-random-secret-here"
PORT=5000
NODE_ENV=production
FRONTEND_URL="https://your-frontend-domain.com"
```

**frontend/.env.local (Production):**
```env
NEXT_PUBLIC_API_URL="https://your-backend-api-domain.com"
```

## Deployment Option 1: Vercel + Railway (Recommended)

### Step 1: Deploy Database (Railway)

1. Go to [Railway.app](https://railway.app)
2. Sign up/login
3. Click "New Project" → "Provision PostgreSQL"
4. Copy the database connection string (DATABASE_URL)
5. Run migrations:
   ```bash
   # Update prisma/.env with Railway DATABASE_URL
   cd prisma
   npx prisma db push
   node seed.js
   ```

### Step 2: Deploy Backend (Railway)

1. In Railway, click "New" → "GitHub Repo"
2. Connect your repository
3. Select the repository
4. Set root directory to `backend`
5. Add environment variables:
   ```
   DATABASE_URL=your-railway-db-url
   JWT_SECRET=your-strong-secret
   PORT=5000
   NODE_ENV=production
   FRONTEND_URL=https://your-frontend.vercel.app
   ```
6. Deploy
7. Copy the backend URL (e.g., `https://your-app.up.railway.app`)

### Step 3: Deploy Frontend (Vercel)

1. Go to [Vercel.com](https://vercel.com)
2. Sign up/login with GitHub
3. Click "Add New" → "Project"
4. Import your repository
5. Configure:
   - **Framework Preset**: Next.js
   - **Root Directory**: `frontend`
   - **Environment Variables**:
     ```
     NEXT_PUBLIC_API_URL=https://your-backend.railway.app
     ```
6. Deploy
7. Update backend `FRONTEND_URL` with your Vercel URL

## Deployment Option 2: All-in-One (Railway - Easiest)

Railway can host everything together:

1. **Create Railway Account**: [railway.app](https://railway.app)

2. **Create PostgreSQL Service**:
   - New Project → Provision PostgreSQL
   - Copy DATABASE_URL

3. **Deploy Backend**:
   - New → GitHub Repo → Select repo
   - Set root directory: `backend`
   - Add environment variables:
     ```
     DATABASE_URL=<from-postgres-service>
     JWT_SECRET=<generate-strong-secret>
     PORT=$PORT (Railway auto-provides)
     NODE_ENV=production
     ```
   - Generate domain → Copy backend URL

4. **Deploy Frontend**:
   - New → GitHub Repo → Select repo
   - Set root directory: `frontend`
   - Build command: `npm run build`
   - Start command: `npm start`
   - Add environment variable:
     ```
     NEXT_PUBLIC_API_URL=<your-backend-railway-url>
     ```
   - Generate domain

5. **Update CORS**:
   - Update backend `FRONTEND_URL` with frontend Railway URL
   - Redeploy backend

## Deployment Option 3: Netlify + Render

### Frontend (Netlify)

1. Go to [Netlify.com](https://netlify.com)
2. "Add new site" → "Import an existing project"
3. Connect GitHub repository
4. Build settings:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `frontend/.next`
   - **Environment variables**:
     ```
     NEXT_PUBLIC_API_URL=https://your-backend.onrender.com
     ```
5. Deploy

**Note**: Netlify works best with Vercel for Next.js. For Next.js, Vercel is recommended.

### Backend (Render)

1. Go to [Render.com](https://render.com)
2. "New" → "Web Service"
3. Connect GitHub repository
4. Settings:
   - **Name**: restaurant-backend
   - **Root Directory**: `backend`
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `node server.js`
   - **Environment Variables**:
     ```
     DATABASE_URL=<your-postgres-url>
     JWT_SECRET=<strong-secret>
     NODE_ENV=production
     FRONTEND_URL=https://your-frontend.netlify.app
     ```
5. Create Web Service

### Database (Supabase - Free PostgreSQL)

1. Go to [Supabase.com](https://supabase.com)
2. Create new project
3. Go to Settings → Database
4. Copy connection string
5. Update format: `postgresql://postgres:[PASSWORD]@[HOST]:5432/postgres`
6. Use this in backend DATABASE_URL

## Post-Deployment Steps

### 1. Run Database Migrations

After setting up database:
```bash
cd prisma
# Update schema.prisma DATABASE_URL or set it in environment
npx prisma db push
node seed.js
```

### 2. Test Your Deployment

- ✅ Visit frontend URL
- ✅ Login to admin panel
- ✅ Create a menu item
- ✅ Test customer ordering flow
- ✅ Check payment processing

### 3. Set Up Custom Domains (Optional)

Both Vercel and Railway support custom domains:
- Add domain in platform settings
- Update DNS records as instructed
- Update CORS settings with new domain

## Environment Variables Summary

### Backend (.env)
```
DATABASE_URL=postgresql://...
JWT_SECRET=generate-with-openssl-rand-base64-32
PORT=5000
NODE_ENV=production
FRONTEND_URL=https://your-frontend-domain.com
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=https://your-backend-domain.com
```

## Troubleshooting Deployment

### Backend Issues

**CORS errors:**
- Ensure `FRONTEND_URL` in backend matches your frontend domain exactly
- Check that CORS middleware allows your frontend origin

**Database connection:**
- Verify DATABASE_URL is correct
- Check if database allows connections from your hosting IP
- Some services require SSL: add `?sslmode=require` to DATABASE_URL

### Frontend Issues

**API not connecting:**
- Verify `NEXT_PUBLIC_API_URL` is set correctly
- Check that backend is accessible from browser
- Ensure backend CORS allows frontend origin

**Build errors:**
- Check Node.js version (should be 18+)
- Verify all dependencies are in package.json
- Check build logs for specific errors

### Database Issues

**Migration errors:**
- Run `npx prisma generate` before migrations
- Check DATABASE_URL format
- Verify database permissions

## Recommended: Start with Railway (All-in-One)

**Easiest path for beginners:**

1. Railway can host frontend, backend, and database
2. Simple GitHub integration
3. Free tier available
4. Automatic HTTPS
5. Easy environment variable management

**Steps:**
1. Push code to GitHub
2. Create Railway account
3. Deploy PostgreSQL → Copy URL
4. Deploy Backend → Add DATABASE_URL → Copy backend URL
5. Deploy Frontend → Add NEXT_PUBLIC_API_URL → Copy frontend URL
6. Update backend FRONTEND_URL → Redeploy
7. Done! 🎉

## Security Checklist

Before going live:
- [ ] Change default admin password
- [ ] Use strong JWT_SECRET (generate with `openssl rand -base64 32`)
- [ ] Enable HTTPS (automatic on Vercel/Railway)
- [ ] Set NODE_ENV=production
- [ ] Review CORS settings
- [ ] Set up database backups
- [ ] Monitor error logs

## Cost Estimation

**Free Tier Options:**
- Railway: $5 free credit/month (usually enough for small apps)
- Vercel: Free tier for personal projects
- Render: Free tier available (sleeps after inactivity)
- Supabase: Free tier with PostgreSQL

**Paid (if needed):**
- Database: ~$5-10/month
- Backend: ~$7-20/month
- Frontend: Usually free for Next.js

Total: **~$0-30/month** depending on traffic

## Need Help?

Common issues:
1. **CORS errors**: Update FRONTEND_URL in backend
2. **Database connection**: Check connection string format
3. **Build fails**: Check Node version and dependencies
4. **Environment variables**: Must be set in hosting platform, not just locally

Good luck with your deployment! 🚀

