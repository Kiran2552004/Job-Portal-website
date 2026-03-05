const Application = require("../models/Application");
const Job = require("../models/Job");

// @desc    Apply for a job (Job Seeker)
// @route   POST /api/applications/:jobId/apply
// @access  Private (Job Seeker)
const applyForJob = async (req, res, next) => {
    try {
        const { jobId } = req.params;
        const { coverLetter } = req.body;

        // Check job exists
        const job = await Job.findById(jobId);
        if (!job) {
            return res
                .status(404)
                .json({ success: false, message: "Job not found" });
        }
        if (job.status !== "active") {
            return res
                .status(400)
                .json({ success: false, message: "This job is no longer accepting applications" });
        }

        // Check if already applied
        const existingApp = await Application.findOne({
            job: jobId,
            applicant: req.user._id,
        });
        if (existingApp) {
            return res.status(400).json({
                success: false,
                message: "You have already applied for this job",
            });
        }

        const application = await Application.create({
            job: jobId,
            applicant: req.user._id,
            recruiter: job.postedBy,
            coverLetter,
            resume: req.user.resume,
        });

        // Increment applications count
        await Job.findByIdAndUpdate(jobId, { $inc: { applicationsCount: 1 } });

        await application.populate([
            { path: "job", select: "title company location" },
            { path: "applicant", select: "name email" },
        ]);

        res.status(201).json({
            success: true,
            message: "Application submitted successfully!",
            application,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Get job seeker's applied jobs
// @route   GET /api/applications/my-applications
// @access  Private (Job Seeker)
const getMyApplications = async (req, res, next) => {
    try {
        const applications = await Application.find({ applicant: req.user._id })
            .populate({
                path: "job",
                select: "title company location employmentType category salary locationType",
                populate: {
                    path: "postedBy",
                    select: "name avatar",
                },
            })
            .sort("-createdAt");

        res.status(200).json({ success: true, applications });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all applicants for a job (Recruiter)
// @route   GET /api/applications/job/:jobId
// @access  Private (Recruiter)
const getJobApplicants = async (req, res, next) => {
    try {
        const job = await Job.findById(req.params.jobId);
        if (!job) {
            return res
                .status(404)
                .json({ success: false, message: "Job not found" });
        }

        if (job.postedBy.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to view these applications",
            });
        }

        const applications = await Application.find({ job: req.params.jobId })
            .populate("applicant", "name email phone bio skills avatar resume")
            .sort("-createdAt");

        res.status(200).json({ success: true, applications });
    } catch (error) {
        next(error);
    }
};

// @desc    Update application status (Recruiter)
// @route   PUT /api/applications/:id/status
// @access  Private (Recruiter)
const updateApplicationStatus = async (req, res, next) => {
    try {
        const { status, recruiterNotes } = req.body;

        const application = await Application.findById(req.params.id);
        if (!application) {
            return res
                .status(404)
                .json({ success: false, message: "Application not found" });
        }

        if (application.recruiter.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to update this application",
            });
        }

        application.status = status;
        if (recruiterNotes !== undefined) {
            application.recruiterNotes = recruiterNotes;
        }
        await application.save();

        res.status(200).json({
            success: true,
            message: "Application status updated",
            application,
        });
    } catch (error) {
        next(error);
    }
};

// @desc    Withdraw application (Job Seeker)
// @route   DELETE /api/applications/:id
// @access  Private (Job Seeker)
const withdrawApplication = async (req, res, next) => {
    try {
        const application = await Application.findById(req.params.id);
        if (!application) {
            return res
                .status(404)
                .json({ success: false, message: "Application not found" });
        }

        if (application.applicant.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                success: false,
                message: "Not authorized to withdraw this application",
            });
        }

        await Job.findByIdAndUpdate(application.job, {
            $inc: { applicationsCount: -1 },
        });
        await application.deleteOne();

        res
            .status(200)
            .json({ success: true, message: "Application withdrawn successfully" });
    } catch (error) {
        next(error);
    }
};

// @desc    Get all applications for recruiter's jobs
// @route   GET /api/applications/recruiter
// @access  Private (Recruiter)
const getRecruiterApplications = async (req, res, next) => {
    try {
        const applications = await Application.find({ recruiter: req.user._id })
            .populate("applicant", "name email phone bio skills avatar resume")
            .populate("job", "title company location")
            .sort("-createdAt");

        res.status(200).json({ success: true, applications });
    } catch (error) {
        next(error);
    }
};

module.exports = {
    applyForJob,
    getMyApplications,
    getJobApplicants,
    updateApplicationStatus,
    withdrawApplication,
    getRecruiterApplications,
};
