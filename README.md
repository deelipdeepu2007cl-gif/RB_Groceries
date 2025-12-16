# Reality Milk & Groceries - Complete Setup Guide

## 🚀 Quick Start (No Database Required)

The app works in **Demo Mode** even without PostgreSQL! Just run:

```bash
# Install dependencies (if not already done)
npm install

# Start customer app
npm run dev:customer
```

Visit: **http://localhost:3000**

The app will use fallback mock data and work perfectly for testing the UI.

---

## 📦 Full Setup (With Backend API)

### Prerequisites
- Node.js v18+
- PostgreSQL v14+
- npm v9+

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Configure Environment Variables

Create `.env.local` in `apps/customer/`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001/api/v1
NEXT_PUBLIC_TEST_USER_ID=user-test-1
```

Create `.env` in `apps/api/`:
```env
DB_USER=postgres
DB_PASSWORD=your_password
DB_HOST=localhost
DB_PORT=5432
DB_NAME=reality_groceries
PORT=3001
NODE_ENV=development
```

### Step 3: Setup PostgreSQL Database

```bash
# Connect to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE reality_groceries;

# Exit
\q
```

### Step 4: Run Database Migrations

```bash
cd apps/api
npm run migrate
```

Expected output:
```
✅ Schema created successfully
✅ Seed data inserted successfully

📊 Database Statistics:
   Products: 8
   Categories: 5
   Users: 1
```

### Step 5: Start All Services

```bash
# Terminal 1: Start API Server
npm run dev:api

# Terminal 2: Start Customer App
npm run dev:customer
```

**Customer App**: http://localhost:3000  
**API Server**: http://localhost:3001

---

## 🎯 What's Built

### ✅ Customer App (PWA)
- **Home Page**: Hero, subscription card, featured products
- **Products Page**: Search, category filters, 8 products
- **Cart Page**: Add/remove items, quantity controls
- **Checkout Page**: Address selection, delivery time, payment method
- **State Management**: Zustand with localStorage persistence
- **API Integration**: Works with or without backend

### ✅ Backend API
- **Product API**: `GET /api/v1/products`, `GET /api/v1/products/:id`
- **Category API**: `GET /api/v1/products/meta/categories`
- **Order API**: `POST /api/v1/orders`, `GET /api/v1/orders`
- **User API**: `GET /api/v1/users/:id`

### ✅ Database
- 20+ tables for complete e-commerce system
- 8 sample products across 5 categories
- Test user with active subscription
- 3 coupon codes ready to use

---

## 📱 Testing the App

### Without Backend (Demo Mode)
1. Start customer app: `npm run dev:customer`
2. Browse products, add to cart, checkout
3. All features work with mock data
4. Notice "(Demo Mode)" indicators

### With Backend (Full Mode)
1. Start both API and customer app
2. Products load from database
3. Orders get saved to PostgreSQL
4. Subscription benefits calculated correctly

---

## 🧪 Test Data

**Test User**:
- ID: `user-test-1`
- Phone: +919876543210
- Email: test@reality.com
- Has active monthly subscription
- 25 free deliveries remaining

**Products**:
1. Fresh Whole Milk - ₹60/liter
2. Organic Vegetables - ₹120/kg  
3. Premium Yogurt - ₹80/500g
4. Farm Eggs - ₹90/dozen
5. Butter - ₹95/500g
6. Fresh Tomatoes - ₹40/kg
7. Paneer - ₹110/500g
8. Mixed Vegetables - ₹150/kg

**Coupons**:
- `WELCOME50` - ₹50 off (min ₹200)
- `SAVE100` - ₹100 off (min ₹500)
- `GET10` - 10% off (max ₹150)

---

## 🎨 Key Features

### Business Logic Implemented
- ✅ 8 PM cutoff for next-day bundling
- ✅ Free delivery for subscribers (1 per day)
- ✅ Dynamic delivery fees (₹0/₹20/₹40)
- ✅ Cart persistence across sessions
- ✅ Real-time cart badge updates

### UI/UX Features
- ✅ Premium design (Navy + Gold palette)
- ✅ Micro-animations on interactions
- ✅ Loading states for API calls
- ✅ Graceful fallback to mock data
- ✅ Responsive mobile-first design

---

## 📊 Project Status

**Completed** (~40% of MVP):
- ✅ Project foundation & monorepo
- ✅ Design system with tokens
- ✅ UI component library
- ✅ Customer app (home, products, cart, checkout)
- ✅ Shopping cart with persistence
- ✅ Backend API with 3 main routes
- ✅ Database schema & seed data

**Pending** (~60% remains):
- [ ] Authentication (OTP login)
- [ ] Payment integration (Razorpay)
- [ ] Subscription management
- [ ] Order history & tracking
- [ ] User profile management
- [ ] Admin console (entire app)
- [ ] Delivery partner app (entire app)
- [ ] Real-time tracking (Socket.IO)
- [ ] Testing suite
- [ ] Deployment setup

---

## 🔧 Development Commands

```bash
# Install all dependencies
npm install

# Run customer app (works standalone)
npm run dev:customer

# Run API server (requires PostgreSQL)
npm run dev:api

# Run database migration
cd apps/api && npm run migrate

# Build all apps
npm run build

# Run tests (when implemented)
npm run test

# Lint code
npm run lint
```

---

## 🐛 Troubleshooting

### "Cannot connect to database"
- Ensure PostgreSQL is running: `pg_isready`
- Check `.env` credentials
- Verify database exists: `psql -l`

### "API not available"
- Customer app works fine without API (Demo Mode)
- Check API server is running on port 3001
- Look for "(Demo Mode)" indicator in app

### "npm install" fails
- Use Node.js v18 or higher
- Try: `npm install --legacy-peer-deps`
- Clear cache: `npm cache clean --force`

### Port already in use
- Change `PORT` in `.env` files
- Or kill process: `npx kill-port 3000`

---

## 📁 Project Structure

```
reality-groceries/
├── apps/
│   ├── customer/          # Next.js PWA (Port 3000)
│   │   ├── app/           # Pages & routing
│   │   ├── components/    # React components
│   │   ├── lib/           # API services, utils
│   │   └── store/         # Zustand state
│   └── api/               # Express API (Port 3001)
│       ├── src/
│       │   ├── routes/    # API endpoints
│       │   ├── db/        # Database & migrations
│       │   └── scripts/   # Migration scripts
│       └── package.json
├── packages/
│   └── ui/                # Shared UI components
│       ├── components/    # Button, Card, Input
│       └── design-tokens.css
└── package.json           # Root workspace config
```

---

## 🎯 Next Steps

Choose your path:

### Option A: Continue Building (Recommended)
1. Build authentication system (OTP login)
2. Integrate Razorpay for payments
3. Add order history page
4. Implement subscription management

### Option B: Deploy Current State
1. Set up Docker containers
2. Deploy to cloud (Vercel + Railway)
3. Configure production database
4. Set up monitoring

### Option C: Build Admin Console
1. Create admin authentication
2. Build dashboard with metrics
3. Implement product management
4.Develop order management tools

---

## 📞 API Endpoints Reference

### Products
- `GET /api/v1/products` - List products
  - Query: `?category=milk-dairy&search=milk&featured=true`
- `GET /api/v1/products/:id` - Get product
- `GET /api/v1/products/meta/categories` - List categories

### Orders
- `POST /api/v1/orders` - Create order
  ```json
  {
    "customerId": "user-test-1",
    "items": [{"productId": "...", "name": "...", "price": 60, "quantity": 2}],
    "deliveryAddressId": "addr-home",
    "deliveryFee": 0,
    "discount": 0
  }
  ```
- `GET /api/v1/orders?customerId=user-test-1` - List orders
- `GET /api/v1/orders/:id` - Get order details

### Users
- `GET /api/v1/users/:id` - Get user profile
- `GET /api/v1/users/:id/addresses` - Get addresses

---

## 🌟 Features Highlights

### For Customers
- Browse products with beautiful UI
- Add to cart with smooth animations
- See subscription benefits (free delivery)
- Checkout with address selection
- Orders bundled after 8 PM

### For Business
- Smart delivery fee calculation
- Subscription revenue model
- 8 PM cutoff optimization
- Customer data persistence
- Scalable architecture

---

**Built with ❤️ using Next.js, Express, PostgreSQL, and premium UI design**

Ready to continue building? The platform is yours! 🚀
