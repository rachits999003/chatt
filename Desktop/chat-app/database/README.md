# Database Setup

## Creating the Database

Run the schema.sql file to create the database and tables:

```bash
mysql -u root -p < schema.sql
```

Or from MySQL CLI:

```sql
SOURCE schema.sql;
```

## Database Schema

### Users Table
- `id`: Unique identifier
- `username`: Unique username
- `email`: Unique email address
- `password`: Hashed password
- `isOnline`: Online status
- `lastSeen`: Last activity timestamp
- `createdAt`: Account creation timestamp

### Messages Table
- `id`: Unique message identifier
- `senderId`: ID of message sender
- `senderName`: Name of sender
- `recipientId`: ID of message recipient
- `message`: Message content
- `isRead`: Read status
- `createdAt`: Message timestamp

Indexes are created for optimal query performance on frequently searched columns.
