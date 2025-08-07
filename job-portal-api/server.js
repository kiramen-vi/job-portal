const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes needed for SignIn, SignUp, Forgot Password, OTP, Profile
app.use('/api/auth', require('./routes/authRoutes'));   // Register, Login, Forgot Password, OTP
app.use('/api/users', require('./routes/userRoutes'));  // Profile (JWT protected)

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`✅ Server running on port ${PORT}`));
