# Development Guide

## Prerequisites

- Node.js v16 or higher
- MySQL Server 8.0 or higher
- npm or yarn

## Setup

### 1. Install Dependencies

Run the setup script:

**Linux/macOS:**
```bash
chmod +x setup.sh
./setup.sh
```

**Windows:**
```bash
setup.bat
```

Or manually:
```bash
npm install
cd backend && npm install && cd ..
cd frontend && npm install && cd ..
```

### 2. Configure Environment

Create `backend/.env`:
```bash
cp backend/.env.example backend/.env
```

Edit the file with your database credentials:
```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=chat_app
JWT_SECRET=your_secret_key
NODE_ENV=development
PORT=5000
```

### 3. Initialize Database

```bash
mysql -u root -p < database/schema.sql
```

Or from MySQL CLI:
```sql
SOURCE database/schema.sql;
```

### 4. Run Development Server

```bash
npm run electron-dev
```

This will:
- Start the backend server on http://localhost:5000
- Start the frontend dev server on http://localhost:3000
- Open the Electron app

## Project Structure

```
chat-app/
├── frontend/              # React application
│   ├── public/           # Static assets
│   ├── src/
│   │   ├── pages/        # Page components
│   │   ├── components/   # React components
│   │   ├── services/     # API services
│   │   └── App.js        # Main app component
│   ├── package.json
│   └── tailwind.config.js
├── backend/              # Node.js Express server
│   ├── src/
│   │   ├── routes/       # API routes
│   │   ├── middleware/   # Express middleware
│   │   ├── db.js         # Database connection
│   │   └── server.js     # Server entry point
│   ├── package.json
│   └── .env.example
├── electron/             # Electron main process
│   ├── main.js          # Electron entry point
│   └── preload.js       # Preload script
├── database/            # Database files
│   └── schema.sql       # MySQL schema
└── .github/workflows/   # GitHub Actions
```

## Available Scripts

### Root
- `npm start` - Start backend and frontend
- `npm run electron-dev` - Development mode with Electron
- `npm run build-exe` - Build production desktop executables

### Frontend
- `npm start` - Start dev server
- `npm run build` - Build production bundle
- `npm run electron-build` - Build Electron app

### Backend
- `npm start` - Start server
- `npm run dev` - Start with nodemon (auto-reload)

## Building for Production

### Desktop Application

```bash
npm run build-exe
```

This will create platform-specific executables in `frontend/dist/`:
- Windows: `.exe` file
- Linux: `.AppImage` file
- macOS: `.dmg` file

### Docker (Optional)

Create a `Dockerfile` for backend:
```dockerfile
FROM node:18-alpine

WORKDIR /app

COPY backend/package*.json ./

RUN npm install

COPY backend/ .

EXPOSE 5000

CMD ["npm", "start"]
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user

### Users
- `GET /api/users` - Get all users (except current)

### Chat
- `GET /api/chats/:userId/messages` - Get messages with user
- `POST /api/chats/:userId/messages` - Send message

## Socket.io Events

### Client to Server
- `user_connected` - Emit when user connects
- `send_message` - Send message to user

### Server to Client
- `receive_message` - Receive new message
- `user_status` - User online/offline status update

## Debugging

### Frontend
- Open DevTools: `Ctrl+Shift+I` (Windows/Linux) or `Cmd+Option+I` (macOS)
- Check console for errors
- Network tab to inspect API calls

### Backend
- Check console output for server logs
- Enable logging in `backend/src/server.js`

### Database
- Use MySQL Workbench or command line to inspect data
- Check `messages` and `users` tables

## Troubleshooting

### Port Already in Use
```bash
# Linux/macOS
lsof -i :5000
kill -9 <PID>

# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

### Database Connection Error
- Ensure MySQL is running
- Check credentials in `backend/.env`
- Verify database exists: `mysql -u root -p -e "SHOW DATABASES;"`

### Socket.io Connection Failed
- Check if backend is running on port 5000
- Verify CORS configuration in `backend/src/server.js`
- Check browser console for connection errors

## Contributing

1. Create a feature branch: `git checkout -b feature/my-feature`
2. Commit changes: `git commit -am 'Add feature'`
3. Push to branch: `git push origin feature/my-feature`
4. Submit pull request

## License

MIT
