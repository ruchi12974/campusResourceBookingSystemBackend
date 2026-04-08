import express from 'express';
import cors from 'cors';
import morgan from 'morgan';

import errorHandler from './middleware/errorHandler.js';

import resourceRoutes from './routes/resource.routes.js';
import bookingRoutes from './routes/booking.routes.js'
import analyticRoutes from './routes/analytics.routes.js'
import authRoutes from './routes/auth.routes.js';
import dotenv from 'dotenv';
dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(morgan('dev'));

// Sample route
app.get('/', (req, res) => {
    res.send('Campus Resource Booking System API is running');
});

// Routes 
/* app.use('/api/resources', resourceRoutes);
app.use('/api/analytics', analyticsRoutes);
app.use('/api/users', userRoutes);
 */
app.use('/api/auth', authRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/analytics', analyticRoutes);

// Error handling middleware
app.use(errorHandler);

export default app;