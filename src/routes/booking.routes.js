import express from "express";
import { 
  getAllBookings,
  getUserBookings,
  createBooking, 
  updateBooking, 
  cancelBooking,
  checkAvailability
} from "../controllers/booking.controller.js";
import { protect } from "../middleware/auth.middleware.js";

const router = express.Router();


//check Busy Slots for a day 
router.get("/availability", checkAvailability);

// get all bookings only for admin
//GET /api/bookings 
router.get("/", protect, getAllBookings);

// Create a Booking
// POST /api/bookings
router.post("/", protect, createBooking);

//get All bookings of a user
router.get('/user/:id', protect, getUserBookings)

// 3. Update a Booking (Reschedule)
// PUT /api/bookings/:id
router.put("/:id", protect, updateBooking);

// 4. Cancel a Booking
// PUT /api/bookings/:id/cancel
router.put("/:id/cancel", protect, cancelBooking);

export default router;