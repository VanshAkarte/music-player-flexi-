import express from "express";
import { getSongs } from "../controllers/songController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.get("/", protect, getSongs);

export default router;
