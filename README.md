# 🗳️ Secure Online College Voting System using Blockchain

A full-stack web application that implements a tamper-proof digital voting system using a custom blockchain implementation. This project demonstrates secure authentication, role-based access control, and immutable vote recording.

## ✨ Features

### 🔐 **Security & Authentication**
- JWT-based authentication
- bcrypt password hashing
- Role-based access control (Admin/Voter)
- Rate limiting on sensitive endpoints
- Student ID hashing for voter privacy

### ⛓️ **Blockchain Technology**
- Custom blockchain implementation
- SHA-256 cryptographic hashing
- Immutable vote recording
- Chain validation and integrity checking
- Visual blockchain explorer

### 👨‍💼 **Admin Features**
- Create and manage elections
- Add/remove candidates
- Start and end elections
- View real-time blockchain
- Validate chain integrity
- Export election results
- Real-time dashboard statistics

### 🎓 **Voter Features**
- View active and upcoming elections
- Cast vote (one vote per election)
- Download blockchain receipt
- Anonymous voting with privacy protection
- Real-time election status

## 🛠️ Tech Stack

### Backend
- **Node.js** with Express.js
- **MongoDB** with Mongoose ODM
- **JWT** for authentication
- **bcrypt** for password hashing
- **crypto** for SHA-256 hashing
- **express-rate-limit** for rate limiting

### Frontend
- **React.js** with Vite
- **React Router** for navigation
- **Axios** for HTTP requests
- **Modern CSS** with custom design system
  - CSS Variables
  - Glassmorphism effects
  - Smooth animations
  - Responsive layout

## 📁 Project Structure

```
Collage-Voting-System/
├── backend/
│   ├── blockchain/
│   │   ├── Block.js          # Block class with SHA-256 hashing
│   │   └── Blockchain.js     # Blockchain class with validation
│   ├── config/
│   │   └── db.js             # MongoDB connection
│   ├── middleware/
│   │   ├── auth.js           # JWT authentication middleware
│   │   └── roleCheck.js      # Role-based access control
│   ├── models/
│   │   ├── User.js           # User model (Admin/Voter)
│   │   ├── Election.js       # Election model
│   │   ├── Candidate.js      # Candidate model
│   │   └── Vote.js           # Vote/Block model
│   ├── routes/
│   │   ├── authRoutes.js     # Authentication endpoints
│   │   ├── electionRoutes.js # Election management
│   │   ├── candidateRoutes.js# Candidate management
│   │   ├── voteRoutes.js     # Voting endpoints
│   │   └── blockchainRoutes.js # Blockchain explorer
│   ├── .env                  # Environment variables
│   ├── server.js             # Express server
│   ├── seed.js               # Demo admin seed script
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Sidebar.jsx   # Navigation sidebar
    │   │   └── ProtectedRoute.jsx
    │   ├── context/
    │   │   └── AuthContext.jsx  # Authentication state
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── admin/
    │   │   │   ├── AdminDashboard.jsx
    │   │   │   ├── CreateElection.jsx
    │   │   │   ├── ManageElections.jsx
    │   │   │   ├── BlockchainViewer.jsx
    │   │   │   └── ViewResults.jsx
    │   │   └── voter/
    │   │       ├── VoterDashboard.jsx
    │   │       ├── VoteNow.jsx
    │   │       └── VoteReceipt.jsx
    │   ├── services/
    │   │   └── api.js         # Axios instance
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

### 1. Clone the Repository
```bash
cd Collage-Voting-System
```

### 2. Backend Setup

#### Option A: Using MongoDB Atlas (Cloud - Recommended)

1. **Create a free MongoDB Atlas account**: https://www.mongodb.com/cloud/atlas/register
2. **Create a free cluster**
3. **Get your connection string**:
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string
4. **Configure Network Access**:
   - Go to Security → Network Access
   - Add IP Address → Allow Access from Anywhere (0.0.0.0/0) for development
5. **Create Database User**:
   - Go to Security → Database Access
   - Add New Database User
   - Create username and password

```bash
cd backend

# Install dependencies
npm install

# Create .env file
# On Windows:
copy .env.example .env
# On Mac/Linux:
cp .env.example .env

# Edit .env with your MongoDB Atlas connection:
```

**.env Configuration:**
```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/voting-system?retryWrites=true&w=majority
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

**Important:** Replace `username`, `password`, and `cluster0.xxxxx` with your actual MongoDB Atlas credentials.

```bash
# Create demo admin account
npm run seed

# Start backend server
npm run dev
```

#### Option B: Using Local MongoDB

1. **Install MongoDB**: https://www.mongodb.com/try/download/community
2. **Start MongoDB service**:
   - Windows: `net start MongoDB`
   - Mac: `brew services start mongodb-community`
   - Linux: `sudo systemctl start mongod`

```bash
cd backend
npm install

# Create .env file
# Edit with local MongoDB URI
```

**.env Configuration:**
```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/voting-system
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

```bash
npm run seed
npm run dev
```

**Demo Admin Credentials:**
- Email: `admin@voting.com`
- Password: `admin123`

### 3. Frontend Setup
```bash
cd ../frontend

# Install dependencies
npm install

# Start frontend dev server
npm run dev
```

The application will be available at:
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`

## 📖 Usage Guide

### For Administrators

1. **Login** with admin credentials
2. **Create Election**
   - Go to "Create Election"
   - Enter election details and dates
3. **Add Candidates**
   - Go to "Manage Elections"
   - Select the election
   - Add candidates with name, party, symbol
4. **Start Election**
   - Change status from "Upcoming" to "Active"
5. **Monitor Blockchain**
   - View blockchain in real-time
   - Validate chain integrity
6. **End Election**
   - Change status to "Ended"
7. **View Results**
   - See vote counts and percentages
   - Export results as CSV

### For Voters (Students)

1. **Register** with student details
   - College ID, Department, Year
2. **Login** with credentials
3. **View Active Elections**
   - See available elections
4. **Cast Vote**
   - Select a candidate
   - Confirm vote (irreversible)
5. **Download Receipt**
   - Get blockchain proof of vote

## 🔒 Security Features

### Blockchain Integrity
- Each vote creates a new block
- Blocks are cryptographically linked
- Any tampering invalidates the chain
- SHA-256 ensures immutability

### Vote Privacy
- Student IDs are hashed before storage
- Votes are anonymous
- Only hashed voter ID is stored on blockchain

### Access Control
- JWT authentication required
- Admin-only routes protected
- One vote per user enforced
- Rate limiting prevents abuse

## 🧪 Testing the System

### Test Workflow

1. **Create Admin Account**
   ```bash
   cd backend
   npm run seed
   ```

2. **Start Both Servers**
   ```bash
   # Terminal 1 - Backend
   cd backend
   npm run dev
   
   # Terminal 2 - Frontend
   cd frontend
   npm run dev
   ```

3. **Test Admin Features**
   - Login as admin
   - Create an election
   - Add 3-4 candidates
   - Start the election

4. **Test Voter Features**
   - Register as a student voter
   - Login and view the election
   - Cast a vote
   - Download receipt

5. **Verify Blockchain**
   - As admin, view blockchain
   - Validate chain integrity
   - End election and view results

## 📊 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Elections
- `POST /api/elections` - Create election (Admin)
- `GET /api/elections` - Get all elections
- `GET /api/elections/:id` - Get election by ID
- `PUT /api/elections/:id/status` - Update status (Admin)
- `GET /api/elections/:id/results` - Get results

### Candidates
- `POST /api/elections/:id/candidates` - Add candidate (Admin)
- `GET /api/elections/:id/candidates` - Get candidates
- `DELETE /api/candidates/:id` - Delete candidate (Admin)

### Voting
- `POST /api/vote` - Cast vote
- `GET /api/vote/receipt/:electionId` - Get receipt
- `GET /api/vote/status/:electionId` - Check vote status

### Blockchain
- `GET /api/blockchain/:electionId` - Get blockchain
- `GET /api/blockchain/:electionId/validate` - Validate chain

## 🎨 UI/UX Features

- **Modern Dark Theme** with gradients
- **Glassmorphism** effects
- **Smooth Animations** and transitions
- **Responsive Design** for all devices
- **Professional SaaS** appearance
- **Real-time Updates**
- **Intuitive Navigation**

## 🔧 Environment Variables

### Backend (.env)
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/voting-system
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
NODE_ENV=development
```

## 🔧 Troubleshooting

### MongoDB Connection Issues

**Error: "500 Internal Server Error" on API calls**

1. **Check MongoDB is running**:
   - For Atlas: Check cluster status in MongoDB Atlas dashboard
   - For Local: Run `mongod` or check service status

2. **Verify connection string**:
   - Ensure database name is included: `/voting-system`
   - Check username/password are correct
   - For Atlas: Verify IP whitelist includes your IP

3. **Test connection**:
   ```bash
   # If backend starts with this message, MongoDB is connected:
   # MongoDB Connected: <your-host>
   ```

**MongoDB Atlas Connection String Format:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/voting-system?retryWrites=true&w=majority
```

### CORS Errors

**Error: "CORS policy blocked"**

1. Check `FRONTEND_URL` in backend `.env` or ensure default is `http://localhost:5173`
2. Verify frontend is running on port 5173
3. Check browser console for exact error

### Port Already in Use

**Error: "EADDRINUSE: address already in use"**

```bash
# Windows - Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### Candidates Not Showing

**Issue: Election started without candidates**

1. **End the election** first
2. **Create a new election** (status: Upcoming)
3. **Add candidates** before starting (only works on Upcoming elections)
4. **Then start the election**

### Frontend Build Errors

**Error: npm install fails**

```bash
# Use legacy peer deps
npm install --legacy-peer-deps
```

### 404 Errors on API Routes

1. **Check backend is running** on port 5000
2. **Verify API URL** in `frontend/src/services/api.js`
3. **Check route paths** match between frontend and backend

## 🚀 Deployment

### Backend Deployment (Render/Railway)
1. Push code to GitHub
2. Connect repository
3. Set environment variables
4. Deploy

### Frontend Deployment (Vercel/Netlify)
1. Build frontend: `npm run build`
2. Deploy `dist` folder
3. Set API_URL environment variable

## 📝 Key Concepts Demonstrated

### Blockchain Principles
- **Immutability** - Blocks cannot be altered
- **Chain Linking** - Each block references previous
- **Hash Verification** - Cryptographic security
- **Consensus** - Chain validation

### Software Engineering
- **MVC Architecture** - Organized code structure
- **RESTful API** - Standard HTTP methods
- **JWT Authentication** - Stateless auth
- **Role-Based Access** - Permission management
- **Error Handling** - Comprehensive validation
- **Security Best Practices** - Rate limiting, hashing

## 🎯 Learning Outcomes

This project demonstrates proficiency in:
- Full-stack development
- Blockchain implementation
- Cryptographic hashing
- Authentication & authorization
- Database design
- API development
- Modern React patterns
- Professional UI/UX design

## 📜 License

MIT License - Feel free to use this project for learning purposes.

## 👨‍💻 Author

Created as a college-level demonstration project for secure voting systems using blockchain technology.

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by the need for transparent, secure voting
- Educational project demonstrating blockchain principles

---

**⚠️ Important Notes:**
- This is an educational/demonstration project
- Not a production-ready distributed blockchain
- Blockchain is stored in MongoDB (centralized)
- Suitable for understanding blockchain concepts
- For production use, implement distributed consensus

**🔐 Security Reminder:**
- Change default admin password after first login
- Use strong JWT secrets in production
- Enable HTTPS in production
- Implement additional security measures for real-world deployment
