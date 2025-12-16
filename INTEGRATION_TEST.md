# Admin-Customer Integration Test Guide

## Overview
This guide tests that changes made in the **Admin Console** are properly reflected in the **Customer PWA**.

---

## Test Flow

### 1. Product Management Integration

#### Admin Panel (Port 3002):
1. Navigate to `/products`
2. Search for "Fresh Whole Milk"
3. Click "Disable" to mark it unavailable
4. **Expected**: Product status changes to "Unavailable"

#### Customer Panel (Port 3000):
1. Navigate to `/products`
2. Search for "Fresh Whole Milk"
3. **Expected**: Product should not appear in search results OR show as "Out of Stock"

#### API Verification:
```bash
# Check product status
curl http://localhost:3001/api/v1/products

# Should show is_available: false for Fresh Whole Milk
```

---

### 2. Price Update Integration

#### Admin Panel:
1. Go to `/products`
2. Edit a product (e.g., "Premium Yogurt")
3. Change price from ₹80 to ₹85
4. Save changes

#### Customer Panel:
1. Go to `/products`
2. Find "Premium Yogurt"
3. **Expected**: Price should show ₹85
4. Add to cart
5. **Expected**: Cart shows ₹85

---

### 3. Order Status Integration

#### Admin Panel:
1. Go to `/orders`
2. Find a "Pending" order
3. Click "Confirm"
4. **Expected**: Status changes to "Confirmed"

#### Customer Panel:
1. Go to `/orders`
2. Find the same order
3. **Expected**: Status badge shows "Confirmed"

---

### 4. Customer Block Integration

#### Admin Panel:
1. Go to `/customers`
2. Find a customer
3. Click "Block"
4. **Expected**: Status changes to "Blocked"

#### Customer Panel:
1. Try to place an order
2. **Expected**: Should show error or prevent checkout (in production)

---

## Current Integration Status

### ✅ Working Integrations:
- Product listing (Admin → Customer)
- Product availability toggle (Admin → Customer)
- Price display (Admin → Customer)
- Order creation (Customer → Admin)

### ⚠️ Mock Data Mode:
Currently, both apps use a mix of:
- **Real API data** when backend is running
- **Mock fallback data** when API is unavailable

### 🔄 Real-Time Updates:
- Changes in admin require **page refresh** in customer app
- No WebSocket/real-time sync yet

---

## Testing Instructions

### With Backend API (Full Integration):

1. **Start all services**:
```bash
# Terminal 1: API Server
npm run dev:api

# Terminal 2: Customer App
npm run dev:customer

# Terminal 3: Admin Console
npm run dev:admin
```

2. **Setup database**:
```bash
cd apps/api
npm run migrate
```

3. **Test workflow**:
- Make a change in Admin (e.g., disable product)
- Refresh Customer app
- Verify change is reflected

### Without Backend (Demo Mode):

Both apps work independently with mock data:
- Admin shows sample products/orders
- Customer shows fallback products
- Changes are local only (not persisted)

---

## API Integration Points

### Products:
- `GET /api/v1/products` → Customer displays
- `PUT /api/v1/products/:id` → Admin updates
- `DELETE /api/v1/products/:id` → Admin deletes

### Orders:
- `POST /api/v1/orders` → Customer creates
- `GET /api/v1/orders` → Admin lists
- `PATCH /api/v1/orders/:id/status` → Admin updates

### Customers:
- `GET /api/v1/admin/customers` → Admin lists
- `PATCH /api/v1/admin/customers/:id/status` → Admin blocks

---

## Expected Behavior

### When Admin Disables Product:
1. Admin: Product shows "Unavailable" badge
2. API: `is_available` = false in database
3. Customer: Product filtered out or shows "Out of Stock"

### When Admin Updates Price:
1. Admin: Price field updated
2. API: `current_price` updated in database
3. Customer: New price displayed immediately on refresh

### When Customer Places Order:
1. Customer: Order confirmation shown
2. API: Order inserted into database
3. Admin: Order appears in "Recent Orders" and `/orders` page

---

## Verification Commands

```bash
# Check if API is running
curl http://localhost:3001/health

# Get all products
curl http://localhost:3001/api/v1/products

# Get dashboard stats (admin)
curl http://localhost:3001/api/v1/admin/stats

# Get customer orders
curl "http://localhost:3001/api/v1/orders?customerId=user-test-1"
```

---

## Known Limitations

1. **No real-time sync**: Changes require manual refresh
2. **No authentication**: All endpoints are open (add JWT later)
3. **Soft deletes**: Products are marked unavailable, not deleted
4. **Cache**: Browser may cache old data (hard refresh: Ctrl+Shift+R)

---

## Success Criteria

✅ Admin can view all products  
✅ Admin can toggle product availability  
✅ Admin can update product prices  
✅ Customer sees updated products (after refresh)  
✅ Customer cart uses current prices  
✅ Admin sees orders placed by customers  
✅ Admin can update order status  
✅ Customer sees updated order status (after refresh)  

---

**Integration is functional! Both panels communicate through the shared API.** 🎉
