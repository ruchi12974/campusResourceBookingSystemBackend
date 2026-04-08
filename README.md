 

# Campus Resource Booking System (Backend)  

The server-side API for the Campus Resource Booking System. Built with **Node.js**, **Express**, and **MongoDB**. It handles user authentication, resource management, and booking logic.

###  Quick Links
- **Live API Base URL:** [https://dashboard.render.com/web/srv-d52fl0l6ubrc739tn58g]
- **Frontend Repository:** [Link to Frontend Repo](https://github.com/ruchi12974/campusResourceBookingFrontend)



## 🛠️ Tech Stack
- **Server:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT (JSON Web Tokens)
- **Security:** bcryptjs, cors, dotenv

---

## Getting Started Locally

### 1. Clone the Repository
```bash
git clone [https://github.com/ruchi12974/CampusResourceBooking]()
cd backend 
``` 

# Install Dependancies 
npm install 

## Environment Setup
Create a .env file in the root directory. You will need a MongoDB URI (local or Atlas).

# .env file configuration
PORT=5000
MONGO_URI=mongodb+srv://<your_username>:<your_password>@cluster0.mongodb.net/campusDB
JWT_SECRET=put_any_strong_secret_here

### run the server 
npm start 
npm run dev 
node src/server.js


# your backend will run successfully now.