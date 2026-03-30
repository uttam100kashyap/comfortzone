// models/Room.js
import mongoose from "mongoose";

const roomSchema = new mongoose.Schema({
  name: { type: String, required: true },
  type: { type: String, required: true },
  price: { type: Number, required: true },
  description: String,
  image: String,
  available: { type: Boolean, default: true },
});

export default mongoose.model("Room", roomSchema);