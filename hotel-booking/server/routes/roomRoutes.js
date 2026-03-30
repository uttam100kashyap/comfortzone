import express from "express";
import { getRooms } from "../controllers/roomController.js";

const router = express.Router();

// GET /api/rooms → fetch all rooms
router.get("/", getRooms);

export default router;