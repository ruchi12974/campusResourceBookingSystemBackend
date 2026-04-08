import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
  _id: { 
    type: String, 
    required: true, 
    alias: "roll_number" // You can call it roll_number or _id
  },
  full_name: { type: String, required: true, trim: true },
  email: { 
    type: String, 
    required: true, 
    unique: true, 
    lowercase: true,
    match: [/^\S+@\S+\.\S+$/, 'Please use a valid email address.']
  },
  password: { type: String, required: true },
  phone: { type: String, trim: true },
  role: { 
    type: String, 
    enum: ["Student", "Faculty", "Staff", "Admin"], 
    default: "Student" 
  },
  
  
  department: {
    code: { type: String, required: true, uppercase: true }, // e.g., "CSE"
    name: { type: String, required: true }, // e.g., "Computer Science"
    batch: { type: String } // e.g., "2024"
  },
  is_active: { type: Boolean, default: true },
  
  // Future-proofing: Simple permissions
  permissions: {
    can_book_labs: { type: Boolean, default: false },
    can_book_auditorium: { type: Boolean, default: false }
  }
}, { timestamps: true });

// Index for fast searching by email or department
userSchema.index({ email: 1 });
userSchema.index({ "department.code": 1 });

const User = mongoose.model("User", userSchema);
export default User;