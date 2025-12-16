import { Pool } from 'pg';
import * as fs from 'fs';
import * as path from 'path';
import dotenv from 'dotenv';

dotenv.config();

const pool = new Pool({
    user: process.env.DB_USER || 'postgres',
    host: process.env.DB_HOST || 'localhost',
    database: process.env.DB_NAME || 'reality_groceries',
    password: process.env.DB_PASSWORD || 'password',
    port: parseInt(process.env.DB_PORT || '5432'),
});

async function runMigrations() {
    console.log('🔄 Running database migrations...\n');

    try {
        // Read schema file
        const schemaPath = path.join(__dirname, '../db/schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');

        // Execute schema
        await pool.query(schema);
        console.log('✅ Schema created successfully\n');

        // Read seed file
        const seedPath = path.join(__dirname, '../db/seed.sql');
        const seed = fs.readFileSync(seedPath, 'utf8');

        // Execute seed
        await pool.query(seed);
        console.log('✅ Seed data inserted successfully\n');

        // Verify data
        const productCount = await pool.query('SELECT COUNT(*) FROM products');
        const categoryCount = await pool.query('SELECT COUNT(*) FROM categories');
        const userCount = await pool.query('SELECT COUNT(*) FROM users');

        console.log('📊 Database Statistics:');
        console.log(`   Products: ${productCount.rows[0].count}`);
        console.log(`   Categories: ${categoryCount.rows[0].count}`);
        console.log(`   Users: ${userCount.rows[0].count}`);
        console.log('\n✅ Migration completed successfully!\n');

        process.exit(0);
    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
}

runMigrations();
