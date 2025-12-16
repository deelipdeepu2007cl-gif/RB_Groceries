-- Seed data for Reality Milk & Groceries

-- Insert categories
INSERT INTO categories (id, name, slug, description, icon_url, display_order, is_active) VALUES
('11111111-1111-1111-1111-111111111111', 'Milk & Dairy', 'milk-dairy', 'Fresh milk and dairy products delivered daily', '🥛', 1, true),
('22222222-2222-2222-2222-222222222222', 'Vegetables', 'vegetables', 'Farm-fresh organic vegetables', '🥬', 2, true),
('33333333-3333-3333-3333-333333333333', 'Fruits', 'fruits', 'Seasonal fresh fruits', '🍎', 3, true),
('44444444-4444-4444-4444-444444444444', 'Daily Essentials', 'daily-essentials', 'Eggs, bread, and daily needs', '🥚', 4, true),
('55555555-5555-5555-5555-555555555555', 'Bakery', 'bakery', 'Fresh baked goods', '🍞', 5, true);

-- Insert products
INSERT INTO products (id, category_id, name, slug, description, image_url, unit, base_price, current_price, stock_quantity, is_available, is_featured) VALUES
-- Milk & Dairy
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 'Fresh Whole Milk', 'fresh-whole-milk', 'Premium full-fat milk delivered fresh every morning', '/images/milk-bottle.jpg', 'liter', 60.00, 60.00, 100, true, true),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '11111111-1111-1111-1111-111111111111', 'Premium Yogurt', 'premium-yogurt', 'Creamy Greek yogurt made from fresh milk', '/images/dairy.jpg', '500g', 80.00, 80.00, 50, true, true),
('cccccccc-cccc-cccc-cccc-cccccccccccc', '11111111-1111-1111-1111-111111111111', 'Butter (Unsalted)', 'butter-unsalted', 'Premium quality butter made from pure cream', '/images/dairy.jpg', '500g', 95.00, 95.00, 40, true, false),
('dddddddd-dddd-dddd-dddd-dddddddddddd', '11111111-1111-1111-1111-111111111111', 'Paneer (Cottage Cheese)', 'paneer', 'Fresh homemade paneer, protein-rich', '/images/dairy.jpg', '500g', 110.00, 110.00, 30, true, false),

-- Vegetables
('eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee', '22222222-2222-2222-2222-222222222222', 'Organic Vegetables', 'organic-vegetables', 'Farm-fresh organic vegetables, handpicked daily', '/images/vegetables.jpg', 'kg', 120.00, 120.00, 80, true, true),
('ffffffff-ffff-ffff-ffff-ffffffffffff', '22222222-2222-2222-2222-222222222222', 'Fresh Tomatoes', 'fresh-tomatoes', 'Locally sourced ripe tomatoes', '/images/vegetables.jpg', 'kg', 40.00, 40.00, 100, true, false),
('10101010-1010-1010-1010-101010101010', '22222222-2222-2222-2222-222222222222', 'Mixed Vegetables', 'mixed-vegetables', 'Assorted fresh vegetables bundle', '/images/vegetables.jpg', 'kg', 150.00, 150.00, 60, true, false),

-- Daily Essentials
('20202020-2020-2020-2020-202020202020', '44444444-4444-4444-4444-444444444444', 'Farm Eggs', 'farm-eggs', 'Free-range eggs from local farms', '/images/milk-bottle.jpg', 'dozen', 90.00, 90.00, 120, true, true);

-- Insert subscription plans
INSERT INTO subscription_plans (id, name, description, duration_days, deliveries_per_day, price, discount_percent, is_active) VALUES
('plan-weekly', 'Weekly Plan', 'Get fresh milk every day for a week with one free delivery per day', 7, 1, 400.00, 5.00, true),
('plan-monthly', 'Monthly Plan', 'Get fresh milk every day for a month with one free delivery per day', 30, 1, 1500.00, 10.00, true),
('plan-quarterly', 'Quarterly Plan', 'Get fresh milk every day for 3 months with one free delivery per day. Best value!', 90, 1, 4200.00, 15.00, true);

-- Insert a test customer user
INSERT INTO users (id, phone, email, full_name, role, is_active, is_verified) VALUES
('user-test-1', '+919876543210', 'test@reality.com', 'Test Customer', 'customer', true, true);

-- Insert customer profile
INSERT INTO customer_profiles (id, user_id, preferred_delivery_time, referral_code, wallet_balance, total_orders) VALUES
('profile-test-1', 'user-test-1', '06:00:00', 'REAL2024', 0.00, 0);

-- Insert test addresses
INSERT INTO addresses (id, user_id, address_type, street_address, apartment, city, state, postal_code, latitude, longitude, is_default) VALUES
('addr-home', 'user-test-1', 'home', '123 Main Street', 'Apt 4B', 'Mumbai', 'Maharashtra', '400001', 19.0760, 72.8777, true),
('addr-work', 'user-test-1', 'work', '456 Business Park', 'Floor 3', 'Mumbai', 'Maharashtra', '400002', 19.0760, 72.8777, false);

-- Insert a test subscription for the user
INSERT INTO subscriptions (id, customer_id, plan_id, start_date, end_date, status, deliveries_used_today, free_deliveries_remaining, auto_renew) VALUES
('sub-test-1', 'user-test-1', 'plan-monthly', CURRENT_DATE, CURRENT_DATE + INTERVAL '30 days', 'active', 0, 25, true);

-- Insert delivery zones
INSERT INTO delivery_zones (id, name, base_delivery_fee, surge_multiplier, is_active) VALUES
('zone-central', 'Central Mumbai', 40.00, 1.0, true),
('zone-suburbs', 'Mumbai Suburbs', 50.00, 1.2, true);

-- Insert sample coupons
INSERT INTO coupons (id, code, description, discount_type, discount_value, min_order_value, max_discount, usage_limit, used_count, valid_from, valid_until, is_active) VALUES
('coupon-welcome', 'WELCOME50', 'Welcome offer - Get ₹50 off on your first order', 'fixed', 50.00, 200.00, 50.00, 1000, 0, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP + INTERVAL '90 days', true),
('coupon-save100', 'SAVE100', 'Get ₹100 off on orders above ₹500', 'fixed', 100.00, 500.00, 100.00, 500, 0, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP + INTERVAL '30 days', true),
('coupon-percent', 'GET10', 'Get 10% off on all orders', 'percentage', 10.00, 0.00, 150.00, 1000, 0, CURRENT_TIMESTAMP, CURRENT_TIMESTAMP + INTERVAL '60 days', true);

COMMIT;
