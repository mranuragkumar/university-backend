const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// University data
const universities = {
  '1': {
    id: '1',
    name: 'TechVista University',
    overview: 'TechVista University is a premier private institution established in 2010, offering cutting-edge programs in technology, business, and engineering. With state-of-the-art infrastructure and industry-aligned curriculum, we prepare students for global careers.',
    courses: [
      { id: 'cs', name: 'Computer Science Engineering', duration: '4 years' },
      { id: 'it', name: 'Information Technology', duration: '4 years' },
      { id: 'ece', name: 'Electronics & Communication', duration: '4 years' },
      { id: 'mech', name: 'Mechanical Engineering', duration: '4 years' },
      { id: 'mba', name: 'Master of Business Administration', duration: '2 years' },
      { id: 'bba', name: 'Bachelor of Business Administration', duration: '3 years' }
    ],
    placements: {
      averagePackage: '₹8.5 LPA',
      highestPackage: '₹45 LPA',
      topRecruiters: ['Google', 'Microsoft', 'Amazon', 'TCS', 'Infosys', 'Wipro', 'Accenture', 'IBM'],
      placementRate: '92%'
    },
    facilities: [
      'Modern Library with 50,000+ books',
      '24/7 Wi-Fi enabled campus',
      'Advanced Computer Labs',
      'Sports Complex & Gymnasium',
      'Hostel Accommodation',
      'Cafeteria & Food Court',
      'Medical Facilities',
      'Transportation Services'
    ]
  },
  '2': {
    id: '2',
    name: 'Global Excellence University',
    overview: 'Global Excellence University, founded in 2005, is a leading private university known for academic excellence and innovation. We offer diverse programs across multiple disciplines with a focus on holistic development and industry partnerships.',
    courses: [
      { id: 'law', name: 'Bachelor of Laws (LLB)', duration: '3 years' },
      { id: 'med', name: 'Bachelor of Medicine (MBBS)', duration: '5.5 years' },
      { id: 'pharm', name: 'Bachelor of Pharmacy', duration: '4 years' },
      { id: 'arch', name: 'Bachelor of Architecture', duration: '5 years' },
      { id: 'mcom', name: 'Master of Commerce', duration: '2 years' },
      { id: 'mca', name: 'Master of Computer Applications', duration: '2 years' }
    ],
    placements: {
      averagePackage: '₹7.2 LPA',
      highestPackage: '₹38 LPA',
      topRecruiters: ['Deloitte', 'PwC', 'EY', 'KPMG', 'HDFC Bank', 'ICICI Bank', 'HCL', 'Tech Mahindra'],
      placementRate: '88%'
    },
    facilities: [
      'Central Library with digital resources',
      'Research Centers & Labs',
      'Auditorium & Conference Halls',
      'Student Activity Center',
      'Hostel with modern amenities',
      'Healthcare Center',
      'Banking & ATM facilities',
      'Career Counseling Cell'
    ]
  }
};

// Course fees data
const courseFees = {
  '1': {
    'cs': { min: 120000, max: 150000 },
    'it': { min: 110000, max: 140000 },
    'ece': { min: 100000, max: 130000 },
    'mech': { min: 90000, max: 120000 },
    'mba': { min: 200000, max: 250000 },
    'bba': { min: 80000, max: 100000 }
  },
  '2': {
    'law': { min: 150000, max: 180000 },
    'med': { min: 500000, max: 800000 },
    'pharm': { min: 130000, max: 160000 },
    'arch': { min: 180000, max: 220000 },
    'mcom': { min: 60000, max: 80000 },
    'mca': { min: 100000, max: 130000 }
  }
};

// API Routes

// GET /api/university/:id
app.get('/api/university/:id', (req, res) => {
  const { id } = req.params;
  const university = universities[id];
  
  if (!university) {
    return res.status(404).json({ error: 'University not found' });
  }
  
  res.json({
    id: university.id,
    name: university.name,
    overview: university.overview,
    courses: university.courses,
    placements: university.placements,
    facilities: university.facilities
  });
});

// GET /api/university/:id/fees?course=xyz
app.get('/api/university/:id/fees', (req, res) => {
  const { id } = req.params;
  const { course } = req.query;
  
  if (!courseFees[id] || !courseFees[id][course]) {
    return res.status(404).json({ error: 'Course fees not found' });
  }
  
  const fees = courseFees[id][course];
  res.json({
    course: course,
    min: fees.min,
    max: fees.max,
    currency: 'INR'
  });
});

// GET /api/university/:id/fullinfo
app.get('/api/university/:id/fullinfo', (req, res) => {
  const { id } = req.params;
  const university = universities[id];
  
  if (!university) {
    return res.status(404).json({ error: 'University not found' });
  }
  
  // Nested JSON response
  res.json({
    university: {
      basicInfo: {
        id: university.id,
        name: university.name,
        established: id === '1' ? '2010' : '2005',
        type: 'Private',
        location: id === '1' ? 'Bangalore, Karnataka' : 'Mumbai, Maharashtra'
      },
      academic: {
        overview: university.overview,
        courses: university.courses.map(course => ({
          details: {
            id: course.id,
            name: course.name,
            duration: course.duration,
            fees: courseFees[id][course.id] ? {
              annual: {
                min: courseFees[id][course.id].min,
                max: courseFees[id][course.id].max
              }
            } : null
          }
        })),
        totalCourses: university.courses.length
      },
      career: {
        placements: {
          statistics: {
            averagePackage: university.placements.averagePackage,
            highestPackage: university.placements.highestPackage,
            placementRate: university.placements.placementRate
          },
          recruiters: {
            companies: university.placements.topRecruiters,
            count: university.placements.topRecruiters.length
          }
        }
      },
      infrastructure: {
        facilities: university.facilities.map((facility, index) => ({
          id: index + 1,
          name: facility
        })),
        totalFacilities: university.facilities.length
      }
    }
  });
});

// POST /api/test/echo
app.post('/api/test/echo', (req, res) => {
  res.json({
    message: 'Echo successful',
    received: req.body,
    timestamp: new Date().toISOString()
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'API is running' });
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API Base URL: http://localhost:${PORT}/api`);
});

