const express = require("express");
const router = express.Router();
const {
    getAllJobs,
    getJobById,
    createJob,
    updateJob,
    deleteJob,
    getMyJobs,
} = require("../controllers/jobController");
const { protect, authorize } = require("../middleware/auth");

// Public routes
router.get("/", getAllJobs);
router.get("/my-jobs", protect, authorize("recruiter"), getMyJobs);
router.get("/:id", getJobById);

// Protected recruiter-only routes
router.post("/", protect, authorize("recruiter"), createJob);
router.put("/:id", protect, authorize("recruiter"), updateJob);
router.delete("/:id", protect, authorize("recruiter"), deleteJob);

module.exports = router;
