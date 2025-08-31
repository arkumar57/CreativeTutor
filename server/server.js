const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('Connected to MongoDB'))
  .catch(err => console.error('MongoDB connection error:', err));

// Tutor Schema
const tutorSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  expertise: { type: String, required: true },
  experience: { type: Number, required: true },
  about: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

const Tutor = mongoose.model('Tutor', tutorSchema);

// Routes
app.post('/api/tutors/register', async (req, res) => {
  try {
    console.log('Received registration request:', req.body); // Debug log

    // Validate required fields
    const requiredFields = ['fullName', 'email', 'expertise', 'experience', 'about'];
    const missingFields = requiredFields.filter(field => !req.body[field]);
    
    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missingFields.join(', ')}`
      });
    }

    const tutor = new Tutor(req.body);
    await tutor.save();
    
    console.log('Tutor saved successfully:', tutor); // Debug log
    
    res.status(201).json({ 
      success: true, 
      message: 'Registration successful',
      tutor 
    });
  } catch (error) {
    console.error('Server error:', error); // Debug log

    if (error.code === 11000) {
      res.status(400).json({ 
        success: false, 
        message: 'Email already registered' 
      });
    } else if (error.name === 'ValidationError') {
      res.status(400).json({ 
        success: false, 
        message: 'Validation error', 
        errors: Object.values(error.errors).map(err => err.message)
      });
    } else {
      res.status(500).json({ 
        success: false, 
        message: 'Registration failed', 
        error: error.message 
      });
    }
  }
});

// Get all tutors
app.get('/api/tutors', async (req, res) => {
  try {
    const tutors = await Tutor.find();
    res.json(tutors);
  } catch (error) {
    console.error('Error fetching tutors:', error); // Debug log
    res.status(500).json({ 
      success: false, 
      message: 'Error fetching tutors', 
      error: error.message 
    });
  }
});

const PORT = process.env.PORT || 5001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
}); 