const express = require("express");
const router = express.Router();
const {
    applyForJob,
    getMyApplications,
    getJobApplicants,
    updateApplicationStatus,
    withdrawApplication,
    getRecruiterApplications,
} = require("../controllers/applicationController");
const { protect, authorize } = require("../middleware/auth");

// Job seeker routes
router.post("/:jobId/apply", protect, authorize("jobseeker"), applyForJob);
router.get(
    "/my-applications",
    protect,
    authorize("jobseeker"),
    getMyApplications
);
router.delete("/:id", protect, authorize("jobseeker"), withdrawApplication);

// Recruiter routes
router.get(
    "/recruiter",
    protect,
    authorize("recruiter"),
    getRecruiterApplications
);
router.get(
    "/job/:jobId",
    protect,
    authorize("recruiter"),
    getJobApplicants
);
router.put(
    "/:id/status",
    protect,
    authorize("recruiter"),
    updateApplicationStatus
);

module.exports = router;
