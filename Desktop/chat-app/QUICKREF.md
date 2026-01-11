# Quick Reference Card

## 🚀 Quick Start (5 minutes)

```bash
# 1. Run setup
chmod +x setup.sh && ./setup.sh    # Linux/macOS
# OR
setup.bat                           # Windows

# 2. Create database
mysql -u root -p < database/schema.sql

# 3. Configure backend
cp backend/.env.example backend/.env
# Edit backend/.env with your database password

# 4. Start app
npm run electron-dev
```

## 📝 Common Commands

```bash
# Development
npm run electron-dev              # Start everything
npm run backend                   # Backend only
npm run frontend                  # Frontend only

# Production
npm run build-exe                 # Build executables

# Database
mysql -u root -p < database/schema.sql   # Initialize
mysql -u root -p -D chat_app -e "SELECT * FROM users;"

# Verification
./verify.sh                       # Check files (Linux/macOS)
```

## 🔧 Configuration Files

| File | Purpose |
|------|---------|
| `backend/.env` | Database credentials, JWT secret |
| `frontend/package.json` | React dependencies |
| `electron-builder.json` | Desktop build settings |
| `.github/workflows/build-release.yml` | CI/CD pipeline |

## 📚 Documentation

| File | Content |
|------|---------|
| GETTING_STARTED.md | 👈 **Start here** |
| INSTALLATION.md | Detailed setup |
| DEVELOPMENT.md | Dev guidelines |
| ARCHITECTURE.md | System design |
| PROJECT_STRUCTURE.md | File organization |

## 🌐 URLs

| Service | URL |
|---------|-----|
| Frontend Dev | http://localhost:3000 |
| Backend API | http://localhost:5000 |
| API Base | http://localhost:5000/api |
| Socket.io | ws://localhost:5000 |

## 📊 Project Structure (Short)

```
chat-app/
├── frontend/        # React app
├── backend/         # Express server
├── electron/        # Desktop app
├── database/        # MySQL schema
├── .github/         # GitHub Actions
└── *.md             # Documentation
```

## 🔌 Key Endpoints

```
POST   /api/auth/register
POST   /api/auth/login
GET    /api/users
GET    /api/chats/:userId/messages
POST   /api/chats/:userId/messages
```

## 🎯 Socket.io Events

```
Emit:
  user_connected
  send_message

Receive:
  receive_message
  user_status
```

## 🐛 Troubleshooting

| Problem | Solution |
|---------|----------|
| Port in use | Kill process: `lsof -i :5000 \| grep node \| awk '{print $2}' \| xargs kill -9` |
| DB not found | Run: `mysql -u root -p < database/schema.sql` |
| Module not found | Run: `npm install` in root, frontend, backend |
| Socket not connecting | Ensure backend is running on 5000 |

## ✅ Testing Checklist

- [ ] Registered account
- [ ] Logged in
- [ ] See other users in sidebar
- [ ] Send message
- [ ] Receive message (with another account)
- [ ] Real-time sync works
- [ ] Online status updates

## 📦 Tech Stack (Minimal)

| Layer | Tech |
|-------|------|
| Desktop | Electron |
| Frontend | React + TailwindCSS |
| Backend | Express + Socket.io |
| Database | MySQL |
| Auth | JWT + bcryptjs |

## 🎁 What You Get

✅ Full-stack chat application  
✅ Desktop executables for Windows/Linux/macOS  
✅ Real-time messaging  
✅ User authentication  
✅ Professional UI  
✅ GitHub Actions CI/CD  
✅ Complete documentation  

## 🚢 Deploy

```bash
# Build executables
npm run build-exe

# Output in: frontend/dist/
# - Windows: ChatApp-*.exe
# - Linux: ChatApp-*.AppImage
# - macOS: ChatApp-*.dmg
```

## 📞 Getting Help

1. Check GETTING_STARTED.md
2. Review DEVELOPMENT.md
3. Search ARCHITECTURE.md
4. Check error in console (Ctrl+Shift+I)
5. Verify database running
6. Check backend/.env credentials

## 🎓 Learning Paths

**Beginner:**
- Read GETTING_STARTED.md
- Read ARCHITECTURE.md
- Explore frontend/src/

**Intermediate:**
- Read DEVELOPMENT.md
- Explore backend/src/
- Review API endpoints

**Advanced:**
- Customize styling
- Add features
- Deploy to cloud
- Configure GitHub Actions

---

**Need more details?** Check the full documentation files!

**Ready to start?** Run: `chmod +x setup.sh && ./setup.sh`
