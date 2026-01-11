# Chat App - Desktop Application

A professional chat application built with Electron, React, Node.js, Socket.io, and MySQL.

## Features

- User authentication (Login/Register)
- Real-time messaging with Socket.io
- Sleek and professional UI
- Desktop application using Electron
- MySQL database backend
- User-to-user chat functionality

## Project Structure

```
chat-app/
├── frontend/           # React frontend
├── backend/            # Node.js Express server
├── electron/           # Electron main process
├── database/           # Database schema and migrations
└── .github/workflows/  # CI/CD pipelines
```

## Setup Instructions

### Prerequisites

- Node.js (v16+)
- MySQL Server
- npm or yarn

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=chat_app
JWT_SECRET=your_secret_key
NODE_ENV=development
PORT=5000
```

### Frontend Setup

```bash
cd frontend
npm install
```

### Running the Application

**Development Mode:**
```bash
npm run electron-dev
```

**Build Desktop Executable:**
```bash
npm run build-exe
```

## Database Setup

Run the SQL schema from `database/schema.sql`:
```bash
mysql -u root -p < database/schema.sql
```

## Technologies Used

- **Frontend:** React, Socket.io Client, TailwindCSS
- **Backend:** Node.js, Express, Socket.io
- **Desktop:** Electron, Electron Builder
- **Database:** MySQL
- **Authentication:** JWT

## License

MIT
