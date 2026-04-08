import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  _id: {type: String, required: true},
  // WHO? (Reference + Snapshot)
  user_id: { type: String, ref: "User", required: true },
  user_snapshot: {
    name: { type: String, required: true },
    role: { type: String },
    dept: { type: String }
  },

  // WHAT? (Reference + Snapshot)
  resource_id: { type: String, ref: "Resource", required: true },
  resource_snapshot: {
    name: { type: String, required: true },
    building: { type: String },
    category: { type: String }
  },

  // WHEN?
  start_time: { type: Date, required: true },
  end_time: { type: Date, required: true },
  date: { type: Date, required: true },

  // WHY?
  purpose: { type: String, required: true },
  
  // STATUS WORKFLOW
  status: {
    type: String,
    enum: ["Pending", "Confirmed", "Rejected", "Cancelled", "Completed"],
    default: "Confirmed" // Default to Confirmed unless rules say otherwise
  }
}
  ,{ timestamps: true });

// CRITICAL INDEXES for Performance
// 1. Prevent overlapping bookings (High Priority)
bookingSchema.index({ resource_id: 1, start_time: 1, end_time: 1 });

// 2. Fast lookup for "My Bookings"
bookingSchema.index({ user_id: 1, start_time: -1 });

export default mongoose.model("Booking", bookingSchema);