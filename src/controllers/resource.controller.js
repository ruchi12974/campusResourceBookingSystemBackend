import Resource from '../models/Resource.js'
import Booking from "../models/Booking.js";

/* --------------------------------------------------
   GET ALL RESOURCES
-------------------------------------------------- */
export const getResources = async (req, res) => {
  try {
    const resources = await Resource.find();
    res.status(200).json({ success: true, resources });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Failed to fetch resources" });
  }
};

/* --------------------------------------------------
   GET SINGLE RESOURCE BY ID
-------------------------------------------------- */
export const getResourceById = async (req, res) => {
  try {
    const {id} = req.params;
    const resource = await Resource.findById(id);

    if (!resource) {
      return res.status(404).json({ success: false, message: "Resource not found" });
    }

    res.status(200).json({ success: true, resource });
  } catch (error) {
    console.log(error);
    res.status(500).json({ success: false, message: "Error fetching resource" });
  }
};

/* --------------------------------------------------
   UPDATE RESOURCE (Admin Only)
   PUT /api/resources/:id/update
-------------------------------------------------- */
export const updateResource = async (req, res) => {
  try {
    // 1. Admin Security Check
    if (req.user.role !== "Admin") {
      return res.status(403).json({ 
        success: false, 
        message: "Access denied. Admins only." 
      });
    }

    const { id } = req.params;
    const updates = req.body;

    // 2. Prevent updating the immutable _id
    if (updates._id) {
      delete updates._id;
    }

    // 3. Find and Update
    // { new: true } returns the updated document
    // { runValidators: true } ensures enum values (e.g., "Active") are correct
    const updatedResource = await Resource.findByIdAndUpdate(
      id,
      updates,
      { new: true, runValidators: true }
    );

    if (!updatedResource) {
      return res.status(404).json({ 
        success: false, 
        message: "Resource not found" 
      });
    }

    res.status(200).json({
      success: true,
      message: "Resource updated successfully",
      resource: updatedResource
    });

  } catch (error) {
    console.error("Update Error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Failed to update resource",
      error: error.message 
    });
  }
};

/* --------------------------------------------------
   DELETE RESOURCE (Admin Only)
   DELETE /api/resources/:id
-------------------------------------------------- */
export const deleteResource = async (req, res) => {
  try {
    // 1. Admin Security Check
    if (req.user.role !== "Admin") {
      return res.status(403).json({ 
        success: false, 
        message: "Access denied. Admins only." 
      });
    }

    const { id } = req.params;

    // 2. Check if Resource Exists
    const resource = await Resource.findById(id);
    if (!resource) {
      return res.status(404).json({ 
        success: false, 
        message: "Resource not found" 
      });
    }

    // 3. CRITICAL DATA SAFETY CHECK
    // Do not delete a room if it has future/active bookings!
    const activeBookings = await Booking.findOne({
      resource_id: id,
      status: { $in: ["Confirmed", "Pending"] },
      end_time: { $gte: new Date() } // Bookings that haven't finished yet
    });

    if (activeBookings) {
      return res.status(400).json({
        success: false,
        message: "Cannot delete this resource because it has active future bookings. Please cancel them first or mark resource as 'InActive'."
      });
    }

    // 4. Perform Delete
    await Resource.findByIdAndDelete(id);

    res.status(200).json({
      success: true,
      message: `Resource ${resource.name} deleted successfully`
    });

  } catch (error) {
    console.error("Delete Error:", error);
    res.status(500).json({ 
      success: false, 
      message: "Failed to delete resource",
      error: error.message 
    });
  }
};

/* --------------------------------------------------
    ADD NEW RESOURCE (Admin Only)
-------------------------------------------------- */

export const createResource = async (req, res) => {
  try {
    // 1. Admin Security Check
    if (req.user.role !== "Admin") {
      return res.status(403).json({ success: false, message: "Access denied. Admins only." });
    }

    // 2. Data Extraction & ID Mapping
    
    let { id, name, category, capacity, location, status } = req.body;
    
    // 3. MANUAL VALIDATION (Fail Fast)
    const missingFields = [];
    if (!id) missingFields.push("id (or _id)");
    if (!name) missingFields.push("name");
    if (!category) missingFields.push("category");
    if (!capacity) missingFields.push("capacity");
    if (!location || !location.zone || !location.building) missingFields.push("location (zone & building)");

    if (missingFields.length > 0) {
      return res.status(400).json({ 
        success: false, 
        message: `Missing required fields: ${missingFields.join(", ")}` 
      });
    }

    // 4. Validate Enum (Category) manually to give a clear error message
    const validCategories = ["Academic", "Lab", "Sports", "Event"];
    if (!validCategories.includes(category)) {
        return res.status(400).json({ 
            success: false, 
            message: `Invalid category. Allowed: ${validCategories.join(", ")}` 
        });
    }

    // 5. Duplicate Check
    const _id = id;
    const existingResource = await Resource.findById(_id);
    if (existingResource) {
      return res.status(400).json({ success: false, message: `Resource with ID ${_id} already exists, try with new user id` });
    }

    // 6. Create the Resource
    // We construct the object explicitly to ensure _id is set correctly
    const newResource = await Resource.create({
        ...req.body, // Spread other fields like features, booking_rules
        _id: _id     // Ensure the mapped ID is used
    });

    res.status(201).json({
      success: true,
      message: "Resource created successfully",
      resource: newResource
    });

  } catch (error) {
    console.error("Create Resource Error:", error);
    
    // Catch Mongoose Validation Errors (e.g., unexpected data types)
    if (error.name === "ValidationError") {
        // Extract messages from the Mongoose error object
        const messages = Object.values(error.errors).map(val => val.message);
        return res.status(400).json({ success: false, message: messages.join(", ") });
    }

    res.status(500).json({ success: false, message: "Server Error" });
  }
};


/* --------------------------------------------------
   SEARCH RESOURCES
   GET /api/resources/search?query=lab
-------------------------------------------------- */

export const searchResources = async (req, res) => {
  try {
    const { query } = req.query;

    // 1. Validation: specific query required
    if (!query || query.trim() === "") {
      return res.status(400).json({ 
        success: false, 
        message: "Please provide a search term (e.g., ?query=lab)" 
      });
    }

    // 2. Build the Search Logic 
    const searchRegex = new RegExp(query, 'i'); 

    const resources = await Resource.find({
      $or: [
        { name: searchRegex },                // Matches Name (e.g., "Software Lab")
        { category: searchRegex },            // Matches Category (e.g., "Lab")
        { sub_category: searchRegex },        // Matches Sub-Cat (e.g., "Computer Lab")
        { "location.building": searchRegex }, // Matches Building (e.g., "CSE Dept")
        { features: searchRegex }             // Matches items in Features Array (e.g., "Projector")
      ]
    });

    res.status(200).json({
      success: true,
      count: resources.length,
      resources
    });

  } catch (error) {
    console.error("Search Error:", error);
    res.status(500).json({ success: false, message: "Server Error during search" });
  }
};


/* --------------------------------------------------
   FILTER RESOURCES
   GET /api/resources/filter?type=Lab&status=Active&minCapacity=20
-------------------------------------------------- */
export const filterResources = async (req, res) => {
  try {
    // 1. Extract query parameters
    // We use aliases: 'type' maps to 'category', 'building' maps to 'location.building'
    const { type, status, building, minCapacity } = req.query;

    // 2. Build the Filter Object dynamically
    const filter = {};

    // If user provided 'type', add category to filter
    if (type) {
      filter.category = type;
    }

    // If user provided 'status', add it
    if (status) {
      filter.status = status;
    }

    // If user provided 'building', add it
    // Note: We use quotes for nested fields in MongoDB
    if (building) {
      filter["location.building"] = building;
    }

    // If user provided 'minCapacity', look for capacity >= value
    if (minCapacity) {
      filter.capacity = { $gte: Number(minCapacity) }; // $gte means "Greater Than or Equal"
    }

    // 3. Execute Query
    const resources = await Resource.find(filter);

    // 4. Return Results
    res.status(200).json({
      success: true,
      count: resources.length,
      filterApplied: filter, // Helpful for debugging to see what logic was used
      resources
    });

  } catch (error) {
    console.error("Filter Error:", error);
    res.status(500).json({ success: false, message: "Server Error during filtering" });
  }
};

/* --------------------------------------------------
   SORT RESOURCES
   GET /api/resources/sort?by=date&order=desc
-------------------------------------------------- */
export const sortResources = async (req, res) => {
  try {
    const { by, order } = req.query;

    // 1. Define Default Sort Logic
    // Default: Sort by 'createdAt' (Date), Descending (-1)
    let sortField = "createdAt";
    let sortOrder = -1; // -1 for Descending (High to Low), 1 for Ascending (Low to High)

    // 2. Map URL params to Database Fields
    if (by === "date") {
        sortField = "createdAt"; 
    } else if (by === "capacity") {
        sortField = "capacity";
    } else if (by === "name") {
        sortField = "name";
    }

    // 3. Handle Order Direction (asc vs desc)
    if (order === "asc") {
        sortOrder = 1;
    }

    // 4. Execute Query
    // .sort({ createdAt: -1 })
    const resources = await Resource.find().sort({ [sortField]: sortOrder });

    res.status(200).json({
      success: true,
      count: resources.length,
      sortedBy: sortField,
      order: sortOrder === 1 ? "Ascending" : "Descending",
      resources
    });

  } catch (error) {
    console.error("Sort Error:", error);
    res.status(500).json({ success: false, message: "Server Error during sorting" });
  }
};
