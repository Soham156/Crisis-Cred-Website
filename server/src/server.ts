import express, { Application, Request, Response, NextFunction } from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import rateLimit from 'express-rate-limit';

// Load environment variables
dotenv.config();

// Import routes
import authRoutes from './routes/auth.routes';
import claimRoutes from './routes/claim.routes';
// import analyticsRoutes from './routes/analytics.routes';
// import trendRoutes from './routes/trend.routes';
// import reportRoutes from './routes/report.routes';
import userRoutes from './routes/user.routes';

// Import JavaScript fact-check routes
const factCheckRoutes = require('./routes/factcheck.routes');
// const dataIngestionService = require('./services/data-ingestion.service');

// Import middleware
import { errorHandler } from './middleware/errorHandler';
import { notFound } from './middleware/notFound';

const app: Application = express();
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet());

// CORS configuration
const allowedOrigins = [
  process.env.CLIENT_URL || 'http://localhost:8080',
  'http://localhost:8081', // Additional Vite port
  'http://localhost:5173', // Alternative Vite port
  'https://crisis-cred-ai.vercel.app', // Production client
  'https://crisis-cred-ai-*.vercel.app', // Vercel preview deployments
];

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl, etc.)
    if (!origin) return callback(null, true);
    
    // Check if origin matches allowed origins or preview deployment pattern
    const isAllowed = allowedOrigins.some(allowed => {
      if (allowed.includes('*')) {
        const pattern = allowed.replace(/\*/g, '.*');
        return new RegExp(`^${pattern}$`).test(origin);
      }
      return allowed === origin;
    });
    
    if (isAllowed) {
      callback(null, true);
    } else {
      callback(new Error('Not allowed by CORS'));
    }
  },
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With'],
  exposedHeaders: ['Content-Range', 'X-Content-Range']
}));

// Rate limiting
const limiter = rateLimit({
  windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS || '900000'),
  max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '100'),
  message: 'Too many requests from this IP, please try again later.'
});
app.use('/api/', limiter);

// Body parser middleware
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser());

// Compression middleware
app.use(compression());

// Logging middleware
if (process.env.NODE_ENV === 'development') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// Initialize data ingestion (disabled until ChromaDB is available)
// Uncomment this when ChromaDB server is running
/*
if (process.env.NODE_ENV === 'development') {
  setTimeout(() => {
    dataIngestionService.scheduleUpdates();
    console.log('Data ingestion scheduled');
  }, 5000); // Delay to allow ChromaDB connection
}
*/

// Health check route
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'success',
    message: 'CrisisCred API is running',
    timestamp: new Date().toISOString()
  });
});

// API routes
app.use('/api/auth', authRoutes);
app.use('/api/claims', claimRoutes);
// app.use('/api/analytics', analyticsRoutes);  // Temporarily disabled - needs MongoDB aggregate queries updated
// app.use('/api/trends', trendRoutes);  // Temporarily disabled - needs MongoDB queries updated
// app.use('/api/reports', reportRoutes);  // Temporarily disabled - needs MongoDB queries updated
app.use('/api/users', userRoutes);
app.use('/api/factcheck', factCheckRoutes);

// 404 handler
app.use(notFound);

// Error handler middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV} mode on port ${PORT}`);
});

export default app;
