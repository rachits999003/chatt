import React, { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { usersAPI, messagesAPI } from '../services/api';
import ChatWindow from '../components/ChatWindow';
import UserList from '../components/UserList';
import './Chat.css';

function Chat({ user, socket, onLogout }) {
  const [users, setUsers] = useState([]);
  const [selectedUser, setSelectedUser] = useState(null);
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    loadUsers();

    if (socket) {
      socket.on('receive_message', handleNewMessage);
      socket.on('user_status', handleUserStatus);

      return () => {
        socket.off('receive_message', handleNewMessage);
        socket.off('user_status', handleUserStatus);
      };
    }
  }, [socket]);

  useEffect(() => {
    if (selectedUser) {
      loadMessages(selectedUser.id);
    }
  }, [selectedUser]);

  const loadUsers = async () => {
    try {
      const response = await usersAPI.getAllUsers();
      setUsers(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Failed to load users:', error);
      setLoading(false);
    }
  };

  const loadMessages = async (userId) => {
    try {
      const response = await messagesAPI.getMessages(userId);
      setMessages(response.data);
    } catch (error) {
      console.error('Failed to load messages:', error);
    }
  };

  const handleNewMessage = (data) => {
    if (selectedUser && (data.senderId === selectedUser.id || data.recipientId === selectedUser.id)) {
      setMessages([...messages, data]);
    }
  };

  const handleUserStatus = (data) => {
    setUsers(users.map(u => u.id === data.userId ? { ...u, isOnline: data.isOnline } : u));
  };

  const handleSendMessage = async (messageText) => {
    if (!selectedUser || !messageText.trim()) return;

    try {
      const response = await messagesAPI.sendMessage(selectedUser.id, messageText);
      const newMessage = {
        id: response.data.id,
        senderId: user.id,
        senderName: user.username,
        recipientId: selectedUser.id,
        text: messageText,
        timestamp: new Date(),
      };

      setMessages([...messages, newMessage]);

      if (socket) {
        socket.emit('send_message', {
          recipientId: selectedUser.id,
          message: newMessage,
        });
      }
    } catch (error) {
      console.error('Failed to send message:', error);
    }
  };

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-br from-purple-600 to-pink-600">
        <div className="text-white text-2xl font-bold">Loading...</div>
      </div>
    );
  }

  return (
    <div className="chat-container">
      <UserList
        users={users}
        selectedUser={selectedUser}
        currentUser={user}
        onSelectUser={setSelectedUser}
        onLogout={handleLogout}
      />
      {selectedUser ? (
        <ChatWindow
          user={user}
          selectedUser={selectedUser}
          messages={messages}
          onSendMessage={handleSendMessage}
        />
      ) : (
        <div className="flex-1 flex items-center justify-center bg-gradient-to-br from-purple-100 to-pink-100">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-gray-600 mb-4">Select a user to start chatting</h2>
            <p className="text-gray-500">Choose a user from the sidebar to begin a conversation</p>
          </div>
        </div>
      )}
    </div>
  );
}

export default Chat;
