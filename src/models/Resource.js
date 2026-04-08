import mongoose from "mongoose";

const resourceSchema = new mongoose.Schema({
  _id: { type: String, required: true }, // e.g., "RES-LHC-101"
  name: { type: String, required: true, trim: true },
  category: { 
    type: String, 
    required: true,
    enum: ["Academic", "Lab", "Sports", "Event"] 
  },
  sub_category: { type: String }, // e.g., "Auditorium" or "Badminton Court"
  capacity: { type: Number, required: true, min: 1 },

  // LOCATION DATA
  location: {
    zone: { type: String, required: true }, // e.g., "North Campus"
    building: { type: String, required: true },
    floor: { type: Number },
    room_number: { type: String }
  },

  // FILTERABLE FEATURES (Critical for Search)
  features: [{ type: String }], // e.g., ["Projector", "AC", "Smart Board"]

  // BOOKING RULES (Logic)
  booking_rules: {
    requires_approval: { type: Boolean, default: false },
    allowed_roles: [{ type: String }], // e.g., ["Faculty", "Admin"]
    min_advance_hours: { type: Number, default: 0 },
    max_duration_hours: { type: Number, default: 4 }
  },

  status: { 
    type: String, 
    enum: ["Active", "Maintenance", "InActive"], 
    default: "Active" 
  },
  
  images: [{ type: String }] // Array of Image URLs
}, { timestamps: true });

// Indexes for Filtering
resourceSchema.index({ category: 1, status: 1 }); // "Show me active labs"
resourceSchema.index({ "location.building": 1 }); // "Show me rooms in LHC"
resourceSchema.index({ features: 1 }); // "Show me rooms with AC"

export default mongoose.model("Resource", resourceSchema);