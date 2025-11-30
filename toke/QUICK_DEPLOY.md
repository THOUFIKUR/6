# Quick Deployment Guide 🚀

## TL;DR - Fastest Way to Deploy

**Use Railway (all-in-one hosting) - Easiest for beginners**

## Step-by-Step: Deploy in 10 Minutes

### Prerequisites
- ✅ Your code pushed to GitHub
- ✅ GitHub account

### Option A: Railway (Recommended - Easiest) ⭐

1. **Go to Railway**: https://railway.app
   - Sign up with GitHub

2. **Deploy Database**:
   - Click "New Project" → "Provision PostgreSQL"
   - Wait for it to create
   - Click on PostgreSQL service → Variables tab
   - Copy the `DATABASE_URL`

3. **Deploy Backend**:
   - In Railway project, click "New" → "GitHub Repo"
   - Select your repository
   - **Important**: Set "Root Directory" to `backend`
   - Add Environment Variables:
     ```
     DATABASE_URL = <paste from step 2>
     JWT_SECRET = <generate random string>
     NODE_ENV = production
     PORT = $PORT
     ```
   - Click "Deploy"
   - Wait for deployment → Click on service → "Settings" → "Generate Domain"
   - Copy the backend URL (e.g., `https://backend-production-xxxx.up.railway.app`)

4. **Deploy Frontend**:
   - In Railway project, click "New" → "GitHub Repo"
   - Select same repository
   - **Important**: Set "Root Directory" to `frontend`
   - Add Environment Variable:
     ```
     NEXT_PUBLIC_API_URL = <paste backend URL from step 3>
     ```
   - Click "Deploy"
   - Wait for deployment → Generate domain
   - Copy frontend URL

5. **Update Backend CORS**:
   - Go to backend service → Variables
   - Add: `FRONTEND_URL = <your frontend URL>`
   - Redeploy backend (click "Redeploy")

6. **Setup Database**:
   - In your local terminal:
     ```bash
     cd prisma
     # Update or set DATABASE_URL environment variable to Railway database URL
     export DATABASE_URL="your-railway-database-url"
     npx prisma db push
     node seed.js
     ```

7. **Done!** 🎉
   - Visit your frontend URL
   - Login: `admin@restaurant.com` / password: `admin123`

---

### Option B: Vercel + Render (Best for Production)

#### Frontend (Vercel - Free):
1. Go to https://vercel.com → Sign up with GitHub
2. "Add New Project" → Import your repo
3. Settings:
   - Framework: Next.js
   - Root Directory: `frontend`
   - Environment Variable: `NEXT_PUBLIC_API_URL` = (will add after backend)
4. Deploy (wait for backend URL first)

#### Backend (Render - Free):
1. Go to https://render.com → Sign up
2. "New +" → "Web Service"
3. Connect GitHub → Select repo
4. Settings:
   - Name: `restaurant-backend`
   - Root Directory: `backend`
   - Build: `npm install`
   - Start: `node server.js`
   - Environment:
     ```
     DATABASE_URL = <get from Supabase or Render PostgreSQL>
     JWT_SECRET = <random string>
     NODE_ENV = production
     FRONTEND_URL = https://your-vercel-url.vercel.app
     ```
5. Deploy → Copy backend URL

#### Database (Supabase - Free PostgreSQL):
1. Go to https://supabase.com → Create project
2. Settings → Database → Connection string
3. Copy "Connection string" → Use as `DATABASE_URL`

#### Update Frontend:
- Go back to Vercel project → Settings → Environment Variables
- Add: `NEXT_PUBLIC_API_URL` = `https://your-backend.onrender.com`
- Redeploy

---

## What to Do BEFORE Deployment

### 1. Test Locally ✅
```bash
# Make sure everything works first!
cd backend && npm install && npm run dev
cd frontend && npm install && npm run dev
```

### 2. Push to GitHub ✅
```bash
git add .
git commit -m "Ready for deployment"
git push
```

### 3. Generate Secrets ✅
- **JWT_SECRET**: Use a random string generator or:
  ```bash
  openssl rand -base64 32
  ```

---

## After Deployment Checklist

- [ ] Test admin login works
- [ ] Test creating menu items
- [ ] Test customer ordering
- [ ] Test payment flow
- [ ] Check receipt printing
- [ ] Verify stock reduction works

---

## Quick Troubleshooting

**"CORS Error"**: 
- Add `FRONTEND_URL` in backend environment variables

**"Cannot connect to database"**: 
- Check DATABASE_URL format
- Add `?sslmode=require` if needed

**"Frontend can't reach backend"**: 
- Check `NEXT_PUBLIC_API_URL` is set
- Verify backend is deployed and running
- Check backend logs for errors

---

## My Recommendation

**Start with Railway** - It's the easiest:
- ✅ Free tier available
- ✅ Hosts everything in one place
- ✅ Simple GitHub integration
- ✅ Automatic HTTPS
- ✅ Easy to understand

**Then migrate to Vercel + Render** if you need:
- Better Next.js optimization (Vercel)
- More control over infrastructure
- Better scaling options

---

## Need Help?

Check `DEPLOYMENT.md` for detailed instructions and troubleshooting.

**Good luck! Your app will be live soon! 🎉**

