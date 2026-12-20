
import mongoose from "mongoose";
import Resource from "../models/Resource.js";

// Validate resource URL
const isValidUrl = (value) => {
    try {
        const url = new URL(value);

        return (
            url.protocol === "http:" ||
            url.protocol === "https:"
        );
    } catch {
        return false;
    }
};


// @desc    Create educational resource
// @route   POST /api/resources
// @access  Admin only
export const createResource = async (req, res) => {
    try {
        const {
            title,
            description,
            subject,
            difficulty,
            resourceUrl
        } = req.body;

        // Check required fields
        if (
            typeof title !== "string" ||
            typeof description !== "string" ||
            typeof subject !== "string" ||
            typeof resourceUrl !== "string" ||
            !title.trim() ||
            !description.trim() ||
            !subject.trim() ||
            !resourceUrl.trim()
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields."
            });
        }

        // Validate difficulty
        const allowedDifficulties = [
            "Beginner",
            "Intermediate",
            "Advanced"
        ];

        const selectedDifficulty = difficulty || "Beginner";

        if (!allowedDifficulties.includes(selectedDifficulty)) {
            return res.status(400).json({
                success: false,
                message: "Invalid difficulty level."
            });
        }

        // Validate URL
        const cleanUrl = resourceUrl.trim();

        if (!isValidUrl(cleanUrl)) {
            return res.status(400).json({
                success: false,
                message: "Please provide a valid HTTP or HTTPS URL."
            });
        }

        // Create resource
        const resource = await Resource.create({
            title: title.trim(),
            description: description.trim(),
            subject: subject.trim(),
            difficulty: selectedDifficulty,
            resourceUrl: cleanUrl,
            createdBy: req.user.id
        });

        return res.status(201).json({
            success: true,
            message: "Resource created successfully.",
            resource
        });

    } catch (error) {
        console.error("Create Resource Error:", error);

        if (error.name === "ValidationError") {
            return res.status(400).json({
                success: false,
                message: "Resource validation failed.",
                errors: Object.values(error.errors).map(
                    item => item.message
                )
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to create resource."
        });
    }
};


// @desc    Get all educational resources
// @route   GET /api/resources
// @access  Authenticated users
export const getResources = async (req, res) => {
    try {
        const resources = await Resource.find()
            .populate("createdBy", "name email")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: resources.length,
            resources
        });

    } catch (error) {
        console.error("Get Resources Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch resources."
        });
    }
};


// @desc    Delete educational resource
// @route   DELETE /api/resources/:id
// @access  Admin only
export const deleteResource = async (req, res) => {
    try {
        const { id } = req.params;

        // Validate MongoDB ObjectId
        if (!mongoose.isValidObjectId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid resource ID."
            });
        }

        const resource = await Resource.findByIdAndDelete(id);

        if (!resource) {
            return res.status(404).json({
                success: false,
                message: "Resource not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Resource deleted successfully."
        });

    } catch (error) {
        console.error("Delete Resource Error:", error);

        return res.status(500).json({
            success: false,
            message: "Failed to delete resource."
        });
    }
};
