# Reality Milk & Groceries - Backend API Setup

## Prerequisites

Before running the API server, ensure you have:

1. **PostgreSQL** (v14 or higher) installed and running
2. **Redis** (optional, for caching - Phase 3)
3. **Node.js** (v18 or higher)

## Setup Instructions

### 1. Environment Configuration

Create a `.env` file in `apps/api/` with the following content:

```env
# Database Configuration
DB_USER=postgres
DB_PASSWORD=your_password_here
DB_HOST=localhost
DB_PORT=5432
DB_NAME=reality_groceries

# Server Configuration
PORT=3001
NODE_ENV=development

# JWT Configuration (for authentication - Phase 2)
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_REFRESH_SECRET=your-super-secret-refresh-key-change-in-production
```

### 2. Create PostgreSQL Database

```bash
# Login to PostgreSQL
psql -U postgres

# Create database
CREATE DATABASE reality_groceries;

# Exit
\q
```

### 3. Run Database Migrations

This will create all tables and insert seed data:

```bash
cd apps/api
npm run migrate
```

You should see:
```
✅ Schema created successfully
✅ Seed data inserted successfully

📊 Database Statistics:
   Products: 8
   Categories: 5
   Users: 1
```

### 4. Start API Server

```bash
npm run dev
```

The API will be available at: `http://localhost:3001`

## API Endpoints

### Health Check
- `GET /health` - Server health status

### Products
- `GET /api/v1/products` - List all products
  - Query params: `?category=milk-dairy`, `?search=milk`, `?featured=true`
- `GET /api/v1/products/:id` - Get single product
- `GET /api/v1/products/meta/categories` - List categories

### Orders
- `POST /api/v1/orders` - Create new order
- `GET /api/v1/orders?customerId=:id` - List customer orders
- `GET /api/v1/orders/:id` - Get order details

###Users
- `GET /api/v1/users/:id` - Get user with profile, subscription, addresses
- `GET /api/v1/users/:id/addresses` - Get user addresses

## Sample Data

The seed script creates:

**Categories**: Milk & Dairy, Vegetables, Fruits, Daily Essentials, Bakery

**Products**:
1. Fresh Whole Milk - ₹60/liter
2. Premium Yogurt - ₹80/500g
3. Butter (Unsalted) - ₹95/500g
4. Paneer - ₹110/500g
5. Organic Vegetables - ₹120/kg
6. Fresh Tomatoes - ₹40/kg
7. Mixed Vegetables - ₹150/kg
8. Farm Eggs - ₹90/dozen

**Test User**:
- Phone: +919876543210
- Email: test@reality.com
- User ID: `user-test-1`
- Active monthly subscription (25 free deliveries remaining)
- 2 saved addresses (Home, Work)

**Subscription Plans**:
- Weekly Plan - ₹400 (5% discount)
- Monthly Plan - ₹1500 (10% discount)
- Quarterly Plan - ₹4200 (15% discount)

**Coupons**:
- WELCOME50 - Get ₹50 off on first order (min ₹200)
- SAVE100 - Get ₹100 off (min ₹500)
- GET10 - Get 10% off (max ₹150 discount)

## Testing the API

### Using cURL:

**Get Products**:
```bash
curl http://localhost:3001/api/v1/products
```

**Get Categories**:
```bash
curl http://localhost:3001/api/v1/products/meta/categories
```

**Get User**:
```bash
curl http://localhost:3001/api/v1/users/user-test-1
```

**Create Order**:
```bash
curl -X POST http://localhost:3001/api/v1/orders \
  -H "Content-Type: application/json" \
  -d '{
    "customerId": "user-test-1",
    "deliveryAddressId": "addr-home",
    "subscriptionId": "sub-test-1",
    "items": [
      {
        "productId": "aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa",
        "name": "Fresh Whole Milk",
        "price": 60,
        "quantity": 2
      }
    ],
    "deliveryFee": 0,
    "discount": 0
  }'
```

## Troubleshooting

### PostgreSQL Connection Error
- Ensure PostgreSQL is running: `pg_isready`
- Check credentials in `.env` file
- Verify database exists: `psql -l`

### Migration Fails
- Drop and recreate database if needed:
  ```sql
  DROP DATABASE reality_groceries;
  CREATE DATABASE reality_groceries;
  ```
- Re-run migrations: `npm run migrate`

### Port Already in Use
- Change `PORT` in `.env` file
- Or kill process on port 3001

## Next Steps

- [ ] Integrate frontend with API (replace mock data)
- [ ] Add authentication endpoints
- [ ] Implement payment gateway
- [ ] Add real-time tracking

## Database Schema

See`src/db/schema.sql` for complete database structure with 20+ tables.
