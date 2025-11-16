import express from 'express';
import 'dotenv/config';
import cors from 'cors';
import http from 'http';
import { Server } from 'socket.io';
import userRouter from './routes/userRoutes.js';
import messageRouter from './routes/messageRoutes.js';
import { connectDB } from './lib/db.js';

const app = express();
const server = http.createServer(app);

// Initialize socket.io
export const io = new Server(server, {
  cors: { origin: '*' },
});

export const userSocketMap = {}; // { userId: socketId }//store online users

io.on('connection', (socket) => {
  const userId = socket.handshake.query.userId;
  console.log('User Connected:', userId);

  if (userId) {
    userSocketMap[userId] = socket.id;
  }

  // Emit online users (consistent event name)
  io.emit('getOnlineUsers', Object.keys(userSocketMap));

  socket.on('disconnect', () => {
    console.log('User Disconnected:', userId);
    delete userSocketMap[userId];
    io.emit('getOnlineUsers', Object.keys(userSocketMap));
  });
});

// Middleware
app.use(express.json({ limit: '4mb' }));
app.use(cors());

// Routes
app.use('/api/status', (req, res) => res.send('Server is live'));
app.use('/api/auth', userRouter);
app.use('/api/messages', messageRouter);

// Connect DB and Start Server
const PORT = process.env.PORT || 8080;

await connectDB();

server.listen(PORT, () => {
  console.log(`✅ Server is running at http://localhost:${PORT}`);
});
