# Quick Start Guide - MongoDB Admin Panel

## Prerequisites
- Node.js (v16 or higher)
- MongoDB installed and running locally
- npm or yarn package manager

## Setup Instructions

### 1. Start MongoDB

**macOS (with Homebrew):**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

**Windows:**
```bash
net start MongoDB
```

**Or start manually:**
```bash
mongod --config /usr/local/etc/mongod.conf
```

### 2. Install Dependencies
```bash
cd "project 17"
npm install
```

### 3. Environment Configuration
The `.env` file is already configured for local development. Default settings:
- MongoDB URI: `mongodb://localhost:27017/luxe-admin`
- API URL: `http://localhost:5000/api`
- Frontend: `http://localhost:5173`

### 4. Seed Database (First Time Only)
Create initial admin user and sample data:
```bash
npm run seed
```

**Default Admin Credentials:**
- Email: `admin@luxe.com`
- Password: `admin123`

### 5. Start the Application
```bash
npm run dev
```

This command starts both:
- **Backend API** on http://localhost:5000
- **Frontend** on http://localhost:5173

### 6. Access the Admin Panel
Open your browser and navigate to:
```
http://localhost:5173
```

Login with the default admin credentials.

## Available Scripts

- `npm run dev` - Start both frontend and backend in development mode
- `npm run dev:client` - Start only the frontend (Vite)
- `npm run dev:server` - Start only the backend (Node.js with nodemon)
- `npm run build` - Build frontend for production
- `npm run typecheck` - Run TypeScript type checking
- `npm run lint` - Run ESLint
- `npm run seed` - Seed the database with initial data

## Common Issues

### MongoDB Connection Error
**Error:** `MongooseServerSelectionError: connect ECONNREFUSED`

**Solution:**
- Ensure MongoDB is running: `brew services list` (macOS) or `sudo systemctl status mongod` (Linux)
- Start MongoDB if it's not running
- Check if MongoDB is listening on the correct port (default: 27017)

### Port Already in Use
**Error:** `EADDRINUSE: address already in use :::5000`

**Solution:**
- Change the `PORT` in `.env` file
- Or kill the process using port 5000:
  ```bash
  lsof -ti:5000 | xargs kill -9
  ```

### Authentication Issues
**Error:** Cannot login or "Invalid credentials"

**Solution:**
- Run the seed script again: `npm run seed`
- Check the database has the admin user:
  ```bash
  mongosh luxe-admin
  db.adminusers.find()
  ```

## Project Structure

```
project 17/
├── server/              # Backend (Express + MongoDB)
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API routes
│   ├── middleware/     # Authentication middleware
│   └── index.ts        # Server entry point
├── src/                # Frontend (React + TypeScript)
│   ├── components/     # React components
│   ├── contexts/       # React contexts (Auth, Theme)
│   ├── lib/           # Utilities and API client
│   ├── pages/         # Page components
│   └── main.tsx       # Frontend entry point
├── .env               # Environment variables
└── package.json       # Dependencies and scripts
```

## Features

✅ **Dashboard** - View sales metrics, revenue, and recent orders
✅ **Products** - Manage product inventory with categories
✅ **Orders** - Track and update order status
✅ **Customers** - Manage customer database
✅ **Discounts** - Create and manage discount codes
✅ **Analytics** - View business performance metrics
✅ **Settings** - Configure store settings
✅ **Dark Mode** - Toggle between light and dark themes
✅ **Authentication** - Secure JWT-based authentication
✅ **Role-Based Access** - Admin, Manager, and Staff roles

## Next Steps

1. **Customize Branding** - Update store name and logo in Settings
2. **Add Real Data** - Start adding your products and customers
3. **Configure Payment** - Set up payment gateway (if needed)
4. **Deploy** - Deploy to production (Vercel, Heroku, DigitalOcean, etc.)
5. **Security** - Change JWT secret and admin password in production

## Support

For issues or questions, check:
- `MIGRATION_SUMMARY.md` - Detailed migration notes
- MongoDB logs: `/usr/local/var/log/mongodb/mongo.log` (macOS)
- Application logs in the terminal where you ran `npm run dev`

---

**Happy Building! 🚀**
