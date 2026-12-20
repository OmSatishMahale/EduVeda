
import User from "../models/User.js";

// Get logged-in user's profile
export const getUserProfile = async (req, res) => {
    try {
        // Find user using ID from verified JWT
        const user = await User.findById(req.user.id).select("-password");

        if (!user) {
            return res.status(404).json({
                success: false,
                message: "User not found"
            });
        }

        return res.status(200).json({
            success: true,
            message: "Profile fetched successfully",
            user
        });

    } catch (error) {
        console.error("Profile Error:", error);

        return res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
};

export const getAdminDashboard = async (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Welcome to the Admin Dashboard",
        admin: req.user
    });
};