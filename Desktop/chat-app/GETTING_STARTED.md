# 🚀 Getting Started with Chat App

Welcome to the Chat App! This guide will walk you through everything you need to know to get started.

## Prerequisites Check

Before starting, ensure you have:
- ✅ **Node.js** 16+ installed ([Download](https://nodejs.org))
- ✅ **MySQL Server** 8.0+ installed ([Download](https://dev.mysql.com/downloads/mysql/))
- ✅ **Git** (optional, for version control)

Verify installations:
```bash
node --version    # Should show v16.0.0 or higher
npm --version     # Should show 8.0.0 or higher
mysql --version   # Should show 8.0.0 or higher
```

## 📋 Step-by-Step Setup

### Step 1: Install Project Dependencies

**Option A: Using Setup Script (Recommended)**

Windows:
```bash
setup.bat
```

Linux/macOS:
```bash
chmod +x setup.sh
./setup.sh
```

**Option B: Manual Installation**

```bash
# Install root dependencies
npm install

# Install backend dependencies
cd backend
npm install
cd ..

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### Step 2: Setup MySQL Database

#### Option A: Using Schema File (Recommended)

```bash
mysql -u root -p < database/schema.sql
```

#### Option B: Manual Setup

```bash
# Login to MySQL
mysql -u root -p

# Then run these commands:
CREATE DATABASE IF NOT EXISTS chat_app;
USE chat_app;

CREATE TABLE users (
  id INT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  isOnline BOOLEAN DEFAULT FALSE,
  lastSeen TIMESTAMP,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE messages (
  id INT PRIMARY KEY AUTO_INCREMENT,
  senderId INT NOT NULL,
  senderName VARCHAR(50) NOT NULL,
  recipientId INT NOT NULL,
  message TEXT NOT NULL,
  isRead BOOLEAN DEFAULT FALSE,
  createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (senderId) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (recipientId) REFERENCES users(id) ON DELETE CASCADE,
  INDEX (senderId),
  INDEX (recipientId),
  INDEX (createdAt)
);
```

### Step 3: Configure Backend

```bash
# Copy example env file
cp backend/.env.example backend/.env
```

Edit `backend/.env`:
```bash
# Linux/macOS
nano backend/.env

# Windows
notepad backend\.env
```

Set your MySQL credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password_here
DB_NAME=chat_app
JWT_SECRET=your_super_secret_key_change_in_production
NODE_ENV=development
PORT=5000
```

### Step 4: Start the Application

```bash
npm run electron-dev
```

This will:
1. Start the backend server on `http://localhost:5000`
2. Start the frontend dev server on `http://localhost:3000`
3. Open the Electron desktop app

### Step 5: Test the Application

1. **Register**: Create a new account
   - Username: `user1`
   - Email: `user1@test.com`
   - Password: `password123`

2. **Register another account** in a new window
   - Username: `user2`
   - Email: `user2@test.com`
   - Password: `password456`

3. **Send messages**: Start chatting between accounts

## 🎯 Common Tasks

### Start Development Server
```bash
npm run electron-dev
```

### Build Frontend Only
```bash
cd frontend
npm run build
cd ..
```

### Build Desktop Executables
```bash
npm run build-exe
```

Creates files in `frontend/dist/`:
- Windows: `ChatApp-*.exe`
- Linux: `ChatApp-*.AppImage`
- macOS: `ChatApp-*.dmg`

### Start Backend in Watch Mode
```bash
cd backend
npm run dev
cd ..
```

### Check Database
```bash
# List databases
mysql -u root -p -e "SHOW DATABASES;"

# Check users table
mysql -u root -p -D chat_app -e "SELECT * FROM users;"

# Check messages table
mysql -u root -p -D chat_app -e "SELECT * FROM messages;"
```

## 🐛 Troubleshooting

### Problem: "Cannot find module 'electron-is-dev'"

**Solution:**
```bash
npm install electron-is-dev
cd frontend && npm install electron-is-dev && cd ..
```

### Problem: "Port 5000 already in use"

**Windows:**
```bash
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Linux/macOS:**
```bash
lsof -i :5000
kill -9 <PID>
```

### Problem: "MySQL connection refused"

**Check if MySQL is running:**

**Windows:**
```bash
# Start MySQL Service
net start MySQL80
```

**Linux:**
```bash
sudo systemctl start mysql
```

**macOS:**
```bash
mysql.server start
```

**Verify MySQL is running:**
```bash
mysql -u root -p -e "SELECT 1;"
```

### Problem: "Database does not exist"

**Create it manually:**
```bash
mysql -u root -p < database/schema.sql
```

Or in MySQL CLI:
```sql
CREATE DATABASE chat_app;
```

### Problem: "Socket.io connection failed"

**Check:**
1. Backend is running on port 5000
2. Frontend can access `http://localhost:5000`
3. Check browser console for errors
4. Verify CORS settings in `backend/src/server.js`

### Problem: "Electron window is blank"

**Solutions:**
1. Ensure frontend build completes: `cd frontend && npm run build`
2. Delete `frontend/build/` folder and rebuild
3. Check console for errors: `Ctrl+Shift+I` in Electron window
4. Try restarting: `npm run electron-dev`

## 📚 Project Documentation

| Document | Purpose |
|----------|---------|
| [README.md](README.md) | Project overview |
| [INSTALLATION.md](INSTALLATION.md) | Detailed installation guide |
| [DEVELOPMENT.md](DEVELOPMENT.md) | Development guidelines |
| [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) | Project file structure |

## 🔗 Useful Links

- [Node.js Documentation](https://nodejs.org/docs/)
- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [Electron Documentation](https://www.electronjs.org/docs)
- [Socket.io Documentation](https://socket.io/docs/)
- [MySQL Documentation](https://dev.mysql.com/doc/)
- [TailwindCSS Documentation](https://tailwindcss.com/docs)

## 💡 Tips

- **Keep terminals organized**: Use multiple terminal windows/tabs
- **Check logs**: Always check browser console and server logs for errors
- **Hot reload**: Frontend has hot reload in dev mode
- **Backend changes**: Backend needs manual restart after changes
- **Database changes**: After modifying schema, restart backend

## 🎓 Learning Resources

### For Beginners
1. Understand React basics from [React Docs](https://react.dev)
2. Learn Express basics from [Express Guide](https://expressjs.com)
3. Understand Socket.io from [Socket.io Docs](https://socket.io/docs/)

### For Development
- Read [DEVELOPMENT.md](DEVELOPMENT.md) for in-depth guides
- Check API documentation in backend routes
- Review component structure in `frontend/src/`

### For Deployment
- See [INSTALLATION.md](INSTALLATION.md) deployment section
- Review [PROJECT_STRUCTURE.md](PROJECT_STRUCTURE.md) for architecture
- Check `.github/workflows/` for CI/CD examples

## ✅ Verification Checklist

After setup, verify everything is working:

- [ ] Node.js and npm installed
- [ ] MySQL installed and running
- [ ] Dependencies installed (`npm install`)
- [ ] Database created (`mysql -u root -p < database/schema.sql`)
- [ ] Backend configured (`backend/.env` created)
- [ ] Backend starts (`npm run electron-dev`)
- [ ] Frontend loads in Electron app
- [ ] Can register new account
- [ ] Can login with created account
- [ ] Can see list of other users
- [ ] Can send and receive messages in real-time

## 🚀 Next Steps

1. ✅ Complete setup above
2. ✅ Test with multiple accounts
3. ✅ Read DEVELOPMENT.md for deeper understanding
4. ✅ Explore the codebase
5. ✅ Customize styling and features
6. ✅ Deploy to production

## 📞 Getting Help

If you encounter issues:

1. **Check Console**: Look for error messages
2. **Review Documentation**: Read relevant .md files
3. **Check Logs**: 
   - Frontend: Browser DevTools (Ctrl+Shift+I)
   - Backend: Terminal output
4. **Verify Setup**: Run `verify.sh` (Linux/macOS) to check files

## 🎉 You're All Set!

You now have a fully functional chat application. Start building and customizing it for your needs!

---

**Questions?** Check the documentation files or review the code comments.

**Happy coding! 🚀**
