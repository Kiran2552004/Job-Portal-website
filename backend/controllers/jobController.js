const Job = require("../models/Job");
const Application = require("../models/Application");

// @desc    Get all jobs (with filters)
// @route   GET /api/jobs
// @access  Public
const getAllJobs = async (req, res, next) => {
    try {
        const {
            keyword,
            location,
            category,
            employmentType,
            experienceLevel,
            locationType,
            salaryMin,
            salaryMax,
            page = 1,
            limit = 10,
            sort = "-createdAt",
        } = req.query;

        const query = { status: "active" };

        // Text search
        if (keyword) {
            query.$or = [
                { title: { $regex: keyword, $options: "i" } },
                { description: { $regex: keyword, $options: "i" } },
                { company: { $regex: keyword, $options: "i" } },
                { skills: { $in: [new RegExp(keyword, "i")] } },
            ];
        }

        if (location) query.location = { $regex: location, $options: "i" };
        if (category) query.category = category;
        if (employmentType) query.employmentType = employmentType;
        if (experienceLevel) query.experienceLevel = experienceLevel;
        if (locationType) query.locationType = locationType;

        if (salaryMin || salaryMax) {
            query["salary.min"] = {};
            if (salaryMin) query["salary.min"].$gte = Number(salaryMin);
            if (salaryMax) query["salary.max"] = { $lte: Number(salaryMax) };
        }

        const skip = (Number(page) - 1) * Number(limit);
        const total = await Job.countDocuments(query);
        const jobs = await Job.find(query)
            .populate("postedBy", "name email company avatar")
            .sort(sort)
            .skip(skip)
            .limit(Number(limit));

        res.status(200).json({
            success: true,
            total,
            page: Number(page),
            pages: Math.ceil(total / Number(limit)),
            jobs,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get single job
// @route   GET /api/jobs/:id
// @access  Public
const getJobById = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.id).populate(
            "postedBy",
            "name email company avatar companyWebsite"
        );
        if (!job) {
            return res
                .status(404)
                .json({ success: false, message: "Job not found" });
        }
        res.status(200).json({ success: true, job });
    } catch (error) {
        next(error);
    }
};

// @desc    Create job (Recruiter only)
// @route   POST /api/jobs
// @access  Private (Recruiter)
const createJob = async (req, res, next) => {
    try {
        const jobData = {
            ...req.body,
            postedBy: req.user._id,
            company: req.body.company || req.user.company,
        };

        if (req.body.skills && typeof req.body.skills === "string") {
            jobData.skills = req.body.skills.split(",").map((s) => s.trim());
        }
        if (req.body.requirements && typeof req.body.requirements === "string") {
            jobData.requirements = req.body.requirements
                .split("\n")
                .map((s) => s.trim())
                .filter(Boolean);
        }
        if (
            req.body.responsibilities &&
            typeof req.body.responsibilities === "string"
        ) {
            jobData.responsibilities = req.body.responsibilities
                .split("\n")
                .map((s) => s.trim())
                .filter(Boolean);
        }

        const job = await Job.create(jobData);
        res.status(201).json({ success: true, message: "Job posted successfully", job });
    } catch (error) {
        next(error);
    }
};

// @desc    Update job (Recruiter - own jobs only)
// @route   PUT /api/jobs/:id
// @access  Private (Recruiter)
const updateJob = async (req, res, next) => {
    try {
        let job = await Job.findById(req.params.id);
        if (!job) {
            return res
                .status(404)
                .json({ success: false, message: "Job not found" });
        }

        if (job.postedBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to update this job",
            });
        }

        const updateData = { ...req.body };
        if (req.body.skills && typeof req.body.skills === "string") {
            updateData.skills = req.body.skills.split(",").map((s) => s.trim());
        }

        job = await Job.findByIdAndUpdate(req.params.id, updateData, {
            new: true,
            runValidators: true,
        });

        res.status(200).json({ success: true, message: "Job updated successfully", job });
    } catch (error) {
        next(error);
    }
};

// @desc    Delete job (Recruiter - own jobs only)
// @route   DELETE /api/jobs/:id
// @access  Private (Recruiter)
const deleteJob = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.id);
        if (!job) {
            return res
                .status(404)
                .json({ success: false, message: "Job not found" });
        }

        if (job.postedBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "You are not authorized to delete this job",
            });
        }

        await Application.deleteMany({ job: req.params.id });
        await job.deleteOne();

        res
            .status(200)
            .json({ success: true, message: "Job deleted successfully" });
    } catch (error) {
        next(error);
    }
};

// @desc    Get recruiter's own jobs
// @route   GET /api/jobs/my-jobs
// @access  Private (Recruiter)
const getMyJobs = async (req, res, next) => {
    try {
        const jobs = await Job.find({ postedBy: req.user._id }).sort("-createdAt");
        res.status(200).json({ success: true, jobs });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllJobs,
    getJobById,
    createJob,
    updateJob,
    deleteJob,
    getMyJobs,
};
