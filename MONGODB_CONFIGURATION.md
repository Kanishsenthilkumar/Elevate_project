# MongoDB Configuration Summary

## Overview
All three folders (`backend`, `frontend`, and `admin`) are now configured to use the same MongoDB Atlas database.

---

## MongoDB Atlas Connection Details

**Database:** MongoDB Atlas Cloud  
**Connection String:** `mongodb+srv://admin:admin123@lux3-cluster.8fa9uu7.mongodb.net/luxeDB?retryWrites=true&w=majority`  
**Database Name:** `luxeDB`  
**Cluster:** `lux3-cluster.8fa9uu7.mongodb.net`

---

## Folder Configuration

### 1. Backend (Port: 5001)
**Location:** `/Users/kanish/Downloads/elevate project/backend`  
**Purpose:** Main API server with MongoDB connection  
**Status:** ✅ Already configured with MongoDB Atlas

**Configuration (.env):**
```env
MONGO_URI=mongodb+srv://admin:admin123@lux3-cluster.8fa9uu7.mongodb.net/luxeDB?retryWrites=true&w=majority
JWT_SECRET=yourSuperSecretKeyForJWT123!
PORT=5001
NODE_ENV=development
```

**API Endpoints:** `http://localhost:5001/api`

**To Run:**
```bash
cd backend
npm install
npm run dev
```

---

### 2. Admin Panel (Port: 5002)
**Location:** `/Users/kanish/Downloads/elevate project/admin`  
**Purpose:** Admin dashboard for managing products, orders, customers  
**Status:** ✅ Updated to use MongoDB Atlas

**Configuration (.env):**
```env
# API Configuration
VITE_API_BASE_URL=http://localhost:5002/api

# MongoDB Configuration (MongoDB Atlas - shared with backend)
MONGODB_URI=mongodb+srv://admin:admin123@lux3-cluster.8fa9uu7.mongodb.net/luxeDB?retryWrites=true&w=majority

# JWT Configuration (shared with backend)
JWT_SECRET=yourSuperSecretKeyForJWT123!
JWT_EXPIRES_IN=7d

# Server Configuration
PORT=5002
NODE_ENV=development
FRONTEND_URL=http://localhost:5174
```

**Frontend URL:** `http://localhost:5174`  
**API URL:** `http://localhost:5002/api`

**To Run:**
```bash
cd admin
npm install
npm run dev
```

---

### 3. Frontend (Customer Store)
**Location:** `/Users/kanish/Downloads/elevate project/frontend`  
**Purpose:** Customer-facing e-commerce store  
**Status:** ✅ Updated to use Backend API (which uses MongoDB Atlas)

**Configuration (.env):**
```env
# Backend API Configuration (MongoDB Atlas via Express)
VITE_API_BASE_URL=http://localhost:5001/api

# Old Supabase config (replaced with MongoDB)
# VITE_SUPABASE_URL=...
# VITE_SUPABASE_ANON_KEY=...
```

**Frontend URL:** `http://localhost:5173` (default Vite port)  
**API URL:** `http://localhost:5001/api` (uses backend)

**To Run:**
```bash
cd frontend
npm install
npm run dev
```

---

## Port Configuration Summary

| Folder   | Type          | Port | URL                          |
|----------|---------------|------|------------------------------|
| Backend  | API Server    | 5001 | http://localhost:5001/api    |
| Admin    | Admin Panel   | 5174 | http://localhost:5174        |
| Admin    | Admin API     | 5002 | http://localhost:5002/api    |
| Frontend | Customer Site | 5173 | http://localhost:5173        |

---

## Database Structure

All folders share the same MongoDB database (`luxeDB`) with the following collections:

- **users** - Customer accounts
- **adminusers** - Admin panel users
- **products** - Product catalog
- **categories** - Product categories
- **orders** - Customer orders
- **orderitems** - Order line items
- **cartitems** - Shopping cart items
- **customers** - Customer information
- **discountcodes** - Promotional codes (admin only)

---

## How to Start All Services

### Option 1: Start Everything Separately

**Terminal 1 - Backend:**
```bash
cd "/Users/kanish/Downloads/elevate project/backend"
npm run dev
```

**Terminal 2 - Admin Panel:**
```bash
cd "/Users/kanish/Downloads/elevate project/admin"
npm run dev
```

**Terminal 3 - Frontend (Customer Store):**
```bash
cd "/Users/kanish/Downloads/elevate project/frontend"
npm run dev
```

### Option 2: Create a Startup Script

Create a file `start-all.sh` in the project root:

```bash
#!/bin/bash

# Start backend
cd backend && npm run dev &

# Start admin
cd ../admin && npm run dev &

# Start frontend
cd ../frontend && npm run dev &

wait
```

Then run:
```bash
chmod +x start-all.sh
./start-all.sh
```

---

## Migration Changes

### Frontend Changes
1. ✅ Removed Supabase dependencies
2. ✅ Created new API client (`src/lib/api.ts`)
3. ✅ Created MongoDB type definitions (`src/lib/types.ts`)
4. ✅ Updated `.env` to point to backend API

**Note:** You'll need to update the following files to use the new API:
- `src/contexts/AuthContext.tsx` - Replace Supabase auth with API calls
- `src/components/CheckoutModal.tsx` - Use new orders API
- `src/components/ProfileModal.tsx` - Use new profile API
- Any other files that import from `lib/supabase.ts`

### Admin Panel Changes
1. ✅ Updated MongoDB URI to use Atlas
2. ✅ Changed ports to avoid conflicts
3. ✅ Synchronized JWT secret with backend
4. ✅ Already using MongoDB (was local, now Atlas)

### Backend
1. ✅ Already configured with MongoDB Atlas
2. ✅ No changes needed

---

## Security Notes

⚠️ **IMPORTANT:** The current configuration uses hardcoded credentials for development:

- MongoDB User: `admin`
- MongoDB Password: `admin123`
- JWT Secret: `yourSuperSecretKeyForJWT123!`

**For production:**
1. Change MongoDB credentials in Atlas
2. Use strong, unique JWT secrets for each environment
3. Use environment-specific `.env` files
4. Never commit `.env` files to git
5. Use secrets management (AWS Secrets Manager, Azure Key Vault, etc.)

---

## Testing the Connection

### Test Backend Connection:
```bash
curl http://localhost:5001/api/health
```

Expected response:
```json
{
  "message": "🚀 Luxe Admin Backend is running!",
  "timestamp": "2025-10-25T..."
}
```

### Test Admin Panel:
1. Visit http://localhost:5174
2. Login with admin credentials (from seed data)

### Test Frontend:
1. Visit http://localhost:5173
2. Browse products (data from MongoDB)

---

## Troubleshooting

### MongoDB Connection Issues
**Error:** "MongooseServerSelectionError: Could not connect to any servers"

**Solutions:**
1. Check your internet connection (Atlas is cloud-based)
2. Verify IP whitelist in MongoDB Atlas (allow 0.0.0.0/0 for development)
3. Check credentials in `.env` files
4. Verify cluster name and database name

### Port Already in Use
**Error:** "EADDRINUSE: address already in use"

**Solution:**
```bash
# Find process using the port
lsof -ti:5001 | xargs kill -9  # For backend
lsof -ti:5002 | xargs kill -9  # For admin API
lsof -ti:5173 | xargs kill -9  # For frontend
lsof -ti:5174 | xargs kill -9  # For admin frontend
```

### Authentication Issues
Make sure all services use the same JWT secret and MongoDB database.

---

## Next Steps

1. **Update Frontend Components** - Replace Supabase calls with new API client
2. **Seed Database** - Run seed scripts to populate initial data
3. **Test All Endpoints** - Verify CRUD operations work across all services
4. **Update Backend Routes** - Add missing routes for cart, orders, etc.
5. **Deploy** - Once tested, deploy to production with proper environment variables

---

## Quick Reference

**MongoDB Atlas Dashboard:** https://cloud.mongodb.com/  
**Cluster:** lux3-cluster  
**Database:** luxeDB  

**Local Development URLs:**
- Backend API: http://localhost:5001/api
- Admin Panel: http://localhost:5174
- Customer Store: http://localhost:5173

---

**Configuration Date:** October 25, 2025  
**Status:** ✅ All folders configured to use MongoDB Atlas
