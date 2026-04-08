import Booking from "../models/Booking.js";
import Resource from "../models/Resource.js";

/* --------------------------------------------------
   CHECK AVAILABILITY
-------------------------------------------------- */
export const checkAvailability = async (req, res) => {
  try {
    const { resourceId, date } = req.query;

    if (!resourceId || !date) {
      return res.status(400).json({ success: false, message: "Resource ID and Date are required" });
    }

    const queryDate = new Date(date);

    const bookings = await Booking.find({
      resource_id: resourceId,
      date: queryDate,
      status: { $in: ["Confirmed", "Pending"] }
    }).select("start_time end_time status");

    const busySlots = bookings.map(b => ({
      startTime: new Date(b.start_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
      endTime: new Date(b.end_time).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false }),
      status: b.status
    }));

    res.status(200).json({
      success: true,
      count: busySlots.length,
      bookings: busySlots
    });

  } catch (error) {
    console.error("Availability Check Error:", error);
    res.status(500).json({ success: false, message: "Failed to check availability" });
  }
};

/* --------------------------------------------------
   GET ALL BOOKINGS (Admin Only)
-------------------------------------------------- */
export const getAllBookings = async (req, res) => {
  try {
    if (req.user.role !== "Admin") {
      return res.status(403).json({ success: false, message: "Access denied. Admins only." });
    }

    const bookings = await Booking.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings
    });

  } catch (error) {
    console.error("Get All Bookings Error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch all bookings" });
  }
};

/* --------------------------------------------------
   GET USER BOOKINGS
-------------------------------------------------- */
export const getUserBookings = async (req, res) => {
  try {
    const { id } = req.params;

    if (req.user._id.toString() !== id.toString() && req.user.role !== "Admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. You can only view your own bookings."
      });
    }

    const bookings = await Booking.find({ user_id: id }).sort({ start_time: -1 });

    res.status(200).json({
      success: true,
      count: bookings.length,
      bookings
    });

  } catch (error) {
    console.error("Get User Bookings Error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch bookings" });
  }
};

/* --------------------------------------------------
   CREATE BOOKING (UPDATED LOGIC)
-------------------------------------------------- */
export const createBooking = async (req, res) => {
  try {
    const { id, resourceId, date, startTime, endTime, purpose } = req.body;

    // Unique ID check
    const existingBooking = await Booking.findById(id);
    if (existingBooking) {
      return res.status(400).json({
        success: false,
        message: `Error: The ID '${id}' is already in use.`
      });
    }

    if (!resourceId || !date || !startTime || !endTime || !purpose) {
      return res.status(400).json({ success: false, message: "All fields are required" });
    }

    const startDateTime = new Date(startTime);
    const endDateTime = new Date(endTime);

    if (startDateTime >= endDateTime) {
      return res.status(400).json({ message: "End time must be after start time" });
    }

    const resource = await Resource.findById(resourceId);
    if (!resource) {
      return res.status(404).json({ success: false, message: "Resource not found" });
    }

    /* -------- NEW: USER CONFLICT CHECK -------- */
    const userConflict = await Booking.findOne({
      user_id: req.user._id,
      status: { $in: ["Confirmed", "Pending"] },
      $or: [
        {
          start_time: { $lt: endDateTime },
          end_time: { $gt: startDateTime }
        }
      ]
    });

    if (userConflict) {
      return res.status(409).json({
        success: false,
        message: "You already have a booking in this time slot"
      });
    }

    /* -------- NEW: CAPACITY CHECK -------- */
    const existingBookingsCount = await Booking.countDocuments({
      resource_id: resourceId,
      status: { $in: ["Confirmed", "Pending"] },
      $or: [
        {
          start_time: { $lt: endDateTime },
          end_time: { $gt: startDateTime }
        }
      ]
    });

    if (existingBookingsCount >= resource.capacity) {
      return res.status(409).json({
        success: false,
        message: "Resource capacity reached for this time slot"
      });
    }

    /* -------- CREATE BOOKING -------- */
    const newBooking = await Booking.create({
      _id: id,
      user_id: req.user._id,
      user_snapshot: {
        name: req.user.full_name,
        role: req.user.role,
        dept: req.user.department?.name || "N/A"
      },
      resource_id: resourceId,
      resource_snapshot: {
        name: resource.name,
        building: resource.location.building,
        category: resource.category
      },
      date: new Date(date),
      start_time: startDateTime,
      end_time: endDateTime,
      purpose,
      status: "Confirmed"
    });

    res.status(201).json({
      success: true,
      message: "Booking created successfully",
      booking: newBooking
    });

  } catch (error) {
    console.error("Create Booking Error:", error);
    res.status(500).json({ success: false, message: "Failed to create booking" });
  }
};

/* --------------------------------------------------
   UPDATE BOOKING (UPDATED)
-------------------------------------------------- */
export const updateBooking = async (req, res) => {
  try {
    const { id } = req.params;
    const { date, startTime, endTime, purpose } = req.body;

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }

    if (booking.user_id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    if (["Cancelled", "Completed", "Rejected"].includes(booking.status)) {
      return res.status(400).json({ message: "Cannot update a finalized booking" });
    }

    if (date || startTime || endTime) {
      const newStart = startTime ? new Date(startTime) : booking.start_time;
      const newEnd = endTime ? new Date(endTime) : booking.end_time;

      if (newStart >= newEnd) {
        return res.status(400).json({ message: "Invalid time range" });
      }

      /* USER CONFLICT CHECK */
      const userConflict = await Booking.findOne({
        user_id: req.user._id,
        _id: { $ne: id },
        status: { $in: ["Confirmed", "Pending"] },
        $or: [
          {
            start_time: { $lt: newEnd },
            end_time: { $gt: newStart }
          }
        ]
      });

      if (userConflict) {
        return res.status(409).json({
          message: "You already have another booking in this time slot"
        });
      }

      /* CAPACITY CHECK */
      const resource = await Resource.findById(booking.resource_id);

      const count = await Booking.countDocuments({
        resource_id: booking.resource_id,
        _id: { $ne: id },
        status: { $in: ["Confirmed", "Pending"] },
        $or: [
          {
            start_time: { $lt: newEnd },
            end_time: { $gt: newStart }
          }
        ]
      });

      if (count >= resource.capacity) {
        return res.status(409).json({
          message: "Resource capacity reached for this time slot"
        });
      }

      booking.start_time = newStart;
      booking.end_time = newEnd;
      if (date) booking.date = new Date(date);
    }

    if (purpose) booking.purpose = purpose;

    await booking.save();

    res.status(200).json({
      success: true,
      message: "Booking updated successfully",
      booking
    });

  } catch (error) {
    console.error("Update Booking Error:", error);
    res.status(500).json({ success: false, message: "Update failed" });
  }
};

/* --------------------------------------------------
   CANCEL BOOKING
-------------------------------------------------- */
export const cancelBooking = async (req, res) => {
  try {
    const { id } = req.params;

    const booking = await Booking.findById(id);
    if (!booking) {
      return res.status(404).json({ success: false, message: "Booking not found" });
    }

    if (booking.user_id.toString() !== req.user._id.toString()) {
      return res.status(403).json({ success: false, message: "Unauthorized" });
    }

    booking.status = "Cancelled";
    await booking.save();

    res.status(200).json({
      success: true,
      message: "Booking cancelled successfully",
      booking
    });

  } catch (error) {
    console.error("Cancel Booking Error:", error);
    res.status(500).json({ success: false, message: "Cancellation failed" });
  }
};










