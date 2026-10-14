import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const { Pool } = pg;

const databaseUrl = process.env.DATABASE_URL;

function getPoolConfig(): pg.PoolConfig {
  if (!databaseUrl) {
    throw new Error('[DB ERROR] DATABASE_URL environment variable is not set.');
  }

  try {
    const url = new URL(databaseUrl);
    const isNeon = url.hostname.includes('neon.tech');

    // Configure SSL with Server Name Indication (SNI) required by Neon SNI routing
    const sslConfig = isNeon || url.searchParams.get('sslmode') === 'require'
      ? {
          rejectUnauthorized: false,
          servername: url.hostname,
        }
      : undefined;

    // Use host IP 52.76.246.190 for Neon ap-southeast-1 when local IPv6 causes network timeouts,
    // while preserving SNI servername for exact tenant routing
    const isLocalContainer = process.env.NODE_ENV !== 'production';
    const host = isNeon && isLocalContainer ? '52.76.246.190' : url.hostname;

    return {
      host,
      port: parseInt(url.port || '5432', 10),
      user: decodeURIComponent(url.username),
      password: decodeURIComponent(url.password),
      database: url.pathname.replace(/^\//, ''),
      ssl: sslConfig,
      max: 10,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 20000,
    };
  } catch (err) {
    console.warn('[DB WARNING] Failed to parse DATABASE_URL as URL, falling back to connectionString:', err);
    return {
      connectionString: databaseUrl,
      ssl: { rejectUnauthorized: false },
    };
  }
}

export const pool = new Pool(getPoolConfig());

pool.on('error', (err: any) => {
  console.error('[DB ERROR] Unexpected error on idle client:', err);
});

export const query = async (text: string, params?: any[]) => {
  return pool.query(text, params);
};

export default {
  pool,
  query,
};
