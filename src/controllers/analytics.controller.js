import Booking from "../models/Booking.js";


/* --------------------------------------------------
   GET USAGE STATISTICS (Public Dashboard)
   GET /api/analytics/usage
-------------------------------------------------- */
export const getUsageAnalytics = async (req, res) => {
  try {
    // We want all users to see the dashboard

    // 2. Aggregate Data
    const stats = await Booking.aggregate([
       {
        $group: {
          _id: null,
          totalBookings: { $sum: 1 },
          confirmedBookings: { 
            $sum: { $cond: [{ $eq: ["$status", "Confirmed"] }, 1, 0] } 
          },
          cancelledBookings: { 
            $sum: { $cond: [{ $eq: ["$status", "Cancelled"] }, 1, 0] } 
          },
          pendingBookings: { 
            $sum: { $cond: [{ $eq: ["$status", "Pending"] }, 1, 0] } 
          }
        }
      }
    ]);

    const result = stats.length > 0 ? stats[0] : { 
      totalBookings: 0, confirmedBookings: 0, cancelledBookings: 0, pendingBookings: 0 
    };

    res.status(200).json({ success: true, data: result });

  } catch (error) {
    console.error("Usage Analytics Error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch usage stats" });
  }
};

/* --------------------------------------------------
   GET TOP PERFORMING ROOMS (Public Dashboard)
   GET /api/analytics/top-rooms
-------------------------------------------------- */
export const getTopRooms = async (req, res) => {
  try {

    const topRooms = await Booking.aggregate([
      { $match: { status: "Confirmed" } },
      {
        $group: {
          _id: "$resource_id",
          name: { $first: "$resource_snapshot.name" },
          category: { $first: "$resource_snapshot.category" },
          bookingCount: { $sum: 1 }
        }
      },
      { $sort: { bookingCount: -1 } },
      { $limit: 5 }
    ]);

    res.status(200).json({ success: true, count: topRooms.length, topRooms });

  } catch (error) {
    console.error("Top Rooms Error:", error);
    res.status(500).json({ success: false, message: "Failed to fetch top rooms" });
  }
};