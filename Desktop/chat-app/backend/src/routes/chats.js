const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const pool = require('../db');

const router = express.Router();

// Get messages between two users
router.get('/:userId/messages', authenticateToken, async (req, res) => {
  try {
    const { userId } = req.params;
    const currentUserId = req.user.id;

    const connection = await pool.getConnection();

    const [messages] = await connection.execute(
      `SELECT id, senderId, senderName, recipientId, message as text, createdAt as timestamp
       FROM messages
       WHERE (senderId = ? AND recipientId = ?) OR (senderId = ? AND recipientId = ?)
       ORDER BY createdAt ASC`,
      [currentUserId, userId, userId, currentUserId]
    );

    connection.release();

    res.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    res.status(500).json({ message: 'Failed to fetch messages' });
  }
});

// Send message
router.post('/:userId/messages', authenticateToken, async (req, res) => {
  try {
    const { userId } = req.params;
    const { message } = req.body;
    const senderId = req.user.id;

    if (!message || !message.trim()) {
      return res.status(400).json({ message: 'Message cannot be empty' });
    }

    const connection = await pool.getConnection();

    const [result] = await connection.execute(
      `INSERT INTO messages (senderId, senderName, recipientId, message)
       VALUES (?, ?, ?, ?)`,
      [senderId, req.user.username, userId, message]
    );

    connection.release();

    res.status(201).json({
      id: result.insertId,
      senderId,
      senderName: req.user.username,
      recipientId: userId,
      text: message,
      timestamp: new Date(),
    });
  } catch (error) {
    console.error('Error sending message:', error);
    res.status(500).json({ message: 'Failed to send message' });
  }
});

module.exports = router;
