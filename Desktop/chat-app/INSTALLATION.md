# Installation & Usage Guide

## Quick Start

### Prerequisites
- **Node.js** 16.0 or higher ([Download](https://nodejs.org))
- **MySQL Server** 8.0 or higher ([Download](https://dev.mysql.com/downloads/mysql/))
- **Git** (optional, for version control)

### Installation Steps

#### 1. Clone or Extract Project
```bash
cd /home/rachits/Desktop/chat-app
```

#### 2. Run Setup Script

**Windows:**
```bash
setup.bat
```

**Linux/macOS:**
```bash
chmod +x setup.sh
./setup.sh
```

Or **Manual Setup:**
```bash
# Install root dependencies
npm install

# Install backend
cd backend && npm install && cd ..

# Install frontend
cd frontend && npm install && cd ..
```

#### 3. Configure Database

**Start MySQL Server:**

**Windows:**
```bash
mysql -u root -p
```

**Linux/macOS:**
```bash
mysql -u root -p
```

**Create Database:**
```bash
mysql -u root -p < database/schema.sql
```

#### 4. Configure Backend

Create `backend/.env`:
```bash
cp backend/.env.example backend/.env
```

Edit `backend/.env` with your database credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=chat_app
JWT_SECRET=your_super_secret_key_here
NODE_ENV=development
PORT=5000
```

---

## Running the Application

### Development Mode

```bash
npm run electron-dev
```

This starts:
- Backend server on `http://localhost:5000`
- Frontend dev server on `http://localhost:3000`
- Electron desktop app

### Production Build

```bash
npm run build-exe
```

Creates platform-specific executables in `frontend/dist/`:
- **Windows:** `ChatApp-*.exe`
- **Linux:** `ChatApp-*.AppImage`
- **macOS:** `ChatApp-*.dmg`

---

## Project Features

✅ **User Authentication**
- Register new accounts
- Secure login with JWT tokens
- Password hashing with bcryptjs

✅ **Real-time Messaging**
- Socket.io for instant message sync
- One-to-one chat with other users
- Message history persistence

✅ **Professional UI**
- Sleek gradient design
- Responsive layout
- Real-time user online status
- Smooth animations

✅ **Backend**
- Express.js REST API
- MySQL database integration
- JWT authentication middleware
- WebSocket support with Socket.io

✅ **Desktop Application**
- Built with Electron
- Cross-platform (Windows, Linux, macOS)
- Native application experience

---

## File Structure

```
chat-app/
├── frontend/                  # React Frontend
│   ├── src/
│   │   ├── pages/            # Login, Register, Chat pages
│   │   ├── components/       # Reusable UI components
│   │   ├── services/         # API client
│   │   ├── App.js
│   │   └── index.js
│   ├── public/               # Static files
│   ├── package.json
│   ├── tailwind.config.js
│   └── electron-builder.json
├── backend/                   # Node.js Backend
│   ├── src/
│   │   ├── routes/           # API routes
│   │   ├── middleware/       # Auth middleware
│   │   ├── db.js            # Database connection
│   │   └── server.js        # Express server
│   ├── package.json
│   └── .env.example
├── electron/                  # Electron Config
│   ├── main.js              # Main process
│   └── preload.js           # Preload script
├── database/                  # Database
│   └── schema.sql           # MySQL schema
├── .github/workflows/         # CI/CD
│   └── build-release.yml
├── package.json             # Root package
└── README.md
```

---

## API Endpoints

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login user |

### Users
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/users` | Get all users |

### Messages
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/chats/:userId/messages` | Get chat history |
| POST | `/api/chats/:userId/messages` | Send message |

---

## Database Schema

### Users Table
```sql
CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  isOnline BOOLEAN DEFAULT FALSE,
  lastSeen TIMESTAMP,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Messages Table
```sql
CREATE TABLE messages (
  id INT PRIMARY KEY AUTO_INCREMENT,
  senderId INT NOT NULL,
  senderName VARCHAR(50) NOT NULL,
  recipientId INT NOT NULL,
  message TEXT NOT NULL,
  isRead BOOLEAN DEFAULT FALSE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (senderId) REFERENCES users(id),
  FOREIGN KEY (recipientId) REFERENCES users(id)
);
```

---

## Troubleshooting

### Port 5000 Already in Use
```bash
# Linux/macOS
lsof -i :5000
kill -9 <PID>

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### MySQL Connection Error
- Ensure MySQL is running
- Check credentials in `backend/.env`
- Verify database exists: `mysql -u root -p -e "SHOW DATABASES;"`

### Electron App Won't Start
- Ensure frontend build completes: `cd frontend && npm run build`
- Check if port 3000 is available
- Delete `node_modules` and reinstall

### Socket.io Connection Failed
- Verify backend is running on port 5000
- Check browser console for errors
- Ensure CORS is properly configured

---

## Development Tips

### Useful Commands

```bash
# Start development servers
npm run electron-dev

# Build frontend only
cd frontend && npm run build

# Build Electron app
cd frontend && npm run electron-build -- --win

# Run backend in watch mode
cd backend && npm run dev

# Check database
mysql -u root -p -D chat_app -e "SELECT * FROM users;"
```

### Environment Variables

**Frontend (.env):**
```env
REACT_APP_API_URL=http://localhost:5000/api
```

**Backend (.env):**
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=chat_app
JWT_SECRET=your_secret_key
PORT=5000
NODE_ENV=development
```

### Testing Locally

1. Register two test accounts
2. Login with both in separate windows
3. Send messages between accounts
4. Verify real-time sync with Socket.io

---

## Building for Production

### Create Release Build

```bash
# Set version
npm version patch

# Create build
npm run build-exe

# Tagged release
git tag v1.0.0
git push origin v1.0.0
```

### CI/CD with GitHub Actions

Push to GitHub with version tag to trigger automated builds:
```bash
git tag v1.0.0
git push origin v1.0.0
```

Builds will be created for:
- Windows (.exe, .msi)
- Linux (.AppImage, .deb)
- macOS (.dmg)

---

## Additional Resources

- [Electron Documentation](https://www.electronjs.org/docs)
- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [Socket.io Documentation](https://socket.io/docs)
- [MySQL Reference](https://dev.mysql.com/doc)

---

## License

MIT License - Free to use and modify

---

## Support

For issues or questions:
1. Check DEVELOPMENT.md for detailed setup
2. Review troubleshooting section above
3. Check console logs for error messages
4. Verify all prerequisites are installed

---

**Happy Chatting! 🎉**
