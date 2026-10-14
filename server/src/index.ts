import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import healthRoutes from './routes/health.js';
import authRoutes from './routes/auth.js';
import usersRoutes from './routes/users.js';
import farmsRoutes from './routes/farms.js';
import scansRoutes from './routes/scans.js';
import weatherRoutes from './routes/weather.js';
import marketPricesRoutes from './routes/market-prices.js';
import listingsRoutes from './routes/listings.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Enable CORS for frontend and mobile requests
app.use(
  cors({
    origin: '*',
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// Routes
app.use('/api', healthRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', usersRoutes);
app.use('/api/farms', farmsRoutes);
app.use('/api/scans', scansRoutes);
app.use('/api/weather', weatherRoutes);
app.use('/api/market-prices', marketPricesRoutes);
app.use('/api/listings', listingsRoutes);

// Root fallback route
app.get('/', (req, res) => {
  res.json({
    name: 'AgriGenius API',
    status: 'online',
    version: '1.0.0',
    documentation: '/api/health',
  });
});

if (process.env.NODE_ENV !== 'test') {
  app.listen(Number(PORT), '0.0.0.0', () => {
    console.log(`[SERVER] AgriGenius Express backend listening on http://0.0.0.0:${PORT}`);
  });
}

export default app;
