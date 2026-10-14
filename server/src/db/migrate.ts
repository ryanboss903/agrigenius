import fs from 'fs';
import path from 'path';
import { pool } from './index.js';

export async function runMigrations() {
  console.log('[MIGRATION] Running database schema migration...');
  const schemaPath = path.resolve(__dirname, 'schema.sql');
  const sql = fs.readFileSync(schemaPath, 'utf8');

  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    await client.query(sql);
    await client.query('COMMIT');
    console.log('[MIGRATION] Migration applied successfully.');
  } catch (error) {
    await client.query('ROLLBACK');
    console.error('[MIGRATION ERROR] Failed to apply migration:', error);
    throw error;
  } finally {
    client.release();
  }
}

// If executed directly
if (process.argv[1] && process.argv[1].endsWith('migrate.ts')) {
  runMigrations()
    .then(() => {
      console.log('[MIGRATION] Done.');
      process.exit(0);
    })
    .catch((err) => {
      console.error('[MIGRATION] Fatal error:', err);
      process.exit(1);
    });
}
