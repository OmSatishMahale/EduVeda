import express from "express";

import {
    createResource,
    getResources,
    deleteResource
} from "../controllers/resourceController.js";

import {
    protect,
    authorizeRoles
} from "../middleware/authMiddleWare.js";

const router = express.Router();

// Any authenticated user can view resources
router.get("/", protect, getResources);

// Only ADMIN can create resources
router.post(
    "/",
    protect,
    authorizeRoles("ADMIN"),
    createResource
);

// Only ADMIN can delete resources
router.delete(
    "/:id",
    protect,
    authorizeRoles("ADMIN"),
    deleteResource
);

export default router;