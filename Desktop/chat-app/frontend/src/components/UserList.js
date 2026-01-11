import React from 'react';
import './UserList.css';

function UserList({ users, selectedUser, currentUser, onSelectUser, onLogout }) {
  return (
    <div className="chat-sidebar">
      <div className="sidebar-header">
        <div className="user-profile">
          <div className="user-avatar">
            {currentUser.username.charAt(0).toUpperCase()}
          </div>
          <div className="user-info">
            <p className="user-name">{currentUser.username}</p>
            <p className="user-email">{currentUser.email}</p>
          </div>
        </div>
        <button className="logout-btn" onClick={onLogout} title="Logout">
          ⏻
        </button>
      </div>

      <div className="search-box">
        <input
          type="text"
          placeholder="Search users..."
          className="search-input"
        />
      </div>

      <div className="users-list">
        {users.length === 0 ? (
          <p className="no-users">No users available</p>
        ) : (
          users.map((u) => (
            <div
              key={u.id}
              className={`user-item ${selectedUser?.id === u.id ? 'active' : ''}`}
              onClick={() => onSelectUser(u)}
            >
              <div className="user-avatar-small">
                {u.username.charAt(0).toUpperCase()}
              </div>
              <div className="user-item-info">
                <p className="user-item-name">{u.username}</p>
                <p className="user-item-status">
                  {u.isOnline ? 'Online' : 'Offline'}
                </p>
              </div>
              {u.isOnline && <div className="online-indicator" />}
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default UserList;
