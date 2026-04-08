require('dotenv').config();
const express = require('express');  //App create
const cors = require('cors');

const app = express();

const connectDB = require('./config/db');
connectDB();

// ✅ middleware
app.use(cors());  //CORS → frontend-backend connect
app.use(express.json());  //JSON → data accept

// ✅ test route
app.get('/', (req, res) => {
  res.send("Server Running...");
});

// ✅ job routes (IMPORTANT)
const jobRoutes = require('./routes/jobRoutes'); 
app.use('/api/jobs', jobRoutes); //job related apis

// ✅ start server
app.listen(5000, () => {
  console.log("Server running on port 5000");
});