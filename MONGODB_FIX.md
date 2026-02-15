# 🔧 MongoDB Connection Fix Guide

## Current Issue
Backend is running but getting **500 Internal Server Error** because MongoDB isn't connecting.

## Current Configuration
Your `.env` file has:
```
MONGODB_URI=mongodb+srv://admin:admin@cluster0.1feu7fg.mongodb.net/?appName=Cluster0
```

## ✅ Fix Steps

### Step 1: Complete the MongoDB URI
Your connection string is missing the **database name**. Update it to:

```env
MONGODB_URI=mongodb+srv://admin:admin@cluster0.1feu7fg.mongodb.net/voting-system?retryWrites=true&w=majority&appName=Cluster0
```

**Changes:**
- Added `/voting-system` (database name) before the `?`
- Added `retryWrites=true&w=majority` parameters

### Step 2: Verify MongoDB Atlas Setup

1. **Go to MongoDB Atlas**: https://cloud.mongodb.com/
2. **Check your cluster is active** (not paused)
3. **Verify Network Access**:
   - Go to: Security → Network Access
   - Make sure **0.0.0.0/0** is allowed (for development)
   - Or add your current IP address

4. **Verify Database User**:
   - Go to: Security → Database Access
   - Make sure user `admin` exists
   - Verify the password is correct (`admin` in your case)

### Step 3: Update .env File

Replace line 2 in your `.env` file:

**OLD:**
```env
MONGODB_URI=mongodb+srv://admin:admin@cluster0.1feu7fg.mongodb.net/?appName=Cluster0
```

**NEW:**
```env
MONGODB_URI=mongodb+srv://admin:admin@cluster0.1feu7fg.mongodb.net/voting-system?retryWrites=true&w=majority&appName=Cluster0
```

### Step 4: Restart Backend

The backend should auto-restart with nodemon. If not, stop it (Ctrl+C) and run:
```bash
cd backend
npm run dev
```

### Step 5: Verify Connection

You should see in the terminal:
```
🚀 Server running on port 5000
📊 Environment: development
⛓  Blockchain Voting System API
MongoDB Connected: cluster0.1feu7fg.mongodb.net
```

### Step 6: Test in Browser

Refresh your browser at `http://localhost:5174/` - the admin dashboard should load without errors!

## 🆘 Alternative: Use Local MongoDB

If MongoDB Atlas doesn't work, install MongoDB locally:

1. Download: https://www.mongodb.com/try/download/community
2. Install and start MongoDB
3. Update `.env`:
```env
MONGODB_URI=mongodb://127.0.0.1:27017/voting-system
```

## 🧪 Quick Test

Once connected, run the seed script to create the admin account:
```bash
cd backend
npm run seed
```

This will create:
- **Email:** admin@voting.com
- **Password:** admin123

Then login and test the application!
