const User = require("../models/User");
const sendToken = require("../utils/sendToken");

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const register = async (req, res, next) => {
    try {
        const { name, email, password, role, phone, company, companyWebsite } =
            req.body;

        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({
                success: false,
                message: "An account with this email already exists",
            });
        }

        const userData = { name, email, password, role, phone };
        if (role === "recruiter") {
            userData.company = company;
            userData.companyWebsite = companyWebsite;
        }

        const user = await User.create(userData);
        sendToken(user, 201, res, "Registration successful! Welcome aboard.");
    } catch (error) {
        next(error);
    }
};

// @desc    Login user
// @route   POST /api/auth/login
// @access  Public
const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                success: false,
                message: "Please provide email and password",
            });
        }

        const user = await User.findOne({ email }).select("+password");
        if (!user) {
            return res
                .status(401)
                .json({ success: false, message: "Invalid email or password" });
        }

        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res
                .status(401)
                .json({ success: false, message: "Invalid email or password" });
        }

        sendToken(user, 200, res, `Welcome back, ${user.name}!`);
    } catch (error) {
        next(error);
    }
};

// @desc    Logout user
// @route   POST /api/auth/logout
// @access  Private
const logout = (req, res) => {
    res
        .status(200)
        .cookie("token", "", {
            expires: new Date(Date.now()),
            httpOnly: true,
        })
        .json({ success: true, message: "Logged out successfully" });
};

// @desc    Get current logged-in user
// @route   GET /api/auth/me
// @access  Private
const getMe = async (req, res, next) => {
    try {
        const user = await User.findById(req.user._id);
        res.status(200).json({ success: true, user });
    } catch (error) {
        next(error);
    }
};

// @desc    Update user profile
// @route   PUT /api/auth/profile
// @access  Private
const updateProfile = async (req, res, next) => {
    try {
        const { name, phone, bio, skills, company, companyWebsite } = req.body;

        const updateFields = { name, phone, bio };
        if (req.user.role === "jobseeker") {
            updateFields.skills = skills
                ? typeof skills === "string"
                    ? skills.split(",").map((s) => s.trim())
                    : skills
                : [];
        }
        if (req.user.role === "recruiter") {
            updateFields.company = company;
            updateFields.companyWebsite = companyWebsite;
        }

        const user = await User.findByIdAndUpdate(req.user._id, updateFields, {
            new: true,
            runValidators: true,
        });

        res
            .status(200)
            .json({ success: true, message: "Profile updated successfully", user });
    } catch (error) {
        next(error);
    }
};

// @desc    Change password
// @route   PUT /api/auth/password
// @access  Private
const changePassword = async (req, res, next) => {
    try {
        const { currentPassword, newPassword } = req.body;

        const user = await User.findById(req.user._id).select("+password");
        const isMatch = await user.comparePassword(currentPassword);
        if (!isMatch) {
            return res
                .status(400)
                .json({ success: false, message: "Current password is incorrect" });
        }

        user.password = newPassword;
        await user.save();

        sendToken(user, 200, res, "Password changed successfully");
    } catch (error) {
        next(error);
    }
};

module.exports = { register, login, logout, getMe, updateProfile, changePassword };
