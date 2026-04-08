export const usersData = [
  {
    "_id": "USER-001",
    "full_name": "Rahul Sharma",
    "email": "rahul.s@iitb.ac.in",
    "password": "rahulsharma", 
    "phone": "+91-9000011111",
    "role": "Student",
    "department": { 
      "code": "CSE", 
      "name": "Computer Science", 
      "batch": "2024" 
    },
    "is_active": true,
    "permissions": { 
      "can_book_labs": true, 
      "can_book_auditorium": false 
    }
  },
  {
    "_id": "USER-002",
    "full_name": "Dr. Aditi Verma",
    "email": "aditi.v@iitb.ac.in",
    "password": "aditiverma",
    "role": "Faculty",
    "department": { 
      "code": "CSE", 
      "name": "Computer Science" 
      // Batch is optional, so we omit it for Faculty
    },
    "is_active": true,
    "permissions": { 
      "can_book_labs": true, 
      "can_book_auditorium": true 
    }
  },
  {
    "_id": "USER-003",
    "full_name": "Suresh (Lab Admin)",
    "email": "suresh.lab@iitb.ac.in",
    "password": "sureshlab",
    "role": "Staff",
    "department": { 
      "code": "EE", 
      "name": "Electrical Engg" 
    },
    "is_active": true,
    "permissions": { 
      "can_book_labs": true, 
      "can_book_auditorium": false 
    }
  },
  {
    "_id": "USER-004",
    "full_name": "Amit Patel",
    "email": "amit.p@iitb.ac.in",
    "password": "amitpatel",
    "role": "Student",
    "department": { 
      "code": "MECH", 
      "name": "Mechanical Engg", 
      "batch": "2025" 
    },
    "is_active": true,
    "permissions": { 
      "can_book_labs": false, 
      "can_book_auditorium": false 
    }
  },
  {
    "_id": "USER-005",
    "full_name": "Priya Singh (PhD)",
    "email": "priya.phd@iitb.ac.in",
    "password": "priyasingh",
    "role": "Student",
    "department": { 
      "code": "CSE", 
      "name": "Computer Science", 
      "batch": "PhD-2022" 
    },
    "is_active": true,
    "permissions": { 
      "can_book_labs": true, 
      "can_book_auditorium": false 
    }
  },
  {
    "_id": "USER-006",
    "full_name": "Dean of Affairs",
    "email": "admin@test.com",
    "password": "123456789",
    "role": "Admin",
    "department": { 
      "code": "ADMIN", 
      "name": "Administration" 
    },
    "is_active": true,
    "permissions": { 
      "can_book_labs": true, 
      "can_book_auditorium": true 
    }
  },
  {
    "_id": "USER-007",
    "full_name": "Vikram (Alumni)",
    "email": "vikram.old@iitb.ac.in",
    "password": "vikramalumni",
    "role": "Student",
    "department": { 
      "code": "EE", 
      "name": "Electrical Engg", 
      "batch": "2023" 
    },
    "is_active": false, 
    "permissions": { 
      "can_book_labs": false, 
      "can_book_auditorium": false 
    }
  },
  {
    "_id": "USER-008",
    "full_name": "Sports Secretary",
    "email": "sports.sec@iitb.ac.in",
    "password": "sportssecretary",
    "role": "Student",
    "department": { 
      "code": "MECH", 
      "name": "Mechanical Engg",
      "batch": "2024"
    },
    "is_active": true,
    "permissions": { 
      "can_book_labs": false, 
      "can_book_auditorium": true 
    }
  },
  {
    "_id": "USER-009",
    "full_name": "Guest Lecturer",
    "email": "guest.lec@iitb.ac.in",
    "password": "guestlecturer",
    "role": "Faculty",
    "department": { 
      "code": "HUM", 
      "name": "Humanities" 
    },
    "is_active": true,
    "permissions": { 
      "can_book_labs": false, 
      "can_book_auditorium": true 
    }
  },
  {
    "_id": "USER-010",
    "full_name": "Rohan (Freshman)",
    "email": "rohan.f@iitb.ac.in",
    "password": "rohanfreshman",
    "role": "Student",
    "department": { 
      "code": "CSE", 
      "name": "Computer Science", 
      "batch": "2027" 
    },
    "is_active": true,
    "permissions": { 
      "can_book_labs": false, 
      "can_book_auditorium": false 
    }
  }
];

export const resourcesData = [
  {
    "_id": "RES-101",
    "name": "Lecture Hall 101",
    "category": "Academic",
    "sub_category": "Classroom",
    "capacity": 60,
    "location": { "zone": "Academic Area", "building": "LHC", "floor": 1 },
    "features": ["Projector", "Whiteboard", "AC"],
    "booking_rules": { 
      "requires_approval": false, 
      "allowed_roles": ["Student", "Faculty"] 
    },
    "status": "Active",
    "images": [
      "https://images.pexels.com/photos/207691/pexels-photo-207691.jpeg?auto=compress&cs=tinysrgb&w=800", // Large Hall
      "https://images.pexels.com/photos/256395/pexels-photo-256395.jpeg?auto=compress&cs=tinysrgb&w=800", // Empty Desks
      "https://images.pexels.com/photos/256417/pexels-photo-256417.jpeg?auto=compress&cs=tinysrgb&w=800", // Classroom View
      "https://images.pexels.com/photos/356065/pexels-photo-356065.jpeg?auto=compress&cs=tinysrgb&w=800"  // Students
    ]
  },
  {
    "_id": "RES-202",
    "name": "Main Auditorium",
    "category": "Event",
    "sub_category": "Auditorium",
    "capacity": 500,
    "location": { "zone": "Central Area", "building": "Convocation Hall", "floor": 0 },
    "features": ["Sound System", "Stage", "AC", "Projector"],
    "booking_rules": { 
      "requires_approval": true, 
      "allowed_roles": ["Faculty", "Admin", "Student"] 
    },
    "status": "Active",
    "images": [
      "https://images.pexels.com/photos/269140/pexels-photo-269140.jpeg?auto=compress&cs=tinysrgb&w=800", // Red Seats
      "https://images.pexels.com/photos/209678/pexels-photo-209678.jpeg?auto=compress&cs=tinysrgb&w=800", // Wide Stage
      "https://images.pexels.com/photos/713149/pexels-photo-713149.jpeg?auto=compress&cs=tinysrgb&w=800", // Audience View
      "https://images.pexels.com/photos/452726/pexels-photo-452726.jpeg?auto=compress&cs=tinysrgb&w=800"  // Dark Lighting
    ]
  },
  {
    "_id": "RES-303",
    "name": "CSE Software Lab 1",
    "category": "Lab",
    "sub_category": "Computer Lab",
    "capacity": 40,
    "location": { "zone": "Dept Area", "building": "CSE Dept", "floor": 2 },
    "features": ["Linux Workstations", "High-Speed Internet", "Printer"],
    "booking_rules": { 
      "requires_approval": false, 
      "allowed_roles": ["Student", "Faculty"] 
    },
    "status": "Active",
    "images": [
      "https://images.pexels.com/photos/1181263/pexels-photo-1181263.jpeg?auto=compress&cs=tinysrgb&w=800", // Coding
      "https://images.pexels.com/photos/4709285/pexels-photo-4709285.jpeg?auto=compress&cs=tinysrgb&w=800", // Modern Lab
      "https://images.pexels.com/photos/840996/pexels-photo-840996.jpeg?auto=compress&cs=tinysrgb&w=800",  // Row of PCs
      "https://images.pexels.com/photos/577585/pexels-photo-577585.jpeg?auto=compress&cs=tinysrgb&w=800"   // Code Screen
    ]
  },
  {
    "_id": "RES-404",
    "name": "Badminton Court 1",
    "category": "Sports",
    "sub_category": "Indoor Court",
    "capacity": 4,
    "location": { "zone": "Gymkhana", "building": "SAC", "floor": 1 },
    "features": ["Synthetic Court", "Lighting"],
    "booking_rules": { 
      "requires_approval": false, 
      "max_duration_hours": 1, 
      "allowed_roles": ["Student", "Faculty", "Staff"] 
    },
    "status": "Active",
    "images": [
      "https://images.pexels.com/photos/3660204/pexels-photo-3660204.jpeg?auto=compress&cs=tinysrgb&w=800", // Racket & Net
      "https://images.pexels.com/photos/11502115/pexels-photo-11502115.jpeg?auto=compress&cs=tinysrgb&w=800", // Court Lines
      "https://images.pexels.com/photos/1432039/pexels-photo-1432039.jpeg?auto=compress&cs=tinysrgb&w=800", // Indoor Sports
      "https://images.pexels.com/photos/2277981/pexels-photo-2277981.jpeg?auto=compress&cs=tinysrgb&w=800"  // Court View
    ]
  },
  {
    "_id": "RES-505",
    "name": "Conference Room A",
    "category": "Academic",
    "sub_category": "Meeting Room",
    "capacity": 15,
    "location": { "zone": "Admin Block", "building": "Main Building", "floor": 3 },
    "features": ["Video Conf", "AC", "Tea Machine"],
    "booking_rules": { 
      "requires_approval": true, 
      "allowed_roles": ["Faculty", "Admin"] 
    },
    "status": "Active",
    "images": [
      "https://images.pexels.com/photos/1181396/pexels-photo-1181396.jpeg?auto=compress&cs=tinysrgb&w=800", // Meeting Table
      "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800", // Boardroom
      "https://images.pexels.com/photos/1595385/pexels-photo-1595385.jpeg?auto=compress&cs=tinysrgb&w=800", // Glass Walls
      "https://images.pexels.com/photos/416320/pexels-photo-416320.jpeg?auto=compress&cs=tinysrgb&w=800"   // Office
    ]
  },
  {
    "_id": "RES-606",
    "name": "Chemistry Lab 2",
    "category": "Lab",
    "sub_category": "Wet Lab",
    "capacity": 30,
    "location": { "zone": "Science Block", "building": "Chemistry Dept", "floor": 1 },
    "features": ["Fume Hoods", "Safety Showers"],
    "booking_rules": { 
      "requires_approval": true, 
      "allowed_roles": ["Faculty", "Student"] 
    },
    "status": "Maintenance",
    "images": [
      "https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=800", // Test Tubes
      "https://images.pexels.com/photos/2280568/pexels-photo-2280568.jpeg?auto=compress&cs=tinysrgb&w=800", // Lab Coat
      "https://images.pexels.com/photos/356040/pexels-photo-356040.jpeg?auto=compress&cs=tinysrgb&w=800",  // Microscope
      "https://images.pexels.com/photos/3735709/pexels-photo-3735709.jpeg?auto=compress&cs=tinysrgb&w=800" // Science
    ]
  },
  {
    "_id": "RES-707",
    "name": "Cricket Ground",
    "category": "Sports",
    "sub_category": "Outdoor Field",
    "capacity": 22,
    "location": { "zone": "Gymkhana", "building": "Outdoor Grounds", "floor": 0 },
    "features": ["Floodlights", "Grass Pitch"],
    "booking_rules": { 
      "requires_approval": true, 
      "allowed_roles": ["Student"] 
    },
    "status": "Active",
    "images": [
      "https://images.pexels.com/photos/945471/pexels-photo-945471.jpeg?auto=compress&cs=tinysrgb&w=800",  // Field Stadium
      "https://images.pexels.com/photos/3657154/pexels-photo-3657154.jpeg?auto=compress&cs=tinysrgb&w=800", // Cricket Ball
      "https://images.pexels.com/photos/13502500/pexels-photo-13502500.jpeg?auto=compress&cs=tinysrgb&w=800", // Grass Pitch
      "https://images.pexels.com/photos/976873/pexels-photo-976873.jpeg?auto=compress&cs=tinysrgb&w=800"   // Playing Field
    ]
  },
  {
    "_id": "RES-808",
    "name": "Old Seminar Hall",
    "category": "Academic",
    "sub_category": "Hall",
    "capacity": 100,
    "location": { "zone": "Old Campus", "building": "Heritage Block", "floor": 1 },
    "features": ["Blackboard", "Fans"],
    "booking_rules": { 
      "requires_approval": false, 
      "allowed_roles": ["Faculty"] 
    },
    "status": "InActive",
    "images": [
      "https://images.pexels.com/photos/256395/pexels-photo-256395.jpeg?auto=compress&cs=tinysrgb&w=800",  // Vintage Classroom
      "https://images.pexels.com/photos/2982449/pexels-photo-2982449.jpeg?auto=compress&cs=tinysrgb&w=800", // Lecture Hall
      "https://images.pexels.com/photos/159844/cellular-education-classroom-school-159844.jpeg?auto=compress&cs=tinysrgb&w=800", // Old School
      "https://images.pexels.com/photos/207000/pexels-photo-207000.jpeg?auto=compress&cs=tinysrgb&w=800"   // Architecture
    ]
  },
  {
    "_id": "RES-909",
    "name": "Makerspace 3D Printing",
    "category": "Lab",
    "sub_category": "Workshop",
    "capacity": 10,
    "location": { "zone": "Innovation Centre", "building": "Tinkering Lab", "floor": 0 },
    "features": ["3D Printers", "Laser Cutter"],
    "booking_rules": { 
      "requires_approval": false, 
      "allowed_roles": ["Student"] 
    },
    "status": "Active",
    "images": [
      "https://images.pexels.com/photos/3825527/pexels-photo-3825527.jpeg?auto=compress&cs=tinysrgb&w=800", // Robot Arm
      "https://images.pexels.com/photos/3912981/pexels-photo-3912981.jpeg?auto=compress&cs=tinysrgb&w=800", // Tech Lab
      "https://images.pexels.com/photos/3912953/pexels-photo-3912953.jpeg?auto=compress&cs=tinysrgb&w=800", // Electronics
      "https://images.pexels.com/photos/3825586/pexels-photo-3825586.jpeg?auto=compress&cs=tinysrgb&w=800"  // Engineering
    ]
  },
  {
    "_id": "RES-010",
    "name": "Yoga Room",
    "category": "Sports",
    "sub_category": "Studio",
    "capacity": 20,
    "location": { "zone": "Gymkhana", "building": "SAC", "floor": 2 },
    "features": ["Mats", "Mirrors", "Speaker"],
    "booking_rules": { 
      "requires_approval": false, 
      "allowed_roles": ["Student", "Staff", "Faculty"] 
    },
    "status": "Active",
    "images": [
      "https://images.pexels.com/photos/3822864/pexels-photo-3822864.jpeg?auto=compress&cs=tinysrgb&w=800", // Yoga Mats
      "https://images.pexels.com/photos/3820283/pexels-photo-3820283.jpeg?auto=compress&cs=tinysrgb&w=800", // Stretching
      "https://images.pexels.com/photos/4056723/pexels-photo-4056723.jpeg?auto=compress&cs=tinysrgb&w=800", // Meditation
      "https://images.pexels.com/photos/3094215/pexels-photo-3094215.jpeg?auto=compress&cs=tinysrgb&w=800"  // Peaceful Room
    ]
  }
];

export const bookingsData = [
  {
    "_id": "BOOK-0001",
    "user_id": "USER-001",
    "user_snapshot": { "name": "Rahul Sharma", "role": "Student", "dept": "CSE" },
    "resource_id": "RES-101",
    "resource_snapshot": { "name": "Lecture Hall 101", "building": "LHC", "category": "Academic" },
    "start_time": "2025-11-01T09:00:00.000Z",
    "end_time": "2025-11-01T11:00:00.000Z",
    "date": "2025-11-01T00:00:00.000Z",
    "purpose": "Study Group",
    "status": "Confirmed"
  },
  {
    "_id": "BOOK-0002",
    "user_id": "USER-002",
    "user_snapshot": { "name": "Dr. Aditi Verma", "role": "Faculty", "dept": "CSE" },
    "resource_id": "RES-101",
    "resource_snapshot": { "name": "Lecture Hall 101", "building": "LHC", "category": "Academic" },
    "start_time": "2025-11-02T14:00:00.000Z",
    "end_time": "2025-11-02T16:00:00.000Z",
    "date": "2025-11-02T00:00:00.000Z",
    "purpose": "Extra Class",
    "status": "Confirmed"
  },
  {
    "_id": "BOOK-0003",
    "user_id": "USER-004",
    "user_snapshot": { "name": "Amit Patel", "role": "Student", "dept": "MECH" },
    "resource_id": "RES-404",
    "resource_snapshot": { "name": "Badminton Court 1", "building": "SAC", "category": "Sports" },
    "start_time": "2025-11-03T18:00:00.000Z",
    "end_time": "2025-11-03T19:00:00.000Z",
    "date": "2025-11-03T00:00:00.000Z",
    "purpose": "Practice Match",
    "status": "Confirmed"
  },
  {
    "_id": "BOOK-0004",
    "user_id": "USER-004",
    "user_snapshot": { "name": "Amit Patel", "role": "Student", "dept": "MECH" },
    "resource_id": "RES-404",
    "resource_snapshot": { "name": "Badminton Court 1", "building": "SAC", "category": "Sports" },
    "start_time": "2025-11-04T18:00:00.000Z",
    "end_time": "2025-11-04T19:00:00.000Z",
    "date": "2025-11-04T00:00:00.000Z",
    "purpose": "Practice Match",
    "status": "Cancelled"
  },
  {
    "_id": "BOOK-0005",
    "user_id": "USER-005",
    "user_snapshot": { "name": "Priya Singh", "role": "Student", "dept": "CSE" },
    "resource_id": "RES-303",
    "resource_snapshot": { "name": "CSE Software Lab 1", "building": "CSE Dept", "category": "Lab" },
    "start_time": "2025-11-05T10:00:00.000Z",
    "end_time": "2025-11-05T13:00:00.000Z",
    "date": "2025-11-05T00:00:00.000Z",
    "purpose": "Project Work",
    "status": "Pending"
  },
  {
    "_id": "BOOK-0006",
    "user_id": "USER-006",
    "user_snapshot": { "name": "Dean of Affairs", "role": "Admin", "dept": "ADMIN" },
    "resource_id": "RES-202",
    "resource_snapshot": { "name": "Main Auditorium", "building": "Convocation Hall", "category": "Event" },
    "start_time": "2025-12-01T09:00:00.000Z",
    "end_time": "2025-12-01T12:00:00.000Z",
    "date": "2025-12-01T00:00:00.000Z",
    "purpose": "Orientation Ceremony",
    "status": "Confirmed"
  },
  {
    "_id": "BOOK-0007",
    "user_id": "USER-001",
    "user_snapshot": { "name": "Rahul Sharma", "role": "Student", "dept": "CSE" },
    "resource_id": "RES-404",
    "resource_snapshot": { "name": "Badminton Court 1", "building": "SAC", "category": "Sports" },
    "start_time": "2025-11-06T17:00:00.000Z",
    "end_time": "2025-11-06T18:00:00.000Z",
    "date": "2025-11-06T00:00:00.000Z",
    "purpose": "Evening Game",
    "status": "Confirmed"
  },
  {
    "_id": "BOOK-0008",
    "user_id": "USER-003",
    "user_snapshot": { "name": "Suresh", "role": "Staff", "dept": "EE" },
    "resource_id": "RES-505",
    "resource_snapshot": { "name": "Conference Room A", "building": "Main Building", "category": "Academic" },
    "start_time": "2025-11-07T11:00:00.000Z",
    "end_time": "2025-11-07T12:00:00.000Z",
    "date": "2025-11-07T00:00:00.000Z",
    "purpose": "Staff Meeting",
    "status": "Confirmed"
  },
  {
    "_id": "BOOK-0009",
    "user_id": "USER-001",
    "user_snapshot": { "name": "Rahul Sharma", "role": "Student", "dept": "CSE" },
    "resource_id": "RES-101",
    "resource_snapshot": { "name": "Lecture Hall 101", "building": "LHC", "category": "Academic" },
    "start_time": "2025-11-08T09:00:00.000Z",
    "end_time": "2025-11-08T10:00:00.000Z",
    "date": "2025-11-08T00:00:00.000Z",
    "purpose": "Quiz Prep",
    "status": "Cancelled"
  },
  {
    "_id": "BOOK-0010",
    "user_id": "USER-005",
    "user_snapshot": { "name": "Priya Singh", "role": "Student", "dept": "CSE" },
    "resource_id": "RES-303",
    "resource_snapshot": { "name": "CSE Software Lab 1", "building": "CSE Dept", "category": "Lab" },
    "start_time": "2025-11-09T14:00:00.000Z",
    "end_time": "2025-11-09T16:00:00.000Z",
    "date": "2025-11-09T00:00:00.000Z",
    "purpose": "Hackathon Prep",
    "status": "Confirmed"
  }
]
