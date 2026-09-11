const express = require('express');
const cors = require('cors');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 5000;
const JWT_SECRET = 'devpulse-secret-key-2024';

// Middleware
app.use(cors());
app.use(express.json());

// ============================================
// IN-MEMORY DATABASE
// ============================================

let users = [
  {
    id: '1',
    registrationNumber: '22BRS1342',
    fullName: 'Arjun Sharma',
    email: 'arjun.sharma@vitstudent.ac.in',
    branch: 'BRS',
    year: 3,
    password: bcrypt.hashSync('Password@12345', 10), // hashed: Password@12345
    bio: 'Full-stack developer passionate about building scalable applications.',
    skills: ['React', 'Node.js', 'MongoDB', 'TypeScript', 'AWS'],
    github: 'github.com/arjunsharma',
    portfolio: 'arjunsharma.dev',
    createdAt: new Date()
  }
];

let projects = [
  {
    id: '1',
    title: 'AI Study Assistant',
    description: 'Building an intelligent study companion using NLP and ML.',
    type: 'Academic',
    maxMembers: 5,
    currentMembers: 3,
    members: ['1', '2', '3'],
    requiredSkills: ['Python', 'NLP', 'Machine Learning'],
    postedBy: '1',
    deadline: '2024-10-15',
    status: 'recruiting',
    createdAt: new Date()
  },
  {
    id: '2',
    title: 'Campus Social Network',
    description: 'Social platform connecting VIT students for collaboration.',
    type: 'Competitive',
    maxMembers: 6,
    currentMembers: 4,
    members: ['1', '4', '5', '6'],
    requiredSkills: ['React', 'Node.js', 'MongoDB'],
    postedBy: '1',
    deadline: '2024-11-30',
    status: 'ongoing',
    createdAt: new Date()
  },
  {
    id: '3',
    title: 'Portfolio Website',
    description: 'Personal portfolio website showcasing projects and skills.',
    type: 'Personal',
    maxMembers: 2,
    currentMembers: 2,
    members: ['1', '7'],
    requiredSkills: ['React', 'Tailwind CSS'],
    postedBy: '1',
    deadline: '2024-09-20',
    status: 'completed',
    createdAt: new Date()
  },
  {
    id: '4',
    title: 'IoT Weather Station',
    description: 'Building a weather monitoring system using IoT devices.',
    type: 'Research',
    maxMembers: 4,
    currentMembers: 2,
    members: ['2', '3'],
    requiredSkills: ['Arduino', 'AWS', 'IoT'],
    postedBy: '2',
    deadline: '2024-12-01',
    status: 'recruiting',
    createdAt: new Date()
  },
  {
    id: '5',
    title: 'Blockchain Supply Chain',
    description: 'Implementing blockchain for supply chain transparency.',
    type: 'Research',
    maxMembers: 5,
    currentMembers: 2,
    members: ['3', '4'],
    requiredSkills: ['Blockchain', 'Solidity', 'Web3'],
    postedBy: '3',
    deadline: '2025-01-15',
    status: 'recruiting',
    createdAt: new Date()
  },
  {
    id: '6',
    title: 'Mobile Finance App',
    description: 'Building a Flutter-based personal finance management app.',
    type: 'Academic',
    maxMembers: 3,
    currentMembers: 2,
    members: ['4', '5'],
    requiredSkills: ['Flutter', 'Firebase'],
    postedBy: '4',
    deadline: '2024-10-30',
    status: 'recruiting',
    createdAt: new Date()
  }
];

let applications = [
  {
    id: '1',
    userId: '1',
    projectId: '1',
    message: 'I have experience with machine learning and would love to join!',
    status: 'pending',
    submittedAt: new Date()
  },
  {
    id: '2',
    userId: '1',
    projectId: '2',
    message: 'Great project! I can contribute with full-stack development.',
    status: 'approved',
    submittedAt: new Date()
  }
];

// ============================================
// UTILITY FUNCTIONS
// ============================================

function generateToken(userId) {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: '7d' });
}

function authenticateToken(req, res, next) {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) return res.status(401).json({ message: 'No token provided' });

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) return res.status(403).json({ message: 'Invalid token' });
    req.userId = user.userId;
    next();
  });
}

// ============================================
// AUTHENTICATION ROUTES
// ============================================

// Login
app.post('/api/auth/login', (req, res) => {
  const { registrationNumber, password } = req.body;

  if (!registrationNumber || !password) {
    return res.status(400).json({ message: 'Missing credentials' });
  }

  const user = users.find(u => u.registrationNumber === registrationNumber);
  if (!user) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const passwordMatch = bcrypt.compareSync(password, user.password);
  if (!passwordMatch) {
    return res.status(401).json({ message: 'Invalid credentials' });
  }

  const token = generateToken(user.id);
  const userData = { ...user };
  delete userData.password;

  res.json({ 
    success: true, 
    token, 
    user: userData,
    message: 'Login successful' 
  });
});

// Sign Up
app.post('/api/auth/signup', (req, res) => {
  const { registrationNumber, fullName, email, password } = req.body;

  // Validation
  if (!registrationNumber || !fullName || !email || !password) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  // Check if user already exists
  if (users.find(u => u.registrationNumber === registrationNumber)) {
    return res.status(400).json({ message: 'Registration number already exists' });
  }

  // Extract branch from registration number (e.g., 22BRS1342 -> BRS)
  const branchMatch = registrationNumber.match(/\d{2}([A-Z]{2,3})\d{4}/);
  const branch = branchMatch ? branchMatch[1] : 'BCE';

  const newUser = {
    id: crypto.randomBytes(8).toString('hex'),
    registrationNumber,
    fullName,
    email,
    branch,
    year: 3,
    password: bcrypt.hashSync(password, 10),
    bio: '',
    skills: [],
    github: '',
    portfolio: '',
    createdAt: new Date()
  };

  users.push(newUser);
  const token = generateToken(newUser.id);
  const userData = { ...newUser };
  delete userData.password;

  res.status(201).json({ 
    success: true, 
    token, 
    user: userData,
    message: 'Signup successful' 
  });
});

// ============================================
// USER ROUTES
// ============================================

// Get current user
app.get('/api/users/me', authenticateToken, (req, res) => {
  const user = users.find(u => u.id === req.userId);
  if (!user) return res.status(404).json({ message: 'User not found' });

  const userData = { ...user };
  delete userData.password;
  res.json(userData);
});

// Update profile
app.put('/api/users/me', authenticateToken, (req, res) => {
  const user = users.find(u => u.id === req.userId);
  if (!user) return res.status(404).json({ message: 'User not found' });

  const { fullName, bio, skills, github, portfolio } = req.body;
  if (fullName) user.fullName = fullName;
  if (bio !== undefined) user.bio = bio;
  if (skills) user.skills = skills;
  if (github !== undefined) user.github = github;
  if (portfolio !== undefined) user.portfolio = portfolio;

  const userData = { ...user };
  delete userData.password;
  res.json({ success: true, user: userData });
});

// Get user by ID
app.get('/api/users/:id', (req, res) => {
  const user = users.find(u => u.id === req.params.id);
  if (!user) return res.status(404).json({ message: 'User not found' });

  const userData = { ...user };
  delete userData.password;
  res.json(userData);
});

// ============================================
// PROJECT ROUTES
// ============================================

// Get all projects
app.get('/api/projects', (req, res) => {
  res.json(projects);
});

// Get project by ID
app.get('/api/projects/:id', (req, res) => {
  const project = projects.find(p => p.id === req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });

  // Get member details
  const memberDetails = project.members.map(memberId => {
    const user = users.find(u => u.id === memberId);
    return user ? { id: user.id, fullName: user.fullName, branch: user.branch } : null;
  }).filter(Boolean);

  res.json({ ...project, memberDetails });
});

// Create project
app.post('/api/projects', authenticateToken, (req, res) => {
  const { title, description, type, maxMembers, requiredSkills, deadline } = req.body;

  if (!title || !description || !type) {
    return res.status(400).json({ message: 'Missing required fields' });
  }

  const newProject = {
    id: crypto.randomBytes(8).toString('hex'),
    title,
    description,
    type,
    maxMembers: maxMembers || 4,
    currentMembers: 1,
    members: [req.userId],
    requiredSkills: requiredSkills || [],
    postedBy: req.userId,
    deadline: deadline || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
    status: 'recruiting',
    createdAt: new Date()
  };

  projects.push(newProject);
  res.status(201).json({ success: true, project: newProject });
});

// Update project
app.put('/api/projects/:id', authenticateToken, (req, res) => {
  const project = projects.find(p => p.id === req.params.id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (project.postedBy !== req.userId) return res.status(403).json({ message: 'Unauthorized' });

  const { title, description, status, deadline } = req.body;
  if (title) project.title = title;
  if (description) project.description = description;
  if (status) project.status = status;
  if (deadline) project.deadline = deadline;

  res.json({ success: true, project });
});

// Get user's projects
app.get('/api/users/me/projects', authenticateToken, (req, res) => {
  const userProjects = projects.filter(p => p.postedBy === req.userId);
  res.json(userProjects);
});

// ============================================
// APPLICATION ROUTES
// ============================================

// Apply to project
app.post('/api/projects/:projectId/apply', authenticateToken, (req, res) => {
  const { message } = req.body;
  const project = projects.find(p => p.id === req.params.projectId);

  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (project.members.includes(req.userId)) {
    return res.status(400).json({ message: 'Already a member' });
  }

  // Check if already applied
  if (applications.find(a => a.userId === req.userId && a.projectId === req.params.projectId)) {
    return res.status(400).json({ message: 'Already applied' });
  }

  const newApplication = {
    id: crypto.randomBytes(8).toString('hex'),
    userId: req.userId,
    projectId: req.params.projectId,
    message: message || '',
    status: 'pending',
    submittedAt: new Date()
  };

  applications.push(newApplication);
  res.status(201).json({ success: true, application: newApplication });
});

// Get applications for user's projects
app.get('/api/projects/:projectId/applications', authenticateToken, (req, res) => {
  const project = projects.find(p => p.id === req.params.projectId);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (project.postedBy !== req.userId) return res.status(403).json({ message: 'Unauthorized' });

  const projectApps = applications.filter(a => a.projectId === req.params.projectId);
  const appsWithDetails = projectApps.map(app => {
    const user = users.find(u => u.id === app.userId);
    return { ...app, applicant: user ? { id: user.id, fullName: user.fullName, branch: user.branch, email: user.email } : null };
  });

  res.json(appsWithDetails);
});

// Get user's applications
app.get('/api/users/me/applications', authenticateToken, (req, res) => {
  const userApps = applications.filter(a => a.userId === req.userId);
  const appsWithDetails = userApps.map(app => {
    const project = projects.find(p => p.id === app.projectId);
    return { ...app, project };
  });

  res.json(appsWithDetails);
});

// Update application status
app.put('/api/applications/:id', authenticateToken, (req, res) => {
  const { status } = req.body;
  const application = applications.find(a => a.id === req.params.id);

  if (!application) return res.status(404).json({ message: 'Application not found' });

  const project = projects.find(p => p.id === application.projectId);
  if (project.postedBy !== req.userId) return res.status(403).json({ message: 'Unauthorized' });

  application.status = status;

  // If approved, add user to project
  if (status === 'approved' && !project.members.includes(application.userId)) {
    project.members.push(application.userId);
    project.currentMembers = project.members.length;
  }

  res.json({ success: true, application });
});

// ============================================
// STATS ROUTE
// ============================================

app.get('/api/stats', (req, res) => {
  res.json({
    totalProjects: projects.length,
    activeProjects: projects.filter(p => p.status === 'recruiting').length,
    totalUsers: users.length,
    teamFormed: Math.floor(Math.random() * 15) + 10
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'ok', 
    message: 'DevPulse API is running',
    timestamp: new Date()
  });
});

// ============================================
// START SERVER
// ============================================

app.listen(PORT, () => {
  console.log(`\n🚀 DevPulse Backend Running on http://localhost:${PORT}`);
  console.log(`\n📝 Demo Account Credentials:`);
  console.log(`   Registration Number: 22BRS1342`);
  console.log(`   Password: Password@12345\n`);
});