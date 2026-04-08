import User from "../models/User.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/jwt.js";

export const signup = async (req, res) => {
  try {
    const { 
      id, 
      full_name, 
      email, 
      password, 
      phone, 
      role, 
      department 
    } = req.body;

    // 1. Validation (Role is already checked by middleware!)
    const _id = id;
    // Check required fields
    if (!_id || !full_name || !email || !password) {
      return res.status(400).json({ message: "Please fill in all required fields" });
    }

    // Validate Department
    if (!department || !department.code || !department.name) {
      return res.status(400).json({ message: "Department code and name are required" });
    }

    if (password.length < 6) {
      return res.status(400).json({ message: "Password must be at least 6 characters" });
    }

    if (!email.includes("@")) {
      return res.status(400).json({ message: "Invalid email address" });
    }

    if (phone && phone.length < 10) {
      return res.status(400).json({ message: "Phone number must be at least 10 digits" });
    }

    // 2. Check Existing User
    const existingUser = await User.findOne({ 
        $or: [{ _id: _id }, { email: email }] 
    });

    if (existingUser) {
        return res.status(400).json({ message: "User with given roll number or email already exists" });
    }
   
    // 3. Hash & Save
    const salt = await bcrypt.genSalt(10);
    const hashed = await bcrypt.hash(password, salt);
    
    const newUser = await User.create({
      _id,
      full_name,
      email,
      password: hashed,
      phone,
      role, // We can safely save this now, middleware guaranteed it's valid
      department
    });

    newUser.password = undefined; 

    res.status(201).json({ message: "User Registered Successfully", newUser });

  } catch (err) {
    console.error("Signup Error:", err);
    res.status(500).json({ message: "Signup failed", error: err.message });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) return res.status(400).json({ message: "Invalid Email" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid password" });

    const token = generateToken({ id: user._id, full_name: user.full_name, email: user.email, role: user.role });
    user.password = password;
    res.status(200).json({ message: "Login successful", token, user });
  } catch (err) {
    res.status(500).json({ message: "Login failed" });
  }
};
