// routes/houseRoutes.js
import express from "express";
import {
  getHouse,
  getAllHouses,
  addHouse,
  updateHouse,
  deleteHouse
} from "../controllers/houseController.js";

import adminAuth from "../middleware/adminAuth.js";

const router = express.Router();

// Public routes
router.get("/", getHouse);

// Admin routes
router.get("/all", adminAuth, getAllHouses);
router.post("/add", adminAuth, addHouse);
router.put("/update/:number", adminAuth, updateHouse);
router.delete("/delete/:number", adminAuth, deleteHouse);

export default router;
