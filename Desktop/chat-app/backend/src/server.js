const express = require('express');
const http = require('http');
const socketIo = require('socket.io');
const cors = require('cors');
const bodyParser = require('body-parser');
require('dotenv').config();

const pool = require('./db');
const authRoutes = require('./routes/auth');
const usersRoutes = require('./routes/users');
const chatsRoutes = require('./routes/chats');
const { authenticateToken } = require('./middleware/auth');

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
  cors: {
    origin: process.env.CLIENT_URL || ['http://localhost:3000', 'http://localhost:5000'],
    methods: ['GET', 'POST'],
  },
});

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/users', authenticateToken, usersRoutes);
app.use('/api/chats', authenticateToken, chatsRoutes);

// Socket.io
const onlineUsers = new Map();

io.on('connection', (socket) => {
  console.log('New user connected:', socket.id);

  socket.on('user_connected', async (userId) => {
    onlineUsers.set(userId, socket.id);

    try {
      const connection = await pool.getConnection();
      await connection.execute('UPDATE users SET isOnline = 1 WHERE id = ?', [userId]);
      connection.release();
    } catch (error) {
      console.error('Error updating user status:', error);
    }

    io.emit('user_status', { userId, isOnline: true });
  });

  socket.on('send_message', async (data) => {
    const { recipientId, message } = data;
    const recipientSocket = onlineUsers.get(recipientId);

    if (recipientSocket) {
      io.to(recipientSocket).emit('receive_message', message);
    }
  });

  socket.on('disconnect', async () => {
    console.log('User disconnected:', socket.id);

    for (const [userId, socketId] of onlineUsers.entries()) {
      if (socketId === socket.id) {
        onlineUsers.delete(userId);

        try {
          const connection = await pool.getConnection();
          await connection.execute('UPDATE users SET isOnline = 0 WHERE id = ?', [userId]);
          connection.release();
        } catch (error) {
          console.error('Error updating user status:', error);
        }

        io.emit('user_status', { userId, isOnline: false });
        break;
      }
    }
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
