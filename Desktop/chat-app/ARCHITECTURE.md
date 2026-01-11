# Chat App - Architecture & Flow Diagrams

## System Architecture

```
┌─────────────────────────────────────────────────────────────────┐
│                     CHAT APP ARCHITECTURE                        │
├─────────────────────────────────────────────────────────────────┤
│                                                                   │
│  ┌─────────────────┐         ┌──────────────────┐              │
│  │   ELECTRON APP  │◄────────►│  REACT FRONTEND  │              │
│  │  (Desktop)      │ HTTP/WS  │  (Port 3000)     │              │
│  └────────┬────────┘         └────────┬─────────┘              │
│           │                           │                         │
│           │                    Socket.io Client                 │
│           │                           │                         │
│           │      ┌────────────────────┴────────────────────┐   │
│           │      │                                         │   │
│           └──────┤   BACKEND SERVER (Express + Socket.io)  ├───┤
│                  │   (Port 5000)                           │   │
│                  └────────────────────┬────────────────────┘   │
│                                       │                        │
│                                  MySQL Driver                  │
│                                       │                        │
│                           ┌───────────▼───────────┐            │
│                           │   MySQL Database      │            │
│                           │   (chat_app)          │            │
│                           └───────────────────────┘            │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## Component Architecture

```
┌─ Frontend Layer ────────────────────────────────────┐
│                                                      │
│  ┌──────────────────────────────────────────────┐  │
│  │         React App (App.js)                   │  │
│  │  - Route Management                          │  │
│  │  - Socket.io Connection                      │  │
│  └──────────────────────────────────────────────┘  │
│                      │                              │
│    ┌─────────────────┼─────────────────┐           │
│    │                 │                 │           │
│  ┌─▼──────┐   ┌──────▼──────┐   ┌─────▼──┐       │
│  │ Login  │   │ Register    │   │  Chat  │       │
│  │ Page   │   │ Page        │   │ Page   │       │
│  └────────┘   └─────────────┘   └──┬─────┘       │
│                                    │              │
│                    ┌───────────────┼──────┐      │
│                    │               │      │      │
│              ┌─────▼────┐  ┌───────▼──┐  │      │
│              │ UserList │  │ChatWindow│  │      │
│              │Component │  │Component │  │      │
│              └──────────┘  └──────────┘  │      │
│                                    ▲     │      │
│                                    └─────┘      │
│                                                  │
└──────────────────────────────────────────────────┘

┌─ Backend Layer ─────────────────────────────────────┐
│                                                      │
│  ┌──────────────────────────────────────────────┐  │
│  │      Express Server (server.js)              │  │
│  │  - CORS Configuration                        │  │
│  │  - Socket.io Server                          │  │
│  └──────────────────────────────────────────────┘  │
│                      │                              │
│   ┌──────────────────┼──────────────────┐          │
│   │                  │                  │          │
│  ┌▼────────┐  ┌──────▼──────┐  ┌──────▼──┐       │
│  │ Routes  │  │ Middleware  │  │ Socket  │       │
│  │         │  │             │  │ Handlers│       │
│  │- Auth   │  │- Auth JWT   │  │         │       │
│  │- Users  │  │- Validation │  │- Events │       │
│  │- Chats  │  └─────────────┘  └─────────┘       │
│  └────────┘                                        │
│        │                                           │
│        └────────────────┬──────────────────┐      │
│                         │                  │      │
│                  ┌──────▼──────┐    ┌─────▼──┐   │
│                  │  MySQL      │    │  JWT   │   │
│                  │ Connection  │    │ Auth   │   │
│                  └─────────────┘    └────────┘   │
│                                                   │
└───────────────────────────────────────────────────┘

┌─ Database Layer ────────────────────────────────────┐
│                                                      │
│  MySQL Server (chat_app)                           │
│  │                                                  │
│  ├─ users table      (authentication, profiles)    │
│  └─ messages table   (chat history)                │
│                                                     │
└─────────────────────────────────────────────────────┘
```

## Authentication Flow

```
┌─────────────────────────────────────────────────────────┐
│             USER AUTHENTICATION FLOW                     │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  1. User Registration/Login                            │
│     ↓                                                   │
│  2. Enter Email & Password (Frontend)                  │
│     ├─ Username, Email, Password (Register)            │
│     └─ Email, Password (Login)                         │
│     ↓                                                   │
│  3. Submit to Backend API                              │
│     ├─ POST /api/auth/register                         │
│     └─ POST /api/auth/login                            │
│     ↓                                                   │
│  4. Backend Processing                                 │
│     ├─ Validate input                                  │
│     ├─ Hash password (bcryptjs)                        │
│     ├─ Query MySQL database                            │
│     └─ Generate JWT token                              │
│     ↓                                                   │
│  5. Response to Frontend                               │
│     ├─ User object {id, username, email}              │
│     └─ JWT token (Bearer)                              │
│     ↓                                                   │
│  6. Store in LocalStorage                              │
│     ├─ token                                           │
│     └─ user                                            │
│     ↓                                                   │
│  7. Connect Socket.io                                  │
│     └─ Emit "user_connected" event                     │
│     ↓                                                   │
│  8. Redirect to Chat Page                              │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## Message Flow

```
┌──────────────────────────────────────────────────────────┐
│            REAL-TIME MESSAGE FLOW                         │
├──────────────────────────────────────────────────────────┤
│                                                           │
│  Sender (User A)                 Backend              │
│  ┌──────────────────┐        ┌──────────────┐         │
│  │ Types message    │        │              │         │
│  └────────┬─────────┘        │              │         │
│           │ click "Send"      │              │         │
│           ▼                   │              │         │
│  ┌──────────────────┐        │              │         │
│  │ POST /api/chats/ │───────►│ 1. Validate │         │
│  │ :userId/messages │        │ 2. Save to  │         │
│  └──────────────────┘        │    Database │         │
│           ▲                   │ 3. Return ID│         │
│           │                   │              │         │
│           │ ◄──────────────────┤ Response    │         │
│           │                   └──────────────┘         │
│           │                                            │
│  ┌──────────────────┐        ┌──────────────┐         │
│  │ emit send_message│───────►│ 4. Broadcast │         │
│  │ via Socket.io    │        │    to socket │         │
│  └──────────────────┘        └──────┬───────┘         │
│           │                         │                  │
│           │                         ▼                  │
│           │                  ┌──────────────────┐      │
│           │                  │ Check recipient  │      │
│           │                  │ socket exists    │      │
│           │                  └────┬─────────────┘      │
│           │                       │                    │
│           │                   (yes) │                  │
│           │                       ▼                    │
│           │                  ┌──────────────────┐      │
│           │                  │ emit receive_msg │      │
│           │                  │ to recipient socket   │ │
│           │                  └──────────────────┘      │
│           │                                            │
│  Recipient (User B)                                   │
│  ┌──────────────────┐                                 │
│  │ Receive event    │◄─────────────────────────────── │
│  │ receive_message  │                                 │
│  └────────┬─────────┘                                 │
│           ▼                                            │
│  ┌──────────────────┐                                 │
│  │ Update messages  │                                 │
│  │ state            │                                 │
│  └────────┬─────────┘                                 │
│           ▼                                            │
│  ┌──────────────────┐                                 │
│  │ Re-render chat   │                                 │
│  │ with new message │                                 │
│  └──────────────────┘                                 │
│                                                        │
└────────────────────────────────────────────────────────┘
```

## Database Schema Diagram

```
┌──────────────────────────────────┐
│          USERS TABLE             │
├──────────────────────────────────┤
│ ▌ id (PK, AUTO_INCREMENT)        │
│   username (VARCHAR, UNIQUE)     │
│   email (VARCHAR, UNIQUE)        │
│   password (VARCHAR, HASHED)     │
│   isOnline (BOOLEAN)             │
│   lastSeen (TIMESTAMP)           │
│   createdAt (TIMESTAMP)          │
└────────────┬─────────────────────┘
             │
        (1 to Many)
             │
             ▼
┌──────────────────────────────────┐
│       MESSAGES TABLE             │
├──────────────────────────────────┤
│ ▌ id (PK, AUTO_INCREMENT)        │
│   senderId (FK -> users.id)      │◄─────┐
│   senderName (VARCHAR)           │      │
│   recipientId (FK -> users.id)   │◄─────┤ Relationship
│   message (TEXT)                 │      │
│   isRead (BOOLEAN)               │      │
│   createdAt (TIMESTAMP)          │      │
│                                  │      │
│ INDEXES:                         │      │
│  - senderId                      │      │
│  - recipientId                   │      │
│  - createdAt                     │      │
│  - (senderId, recipientId)       │─────┘
└──────────────────────────────────┘
```

## API Endpoint Diagram

```
┌─────────────────────────────────────────────────────────┐
│         API ENDPOINT STRUCTURE                           │
├─────────────────────────────────────────────────────────┤
│                                                          │
│  /api                                                   │
│   │                                                     │
│   ├─ /auth                                              │
│   │  ├─ POST /register         (Create user)           │
│   │  └─ POST /login            (Authenticate)          │
│   │                                                     │
│   ├─ /users                                             │
│   │  └─ GET /                  (List all users)        │
│   │                                                     │
│   └─ /chats                                             │
│      ├─ GET /:userId/messages  (Get chat history)      │
│      └─ POST /:userId/messages (Send message)          │
│                                                          │
│  Socket.io Events:                                      │
│  ├─ user_connected            (User comes online)      │
│  ├─ send_message              (Send to recipient)      │
│  ├─ receive_message           (Receive message)        │
│  └─ user_status               (Online/offline)         │
│                                                          │
└─────────────────────────────────────────────────────────┘
```

## Deployment Architecture

```
┌──────────────────────────────────────────────────────────┐
│         PRODUCTION DEPLOYMENT ARCHITECTURE               │
├──────────────────────────────────────────────────────────┤
│                                                           │
│  ┌─────────────────────────────────────────────────┐    │
│  │          USERS (Worldwide)                       │    │
│  └────────────┬────────────────────────────────────┘    │
│               │                                          │
│               │ Internet                                │
│               ▼                                          │
│  ┌─────────────────────────────────────────────────┐    │
│  │        CLOUD PROVIDER (AWS/Azure/GCP)           │    │
│  │                                                  │    │
│  │  ┌──────────────────────────────────────────┐  │    │
│  │  │  Load Balancer / Reverse Proxy           │  │    │
│  │  └────────────┬─────────────────────────────┘  │    │
│  │               │                                 │    │
│  │  ┌────────────▼──────────────┐                │    │
│  │  │ Docker Container          │                │    │
│  │  │                           │                │    │
│  │  │ ┌─────────────────────┐  │                │    │
│  │  │ │ Electron App Build  │  │                │    │
│  │  │ │ (Web-based)         │  │                │    │
│  │  │ └─────────────────────┘  │                │    │
│  │  │ ┌─────────────────────┐  │                │    │
│  │  │ │ Express Backend     │  │                │    │
│  │  │ │ (Node.js)           │  │                │    │
│  │  │ └─────────────────────┘  │                │    │
│  │  └────────────┬──────────────┘                │    │
│  │               │                                │    │
│  │  ┌────────────▼──────────────┐                │    │
│  │  │   MySQL Database          │                │    │
│  │  │   (Managed Service)        │                │    │
│  │  └───────────────────────────┘                │    │
│  │                                                │    │
│  │  ┌──────────────────────────────────────────┐  │    │
│  │  │  CI/CD Pipeline (GitHub Actions)         │  │    │
│  │  │  - Auto-build on push                    │  │    │
│  │  │  - Run tests                             │  │    │
│  │  │  - Deploy to production                  │  │    │
│  │  └──────────────────────────────────────────┘  │    │
│  │                                                  │    │
│  └──────────────────────────────────────────────────┘    │
│                                                           │
└──────────────────────────────────────────────────────────┘
```

## Development Workflow

```
┌─────────────────────────────────────────────────────┐
│      DEVELOPMENT WORKFLOW                            │
├─────────────────────────────────────────────────────┤
│                                                      │
│  1. SETUP                                           │
│     ├─ Clone repository                             │
│     ├─ npm install                                  │
│     └─ Configure .env                               │
│                                                      │
│  2. DATABASE                                        │
│     ├─ Create MySQL database                        │
│     └─ Run schema.sql                               │
│                                                      │
│  3. DEVELOPMENT                                     │
│     ├─ Start backend: npm run dev (backend/)        │
│     ├─ Start frontend: npm start (frontend/)        │
│     ├─ Make changes                                 │
│     └─ Test in browser/Electron                     │
│                                                      │
│  4. TESTING                                         │
│     ├─ Manual testing                               │
│     ├─ Browser DevTools                             │
│     └─ API testing with Postman                     │
│                                                      │
│  5. BUILD                                           │
│     ├─ npm run build (frontend/)                    │
│     └─ npm run build-exe                            │
│                                                      │
│  6. DEPLOYMENT                                      │
│     ├─ Commit changes                               │
│     ├─ Push to GitHub                               │
│     ├─ Create release tag                           │
│     └─ GitHub Actions builds & releases             │
│                                                      │
└─────────────────────────────────────────────────────┘
```

---

## Summary

The Chat App uses a **three-tier architecture**:

1. **Presentation Tier**: React frontend + Electron desktop app
2. **Application Tier**: Express.js backend with Socket.io for real-time updates
3. **Data Tier**: MySQL database for persistence

Real-time features are powered by **WebSocket (Socket.io)**, while standard HTTP is used for CRUD operations and authentication with **JWT tokens**.

The entire application is containerized and ready for cloud deployment with automated CI/CD through GitHub Actions.
