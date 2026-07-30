const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);


require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const path = require('path');
const http = require('http');
const { Server } = require('socket.io');

const userRoutes = require('./src/routes/userRoutes');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*'
  }
});

const liveUsers = new Map();

const port = Number(process.env.PORT) || 3000;
const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/assignment_db';

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use('/api/users', userRoutes);
app.use(express.static(path.join(__dirname, 'public')));
app.set('io', io);

function snapshotLiveUsers() {
  return Array.from(liveUsers.values());
}

function broadcastLiveUsers() {
  io.to('live_users').emit('live-users-updated', snapshotLiveUsers());
}

io.on('connection', (socket) => {
  socket.on('subscribe-live-users', () => {
    socket.join('live_users');
    socket.emit('live-users-snapshot', snapshotLiveUsers());
  });

  socket.on('register-live-user', (payload = {}) => {
    socket.join('live_users');

    const liveUser = {
      socketId: socket.id,
      userId: payload.userId || null,
      name: payload.name || `${payload.firstName || ''} ${payload.lastName || ''}`.trim(),
      emailId: payload.emailId || '',
      loginId: payload.loginId || '',
      connectedAt: new Date().toISOString()
    };

    liveUsers.set(socket.id, liveUser);
    broadcastLiveUsers();
  });

  socket.on('disconnect', () => {
    if (liveUsers.delete(socket.id)) {
      broadcastLiveUsers();
    }
  });
});

app.get('/api/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({
    message: 'Internal server error'
  });
});

async function startServer() {
  try {
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');

    server.listen(port, () => {
      console.log(`Server running at http://localhost:${port}`);
    });
  } catch (error) {
    console.error('Failed to connect to MongoDB:', error.message);
    process.exit(1);
  }
}

startServer();
