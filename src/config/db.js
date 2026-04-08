import {info, error} from '../utils/logger.js';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
dotenv.config();

const connectDB = async () => {
    try {
        const url = process.env.MONGO_URI;
        await mongoose.connect(url, {family: 4});
        info('MongoDB connected'); 
    } catch (err) {
        error('MongoDB connection error:', err);
        process.exit(1);
    }
}

export default connectDB;