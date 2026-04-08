import connectDB from './config/db.js';
import { error, info } from "./utils/logger.js";
import mongoose from "mongoose";
import bcrypt from 'bcryptjs';

//Importing Models
import User from './models/User.js';
import Booking from './models/Booking.js';
import Resource from './models/Resource.js';

//Collections data 
import {usersData, resourcesData, bookingsData} from './data.js';

const seedDatabase = async () => {
    try {
        await connectDB();
        await User.deleteMany();
        
        await Resource.deleteMany();

        await Booking.deleteMany();
        //Inserting Seed Data
        info('Inserting Seed Data...');

        // We use await to ensure the SAVE completes before moving on
        const salt  = await bcrypt.genSalt(10); 
        const usersDataWithHashedPasswords = await Promise.all(usersData.map( async (user) => {
            const hashedPassword = await bcrypt.hash(user.password, salt);
            return { ...user, password: hashedPassword };
        }));


    const createdUsers = await User.insertMany(usersDataWithHashedPasswords);
    const createdResources = await Resource.insertMany(resourcesData);
    const createdBookings = await Booking.insertMany(bookingsData);

    // D. Verification Logs (Proof that it was saved)
    console.log(` Users Saved: ${createdUsers.length}`);
    console.log(` Resources Saved: ${createdResources.length}`);
    console.log(`Bookings saved: ${createdBookings.length}`)
    

    console.log("Data Imported Successfully!");
    await mongoose.connection.close();
    info('MongoDB connection closed');
    process.exit(0);
    }

    catch(err) {
        error(err)

    // Even if there is an error, try to close the connection
    await mongoose.connection.close();
    process.exit(1); // Exit with Failure code
    }
}
seedDatabase();