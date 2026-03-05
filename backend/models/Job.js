const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, "Job title is required"],
            trim: true,
            maxlength: [100, "Title cannot exceed 100 characters"],
        },
        description: {
            type: String,
            required: [true, "Job description is required"],
        },
        requirements: {
            type: [String],
            default: [],
        },
        responsibilities: {
            type: [String],
            default: [],
        },
        location: {
            type: String,
            required: [true, "Location is required"],
        },
        locationType: {
            type: String,
            enum: ["remote", "onsite", "hybrid"],
            default: "onsite",
        },
        employmentType: {
            type: String,
            enum: ["full-time", "part-time", "contract", "internship", "freelance"],
            required: [true, "Employment type is required"],
        },
        experienceLevel: {
            type: String,
            enum: ["entry", "mid", "senior", "lead", "executive"],
            default: "entry",
        },
        salary: {
            min: { type: Number, default: 0 },
            max: { type: Number, default: 0 },
            currency: { type: String, default: "USD" },
            isDisclosed: { type: Boolean, default: true },
        },
        skills: {
            type: [String],
            default: [],
        },
        category: {
            type: String,
            required: [true, "Category is required"],
            enum: [
                "Technology",
                "Marketing",
                "Finance",
                "Design",
                "Sales",
                "Healthcare",
                "Education",
                "Engineering",
                "HR",
                "Operations",
                "Legal",
                "Other",
            ],
        },
        company: {
            type: String,
            required: [true, "Company name is required"],
        },
        companyLogo: {
            type: String,
            default: "",
        },
        companyWebsite: {
            type: String,
            default: "",
        },
        postedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        deadline: {
            type: Date,
        },
        status: {
            type: String,
            enum: ["active", "closed", "draft"],
            default: "active",
        },
        applicationsCount: {
            type: Number,
            default: 0,
        },
    },
    { timestamps: true }
);

// Index for text search
jobSchema.index({ title: "text", description: "text", skills: "text" });

module.exports = mongoose.model("Job", jobSchema);
