# DevPulse - Student Project Teammate Matchmaker

A fully functional web application connecting VIT Chennai students for collaborative projects.

## 🚀 Quick Start

### Prerequisites
- Node.js v16+ (installed)
- A modern web browser

### 1. Backend Setup & Start

The backend is **already running** on `http://localhost:5000`

If you need to restart it:

```bash
cd backend
npm install  # One-time installation
npm start    # Starts on port 5000
```

**Backend Output:**
```
🚀 DevPulse Backend Running on http://localhost:5000

📝 Demo Account Credentials:
   Registration Number: 22BRS1342
   Password: Password@12345
```

### 2. Open Frontend

Open the demo guide: [DEMO.html](./DEMO.html)

Or directly access the frontend:
- Open: `frontend/index.html` in your browser (File → Open)
- Or navigate to: `file:///c:/Users/Lenovo/Documents/Software project/DevPulse/frontend/index.html`

---

## 🔐 Demo Account

**Use these credentials to login:**

```
Registration Number: 22BRS1342
Password: Password@12345
```

This account has:
- 3 active projects (AI Study Assistant, Campus Social Network, Portfolio Website)
- 2 pending/approved applications
- Full profile with skills and portfolio links
- Access to all features

---

## ✨ Features Implemented

### ✅ Authentication
- [x] User Signup with form validation
- [x] User Login with JWT tokens
- [x] Registration number format validation (YYBRANCH####)
- [x] VIT email validation (@vitstudent.ac.in)
- [x] Password strength requirements
- [x] Secure token storage in localStorage

### ✅ Project Management
- [x] View all available projects (6+ sample projects)
- [x] Search projects by title/description
- [x] Filter by project type (Academic, Competitive, Research)
- [x] Sort by deadline, popularity, members
- [x] View detailed project information
- [x] Create new projects
- [x] Update project status (Recruiting/Ongoing/Completed)
- [x] Track member count and deadlines

### ✅ Application System
- [x] Apply to projects with custom messages
- [x] Track application status (Pending/Approved/Rejected)
- [x] View all submitted applications
- [x] Withdraw applications
- [x] Accept/Reject applications for your projects

### ✅ User Profile
- [x] View profile information (name, branch, year, email)
- [x] Display skills with proficiency levels
- [x] Show portfolio/GitHub links
- [x] View project experience
- [x] Edit profile information
- [x] Update skills and bio

### ✅ Workspace Dashboard
- [x] "My Projects" tab showing all created projects
- [x] "My Applications" tab showing application status
- [x] Filter projects by status
- [x] View applications and their status
- [x] Quick actions for project management

### ✅ UI/UX
- [x] Modern dark theme with gradient accents
- [x] Responsive design (desktop/tablet/mobile)
- [x] Smooth animations and transitions
- [x] Modal dialogs for forms
- [x] Loading states on buttons
- [x] Error handling with user-friendly messages
- [x] Professional color scheme (indigo #6366f1, pink #ec4899)

---

## 📁 Project Structure

```
DevPulse/
├── frontend/
│   ├── index.html              # Home page
│   ├── login.html              # Authentication page
│   ├── explore.html            # Project discovery page
│   ├── workspace.html          # User dashboard
│   ├── profile.html            # User profile page
│   ├── styles/
│   │   ├── style.css           # Global styles & design system
│   │   ├── header.css          # Navigation styling
│   │   ├── home.css            # Home page styling
│   │   ├── auth.css            # Auth page styling
│   │   ├── explore.css         # Explore page styling
│   │   ├── workspace.css       # Workspace styling
│   │   └── profile.css         # Profile styling
│   └── js/
│       ├── main.js             # Core functionality
│       ├── auth.js             # Authentication logic
│       ├── explore.js          # Project discovery logic
│       ├── workspace.js        # Workspace functionality
│       └── profile.js          # Profile functionality
├── backend/
│   ├── index.js                # Express server & API routes
│   ├── package.json            # Dependencies
│   └── Dockerfile              # Container configuration
├── DEMO.html                   # Interactive demo guide
├── README.md                   # This file
└── docker-compose.yml          # Multi-container setup
```

---

## 🔌 API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/signup` - User registration

### Users
- `GET /api/users/me` - Get current user profile
- `PUT /api/users/me` - Update user profile
- `GET /api/users/:id` - Get user by ID

### Projects
- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create new project
- `GET /api/projects/:id` - Get project details
- `PUT /api/projects/:id` - Update project
- `GET /api/users/me/projects` - Get user's projects

### Applications
- `POST /api/projects/:id/apply` - Apply to project
- `GET /api/projects/:id/applications` - Get project applications
- `PUT /api/applications/:id` - Update application status
- `GET /api/users/me/applications` - Get user's applications

### Stats
- `GET /api/stats` - Get platform statistics
- `GET /api/health` - Health check

---

## 🎯 How to Use the Demo

### Scenario 1: Login & Explore
1. Open the frontend
2. Click "Sign In"
3. Enter: `22BRS1342` and `Password@12345`
4. Go to "Explorer" tab
5. Search, filter, and sort projects
6. Click on any project to view details
7. Apply with a custom message

### Scenario 2: Manage Workspace
1. After login, go to "My Workspace"
2. View your 3 sample projects in "My Projects" tab
3. Check application status in "My Applications" tab
4. View pending, approved, and rejected applications
5. Create a new project using "Create Project" button

### Scenario 3: Edit Profile
1. Click profile icon (top right)
2. View your profile information
3. Click "Edit Profile" button
4. Update your name and bio
5. See changes saved to the backend

### Scenario 4: Create & Manage Project
1. Click "Create Project" button
2. Fill in project details
3. Project appears in your workspace
4. Change status from "Recruiting" → "Ongoing" → "Completed"

---

## 🛠️ Technology Stack

### Frontend
- HTML5, CSS3, JavaScript (Vanilla - no frameworks)
- CSS Grid & Flexbox for responsive layouts
- CSS keyframe animations
- Fetch API for HTTP requests
- LocalStorage for token management

### Backend
- Node.js v24.19.0
- Express.js 4.18.2
- bcryptjs for password hashing
- jsonwebtoken for JWT authentication
- CORS for cross-origin requests
- In-memory data storage

### Design
- Dark theme with modern gradient accents
- Mobile-first responsive design
- 3 breakpoints: 1024px (tablet), 768px (mobile landscape), 480px (mobile portrait)
- Custom CSS variables for maintainability

---

## 🔧 Configuration

### Backend Environment

No environment configuration needed for the demo. The backend:
- Runs on `http://localhost:5000`
- Uses in-memory storage (no database)
- Pre-loads 6 sample projects
- Creates demo account automatically
- Expires JWT tokens after 7 days

### Frontend Configuration

Edit `API_BASE` in JavaScript files to change backend URL:

```javascript
const API_BASE = 'http://localhost:5000/api';
```

---

## 📊 Sample Data

### Demo Account
- **Name:** Arjun Sharma
- **Registration:** 22BRS1342 (BRS branch)
- **Email:** arjun.sharma@vitstudent.ac.in
- **Skills:** React, Node.js, MongoDB, TypeScript, AWS

### Sample Projects
1. **AI Study Assistant** - Academic, 3/5 members, Recruiting
2. **Campus Social Network** - Competitive, 4/6 members, Ongoing
3. **Portfolio Website** - Personal, 2/2 members, Completed
4. **IoT Weather Station** - Research, 2/4 members, Recruiting
5. **Blockchain Supply Chain** - Research, 2/5 members, Recruiting
6. **Mobile Finance App** - Academic, 2/3 members, Recruiting

---

## 🎨 Design System

### Colors
- **Primary:** #6366f1 (Indigo)
- **Secondary:** #ec4899 (Pink)
- **Dark BG:** #0f172a
- **Card BG:** #1e1b4b
- **Text Primary:** #f1f5f9
- **Text Muted:** #94a3b8

### Animations
- **fadeInUp** - Fade in with upward movement (0.6s)
- **slideInLeft/Right** - Slide from sides (0.3s)
- **float** - Gentle floating motion (3s loop)
- **pulse** - Pulsing effect (2s loop)

### Responsive Breakpoints
```css
/* Tablet */
@media (max-width: 1024px) { }

/* Mobile Landscape */
@media (max-width: 768px) { }

/* Mobile Portrait */
@media (max-width: 480px) { }
```

---

## 🧪 Testing the API

### Test Backend Connectivity
Click "Test API Connection" on the demo page or:

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "ok",
  "message": "DevPulse API is running",
  "timestamp": "2024-09-11T10:30:45.123Z"
}
```

### Test Authentication
```bash
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "registrationNumber": "22BRS1342",
    "password": "Password@12345"
  }'
```

---

## 📝 Notes

### What's Working
- ✅ Full user authentication with JWT
- ✅ Real project CRUD operations
- ✅ Application management system
- ✅ User profile management
- ✅ Data persistence during session
- ✅ Complete responsive UI
- ✅ All forms with validation
- ✅ Error handling

### Known Limitations
- Data is reset when backend restarts (in-memory storage)
- No email verification in demo
- No real file uploads for avatars
- Profile avatars use emoji placeholders
- No real-time notifications

### Future Enhancements
- [ ] MongoDB/PostgreSQL database
- [ ] Real file upload system
- [ ] WebSocket for real-time chat
- [ ] Email notifications
- [ ] Advanced search & recommendation engine
- [ ] Social features (messaging, comments)
- [ ] Project comments and discussions
- [ ] Team chat channels
- [ ] Project timeline and milestones
- [ ] Rating and review system

---

## 🚀 Deployment

### Docker Setup
```bash
docker-compose up
```

Builds and runs both frontend and backend containers.

### Manual Deployment
1. Frontend: Upload `frontend/` folder to any static hosting (GitHub Pages, Vercel, etc.)
2. Backend: Deploy to Node.js hosting (Heroku, Railway, Render, etc.)
3. Update `API_BASE` URL in frontend code to match backend deployment

---

## 📞 Support

For issues or questions:
1. Check the console for error messages (F12)
2. Ensure backend is running on port 5000
3. Verify API_BASE URL matches your backend
4. Clear browser cache and localStorage if needed
5. Restart both frontend and backend

---

## 🎓 Learning Resources

This project demonstrates:
- RESTful API design with Express.js
- JWT-based authentication
- Responsive CSS Grid/Flexbox layouts
- Async/await fetch patterns
- Form validation and error handling
- Mobile-first design principles
- Modern JavaScript patterns
- Component-based architecture (despite vanilla JS)

---

## 📄 License

This project is part of VIT Chennai's curriculum.

---

**Built with ❤️ for VIT Chennai Students**

*Last Updated: September 11, 2024*
