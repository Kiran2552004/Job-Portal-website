const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: [true, "Name is required"],
            trim: true,
            maxlength: [50, "Name cannot exceed 50 characters"],
        },
        email: {
            type: String,
            required: [true, "Email is required"],
            unique: true,
            lowercase: true,
            match: [/^\S+@\S+\.\S+$/, "Please provide a valid email"],
        },
        password: {
            type: String,
            required: [true, "Password is required"],
            minlength: [6, "Password must be at least 6 characters"],
            select: false,
        },
        role: {
            type: String,
            enum: ["jobseeker", "recruiter"],
            required: [true, "Role is required"],
        },
        phone: {
            type: String,
            default: "",
        },
        bio: {
            type: String,
            default: "",
            maxlength: [500, "Bio cannot exceed 500 characters"],
        },
        skills: {
            type: [String],
            default: [],
        },
        resume: {
            public_id: { type: String, default: "" },
            url: { type: String, default: "" },
        },
        avatar: {
            public_id: { type: String, default: "" },
            url: { type: String, default: "" },
        },
        // Recruiter-specific fields
        company: {
            type: String,
            default: "",
        },
        companyWebsite: {
            type: String,
            default: "",
        },
    },
    { timestamps: true }
);

// Hash password before saving
userSchema.pre("save", async function (next) {
    if (!this.isModified("password")) return next();
    this.password = await bcrypt.hash(this.password, 12);
    next();
});

// Compare password method
userSchema.methods.comparePassword = async function (candidatePassword) {
    return await bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
