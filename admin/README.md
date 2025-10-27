# Luxe Admin Panel

A full-stack admin panel application built with React, TypeScript, Express.js, and MongoDB.

## Features

- **Authentication**: Custom JWT-based authentication system
- **Database**: MongoDB with Mongoose ODM
- **Admin Management**: User roles (admin, staff, manager)
- **Product Management**: Categories, products, inventory tracking
- **Order Management**: Order processing and status tracking
- **Customer Management**: Customer data and history
- **Discount Codes**: Promotional code management
- **Analytics Dashboard**: Business insights and metrics
- **Dark Mode**: Theme switching support

## Tech Stack

**Frontend:**
- React 18 with TypeScript
- Tailwind CSS for styling
- Lucide React for icons
- Vite for build tooling

**Backend:**
- Express.js with TypeScript
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- Rate limiting and security middleware

## Prerequisites

- Node.js (v16 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn package manager

## Installation

1. **Clone the repository and install dependencies:**
   ```bash
   npm install
   ```

2. **Set up MongoDB:**
   - **Local MongoDB:** Ensure MongoDB is running on `mongodb://localhost:27017`
   - **MongoDB Atlas:** Update the `MONGODB_URI` in `.env` with your connection string

3. **Environment Variables:**
   The `.env` file is already configured with default values:
   ```env
   # API Configuration
   VITE_API_BASE_URL=http://localhost:5000/api
   
   # MongoDB Configuration
   MONGODB_URI=mongodb://localhost:27017/luxe-admin
   
   # JWT Configuration
   JWT_SECRET=your-super-secure-jwt-secret-key-change-in-production
   JWT_EXPIRES_IN=7d
   
   # Server Configuration
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:5173
   ```

   **⚠️ Important:** Change the `JWT_SECRET` to a secure random string in production!

4. **Seed the database with a default admin user:**
   ```bash
   npm run seed
   ```

   This creates a default admin user:
   - **Email:** admin@luxe.com
   - **Password:** admin123

   **⚠️ Security:** Change this password after first login!

## Running the Application

### Development Mode (Recommended)

Start both frontend and backend simultaneously:
```bash
npm run dev
```

This will start:
- Backend server on `http://localhost:5000`
- Frontend development server on `http://localhost:5173`

### Individual Services

**Frontend only:**
```bash
npm run dev:client
```

**Backend only:**
```bash
npm run dev:server
```

## Default Login

After seeding the database, you can log in with:
- **Email:** admin@luxe.com
- **Password:** admin123

**⚠️ Remember to change the default password immediately after first login!**

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get current user profile
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password
- `GET /api/auth/verify` - Verify JWT token

### Resources (All require authentication)
- `GET|POST|PUT|DELETE /api/categories` - Category management
- `GET|POST|PUT|DELETE /api/products` - Product management
- `GET|POST|PUT|DELETE /api/customers` - Customer management
- `GET|POST|PUT|DELETE /api/orders` - Order management
- `GET|POST|PUT|DELETE /api/discount-codes` - Discount code management
- `GET|POST|PUT|DELETE /api/admin` - Admin user management (admin role only)

## Database Schema

The application uses the following MongoDB collections:

- **admin_users** - Admin user accounts with roles
- **categories** - Product categories
- **products** - Product catalog with inventory
- **customers** - Customer information
- **orders** - Order history and status
- **discount_codes** - Promotional codes

## Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Rate limiting
- CORS protection
- Helmet security headers
- Role-based access control
- Input validation and sanitization

## Development Scripts

- `npm run dev` - Start both frontend and backend
- `npm run dev:client` - Start frontend only
- `npm run dev:server` - Start backend only
- `npm run build` - Build for production
- `npm run seed` - Seed database with default admin user
- `npm run lint` - Run ESLint
- `npm run typecheck` - Run TypeScript type checking

## Migration from Supabase

This application has been successfully migrated from Supabase to a custom MongoDB backend with JWT authentication. All Supabase dependencies have been removed and replaced with:

- Custom Express.js API server
- MongoDB with Mongoose ODM
- JWT-based authentication system
- Centralized API utility functions

## Production Deployment

1. Set `NODE_ENV=production` in your environment
2. Use a secure `JWT_SECRET`
3. Configure MongoDB connection for your production database
4. Set up proper CORS origins
5. Use HTTPS in production
6. Consider using MongoDB Atlas for managed database hosting

## Troubleshooting

**Connection Issues:**
- Ensure MongoDB is running
- Check the `MONGODB_URI` in your `.env` file
- Verify network connectivity to MongoDB

**Authentication Issues:**
- Check JWT_SECRET configuration
- Ensure tokens are being stored in localStorage
- Verify API base URL is correct

**Build Issues:**
- Run `npm run typecheck` to check for TypeScript errors
- Ensure all dependencies are installed with `npm install`

## License

This project is private and proprietary.