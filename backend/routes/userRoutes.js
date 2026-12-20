import express from "express";

import {
    getUserProfile,
    getAdminDashboard
} from "../controllers/userController.js";

import {
    protect,
    authorizeRoles
} from "../middleware/authMiddleWare.js";

const router = express.Router();

// Accessible to authenticated users
router.get("/profile", protect, getUserProfile);

// Accessible only to ADMIN
router.get(
    "/admin",
    protect,
    authorizeRoles("ADMIN"),
    getAdminDashboard
);

export default router;