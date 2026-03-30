import express from "express";
import mongoose from "mongoose";
import Room from "./models/Room.js";

const app = express();
app.use(express.json());

// Connect to MongoDB
mongoose.connect(
  "mongodb+srv://uttam100kashyap:8264Uttam%40@cluster0.u4bheg0.mongodb.net/comfortzone?retryWrites=true&w=majority&tls=true",
  {
    useNewUrlParser: true,
    useUnifiedTopology: true,
    serverSelectionTimeoutMS: 30000 // 30 seconds
  }
)
.then(() => console.log("MongoDB connected"))
.catch(err => console.log("MongoDB connection error:", err))
.then(() => console.log("MongoDB connected"))
.catch(err => console.log("MongoDB connection error:", err));

// GET all rooms
app.get("/api/rooms", async (req, res) => {
  try {
    const rooms = await Room.find();
    res.json(rooms);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// POST a room (optional)
app.post("/api/rooms", async (req, res) => {
  const room = new Room(req.body);
  try {
    const savedRoom = await room.save();
    res.status(201).json(savedRoom);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));